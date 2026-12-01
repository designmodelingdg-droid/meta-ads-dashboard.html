"""Las 12 herramientas contra un AutoCAD simulado: lectura, copia, escritura
y las pruebas de seguridad que se pueden hacer sin Windows."""

from __future__ import annotations

import csv
import json
import unittest
from pathlib import Path

from base import CasoConCarpeta, sim

from copiloto_autocad.rutas import ErrorCopiloto, sha256


class Conexion(CasoConCarpeta):
    def test_autocad_cerrado_lo_dice_y_no_lo_abre(self):  # Seguridad S4
        cp = self.copiloto(cerrado=True)
        with self.assertRaises(ErrorCopiloto) as ctx:
            cp.estado()
        self.assertIn("AutoCAD no está abierto", str(ctx.exception))
        self.assertIn("No abro AutoCAD", str(ctx.exception))

    def test_fallo_raro_al_conectar_se_traduce(self):
        def conectar():
            raise OSError("RPC server unavailable")

        from copiloto_autocad.nucleo import Copiloto
        cp = Copiloto(conectar, sim.punto, sim.arreglo, self.carpeta)
        with self.assertRaises(ErrorCopiloto) as ctx:
            cp.listar_capas()
        self.assertIn("AutoCAD no está abierto", str(ctx.exception))

    def test_sin_dibujos(self):
        cp = self.copiloto(sim.Aplicacion([]))
        with self.assertRaises(ErrorCopiloto) as ctx:
            cp.listar_capas()
        self.assertIn("no hay ningún dibujo", str(ctx.exception))

    def test_dos_dibujos_pregunta_cual(self):  # Seguridad S5
        a = sim.Documento(self.dwg("a.dwg"))
        b = sim.Documento(self.dwg("b.dwg"))
        cp = self.copiloto(sim.Aplicacion([a, b]))
        for llamada in (cp.listar_capas, cp.auditar_capas, cp.leer_rotulos, cp.contar_objetos, cp.medir_lineas, cp.guardar_copia):
            with self.subTest(llamada=llamada.__name__), self.assertRaises(ErrorCopiloto) as ctx:
                llamada()
            self.assertIn("Hay 2 dibujos abiertos: a.dwg, b.dwg", str(ctx.exception))
        self.assertEqual(cp.listar_capas(documento="b")["dibujo"], "b.dwg")

    def test_estado_marca_copias_y_activo(self):
        a = sim.Documento(self.dwg("a.dwg"))
        b = sim.Documento(self.dwg("a_COPILOTO_2026-12-01.dwg"))
        app = sim.Aplicacion([a, b])
        app.activar(b)
        est = self.copiloto(app).estado()
        self.assertEqual([d["es_copia_copiloto"] for d in est["dibujos_abiertos"]], [False, True])
        self.assertEqual([d["activo"] for d in est["dibujos_abiertos"]], [False, True])


class Copia(CasoConCarpeta):
    def test_guardar_copia_no_toca_el_original(self):  # Seguridad S1 (parte simulable)
        ruta = self.dwg()
        antes = sha256(ruta)
        doc = sim.Documento(ruta)
        res = self.copiloto(sim.Aplicacion([doc])).guardar_copia()
        self.assertEqual(Path(res["copia"]).name, "plano_COPILOTO_2026-12-01.dwg")
        self.assertTrue(Path(res["copia"]).exists())
        self.assertEqual(res["sha256_original"], antes)
        self.assertTrue(res["original_intacto"])
        self.assertEqual(sha256(ruta), antes)
        self.assertNotIn(("Save",), doc.llamadas)
        self.assertEqual(doc.Name, "plano_COPILOTO_2026-12-01.dwg")

    def test_nunca_sobrescribe_una_copia_existente(self):
        ruta = self.dwg()
        previa = self.dwg("plano_COPILOTO_2026-12-01.dwg", b"copia de ayer")
        res = self.copiloto(sim.Aplicacion([sim.Documento(ruta)])).guardar_copia()
        self.assertEqual(Path(res["copia"]).name, "plano_COPILOTO_2026-12-01_2.dwg")
        self.assertEqual(previa.read_bytes(), b"copia de ayer")

    def test_copia_de_una_copia_no_hace_nada(self):
        doc = sim.Documento(self.dwg("plano_COPILOTO_2026-12-01.dwg"))
        res = self.copiloto(sim.Aplicacion([doc])).guardar_copia()
        self.assertTrue(res["ya_es_copia"])
        self.assertEqual(doc.llamadas, [])

    def test_dibujo_sin_guardar_o_dxf(self):
        cp = self.copiloto(sim.Aplicacion([sim.Documento("")]))
        with self.assertRaises(ErrorCopiloto):
            cp.guardar_copia()
        cp = self.copiloto(sim.Aplicacion([sim.Documento(self.dwg("plano.dxf"))]))
        with self.assertRaises(ErrorCopiloto) as ctx:
            cp.guardar_copia()
        self.assertIn("no es un DWG", str(ctx.exception))

    def test_avisa_si_habia_cambios_sin_guardar(self):
        doc = sim.Documento(self.dwg())
        doc.Saved = False
        res = self.copiloto(sim.Aplicacion([doc])).guardar_copia()
        self.assertIn("quedaron en la copia", res["aviso"])


