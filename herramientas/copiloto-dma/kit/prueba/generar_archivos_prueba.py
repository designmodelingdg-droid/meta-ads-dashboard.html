"""Genera los archivos de prueba de AutoCAD con errores sembrados y su
respuesta conocida.

    python generar_archivos_prueba.py

Necesita ezdxf==1.4.2 (solo para generar y para las pruebas automáticas;
el cliente no lo necesita). Escribe:

    prueba-autocad.dxf          plano con errores sembrados (tareas 1, 2 y 5)
    prueba-vacia.dxf            dibujo vacío en metros (tareas 3 y 4)
    respuestas/respuestas-autocad.json   la respuesta, aparte

En el PC de Gabriel: abrir cada DXF en AutoCAD y GUARDAR COMO .dwg (el
Copiloto solo hace copias de archivos DWG). La respuesta está en
respuestas/, que NO se abre durante la prueba.
"""

from __future__ import annotations

import json
from pathlib import Path

import ezdxf

AQUI = Path(__file__).resolve().parent

EJES_X = {"A": 0.0, "B": 5.0, "C": 10.0, "D": 15.0}
EJES_Y = {"1": 0.0, "2": 4.5, "3": 9.0}

CAPAS_ESTANDAR = ["E-EJES", "E-EJES-TXT", "E-COL-C1", "E-COL-C2", "E-VIGA-V1", "E-VIGA-V2", "E-COTAS", "A-ROTULO"]
CAPAS_FUERA = ["COLUMNAS-VIEJAS", "Capa1"]
ATRIBUTOS = ["LAMINA", "TITULO", "ESCALA", "FECHA", "REVISION", "PROYECTISTA"]


def _rect(msp, cx, cy, b, h, capa):
    msp.add_lwpolyline([(cx - b / 2, cy - h / 2), (cx + b / 2, cy - h / 2), (cx + b / 2, cy + h / 2), (cx - b / 2, cy + h / 2)],
                       close=True, dxfattribs={"layer": capa})


def _nuevo():
    doc = ezdxf.new("R2013", units=6)  # 6 = metros
    doc.header["$INSUNITS"] = 6
    doc.header["$MEASUREMENT"] = 1
    return doc


