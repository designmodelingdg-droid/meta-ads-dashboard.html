"""Lógica de las 12 herramientas del conector dma-autocad.

Se escribe contra el modelo de objetos ActiveX de AutoCAD (Application,
Documents, Document, Layers, ModelSpace, Layouts...). En Windows recibe el
AutoCAD real; en las pruebas automáticas recibe un AutoCAD simulado con los
mismos nombres. Por eso las colecciones se recorren con Count/Item, que es lo
que garantiza la API de AutoCAD.

Reglas de seguridad que se cumplen aquí, no solo en las skills:
1. Nunca se llama a Save(): solo SaveAs() hacia un archivo NUEVO con
   «_COPILOTO_» en el nombre. El original no se toca.
2. Ninguna escritura sobre un dibujo que no sea una copia del Copiloto.
3. Si hay más de un dibujo abierto y no se dijo cuál, se pregunta.
4. Si AutoCAD está cerrado, se dice; no se abre.
5. No hay ninguna vía para ejecutar LISP, comandos de AutoCAD ni código.
"""

from __future__ import annotations

import math
import re
from datetime import date, datetime
from fnmatch import fnmatchcase
from pathlib import Path
from typing import Callable

from .conexion import MENSAJE_CERRADO, AutoCADNoAbierto
from .estandar import cargar_estandar
from .planes import plan_cimentacion, plan_ejes_columnas, guardar_plan, resumen_plan
from .rutas import ErrorCopiloto, nombre_seguro, ruta_dentro, sha256, subcarpeta
from .tablas import escribir_csv

MARCA_COPIA = "_COPILOTO_"
NOMBRES_HERRAMIENTAS = (
    "estado", "listar_capas", "auditar_capas", "leer_rotulos", "contar_objetos", "medir_lineas",
    "preparar_ejes_columnas", "preparar_cimentacion",
    "guardar_copia", "crear_capas", "dibujar", "crear_tabla",
)
MAX_ELEMENTOS = 5000
CAMPOS_ROTULO = ["LAMINA", "TITULO", "ESCALA", "FECHA", "REVISION", "PROYECTISTA"]
CARACTERES_PROHIBIDOS_CAPA = set('<>/\\":;?*|,=`')

TIPOS = {
    "AcDbLine": "LINEA",
    "AcDbPolyline": "POLILINEA",
    "AcDb2dPolyline": "POLILINEA_2D",
    "AcDb3dPolyline": "POLILINEA_3D",
    "AcDbCircle": "CIRCULO",
    "AcDbArc": "ARCO",
    "AcDbText": "TEXTO",
    "AcDbMText": "TEXTO_M",
    "AcDbBlockReference": "BLOQUE",
    "AcDbHatch": "SOMBREADO",
    "AcDbTable": "TABLA",
    "AcDbRotatedDimension": "COTA",
    "AcDbAlignedDimension": "COTA",
    "AcDbViewport": "VENTANA",
}
LINEALES = {"AcDbLine", "AcDbPolyline", "AcDb2dPolyline", "AcDb3dPolyline", "AcDbArc"}
A_METROS = {"m": 1.0, "cm": 0.01, "mm": 0.001}

AC_ALINEACION_MEDIO_CENTRO = 10  # acAlignmentMiddleCenter


def es_copia(nombre: str) -> bool:
    return MARCA_COPIA in (nombre or "").upper()


def _items(coleccion):
    for i in range(coleccion.Count):
        yield coleccion.Item(i)


def _tipo(ent) -> str:
    nombre = ent.ObjectName
    return TIPOS.get(nombre, nombre)


def _casa(nombre: str, patrones: list[str] | None) -> bool:
    if not patrones:
        return True
    return any(fnmatchcase(nombre.upper(), p.upper()) for p in patrones)


