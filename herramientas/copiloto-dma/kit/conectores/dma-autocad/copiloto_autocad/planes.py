"""Planes de dibujo a partir de las tablas del ingeniero.

Aquí no hay AutoCAD: se leen los CSV, se validan y se calcula la geometría
(ejes con burbuja, columnas, zapatas, cuadro de zapatas). El resultado es un
plan JSON que después la herramienta `dibujar` lleva a AutoCAD, con una sola
aprobación del usuario.

Regla fija: **no se dimensiona nada**. Si falta una medida, se para y se pide
al ingeniero. Si un mismo tipo trae dos medidas distintas, se para.
"""

from __future__ import annotations

import json
from datetime import datetime
from pathlib import Path

from .rutas import ErrorCopiloto, sha256
from .tablas import exigir_columnas, leer_csv, numero

# Capas y colores (índice ACI) del estándar DMA para lo que dibuja el Copiloto.
CAPA_EJES = "E-EJES"
CAPA_EJES_TXT = "E-EJES-TXT"
CAPA_COL_TXT = "E-COL-TXT"
CAPA_ZAP_TXT = "E-ZAP-TXT"
CAPA_CUADROS = "E-CUADROS"
COLORES = {
    CAPA_EJES: 1,
    CAPA_EJES_TXT: 7,
    CAPA_COL_TXT: 7,
    CAPA_ZAP_TXT: 7,
    CAPA_CUADROS: 7,
}
COLOR_COLUMNAS = 4
COLOR_ZAPATAS = 3

# Factor de metros a la unidad del dibujo.
UNIDADES = {"m": 1.0, "cm": 100.0, "mm": 1000.0}


def _r(valor: float) -> float:
    return round(valor + 0.0, 4)


def _factor(unidad: str) -> float:
    if unidad not in UNIDADES:
        raise ErrorCopiloto(f"Unidad «{unidad}» no válida. Usa m, cm o mm.")
    return UNIDADES[unidad]


# --------------------------------------------------------------------- ejes


def leer_ejes(ruta: Path) -> dict[str, dict]:
    filas = leer_csv(ruta)
    exigir_columnas(filas, ["eje", "orientacion", "posicion_m"], ruta.name)
    ejes: dict[str, dict] = {}
    posiciones: dict[tuple[str, float], str] = {}
    for i, fila in enumerate(filas, start=2):
        nombre = fila["eje"].strip().upper()
        if not nombre:
            raise ErrorCopiloto(f"{ruta.name}, fila {i}: falta el nombre del eje.")
        if nombre in ejes:
            raise ErrorCopiloto(f"{ruta.name}, fila {i}: el eje {nombre} está repetido.")
        orientacion = fila["orientacion"].strip().lower()
        if orientacion in ("v", "vertical"):
            orientacion = "vertical"
        elif orientacion in ("h", "horizontal"):
            orientacion = "horizontal"
        else:
            raise ErrorCopiloto(
                f"{ruta.name}, fila {i}: orientación «{fila['orientacion']}» no válida "
                "(usa vertical u horizontal)."
            )
        posicion = numero(fila["posicion_m"], "posicion_m", i, ruta.name)
        clave = (orientacion, round(posicion, 4))
        if clave in posiciones:
            raise ErrorCopiloto(
                f"{ruta.name}, fila {i}: los ejes {posiciones[clave]} y {nombre} "
                "están en la misma posición."
            )
        posiciones[clave] = nombre
        ejes[nombre] = {"orientacion": orientacion, "posicion": posicion}
    if not any(e["orientacion"] == "vertical" for e in ejes.values()) or not any(
        e["orientacion"] == "horizontal" for e in ejes.values()
    ):
        raise ErrorCopiloto(f"{ruta.name} necesita al menos un eje vertical y uno horizontal.")
    return ejes


def _geometria_ejes(ejes: dict[str, dict], f: float, extension_m: float, radio_m: float) -> tuple[list[dict], dict]:
    xs = [e["posicion"] for e in ejes.values() if e["orientacion"] == "vertical"]
    ys = [e["posicion"] for e in ejes.values() if e["orientacion"] == "horizontal"]
    xmin, xmax, ymin, ymax = min(xs), max(xs), min(ys), max(ys)
    ext, r = extension_m, radio_m
    elementos: list[dict] = []
    for nombre, eje in ejes.items():
        p = eje["posicion"]
        if eje["orientacion"] == "vertical":
            desde, hasta = (p, ymin - ext), (p, ymax + ext)
            centro = (p, ymin - ext - r)
        else:
            desde, hasta = (xmin - ext, p), (xmax + ext, p)
            centro = (xmin - ext - r, p)
        elementos.append({"tipo": "linea", "capa": CAPA_EJES, "desde": [_r(desde[0] * f), _r(desde[1] * f)], "hasta": [_r(hasta[0] * f), _r(hasta[1] * f)]})
        elementos.append({"tipo": "circulo", "capa": CAPA_EJES_TXT, "centro": [_r(centro[0] * f), _r(centro[1] * f)], "radio": _r(r * f)})
        elementos.append({"tipo": "texto", "capa": CAPA_EJES_TXT, "texto": nombre, "punto": [_r(centro[0] * f), _r(centro[1] * f)], "altura": _r(r * 0.8 * f), "alineacion": "centro"})
    caja = {"xmin": xmin, "xmax": xmax, "ymin": ymin, "ymax": ymax, "ext": ext}
    return elementos, caja