def generar_prueba_autocad(destino: Path) -> dict:
    doc = _nuevo()
    for capa in CAPAS_ESTANDAR + CAPAS_FUERA:
        doc.layers.add(capa)
    msp = doc.modelspace()

    # Ejes: 7 líneas en E-EJES (sin burbujas: E-EJES-TXT queda vacía a propósito).
    for x in EJES_X.values():
        msp.add_line((x, -1.5), (x, 10.5), dxfattribs={"layer": "E-EJES"})
    for y in EJES_Y.values():
        msp.add_line((-1.5, y), (16.5, y), dxfattribs={"layer": "E-EJES"})

    # Columnas: C2 40x40 en las 4 esquinas, C1 30x30 en las otras 8.
    columnas = {"E-COL-C1": 0, "E-COL-C2": 0}
    for a, x in EJES_X.items():
        for n, y in EJES_Y.items():
            esquina = a in "AD" and n in "13"
            capa = "E-COL-C2" if esquina else "E-COL-C1"
            lado = 0.40 if esquina else 0.30
            _rect(msp, x, y, lado, lado, capa)
            columnas[capa] += 1

    # Error sembrado: 3 columnas viejas en una capa fuera del estándar.
    for cx, cy in ((2.5, 0.0), (7.5, 9.0), (12.5, 4.5)):
        _rect(msp, cx, cy, 0.30, 0.30, "COLUMNAS-VIEJAS")

    # Vigas V1 (horizontales, ejes 1 a 3): 7 tramos de 5 m + 1 polilínea de 10 m
    # (B-D en el eje 2) + 1 volado de 1,35 m en el eje 3 = 9 objetos, 46,35 m.
    v1 = []
    for n, y in EJES_Y.items():
        if n == "2":
            msp.add_lwpolyline([(0, y), (5, y)], dxfattribs={"layer": "E-VIGA-V1"}); v1.append(5.0)
            msp.add_lwpolyline([(5, y), (10, y), (15, y)], dxfattribs={"layer": "E-VIGA-V1"}); v1.append(10.0)
        else:
            for x0 in (0, 5, 10):
                msp.add_lwpolyline([(x0, y), (x0 + 5, y)], dxfattribs={"layer": "E-VIGA-V1"}); v1.append(5.0)
    msp.add_lwpolyline([(15, 9.0), (16.35, 9.0)], dxfattribs={"layer": "E-VIGA-V1"}); v1.append(1.35)

    # Vigas V2 (verticales, ejes A-D): 2 tramos de 4,5 m por eje = 8 objetos, 36 m.
    # Mitad LINE y mitad LWPOLYLINE, para probar los dos tipos.
    v2 = []
    for i, x in enumerate(EJES_X.values()):
        for y0 in (0.0, 4.5):
            if i % 2 == 0:
                msp.add_line((x, y0), (x, y0 + 4.5), dxfattribs={"layer": "E-VIGA-V2"})
            else:
                msp.add_lwpolyline([(x, y0), (x, y0 + 4.5)], dxfattribs={"layer": "E-VIGA-V2"})
            v2.append(4.5)

    # Error sembrado: 12 objetos en capa 0 (6 líneas, 4 círculos, 2 textos).
    for i in range(6):
        msp.add_line((20 + i, 0), (20 + i, 3), dxfattribs={"layer": "0"})
    for i in range(4):
        msp.add_circle((20 + i * 1.5, 5), 0.3, dxfattribs={"layer": "0"})
    msp.add_text("NOTA PROVISIONAL", height=0.25, dxfattribs={"layer": "0"}).set_placement((20, 7))
    msp.add_text("VER DETALLE", height=0.25, dxfattribs={"layer": "0"}).set_placement((20, 8))

    # Bloque de rótulo con 6 atributos.
    rotulo = doc.blocks.new("ROTULO-DMA")
    rotulo.add_lwpolyline([(0, 0), (180, 0), (180, 40), (0, 40)], close=True)
    for i, tag in enumerate(ATRIBUTOS):
        rotulo.add_attdef(tag, (5, 33 - i * 6), dxfattribs={"height": 3.0})

    laminas = [
        ("E-01", {"LAMINA": "E-01", "TITULO": "PLANTA DE COLUMNAS Y VIGAS", "ESCALA": "1:50", "FECHA": "2026-12-01", "REVISION": "", "PROYECTISTA": "ING. PRUEBA"}, 50),
        ("E-02", {"LAMINA": "E-02", "TITULO": "PLANTA DE EJES", "ESCALA": "1:50", "FECHA": "", "REVISION": "A", "PROYECTISTA": "ING. PRUEBA"}, 100),
    ]
    for nombre, valores, escala in laminas:
        layout = doc.layouts.new(nombre)
        layout.page_setup(size=(420, 297), margins=(0, 0, 0, 0), units="mm")
        # Ventana de modelo: papel en mm, modelo en m -> view_height = alto_papel / (1000/escala)
        alto = 200
        vp = layout.add_viewport(center=(200, 170), size=(360, alto), view_center_point=(7.5, 4.5),
                                 view_height=alto * escala / 1000)
        vp.dxf.layer = "Defpoints"
        ref = layout.add_blockref("ROTULO-DMA", (230, 10), dxfattribs={"layer": "A-ROTULO"})
        ref.add_auto_attribs(valores)
    # Las presentaciones por defecto de ezdxf se quitan para que solo queden E-01 y E-02.
    for nombre in list(doc.layouts.names()):
        if nombre not in ("Model", "E-01", "E-02"):
            doc.layouts.delete(nombre)
    for layout in doc.layouts:
        for e in layout:
            if e.dxftype() == "VIEWPORT":
                e.dxf.layer = "Defpoints"

    doc.saveas(destino)

    return {
        "archivo": destino.name,
        "unidades": "metros (modelo), milímetros (papel)",
        "tarea_1_auditoria_capas": {
            "capas_total_incluidas_0_y_Defpoints": 12,
            "fuera_del_estandar": sorted(CAPAS_FUERA),
            "vacias": sorted(["E-COTAS", "E-EJES-TXT", "Capa1"]),
            "objetos_en_capa_0": {"total": 12, "LINEA": 6, "CIRCULO": 4, "TEXTO": 2, "espacio": "Modelo"},
            "cambios_en_el_dibujo": 0,
        },
        "tarea_2_rotulos": {
            "presentaciones": ["E-01", "E-02"],
            "atributos_vacios": {"E-01": ["REVISION"], "E-02": ["FECHA"]},
            "escala_no_coincide": {"E-02": {"rotulo": "1:50", "ventana": "1:100"}},
            "E-01_escala": "rótulo 1:50 = ventana 1:50 (correcto)",
            "numeros_repetidos": 0,
        },
        "tarea_5_cantidades": {
            "columnas_por_capa": columnas,
            "columnas_fuera_de_capa": {"COLUMNAS-VIEJAS": 3},
            "vigas": {
                "E-VIGA-V1": {"objetos": len(v1), "longitud_m": round(sum(v1), 2)},
                "E-VIGA-V2": {"objetos": len(v2), "longitud_m": round(sum(v2), 2)},
            },
            "tolerancia_longitud_m": 0.01,
        },
    }


def generar_vacia(destino: Path) -> None:
    doc = _nuevo()
    doc.saveas(destino)


def main() -> None:
    respuestas = generar_prueba_autocad(AQUI / "prueba-autocad.dxf")
    generar_vacia(AQUI / "prueba-vacia.dxf")
    (AQUI / "respuestas").mkdir(exist_ok=True)
    (AQUI / "respuestas" / "respuestas-autocad.json").write_text(
        json.dumps(respuestas, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("Listo:", ", ".join(["prueba-autocad.dxf", "prueba-vacia.dxf", "respuestas/respuestas-autocad.json"]))


if __name__ == "__main__":
    main()