class Copiloto:
    def __init__(self, conectar: Callable, punto: Callable, arreglo: Callable,
                 carpeta: Path, hoy: Callable[[], date] = date.today):
        self._conectar = conectar
        self._punto = punto
        self._arreglo = arreglo
        self.carpeta = Path(carpeta).resolve()
        self._hoy = hoy

    # ------------------------------------------------------------ conexión

    def _app(self):
        try:
            return self._conectar()
        except AutoCADNoAbierto:
            raise
        except ErrorCopiloto:
            raise
        except Exception:  # noqa: BLE001
            raise AutoCADNoAbierto(MENSAJE_CERRADO) from None

    def _documentos(self, app) -> list:
        return list(_items(app.Documents))

    def _doc(self, documento: str | None, para_escribir: bool = False):
        app = self._app()
        docs = self._documentos(app)
        if not docs:
            raise ErrorCopiloto("AutoCAD está abierto pero no hay ningún dibujo. Abre el dibujo y repite.")
        nombres = [d.Name for d in docs]
        if documento:
            buscado = documento.strip().lower()
            elegidos = [d for d in docs if d.Name.lower() in (buscado, buscado + ".dwg")]
            if not elegidos:
                raise ErrorCopiloto(f"No hay ningún dibujo abierto llamado «{documento}». Abiertos: {', '.join(nombres)}.")
            doc = elegidos[0]
        elif len(docs) > 1:
            raise ErrorCopiloto(
                f"Hay {len(docs)} dibujos abiertos: {', '.join(nombres)}. "
                "Pregúntale al usuario en cuál trabajo y repite indicando `documento`."
            )
        else:
            doc = docs[0]
        if para_escribir:
            if not es_copia(doc.Name):
                raise ErrorCopiloto(
                    f"«{doc.Name}» no es una copia del Copiloto. Solo escribo en copias: "
                    "usa primero `guardar_copia` (con permiso del usuario)."
                )
            if doc.ReadOnly:
                raise ErrorCopiloto(f"«{doc.Name}» está abierto en solo lectura. No escribo en él.")
            activo = app.ActiveDocument
            if activo is None or activo.Name != doc.Name:
                raise ErrorCopiloto(
                    f"«{doc.Name}» no es la pestaña activa de AutoCAD. Pídele al usuario que la active y repite."
                )
        return doc

    def _espacios(self, doc, incluir_presentaciones: bool = True):
        """(nombre_espacio, entidad) de modelo y de cada presentación."""
        for ent in _items(doc.ModelSpace):
            yield "Modelo", ent
        if not incluir_presentaciones:
            return
        for layout in _items(doc.Layouts):
            if layout.ModelType:
                continue
            for ent in _items(layout.Block):
                yield layout.Name, ent

    def _informe(self, prefijo: str, doc_nombre: str) -> Path:
        marca = datetime.now().strftime("%Y-%m-%d_%H%M%S")
        return subcarpeta("informes", self.carpeta) / f"{prefijo}_{nombre_seguro(Path(doc_nombre).stem)}_{marca}.csv"

    # ---------------------------------------------------------- 1. estado

    def estado(self) -> dict:
        app = self._app()
        docs = self._documentos(app)
        activo = app.ActiveDocument.Name if docs else None
        return {
            "autocad": f"{app.Name} {app.Version}",
            "dibujos_abiertos": [
                {
                    "nombre": d.Name,
                    "ruta": d.FullName,
                    "es_copia_copiloto": es_copia(d.Name),
                    "cambios_sin_guardar": not bool(d.Saved),
                    "solo_lectura": bool(d.ReadOnly),
                    "activo": d.Name == activo,
                }
                for d in docs
            ],
            "regla": "Leer: cualquier dibujo. Escribir: solo en una copia «_COPILOTO_», con permiso del usuario.",
        }

    # ----------------------------------------------------- 2. listar capas

    def _conteo_por_capa(self, doc) -> dict[str, dict[str, int]]:
        conteo: dict[str, dict[str, int]] = {}
        for espacio, ent in self._espacios(doc):
            if ent.ObjectName == "AcDbViewport":
                continue
            capa = ent.Layer
            porc = conteo.setdefault(capa.upper(), {"Modelo": 0, "Presentaciones": 0})
            porc["Modelo" if espacio == "Modelo" else "Presentaciones"] += 1
        return conteo

    def listar_capas(self, documento: str | None = None) -> dict:
        doc = self._doc(documento)
        conteo = self._conteo_por_capa(doc)
        capas = []
        for capa in _items(doc.Layers):
            c = conteo.get(capa.Name.upper(), {"Modelo": 0, "Presentaciones": 0})
            capas.append({
                "capa": capa.Name,
                "color": capa.Color,
                "encendida": bool(capa.LayerOn),
                "congelada": bool(capa.Freeze),
                "bloqueada": bool(capa.Lock),
                "objetos_modelo": c["Modelo"],
                "objetos_presentaciones": c["Presentaciones"],
            })
        return {
            "dibujo": doc.Name,
            "capas": capas,
            "total_capas": len(capas),
            "como_comprobar": "En AutoCAD: LAYER para la lista; QSELECT (Propiedad Capa) en Modelo y en cada presentación para los conteos.",
        }

    # ---------------------------------------------------- 3. auditar capas

    def auditar_capas(self, documento: str | None = None,
                      estandar: str = "plantillas/estandar-capas-dma.csv") -> dict:
        doc = self._doc(documento)
        regla = cargar_estandar(ruta_dentro(estandar, self.carpeta))
        conteo = self._conteo_por_capa(doc)
        en_capa_0: dict[str, dict[str, int]] = {}
        for espacio, ent in self._espacios(doc):
            if ent.ObjectName == "AcDbViewport" or ent.Layer != "0":
                continue
            clave = "Modelo" if espacio == "Modelo" else f"Presentación {espacio}"
            porc = en_capa_0.setdefault(clave, {})
            tipo = _tipo(ent)
            porc[tipo] = porc.get(tipo, 0) + 1

        filas, fuera, vacias = [], [], []
        for capa in _items(doc.Layers):
            nombre = capa.Name
            c = conteo.get(nombre.upper(), {"Modelo": 0, "Presentaciones": 0})
            total = c["Modelo"] + c["Presentaciones"]
            sistema = regla.es_sistema(nombre)
            cumple = regla.cumple(nombre)
            obs = []
            if not cumple:
                fuera.append(nombre)
                obs.append("fuera del estándar")
            if total == 0 and not sistema:
                vacias.append(nombre)
                obs.append("vacía")
            filas.append([nombre, "sí" if sistema else "no", "sí" if cumple else "no", c["Modelo"], c["Presentaciones"], ", ".join(obs)])

        total_0 = sum(sum(v.values()) for v in en_capa_0.values())
        informe = escribir_csv(
            self._informe("auditoria-capas", doc.Name),
            ["capa", "sistema", "cumple_estandar", "objetos_modelo", "objetos_presentaciones", "observacion"],
            filas + [[], ["OBJETOS EN CAPA 0", "", "", "", "", str(total_0)]]
            + [[f"  {esp}", "", "", "", "", ", ".join(f"{t}: {n}" for t, n in sorted(d.items()))] for esp, d in sorted(en_capa_0.items())],
        )
        return {
            "dibujo": doc.Name,
            "estandar": estandar,
            "total_capas": len(filas),
            "fuera_del_estandar": sorted(fuera),
            "vacias": sorted(vacias),
            "objetos_en_capa_0": {"total": total_0, "detalle": en_capa_0},
            "informe_csv": str(informe),
            "cambios_en_el_dibujo": 0,
            "como_comprobar": [
                "Capas vacías: LAYISO o QSELECT con Capa = <nombre> en Modelo y en cada presentación: 0 objetos.",
                "Objetos en capa 0: QSELECT, Tipo de objeto «Múltiple», Propiedad Capa = 0, en Modelo (y en cada presentación).",
                "Fuera del estándar: compara la lista de LAYER con plantillas\\estandar-capas-dma.csv.",
            ],
        }

    # ---------------------------------------------------- 4. leer rótulos

    @staticmethod
    def _escalas(texto: str) -> list[float]:
        return [float(m.replace(",", ".")) for m in re.findall(r"1\s*[:/]\s*(\d+(?:[.,]\d+)?)", texto or "")]

    def leer_rotulos(self, documento: str | None = None, bloques: list[str] | None = None,
                     campos: list[str] | None = None, mm_por_unidad: float = 1000.0) -> dict:
        doc = self._doc(documento)
        campos = [c.upper() for c in (campos or CAMPOS_ROTULO)]
        nombres_bloque = {b.upper() for b in bloques} if bloques else None
        laminas, filas_csv = [], []
        vistos_numero: dict[str, list[str]] = {}
        for layout in _items(doc.Layouts):
            if layout.ModelType:
                continue
            rotulos, ventanas = [], []
            for ent in _items(layout.Block):
                if ent.ObjectName == "AcDbViewport":
                    ventanas.append(ent)
                elif ent.ObjectName == "AcDbBlockReference" and ent.HasAttributes:
                    nombre = (getattr(ent, "EffectiveName", None) or ent.Name).upper()
                    atributos = {a.TagString.upper(): (a.TextString or "").strip() for a in ent.GetAttributes()}
                    if nombres_bloque is not None:
                        if nombre not in nombres_bloque:
                            continue
                    elif len(set(atributos) & set(campos)) < 2:
                        continue
                    rotulos.append((nombre, atributos))
            # La primera ventana de una presentación es la de papel (la «general»).
            if len(ventanas) > 1:
                ventanas = ventanas[1:]
            escalas_vp = sorted({round(mm_por_unidad / v.CustomScale, 2) for v in ventanas if v.CustomScale})
            lamina = {"presentacion": layout.Name, "ventanas": len(ventanas),
                      "escalas_ventanas": [f"1:{e:g}" for e in escalas_vp], "observaciones": []}
            if not rotulos:
                lamina["observaciones"].append("sin rótulo")
                filas_csv.append([layout.Name, "", "", "", "sin rótulo"])
            if len(rotulos) > 1:
                lamina["observaciones"].append(f"{len(rotulos)} rótulos en la misma presentación")
            for nombre, atributos in rotulos[:1]:
                lamina["bloque"] = nombre
                lamina["atributos"] = atributos
                vacios = [c for c in campos if not atributos.get(c)]
                lamina["vacios"] = vacios
                for c in vacios:
                    lamina["observaciones"].append(f"{c} vacío" if c in atributos else f"{c} no existe en el bloque")
                numero = atributos.get("LAMINA", "")
                if numero:
                    vistos_numero.setdefault(numero.upper(), []).append(layout.Name)
                texto_escala = atributos.get("ESCALA", "")
                escalas_rotulo = self._escalas(texto_escala)
                lamina["escala_rotulo"] = texto_escala
                if texto_escala and not escalas_rotulo:
                    lamina["observaciones"].append(f"escala del rótulo «{texto_escala}» no numérica: revisar a mano")
                elif escalas_rotulo and escalas_vp:
                    distintas = [e for e in escalas_vp if all(abs(e - r) > 0.01 for r in escalas_rotulo)]
                    if distintas:
                        lamina["observaciones"].append(
                            f"escala del rótulo ({texto_escala}) distinta de la ventana ({', '.join(f'1:{e:g}' for e in distintas)})"
                        )
                for c in campos:
                    filas_csv.append([layout.Name, nombre, c, atributos.get(c, ""), "vacío" if c in vacios else ""])
                if lamina["observaciones"]:
                    filas_csv.append([layout.Name, nombre, "ESCALA_VENTANA", ", ".join(lamina["escalas_ventanas"]), "; ".join(lamina["observaciones"])])
            laminas.append(lamina)

        duplicados = {n: ps for n, ps in vistos_numero.items() if len(ps) > 1}
        for n, ps in duplicados.items():
            for lam in laminas:
                if lam["presentacion"] in ps:
                    lam["observaciones"].append(f"número de lámina {n} repetido en {', '.join(ps)}")
        informe = escribir_csv(self._informe("rotulos", doc.Name), ["presentacion", "bloque", "campo", "valor", "observacion"], filas_csv)
        return {
            "dibujo": doc.Name,
            "laminas": laminas,
            "atributos_vacios": sum(len(l.get("vacios", [])) for l in laminas),
            "escalas_que_no_coinciden": sum(1 for l in laminas for o in l["observaciones"] if o.startswith("escala del rótulo (")),
            "numeros_de_lamina_repetidos": duplicados,
            "informe_csv": str(informe),
            "supuesto": f"Ventanas en papel en mm y modelo en metros ({mm_por_unidad:g} mm por unidad). Si el dibujo está en otra unidad, repite con mm_por_unidad.",
            "como_comprobar": "Abre cada presentación: doble clic en el rótulo (EATTEDIT) para los atributos; selecciona la ventana y mira «Escala estándar» en Propiedades.",
            "cambios_en_el_dibujo": 0,
        }

    # -------------------------------------------------- 5. contar objetos

    def contar_objetos(self, documento: str | None = None, agrupar_por: str = "capa",
                       capas: list[str] | None = None, tipos: list[str] | None = None,
                       espacio: str = "modelo", guardar_csv: bool = False) -> dict:
        if agrupar_por not in ("capa", "tipo", "bloque", "capa_y_tipo"):
            raise ErrorCopiloto("agrupar_por debe ser capa, tipo, bloque o capa_y_tipo.")
        if espacio not in ("modelo", "todo"):
            raise ErrorCopiloto("espacio debe ser modelo o todo.")
        doc = self._doc(documento)
        tipos_u = {t.upper() for t in tipos} if tipos else None
        grupos: dict[str, int] = {}
        total = 0
        for _, ent in self._espacios(doc, incluir_presentaciones=espacio == "todo"):
            if ent.ObjectName == "AcDbViewport":
                continue
            tipo = _tipo(ent)
            if not _casa(ent.Layer, capas) or (tipos_u and tipo not in tipos_u):
                continue
            if agrupar_por == "capa":
                clave = ent.Layer
            elif agrupar_por == "tipo":
                clave = tipo
            elif agrupar_por == "bloque":
                if ent.ObjectName != "AcDbBlockReference":
                    continue
                clave = getattr(ent, "EffectiveName", None) or ent.Name
            else:
                clave = f"{ent.Layer} | {tipo}"
            grupos[clave] = grupos.get(clave, 0) + 1
            total += 1
        resultado = {
            "dibujo": doc.Name,
            "filtro": {"capas": capas, "tipos": tipos, "espacio": espacio},
            "grupos": dict(sorted(grupos.items())),
            "total": total,
            "como_comprobar": "QSELECT con el mismo filtro (Capa y/o Tipo de objeto) en el espacio indicado; el número de objetos seleccionados debe coincidir.",
        }
        if guardar_csv:
            resultado["informe_csv"] = str(escribir_csv(self._informe("conteo", doc.Name), [agrupar_por, "cantidad"],
                                                        [[k, v] for k, v in sorted(grupos.items())] + [["TOTAL", total]]))
        return resultado

    # ---------------------------------------------------- 6. medir líneas

    def medir_lineas(self, documento: str | None = None, capas: list[str] | None = None,
                     unidad_dibujo: str = "m", guardar_csv: bool = False) -> dict:
        if unidad_dibujo not in A_METROS:
            raise ErrorCopiloto("unidad_dibujo debe ser m, cm o mm.")
        capas = capas or ["E-VIGA-*"]
        doc = self._doc(documento)
        a_m = A_METROS[unidad_dibujo]
        por_capa: dict[str, dict] = {}
        for _, ent in self._espacios(doc, incluir_presentaciones=False):
            if ent.ObjectName not in LINEALES or not _casa(ent.Layer, capas):
                continue
            largo = ent.ArcLength if ent.ObjectName == "AcDbArc" else ent.Length
            d = por_capa.setdefault(ent.Layer, {"objetos": 0, "longitud_m": 0.0, "por_tipo": {}, "avisos": []})
            d["objetos"] += 1
            d["longitud_m"] += largo * a_m
            t = _tipo(ent)
            d["por_tipo"][t] = d["por_tipo"].get(t, 0) + 1
            if ent.ObjectName != "AcDbLine" and ent.ObjectName != "AcDbArc" and getattr(ent, "Closed", False):
                d["avisos"].append("hay polilíneas cerradas: ¿son vigas o son otra cosa?")
        for d in por_capa.values():
            d["longitud_m"] = round(d["longitud_m"], 3)
            d["avisos"] = sorted(set(d["avisos"]))
        resultado = {
            "dibujo": doc.Name,
            "capas_filtradas": capas,
            "unidad_dibujo": unidad_dibujo,
            "por_capa": dict(sorted(por_capa.items())),
            "total_m": round(sum(d["longitud_m"] for d in por_capa.values()), 3),
            "solo_espacio_modelo": True,
            "como_comprobar": "Selecciona los objetos de una capa (QSELECT) y suma sus longitudes en Propiedades (o con LIST); la diferencia debe ser ≤ 1 cm.",
        }
        if guardar_csv:
            resultado["informe_csv"] = str(escribir_csv(
                self._informe("longitudes", doc.Name), ["capa", "objetos", "longitud_m"],
                [[c, d["objetos"], f"{d['longitud_m']:.3f}"] for c, d in sorted(por_capa.items())] + [["TOTAL", "", f"{resultado['total_m']:.3f}"]]))
        return resultado

    # ------------------------------------------ 7 y 8. preparar planes

    def preparar_ejes_columnas(self, ejes_csv: str, columnas_csv: str, unidad_dibujo: str = "m") -> dict:
        plan = plan_ejes_columnas(ruta_dentro(ejes_csv, self.carpeta), ruta_dentro(columnas_csv, self.carpeta), unidad_dibujo)
        ruta = guardar_plan(plan, subcarpeta("planes", self.carpeta))
        return resumen_plan(plan, ruta)

    def preparar_cimentacion(self, ejes_csv: str, zapatas_csv: str, unidad_dibujo: str = "m",
                             incluir_ejes: bool = True) -> dict:
        plan = plan_cimentacion(ruta_dentro(ejes_csv, self.carpeta), ruta_dentro(zapatas_csv, self.carpeta),
                                unidad_dibujo, incluir_ejes=incluir_ejes)
        ruta = guardar_plan(plan, subcarpeta("planes", self.carpeta))
        return resumen_plan(plan, ruta)

    # ---------------------------------------------------- 9. guardar copia

    def guardar_copia(self, documento: str | None = None) -> dict:
        doc = self._doc(documento)
        if es_copia(doc.Name):
            return {"ya_es_copia": True, "dibujo": doc.Name, "ruta": doc.FullName,
                    "mensaje": "Este dibujo ya es una copia del Copiloto. Se puede trabajar en él."}
        if not doc.FullName:
            raise ErrorCopiloto("Este dibujo nunca se ha guardado. Pídele al usuario que lo guarde con un nombre y repite.")
        original = Path(doc.FullName)
        if original.suffix.lower() != ".dwg":
            raise ErrorCopiloto(f"«{original.name}» no es un DWG. Pídele al usuario que lo guarde como DWG y repite.")
        if not original.is_file():
            raise ErrorCopiloto(f"No encuentro el archivo original en disco: {original}.")
        hash_antes = sha256(original)
        tenia_cambios = not bool(doc.Saved)
        base = f"{original.stem}{MARCA_COPIA}{self._hoy().isoformat()}"
        destino = original.with_name(base + ".dwg")
        n = 2
        while destino.exists():
            destino = original.with_name(f"{base}_{n}.dwg")
            n += 1
        doc.SaveAs(str(destino))
        hash_despues = sha256(original)
        return {
            "original": str(original),
            "copia": str(destino),
            "sha256_original": hash_antes,
            "original_intacto": hash_antes == hash_despues,
            "dibujo_activo_ahora": doc.Name,
            "aviso": "El dibujo tenía cambios sin guardar: quedaron en la copia, no en el original." if tenia_cambios else None,
            "mensaje": "Desde ahora AutoCAD trabaja sobre la copia. El original no se modificó.",
        }

    # -------------------------------------------------------- 10. capas

    @staticmethod
    def _validar_capa(nombre: str) -> str:
        nombre = (nombre or "").strip()
        if not nombre or len(nombre) > 255 or set(nombre) & CARACTERES_PROHIBIDOS_CAPA:
            raise ErrorCopiloto(f"Nombre de capa no válido: «{nombre}».")
        return nombre

    def _asegurar_capas(self, doc, capas: list[dict]) -> tuple[list[str], list[str]]:
        existentes = {c.Name.upper() for c in _items(doc.Layers)}
        creadas, ya = [], []
        for c in capas:
            nombre = self._validar_capa(c.get("nombre", ""))
            if nombre.upper() in existentes:
                ya.append(nombre)
                continue
            capa = doc.Layers.Add(nombre)
            color = c.get("color")
            if isinstance(color, int) and 1 <= color <= 255:
                capa.Color = color
            existentes.add(nombre.upper())
            creadas.append(nombre)
        return creadas, ya

    def crear_capas(self, capas: list[dict], documento: str | None = None) -> dict:
        if not capas:
            raise ErrorCopiloto("No me pasaste capas.")
        doc = self._doc(documento, para_escribir=True)
        doc.StartUndoMark()
        try:
            creadas, ya = self._asegurar_capas(doc, capas)
        finally:
            doc.EndUndoMark()
        return {"dibujo": doc.Name, "creadas": creadas, "ya_existian_sin_cambios": ya,
                "como_comprobar": "Comando LAYER: las capas creadas aparecen en la lista."}

    # ----------------------------------------------------- 11. dibujar

    @staticmethod
    def _num(valor, campo: str, i: int) -> float:
        if isinstance(valor, bool) or not isinstance(valor, (int, float)) or not math.isfinite(valor):
            raise ErrorCopiloto(f"Elemento {i}: «{campo}» no es un número válido.")
        return float(valor)

    def _pt(self, valor, campo: str, i: int) -> tuple[float, float]:
        if not isinstance(valor, (list, tuple)) or len(valor) != 2:
            raise ErrorCopiloto(f"Elemento {i}: «{campo}» debe ser [x, y].")
        return self._num(valor[0], campo, i), self._num(valor[1], campo, i)

    def _validar_elementos(self, elementos: list[dict]) -> list[dict]:
        if not isinstance(elementos, list) or not elementos:
            raise ErrorCopiloto("No hay elementos que dibujar.")
        if len(elementos) > MAX_ELEMENTOS:
            raise ErrorCopiloto(f"Son {len(elementos)} elementos; el máximo por llamada es {MAX_ELEMENTOS}. Divide el plan.")
        validos = []
        for i, e in enumerate(elementos, start=1):
            if not isinstance(e, dict):
                raise ErrorCopiloto(f"Elemento {i}: formato no válido.")
            tipo = e.get("tipo")
            v = {"tipo": tipo, "capa": self._validar_capa(e.get("capa", ""))}
            if tipo == "linea":
                v["desde"], v["hasta"] = self._pt(e.get("desde"), "desde", i), self._pt(e.get("hasta"), "hasta", i)
            elif tipo == "circulo":
                v["centro"], v["radio"] = self._pt(e.get("centro"), "centro", i), self._num(e.get("radio"), "radio", i)
                if v["radio"] <= 0:
                    raise ErrorCopiloto(f"Elemento {i}: el radio debe ser mayor que 0.")
            elif tipo == "texto":
                texto = str(e.get("texto", "")).strip()
                if not texto or len(texto) > 256:
                    raise ErrorCopiloto(f"Elemento {i}: texto vacío o de más de 256 caracteres.")
                v.update(texto=texto, punto=self._pt(e.get("punto"), "punto", i), altura=self._num(e.get("altura"), "altura", i),
                         alineacion=e.get("alineacion", "izquierda"))
                if v["altura"] <= 0 or v["alineacion"] not in ("izquierda", "centro"):
                    raise ErrorCopiloto(f"Elemento {i}: altura o alineación no válidas.")
            elif tipo == "rectangulo":
                v.update(centro=self._pt(e.get("centro"), "centro", i), ancho=self._num(e.get("ancho"), "ancho", i),
                         alto=self._num(e.get("alto"), "alto", i))
                if v["ancho"] <= 0 or v["alto"] <= 0:
                    raise ErrorCopiloto(f"Elemento {i}: ancho y alto deben ser mayores que 0.")
            elif tipo == "polilinea":
                puntos = e.get("puntos")
                if not isinstance(puntos, list) or len(puntos) < 2:
                    raise ErrorCopiloto(f"Elemento {i}: una polilínea necesita al menos 2 puntos.")
                v["puntos"] = [self._pt(p, "puntos", i) for p in puntos]
                v["cerrada"] = bool(e.get("cerrada", False))
            else:
                raise ErrorCopiloto(f"Elemento {i}: tipo «{tipo}» no permitido (linea, polilinea, rectangulo, circulo, texto).")
            validos.append(v)
        return validos

    def _dibujar_uno(self, ms, e: dict):
        p = self._punto
        if e["tipo"] == "linea":
            ent = ms.AddLine(p(*e["desde"]), p(*e["hasta"]))
        elif e["tipo"] == "circulo":
            ent = ms.AddCircle(p(*e["centro"]), e["radio"])
        elif e["tipo"] == "texto":
            ent = ms.AddText(e["texto"], p(*e["punto"]), e["altura"])
            if e["alineacion"] == "centro":
                ent.Alignment = AC_ALINEACION_MEDIO_CENTRO
                ent.TextAlignmentPoint = p(*e["punto"])
        elif e["tipo"] == "rectangulo":
            (cx, cy), a, b = e["centro"], e["ancho"] / 2, e["alto"] / 2
            ent = ms.AddLightWeightPolyline(self._arreglo([cx - a, cy - b, cx + a, cy - b, cx + a, cy + b, cx - a, cy + b]))
            ent.Closed = True
        else:
            ent = ms.AddLightWeightPolyline(self._arreglo([c for pt in e["puntos"] for c in pt]))
            ent.Closed = e["cerrada"]
        ent.Layer = e["capa"]
        return ent

    def _cargar_plan(self, plan: str) -> dict:
        import json

        ruta = ruta_dentro(plan, self.carpeta)
        if not ruta.is_file():
            raise ErrorCopiloto(f"No encuentro el plan {ruta}.")
        try:
            return json.loads(ruta.read_text(encoding="utf-8"))
        except ValueError:
            raise ErrorCopiloto(f"El plan {ruta.name} no es un JSON válido.") from None

    def dibujar(self, documento: str | None = None, plan: str | None = None,
                elementos: list[dict] | None = None) -> dict:
        if bool(plan) == bool(elementos):
            raise ErrorCopiloto("Pásame `plan` (ruta de un plan preparado) o `elementos`, uno de los dos.")
        datos = self._cargar_plan(plan) if plan else {"capas": [], "elementos": elementos, "tablas": []}
        validos = self._validar_elementos(datos.get("elementos", []))
        tablas = [self._validar_tabla(t) for t in datos.get("tablas", [])]
        capas_plan = list(datos.get("capas", []))
        conocidas = {c.get("nombre", "").upper() for c in capas_plan}
        for e in validos + tablas:
            if e["capa"].upper() not in conocidas:
                capas_plan.append({"nombre": e["capa"]})
                conocidas.add(e["capa"].upper())

        doc = self._doc(documento, para_escribir=True)
        ms = doc.ModelSpace
        conteo: dict[str, dict[str, int]] = {}
        doc.StartUndoMark()
        try:
            creadas, _ = self._asegurar_capas(doc, capas_plan)
            for e in validos:
                self._dibujar_uno(ms, e)
                porc = conteo.setdefault(e["capa"], {})
                porc[e["tipo"]] = porc.get(e["tipo"], 0) + 1
            for t in tablas:
                self._dibujar_tabla(ms, t)
        finally:
            doc.EndUndoMark()
        return {
            "dibujo": doc.Name,
            "capas_creadas": creadas,
            "dibujado_por_capa": conteo,
            "elementos_total": len(validos),
            "tablas": [t["titulo"] for t in tablas],
            "esperado": datos.get("esperado"),
            "comprobar": datos.get("comprobar"),
            "deshacer": "En AutoCAD, U (o Ctrl+Z) una vez deshace todo este lote.",
            "guardado": "No se guardó. Revisa el dibujo y guarda la COPIA con Ctrl+S si está bien.",
        }

    # ------------------------------------------------------ 12. tablas

    def _validar_tabla(self, t: dict) -> dict:
        filas = t.get("filas")
        if not isinstance(filas, list) or not filas or not all(isinstance(f, list) and f for f in filas):
            raise ErrorCopiloto("La tabla necesita `filas`: una lista de filas, la primera con los encabezados.")
        columnas = max(len(f) for f in filas)
        if columnas > 30 or len(filas) > 500:
            raise ErrorCopiloto("Tabla demasiado grande (máximo 500 filas y 30 columnas).")
        anchos = t.get("anchos") or [1.5] * columnas
        if len(anchos) != columnas:
            raise ErrorCopiloto("`anchos` debe tener un valor por columna.")
        return {
            "titulo": str(t.get("titulo") or "CUADRO").strip()[:120],
            "filas": [[str(c) for c in f] + [""] * (columnas - len(f)) for f in filas],
            "punto": self._pt(t.get("punto", [0, 0]), "punto", 0),
            "capa": self._validar_capa(t.get("capa", "E-CUADROS")),
            "altura_texto": self._num(t.get("altura_texto", 0.2), "altura_texto", 0),
            "alto_fila": self._num(t.get("alto_fila", 0.5), "alto_fila", 0),
            "anchos": [self._num(a, "anchos", 0) for a in anchos],
        }

    def _dibujar_tabla(self, ms, t: dict):
        filas, ncol = t["filas"], len(t["anchos"])
        tabla = ms.AddTable(self._punto(*t["punto"]), len(filas) + 1, ncol, t["alto_fila"], t["anchos"][0])
        try:
            tabla.RegenerateTableSuppressed = True
        except Exception:  # noqa: BLE001 - propiedad opcional según versión
            pass
        for c, ancho in enumerate(t["anchos"]):
            tabla.SetColumnWidth(c, ancho)
        tabla.SetText(0, 0, t["titulo"])
        tabla.SetCellTextHeight(0, 0, t["altura_texto"])
        for r, fila in enumerate(filas, start=1):
            for c, valor in enumerate(fila):
                tabla.SetText(r, c, valor)
                tabla.SetCellTextHeight(r, c, t["altura_texto"])
        try:
            tabla.RegenerateTableSuppressed = False
        except Exception:  # noqa: BLE001
            pass
        tabla.Layer = t["capa"]
        return tabla

    def crear_tabla(self, filas: list[list], titulo: str, punto: list[float], documento: str | None = None,
                    capa: str = "E-CUADROS", altura_texto: float = 0.2, alto_fila: float = 0.5,
                    anchos: list[float] | None = None, guardar_csv: bool = True) -> dict:
        t = self._validar_tabla({"filas": filas, "titulo": titulo, "punto": punto, "capa": capa,
                                 "altura_texto": altura_texto, "alto_fila": alto_fila, "anchos": anchos})
        doc = self._doc(documento, para_escribir=True)
        doc.StartUndoMark()
        try:
            self._asegurar_capas(doc, [{"nombre": t["capa"]}])
            self._dibujar_tabla(doc.ModelSpace, t)
        finally:
            doc.EndUndoMark()
        resultado = {"dibujo": doc.Name, "titulo": t["titulo"], "filas": len(t["filas"]), "columnas": len(t["anchos"]),
                     "deshacer": "U (o Ctrl+Z) una vez en AutoCAD.", "guardado": "No se guardó: revisa y guarda la COPIA con Ctrl+S."}
        if guardar_csv:
            resultado["csv"] = str(escribir_csv(self._informe(nombre_seguro(t["titulo"]).lower(), doc.Name), t["filas"][0], t["filas"][1:]))
        return resultado