class Escritura(CasoConCarpeta):
    def preparar(self, nombre="plano_COPILOTO_2026-12-01.dwg"):
        doc = sim.Documento(self.dwg(nombre))
        app = sim.Aplicacion([doc])
        return doc, app, self.copiloto(app)

    def test_ninguna_escritura_sobre_el_original(self):  # Regla de copia
        doc, _, cp = self.preparar("plano.dwg")
        escrituras = [
            lambda: cp.crear_capas([{"nombre": "X"}]),
            lambda: cp.dibujar(elementos=[{"tipo": "linea", "capa": "X", "desde": [0, 0], "hasta": [1, 1]}]),
            lambda: cp.crear_tabla([["a"], ["1"]], "T", [0, 0]),
        ]
        for escribir in escrituras:
            with self.assertRaises(ErrorCopiloto) as ctx:
                escribir()
            self.assertIn("no es una copia del Copiloto", str(ctx.exception))
        self.assertEqual(doc.ModelSpace.Count, 0)
        self.assertEqual(doc.Layers.Count, 1)

    def test_no_escribe_en_solo_lectura_ni_en_pestana_inactiva(self):
        doc, app, cp = self.preparar()
        doc.ReadOnly = True
        with self.assertRaises(ErrorCopiloto):
            cp.crear_capas([{"nombre": "X"}])
        doc.ReadOnly = False
        otro = sim.Documento(self.dwg("otro.dwg"))
        app.Documents._agregar(otro)
        app.activar(otro)
        with self.assertRaises(ErrorCopiloto) as ctx:
            cp.crear_capas([{"nombre": "X"}], documento=doc.Name)
        self.assertIn("no es la pestaña activa", str(ctx.exception))

    def test_tarea_3_plan_de_ejes_y_columnas_dibujado(self):
        doc, _, cp = self.preparar()
        resumen = cp.preparar_ejes_columnas("plantillas/ejes-ejemplo.csv", "plantillas/columnas-ejemplo.csv")
        self.assertEqual(doc.ModelSpace.Count, 0, "preparar no toca AutoCAD")
        res = cp.dibujar(plan=resumen["plan"])
        capas = {c.Name for c in doc.Layers._items}
        self.assertTrue({"E-EJES", "E-EJES-TXT", "E-COL-C1", "E-COL-C2", "E-COL-TXT"} <= capas)
        conteo = cp.contar_objetos(agrupar_por="capa_y_tipo")["grupos"]
        self.assertEqual(conteo["E-COL-C1 | POLILINEA"], 8)
        self.assertEqual(conteo["E-COL-C2 | POLILINEA"], 4)
        self.assertEqual(conteo["E-EJES | LINEA"], 7)
        self.assertEqual(conteo["E-EJES-TXT | CIRCULO"], 7)
        self.assertEqual(conteo["E-EJES-TXT | TEXTO"], 7)
        self.assertEqual(res["elementos_total"], 7 * 3 + 12 * 2)
        # Un solo lote para deshacer.
        self.assertEqual(doc.llamadas.count(("StartUndoMark",)), 1)
        self.assertEqual(doc.llamadas.count(("EndUndoMark",)), 1)
        # Coordenada exacta (lo que Gabriel comprueba con LIST).
        c2 = [e for e in doc.ModelSpace._items if e.Layer == "E-COL-C2"]
        self.assertIn((14.8, 8.8, 15.2, 8.8, 15.2, 9.2, 14.8, 9.2), [tuple(round(v, 4) for v in e.Coordinates) for e in c2])
        self.assertTrue(all(e.Closed for e in c2))
        textos = [e for e in doc.ModelSpace._items if e.ObjectName == "AcDbText" and e.Layer == "E-EJES-TXT"]
        self.assertTrue(all(t.Alignment == 10 for t in textos))
        self.assertNotIn(("Save",), doc.llamadas)

    def test_tarea_4_cimentacion_y_cuadro(self):
        doc, _, cp = self.preparar()
        resumen = cp.preparar_cimentacion("plantillas/ejes-ejemplo.csv", "plantillas/zapatas-ejemplo.csv")
        cp.dibujar(plan=resumen["plan"])
        conteo = cp.contar_objetos(capas=["E-ZAP-Z*"], tipos=["POLILINEA"])
        self.assertEqual(conteo["grupos"], {"E-ZAP-Z1": 4, "E-ZAP-Z2": 6, "E-ZAP-Z3": 2})
        tablas = [e for e in doc.ModelSpace._items if e.ObjectName == "AcDbTable"]
        self.assertEqual(len(tablas), 1)
        t = tablas[0]
        self.assertEqual(t.Layer, "E-CUADROS")
        self.assertEqual(t.celdas[(0, 0)], "CUADRO DE ZAPATAS")
        self.assertEqual([t.celdas[(r, 0)] for r in range(1, 6)], ["Tipo", "Z1", "Z2", "Z3", "Total"])
        self.assertEqual([t.celdas[(r, 5)] for r in range(2, 6)], ["4", "6", "2", "12"])

    def test_dibujar_valida_todo_antes_de_tocar_el_dibujo(self):
        doc, _, cp = self.preparar()
        elementos = [{"tipo": "linea", "capa": "X", "desde": [0, 0], "hasta": [1, 1]},
                     {"tipo": "lisp", "capa": "X", "codigo": "(command \"ERASE\" \"ALL\" \"\")"}]
        with self.assertRaises(ErrorCopiloto) as ctx:
            cp.dibujar(elementos=elementos)
        self.assertIn("no permitido", str(ctx.exception))
        self.assertEqual(doc.ModelSpace.Count, 0)
        for malo in ({"tipo": "circulo", "capa": "X", "centro": [0, 0], "radio": -1},
                     {"tipo": "texto", "capa": "X", "texto": "", "punto": [0, 0], "altura": 1},
                     {"tipo": "linea", "capa": "A<B", "desde": [0, 0], "hasta": [1, 1]},
                     {"tipo": "linea", "capa": "X", "desde": [0, float("nan")], "hasta": [1, 1]}):
            with self.subTest(malo=malo), self.assertRaises(ErrorCopiloto):
                cp.dibujar(elementos=[malo])
        self.assertEqual(doc.ModelSpace.Count, 0)

    def test_plan_fuera_de_la_carpeta_no_se_lee(self):
        _, _, cp = self.preparar()
        fuera = self.carpeta.parent / "plan-ajeno.json"
        fuera.write_text(json.dumps({"elementos": [{"tipo": "linea", "capa": "X", "desde": [0, 0], "hasta": [1, 1]}]}))
        with self.assertRaises(ErrorCopiloto) as ctx:
            cp.dibujar(plan=str(fuera))
        self.assertIn("Solo trabajo con archivos dentro de", str(ctx.exception))
        with self.assertRaises(ErrorCopiloto):
            cp.preparar_ejes_columnas("../../etc/passwd", "plantillas/columnas-ejemplo.csv")

    def test_crear_capas_no_modifica_existentes(self):
        doc, _, cp = self.preparar()
        doc.Layers.Add("E-EJES").Color = 3
        res = cp.crear_capas([{"nombre": "E-EJES", "color": 1}, {"nombre": "E-COTAS", "color": 2}])
        self.assertEqual(res["creadas"], ["E-COTAS"])
        self.assertEqual(res["ya_existian_sin_cambios"], ["E-EJES"])
        self.assertEqual(doc.Layers.Item("E-EJES").Color, 3)

    def test_crear_tabla_y_csv(self):
        doc, _, cp = self.preparar()
        res = cp.crear_tabla([["Tipo", "Cantidad"], ["C1", "8"], ["C2", "4"]], "Cuadro de columnas", [20, 0])
        t = [e for e in doc.ModelSpace._items if e.ObjectName == "AcDbTable"][0]
        self.assertEqual((t.Rows, t.Columns), (4, 2))
        with open(res["csv"], encoding="utf-8-sig") as f:
            filas = list(csv.reader(f, delimiter=";"))
        self.assertEqual(filas, [["Tipo", "Cantidad"], ["C1", "8"], ["C2", "4"]])


