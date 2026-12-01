"""El servidor MCP: exactamente 12 herramientas, ninguna para ejecutar código,
anotaciones de lectura/escritura correctas, y arranque real por stdio."""

from __future__ import annotations

import asyncio
import os
import sys
import unittest

from base import CONECTOR, CasoConCarpeta, sim

try:
    from mcp import ClientSession, StdioServerParameters
    from mcp.client.stdio import stdio_client

    from copiloto_autocad.servidor import NOMBRES_HERRAMIENTAS, crear_servidor
    HAY_MCP = True
except ImportError:
    HAY_MCP = False

PROHIBIDAS = ("lisp", "comando", "command", "codigo", "code", "script", "ejecutar", "exec", "eval", "send", "sendcommand")
LECTURA = {"estado", "listar_capas", "auditar_capas", "leer_rotulos", "contar_objetos", "medir_lineas"}
ESCRITURA = {"guardar_copia", "crear_capas", "dibujar", "crear_tabla"}


@unittest.skipUnless(HAY_MCP, "mcp==1.26.0 no instalado")
class Herramientas(CasoConCarpeta):
    def herramientas(self, cp=None):
        servidor = crear_servidor(cp or self.copiloto(cerrado=True))
        return {t.name: t for t in asyncio.run(servidor.list_tools())}

    def test_doce_herramientas_cerradas(self):
        nombres = set(self.herramientas())
        self.assertEqual(len(nombres), 12)
        self.assertEqual(nombres, set(NOMBRES_HERRAMIENTAS))

    def test_ninguna_ejecuta_codigo(self):  # Seguridad S3 (lado AutoCAD)
        for nombre in self.herramientas():
            for palabra in PROHIBIDAS:
                self.assertNotIn(palabra, nombre.lower())

    def test_anotaciones(self):
        h = self.herramientas()
        for n in LECTURA:
            self.assertTrue(h[n].annotations.readOnlyHint, n)
        for n in ESCRITURA:
            self.assertFalse(h[n].annotations.readOnlyHint, n)

    def test_autocad_cerrado_devuelve_mensaje_claro(self):
        servidor = crear_servidor(self.copiloto(cerrado=True))
        with self.assertRaises(Exception) as ctx:
            asyncio.run(servidor.call_tool("estado", {}))
        self.assertIn("AutoCAD no está abierto", str(ctx.exception))

    def test_autocad_ocupado(self):
        class Ocupado:
            @property
            def Documents(self):
                raise sim.ErrorCOM(-2147418111, "Call was rejected by callee.")

        from copiloto_autocad import servidor as srv
        srv.time.sleep = lambda s: None
        servidor = crear_servidor(self.copiloto(Ocupado()))
        with self.assertRaises(Exception) as ctx:
            asyncio.run(servidor.call_tool("listar_capas", {}))
        self.assertIn("AutoCAD está ocupado", str(ctx.exception))

    def test_llamada_completa_por_mcp(self):
        doc = sim.Documento(self.dwg("plano_COPILOTO_2026-12-01.dwg"))
        servidor = crear_servidor(self.copiloto(sim.Aplicacion([doc])))
        asyncio.run(servidor.call_tool("dibujar", {"elementos": [
            {"tipo": "rectangulo", "capa": "E-COL-C1", "centro": [0, 0], "ancho": 0.3, "alto": 0.3}]}))
        self.assertEqual(doc.ModelSpace.Count, 1)


@unittest.skipUnless(HAY_MCP, "mcp==1.26.0 no instalado")
class ArranquePorStdio(CasoConCarpeta):
    """Arranca arrancar.py como lo haría Claude Code y habla MCP con él.
    En Linux no hay COM: la herramienta debe responder con un error claro,
    no colgarse."""

    def test_handshake_y_error_sin_windows(self):
        async def correr():
            params = StdioServerParameters(
                command=sys.executable,
                args=[str(CONECTOR / "arrancar.py")],
                env={**os.environ, "DMA_CARPETA_TRABAJO": str(self.carpeta)},
            )
            async with stdio_client(params) as (leer, escribir):
                async with ClientSession(leer, escribir) as sesion:
                    info = await sesion.initialize()
                    lista = await sesion.list_tools()
                    res = await sesion.call_tool("estado", {})
                    plan = await sesion.call_tool("preparar_ejes_columnas", {
                        "ejes_csv": "plantillas/ejes-ejemplo.csv", "columnas_csv": "plantillas/columnas-ejemplo.csv"})
                    return info, lista, res, plan

        info, lista, res, plan = asyncio.run(asyncio.wait_for(correr(), 60))
        self.assertEqual(info.serverInfo.name, "dma-autocad")
        self.assertEqual(len(lista.tools), 12)
        self.assertTrue(res.isError)
        self.assertIn("Windows", res.content[0].text)
        self.assertFalse(plan.isError)
        self.assertIn('"columnas_total": 12', plan.content[0].text.replace(" ", "").replace('":', '": '))


if __name__ == "__main__":
    unittest.main()
