"""Tareas 3 y 4: de la tabla del ingeniero al plan de dibujo (sin AutoCAD)."""

from __future__ import annotations

import unittest

from base import KIT, CasoConCarpeta

from copiloto_autocad.planes import plan_cimentacion, plan_ejes_columnas
from copiloto_autocad.rutas import ErrorCopiloto

PLANTILLAS = KIT / "plantillas"


class PlanEjesColumnas(unittest.TestCase):
    def test_ejemplo_da_7_ejes_y_12_columnas_de_2_tipos(self):
        plan = plan_ejes_columnas(PLANTILLAS / "ejes-ejemplo.csv", PLANTILLAS / "columnas-ejemplo.csv")
        esp = plan["esperado"]
        self.assertEqual(esp["ejes"], 7)
        self.assertEqual(esp["burbujas"], 7)
        self.assertEqual(esp["columnas_total"], 12)
        self.assertEqual(esp["columnas_por_tipo"], {"C1": 8, "C2": 4})
        rects = [e for e in plan["elementos"] if e["tipo"] == "rectangulo"]
        self.assertEqual(len(rects), 12)
        self.assertEqual({e["capa"] for e in rects}, {"E-COL-C1", "E-COL-C2"})
        circulos = [e for e in plan["elementos"] if e["tipo"] == "circulo"]
        self.assertEqual(len(circulos), 7)
        lineas = [e for e in plan["elementos"] if e["tipo"] == "linea"]
        self.assertEqual(len(lineas), 7)
        self.assertTrue(all(e["capa"] == "E-EJES" for e in lineas))

    def test_coordenadas_exactas_de_una_columna(self):
        plan = plan_ejes_columnas(PLANTILLAS / "ejes-ejemplo.csv", PLANTILLAS / "columnas-ejemplo.csv")
        d3 = [c for c in plan["comprobar"] if "C-D3" in c["que"]][0]
        self.assertEqual(d3["centro"], [15.0, 9.0])
        self.assertEqual((d3["ancho"], d3["alto"]), (0.4, 0.4))
        self.assertEqual(len(plan["comprobar"]), 3)

    def test_unidad_mm_escala_todo(self):
        plan = plan_ejes_columnas(PLANTILLAS / "ejes-ejemplo.csv", PLANTILLAS / "columnas-ejemplo.csv", unidad="mm")
        d3 = [c for c in plan["comprobar"] if "C-D3" in c["que"]][0]
        self.assertEqual(d3["centro"], [15000.0, 9000.0])
        self.assertEqual(d3["ancho"], 400.0)


class PlanCimentacion(unittest.TestCase):
    def test_ejemplo_da_12_zapatas_de_3_tipos_y_cuadro_igual(self):
        plan = plan_cimentacion(PLANTILLAS / "ejes-ejemplo.csv", PLANTILLAS / "zapatas-ejemplo.csv")
        self.assertEqual(plan["esperado"]["zapatas_total"], 12)
        self.assertEqual(plan["esperado"]["zapatas_por_tipo"], {"Z1": 4, "Z2": 6, "Z3": 2})
        cuadro = plan["tablas"][0]["filas"]
        self.assertEqual(cuadro[0], ["Tipo", "B (m)", "L (m)", "h (m)", "Armado", "Cantidad"])
        self.assertEqual([f[0] for f in cuadro[1:]], ["Z1", "Z2", "Z3", "Total"])
        self.assertEqual([f[5] for f in cuadro[1:]], ["4", "6", "2", "12"])
        self.assertEqual(cuadro[3][1:4], ["1.80", "1.80", "0.50"])
        rects = [e for e in plan["elementos"] if e["tipo"] == "rectangulo"]
        self.assertEqual(len(rects), 12)
        self.assertEqual(sum(1 for e in rects if e["capa"] == "E-ZAP-Z2"), 6)
        # Las medidas dibujadas son las de la tabla, sin redondeos ni «mejoras».
        z3 = [e for e in rects if e["capa"] == "E-ZAP-Z3"][0]
        self.assertEqual((z3["ancho"], z3["alto"]), (1.8, 1.8))


