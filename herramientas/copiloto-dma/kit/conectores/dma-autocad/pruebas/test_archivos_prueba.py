"""Tareas 1, 2 y 5 sobre el archivo de prueba real (prueba-autocad.dxf) leído
con ezdxf y expuesto como si fuera AutoCAD. Comprueba que la respuesta
guardada aparte (respuestas/respuestas-autocad.json) es la que da el
conector. Si estas pruebas pasan aquí y fallan en el PC de Gabriel, el
problema está en la capa COM, no en la lógica."""

from __future__ import annotations

import json
import unittest

from base import KIT, CasoConCarpeta, sim

try:
    import ezdxf  # noqa: F401
    HAY_EZDXF = True
except ImportError:
    HAY_EZDXF = False

PRUEBA = KIT / "prueba"
RESPUESTA = json.loads((PRUEBA / "respuestas" / "respuestas-autocad.json").read_text(encoding="utf-8"))


@unittest.skipUnless(HAY_EZDXF, "ezdxf==1.4.2 no instalado (pip install -r requirements-pruebas.txt)")
class ArchivoDePrueba(CasoConCarpeta):
    def setUp(self):
        super().setUp()
        self.doc = sim.documento_desde_dxf(PRUEBA / "prueba-autocad.dxf", self.dwg("prueba-autocad.dwg"))
        self.cp = self.copiloto(sim.Aplicacion([self.doc]))

    def test_tarea_1_auditoria_de_capas(self):
        r = self.cp.auditar_capas()
        esperado = RESPUESTA["tarea_1_auditoria_capas"]
        self.assertEqual(r["total_capas"], esperado["capas_total_incluidas_0_y_Defpoints"])
        self.assertEqual(r["fuera_del_estandar"], esperado["fuera_del_estandar"])
        self.assertEqual(sorted(r["vacias"]), esperado["vacias"])
        self.assertEqual(r["objetos_en_capa_0"]["total"], 12)
        self.assertEqual(r["objetos_en_capa_0"]["detalle"], {"Modelo": {"LINEA": 6, "CIRCULO": 4, "TEXTO": 2}})
        self.assertTrue((self.carpeta / "informes").exists())

    def test_tarea_2_rotulos(self):
        r = self.cp.leer_rotulos()
        esperado = RESPUESTA["tarea_2_rotulos"]
        laminas = {l["presentacion"]: l for l in r["laminas"]}
        self.assertEqual(sorted(laminas), esperado["presentaciones"])
        self.assertEqual({k: v["vacios"] for k, v in laminas.items()}, esperado["atributos_vacios"])
        self.assertEqual(r["atributos_vacios"], 2)
        self.assertEqual(r["escalas_que_no_coinciden"], 1)
        self.assertEqual(laminas["E-02"]["escalas_ventanas"], ["1:100"])
        self.assertEqual(laminas["E-01"]["escalas_ventanas"], ["1:50"])
        self.assertTrue(any("distinta de la ventana" in o for o in laminas["E-02"]["observaciones"]))
        self.assertFalse(any("distinta" in o for o in laminas["E-01"]["observaciones"]))
        self.assertEqual(r["numeros_de_lamina_repetidos"], {})

    def test_tarea_5_cantidades(self):
        esperado = RESPUESTA["tarea_5_cantidades"]
        col = self.cp.contar_objetos(capas=["E-COL-*"], tipos=["POLILINEA"])
        self.assertEqual(col["grupos"], esperado["columnas_por_capa"])
        viejas = self.cp.contar_objetos(capas=["COLUMNAS-VIEJAS"])
        self.assertEqual(viejas["grupos"], esperado["columnas_fuera_de_capa"])
        vigas = self.cp.medir_lineas()
        for capa, datos in esperado["vigas"].items():
            self.assertEqual(vigas["por_capa"][capa]["objetos"], datos["objetos"])
            self.assertAlmostEqual(vigas["por_capa"][capa]["longitud_m"], datos["longitud_m"], delta=esperado["tolerancia_longitud_m"])

    def test_la_auditoria_no_cambia_el_dibujo(self):
        antes = self.doc.ModelSpace.Count
        self.cp.auditar_capas(); self.cp.leer_rotulos(); self.cp.contar_objetos(); self.cp.medir_lineas()
        self.assertEqual(self.doc.ModelSpace.Count, antes)
        self.assertEqual(self.doc.llamadas, [])


if __name__ == "__main__":
    unittest.main()