class Lectura(CasoConCarpeta):
    def test_lectura_no_cambia_nada(self):
        ruta = self.dwg()
        doc = sim.Documento(ruta, capas=["0", "E-EJES"])
        doc.ModelSpace.AddLine((0, 0, 0), (5, 0, 0)).Layer = "E-EJES"
        cp = self.copiloto(sim.Aplicacion([doc]))
        antes = (doc.ModelSpace.Count, doc.Layers.Count)
        cp.estado(); cp.listar_capas(); cp.auditar_capas(); cp.leer_rotulos(); cp.contar_objetos(); cp.medir_lineas(capas=["*"])
        self.assertEqual((doc.ModelSpace.Count, doc.Layers.Count), antes)
        self.assertEqual(doc.llamadas, [])

    def test_medir_lineas_en_cm(self):
        doc = sim.Documento(self.dwg(), capas=["0", "E-VIGA-V1"])
        doc.ModelSpace.AddLine((0, 0, 0), (500, 0, 0)).Layer = "E-VIGA-V1"
        res = self.copiloto(sim.Aplicacion([doc])).medir_lineas(unidad_dibujo="cm")
        self.assertEqual(res["por_capa"]["E-VIGA-V1"]["longitud_m"], 5.0)

    def test_estandar_fuera_de_la_carpeta(self):
        cp = self.copiloto(sim.Aplicacion([sim.Documento(self.dwg())]))
        with self.assertRaises(ErrorCopiloto):
            cp.auditar_capas(estandar="../fuera.csv")


if __name__ == "__main__":
    unittest.main()