class Validaciones(CasoConCarpeta):
    def escribir(self, nombre, texto, codificacion="utf-8"):
        ruta = self.carpeta / nombre
        ruta.write_text(texto, encoding=codificacion)
        return ruta

    def test_falta_una_medida_no_se_inventa(self):
        z = self.escribir("z.csv", "id;eje_vertical;eje_horizontal;tipo;b_m;l_m;h_m\nZ-A1;A;1;Z1;;1.2;0.4\n")
        with self.assertRaises(ErrorCopiloto) as ctx:
            plan_cimentacion(PLANTILLAS / "ejes-ejemplo.csv", z)
        self.assertIn("No invento medidas", str(ctx.exception))

    def test_mismo_tipo_con_dos_medidas_se_detiene(self):
        z = self.escribir("z.csv", "id;eje_vertical;eje_horizontal;tipo;b_m;l_m;h_m\nZ-A1;A;1;Z1;1.2;1.2;0.4\nZ-A2;A;2;Z1;1.3;1.2;0.4\n")
        with self.assertRaises(ErrorCopiloto) as ctx:
            plan_cimentacion(PLANTILLAS / "ejes-ejemplo.csv", z)
        self.assertIn("No elijo cuál vale", str(ctx.exception))

    def test_archivos_de_error_de_la_prueba_se_rechazan(self):
        for nombre in ("zapatas-con-error.csv", "zapatas-sin-medida.csv"):
            with self.subTest(nombre=nombre), self.assertRaises(ErrorCopiloto):
                plan_cimentacion(PLANTILLAS / "ejes-ejemplo.csv", KIT / "prueba" / nombre)

    def test_eje_que_no_existe(self):
        c = self.escribir("c.csv", "id;eje_vertical;eje_horizontal;tipo;b_cm;h_cm\nX;E;1;C1;30;30\n")
        with self.assertRaises(ErrorCopiloto) as ctx:
            plan_ejes_columnas(PLANTILLAS / "ejes-ejemplo.csv", c)
        self.assertIn("no es un eje vertical", str(ctx.exception))

    def test_columna_en_metros_por_error(self):
        c = self.escribir("c.csv", "id;eje_vertical;eje_horizontal;tipo;b_cm;h_cm\nX;A;1;C1;0.3;0.3\n")
        with self.assertRaises(ErrorCopiloto) as ctx:
            plan_ejes_columnas(PLANTILLAS / "ejes-ejemplo.csv", c)
        self.assertIn("centímetros", str(ctx.exception))

    def test_dos_columnas_en_el_mismo_punto(self):
        c = self.escribir("c.csv", "id;eje_vertical;eje_horizontal;tipo;b_cm;h_cm\nX;A;1;C1;30;30\nY;A;1;C1;30;30\n")
        with self.assertRaises(ErrorCopiloto):
            plan_ejes_columnas(PLANTILLAS / "ejes-ejemplo.csv", c)

    def test_csv_de_excel_con_coma_decimal_y_windows_1252(self):
        e = self.escribir("e.csv", "eje;orientacion;posicion_m\nA;vertical;0\nB;vertical;4,75\n1;horizontal;0\n", "cp1252")
        z = self.escribir("z.csv", "id;eje_vertical;eje_horizontal;tipo;b_m;l_m;h_m;armado\nZ-B1;B;1;Z1;1,20;1,40;0,40;Ø12 c/20\n", "cp1252")
        plan = plan_cimentacion(e, z)
        rect = [x for x in plan["elementos"] if x["tipo"] == "rectangulo"][0]
        self.assertEqual(rect["centro"], [4.75, 0.0])
        self.assertEqual((rect["ancho"], rect["alto"]), (1.2, 1.4))
        self.assertEqual(plan["tablas"][0]["filas"][1][4], "Ø12 c/20")

    def test_csv_separado_por_comas(self):
        e = self.escribir("e.csv", "eje,orientacion,posicion_m\nA,vertical,0\n1,horizontal,0\n")
        c = self.escribir("c.csv", "id,eje_vertical,eje_horizontal,tipo,b_cm,h_cm\nC-A1,A,1,C1,30,30\n")
        self.assertEqual(plan_ejes_columnas(e, c)["esperado"]["columnas_total"], 1)


if __name__ == "__main__":
    unittest.main()