def _interseccion(ejes: dict[str, dict], vertical: str, horizontal: str, archivo: str, fila: int) -> tuple[float, float]:
    v, h = vertical.strip().upper(), horizontal.strip().upper()
    if v not in ejes or ejes[v]["orientacion"] != "vertical":
        raise ErrorCopiloto(f"{archivo}, fila {fila}: «{vertical}» no es un eje vertical de la tabla de ejes.")
    if h not in ejes or ejes[h]["orientacion"] != "horizontal":
        raise ErrorCopiloto(f"{archivo}, fila {fila}: «{horizontal}» no es un eje horizontal de la tabla de ejes.")
    return ejes[v]["posicion"], ejes[h]["posicion"]


def _opcional(fila: dict, campo: str, i: int, archivo: str) -> float:
    return numero(fila[campo], campo, i, archivo) if fila.get(campo) else 0.0


def _puntos_de_control(items: list[dict]) -> list[dict]:
    if not items:
        return []
    indices = sorted({0, len(items) // 2, len(items) - 1})
    return [items[i] for i in indices]


# ----------------------------------------------------------------- columnas


def plan_ejes_columnas(ruta_ejes: Path, ruta_columnas: Path, unidad: str = "m",
                       extension_m: float = 1.5, radio_burbuja_m: float = 0.4) -> dict:
    f = _factor(unidad)
    ejes = leer_ejes(ruta_ejes)
    filas = leer_csv(ruta_columnas)
    archivo = ruta_columnas.name
    exigir_columnas(filas, ["id", "eje_vertical", "eje_horizontal", "tipo", "b_cm", "h_cm"], archivo)

    elementos, caja = _geometria_ejes(ejes, f, extension_m, radio_burbuja_m)
    tipos: dict[str, tuple[float, float]] = {}
    ocupadas: dict[tuple[float, float], str] = {}
    columnas = []
    for i, fila in enumerate(filas, start=2):
        tipo = fila["tipo"].strip().upper()
        if not tipo:
            raise ErrorCopiloto(f"{archivo}, fila {i}: falta el tipo de columna.")
        b = numero(fila["b_cm"], "b_cm", i, archivo)
        h = numero(fila["h_cm"], "h_cm", i, archivo)
        for valor, campo in ((b, "b_cm"), (h, "h_cm")):
            if not 5 <= valor <= 300:
                raise ErrorCopiloto(
                    f"{archivo}, fila {i}: {campo} = {valor:g} cm está fuera de 5 a 300 cm. "
                    "Revisa si la tabla está en centímetros."
                )
        if tipo in tipos and tipos[tipo] != (b, h):
            raise ErrorCopiloto(
                f"{archivo}, fila {i}: el tipo {tipo} aparece con dos medidas distintas "
                f"({tipos[tipo][0]:g}×{tipos[tipo][1]:g} y {b:g}×{h:g} cm). Corrige la tabla."
            )
        tipos[tipo] = (b, h)
        x, y = _interseccion(ejes, fila["eje_vertical"], fila["eje_horizontal"], archivo, i)
        x += _opcional(fila, "desfase_x_cm", i, archivo) / 100
        y += _opcional(fila, "desfase_y_cm", i, archivo) / 100
        clave = (round(x, 4), round(y, 4))
        if clave in ocupadas:
            raise ErrorCopiloto(f"{archivo}, fila {i}: la columna {fila['id']} cae en el mismo punto que {ocupadas[clave]}.")
        ocupadas[clave] = fila["id"]
        bm, hm = b / 100, h / 100
        capa = f"E-COL-{tipo}"
        elementos.append({"tipo": "rectangulo", "capa": capa, "centro": [_r(x * f), _r(y * f)], "ancho": _r(bm * f), "alto": _r(hm * f)})
        elementos.append({"tipo": "texto", "capa": CAPA_COL_TXT, "texto": tipo, "punto": [_r((x + bm / 2 + 0.1) * f), _r((y + hm / 2 + 0.1) * f)], "altura": _r(0.15 * f), "alineacion": "izquierda"})
        columnas.append({"id": fila["id"], "tipo": tipo, "centro": [_r(x * f), _r(y * f)], "b": _r(bm * f), "h": _r(hm * f), "capa": capa})

    capas = [{"nombre": c, "color": COLORES[c]} for c in (CAPA_EJES, CAPA_EJES_TXT, CAPA_COL_TXT)]
    capas += [{"nombre": f"E-COL-{t}", "color": COLOR_COLUMNAS} for t in sorted(tipos)]
    por_tipo = {t: sum(1 for c in columnas if c["tipo"] == t) for t in sorted(tipos)}
    return {
        "tipo": "ejes-columnas",
        "unidad_dibujo": unidad,
        "fuentes": _fuentes(ruta_ejes, ruta_columnas),
        "capas": capas,
        "elementos": elementos,
        "tablas": [],
        "esperado": {
            "ejes": len(ejes),
            "burbujas": len(ejes),
            "columnas_total": len(columnas),
            "columnas_por_tipo": por_tipo,
            "medidas_por_tipo_cm": {t: f"{b:g}x{h:g}" for t, (b, h) in sorted(tipos.items())},
        },
        "comprobar": [
            {"que": f"Columna {c['id']} ({c['tipo']})", "centro": c["centro"], "ancho": c["b"], "alto": c["h"], "capa": c["capa"],
             "como": "Comando LIST sobre la columna: el centro del rectángulo y su ancho/alto deben coincidir."}
            for c in _puntos_de_control(columnas)
        ],
        "caja": caja,
    }


# ------------------------------------------------------------------ zapatas


def plan_cimentacion(ruta_ejes: Path, ruta_zapatas: Path, unidad: str = "m",
                     extension_m: float = 1.5, radio_burbuja_m: float = 0.4,
                     incluir_ejes: bool = True) -> dict:
    f = _factor(unidad)
    ejes = leer_ejes(ruta_ejes)
    filas = leer_csv(ruta_zapatas)
    archivo = ruta_zapatas.name
    exigir_columnas(filas, ["id", "eje_vertical", "eje_horizontal", "tipo", "b_m", "l_m", "h_m"], archivo)

    elementos_ejes, caja = _geometria_ejes(ejes, f, extension_m, radio_burbuja_m)
    elementos = list(elementos_ejes) if incluir_ejes else []
    tipos: dict[str, tuple[float, float, float, str]] = {}
    ocupadas: dict[tuple[float, float], str] = {}
    zapatas = []
    for i, fila in enumerate(filas, start=2):
        tipo = fila["tipo"].strip().upper()
        if not tipo:
            raise ErrorCopiloto(f"{archivo}, fila {i}: falta el tipo de zapata.")
        b = numero(fila["b_m"], "b_m", i, archivo)
        l = numero(fila["l_m"], "l_m", i, archivo)
        h = numero(fila["h_m"], "h_m", i, archivo)
        for valor, campo, minimo, maximo in ((b, "b_m", 0.3, 10), (l, "l_m", 0.3, 10), (h, "h_m", 0.15, 3)):
            if not minimo <= valor <= maximo:
                raise ErrorCopiloto(
                    f"{archivo}, fila {i}: {campo} = {valor:g} m está fuera de {minimo:g} a {maximo:g} m. "
                    "Revisa si la tabla está en metros."
                )
        armado = fila.get("armado", "")
        datos = (b, l, h, armado)
        if tipo in tipos and tipos[tipo] != datos:
            raise ErrorCopiloto(
                f"{archivo}, fila {i}: el tipo {tipo} aparece con medidas o armado distintos "
                "en dos filas. No elijo cuál vale: corrige la tabla con el ingeniero."
            )
        tipos[tipo] = datos
        x, y = _interseccion(ejes, fila["eje_vertical"], fila["eje_horizontal"], archivo, i)
        x += _opcional(fila, "desfase_x_m", i, archivo)
        y += _opcional(fila, "desfase_y_m", i, archivo)
        clave = (round(x, 4), round(y, 4))
        if clave in ocupadas:
            raise ErrorCopiloto(f"{archivo}, fila {i}: la zapata {fila['id']} cae en el mismo punto que {ocupadas[clave]}.")
        ocupadas[clave] = fila["id"]
        capa = f"E-ZAP-{tipo}"
        elementos.append({"tipo": "rectangulo", "capa": capa, "centro": [_r(x * f), _r(y * f)], "ancho": _r(b * f), "alto": _r(l * f)})
        elementos.append({"tipo": "texto", "capa": CAPA_ZAP_TXT, "texto": tipo, "punto": [_r((x + b / 2 + 0.1) * f), _r((y - l / 2 - 0.3) * f)], "altura": _r(0.2 * f), "alineacion": "izquierda"})
        zapatas.append({"id": fila["id"], "tipo": tipo, "centro": [_r(x * f), _r(y * f)], "b": _r(b * f), "l": _r(l * f), "capa": capa})

    por_tipo = {t: sum(1 for z in zapatas if z["tipo"] == t) for t in sorted(tipos)}
    filas_cuadro = [["Tipo", "B (m)", "L (m)", "h (m)", "Armado", "Cantidad"]]
    for t in sorted(tipos):
        b, l, h, armado = tipos[t]
        filas_cuadro.append([t, f"{b:.2f}", f"{l:.2f}", f"{h:.2f}", armado, str(por_tipo[t])])
    filas_cuadro.append(["Total", "", "", "", "", str(len(zapatas))])

    capas = [{"nombre": CAPA_ZAP_TXT, "color": COLORES[CAPA_ZAP_TXT]}, {"nombre": CAPA_CUADROS, "color": COLORES[CAPA_CUADROS]}]
    if incluir_ejes:
        capas = [{"nombre": c, "color": COLORES[c]} for c in (CAPA_EJES, CAPA_EJES_TXT)] + capas
    capas += [{"nombre": f"E-ZAP-{t}", "color": COLOR_ZAPATAS} for t in sorted(tipos)]
    punto_cuadro = [_r((caja["xmax"] + caja["ext"] + 3) * f), _r((caja["ymax"] + caja["ext"]) * f)]
    return {
        "tipo": "cimentacion",
        "unidad_dibujo": unidad,
        "fuentes": _fuentes(ruta_ejes, ruta_zapatas),
        "capas": capas,
        "elementos": elementos,
        "tablas": [{
            "titulo": "CUADRO DE ZAPATAS",
            "filas": filas_cuadro,
            "punto": punto_cuadro,
            "capa": CAPA_CUADROS,
            "altura_texto": _r(0.2 * f),
            "alto_fila": _r(0.5 * f),
            "anchos": [_r(w * f) for w in (1.2, 1.2, 1.2, 1.2, 4.0, 1.5)],
        }],
        "esperado": {
            "ejes": len(ejes) if incluir_ejes else 0,
            "zapatas_total": len(zapatas),
            "zapatas_por_tipo": por_tipo,
            "cuadro_filas": len(tipos),
        },
        "comprobar": [
            {"que": f"Zapata {z['id']} ({z['tipo']})", "centro": z["centro"], "ancho": z["b"], "alto": z["l"], "capa": z["capa"],
             "como": "Comando LIST sobre la zapata: centro y medidas deben coincidir con la fila de la tabla."}
            for z in _puntos_de_control(zapatas)
        ] + [{"que": "Cuadro de zapatas", "como": "Cuenta las zapatas de cada tipo en el plano (QSELECT por capa E-ZAP-*): debe dar lo mismo que la columna Cantidad y que la tabla de entrada."}],
        "caja": caja,
    }


# ------------------------------------------------------------------- común


def _fuentes(*rutas: Path) -> list[dict]:
    return [{"archivo": r.name, "sha256": sha256(r)} for r in rutas]


def guardar_plan(plan: dict, carpeta: Path) -> Path:
    carpeta.mkdir(parents=True, exist_ok=True)
    marca = datetime.now().strftime("%Y-%m-%d_%H%M%S")
    ruta = carpeta / f"{plan['tipo']}_{marca}.json"
    n = 2
    while ruta.exists():
        ruta = carpeta / f"{plan['tipo']}_{marca}_{n}.json"
        n += 1
    ruta.write_text(json.dumps(plan, ensure_ascii=False, indent=1), encoding="utf-8")
    return ruta


def resumen_plan(plan: dict, ruta: Path) -> dict:
    conteo: dict[str, int] = {}
    for e in plan["elementos"]:
        conteo[e["tipo"]] = conteo.get(e["tipo"], 0) + 1
    return {
        "plan": str(ruta),
        "tipo": plan["tipo"],
        "fuentes": plan["fuentes"],
        "capas_a_crear_si_faltan": [c["nombre"] for c in plan["capas"]],
        "elementos": conteo,
        "tablas": [{"titulo": t["titulo"], "filas": t["filas"]} for t in plan["tablas"]],
        "esperado": plan["esperado"],
        "comprobar": plan["comprobar"],
        "siguiente_paso": "Muéstrale este resumen al usuario. Si está de acuerdo, llama a `dibujar` con este plan sobre la COPIA del dibujo.",
    }
