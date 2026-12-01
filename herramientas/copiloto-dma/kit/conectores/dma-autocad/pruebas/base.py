"""Utilidades comunes de las pruebas."""

from __future__ import annotations

import shutil
import sys
import tempfile
import unittest
from datetime import date
from pathlib import Path

AQUI = Path(__file__).resolve().parent
CONECTOR = AQUI.parent
KIT = CONECTOR.parent.parent
sys.path.insert(0, str(CONECTOR))
sys.path.insert(0, str(AQUI))

from copiloto_autocad.nucleo import Copiloto  # noqa: E402
import com_simulado as sim  # noqa: E402


class CasoConCarpeta(unittest.TestCase):
    """Cada prueba trabaja en una carpeta temporal con las plantillas del kit."""

    def setUp(self):
        self._tmp = tempfile.TemporaryDirectory()
        self.carpeta = Path(self._tmp.name) / "Copiloto-DMA"
        shutil.copytree(KIT / "plantillas", self.carpeta / "plantillas")
        (self.carpeta / "planos").mkdir()

    def tearDown(self):
        self._tmp.cleanup()

    def copiloto(self, app=None, cerrado=False) -> Copiloto:
        def conectar():
            if cerrado:
                from copiloto_autocad.conexion import AutoCADNoAbierto, MENSAJE_CERRADO
                raise AutoCADNoAbierto(MENSAJE_CERRADO)
            return app

        return Copiloto(conectar, sim.punto, sim.arreglo, self.carpeta, hoy=lambda: date(2026, 12, 1))

    def dwg(self, nombre="plano.dwg", contenido=b"DWG original") -> Path:
        ruta = self.carpeta / "planos" / nombre
        ruta.write_bytes(contenido)
        return ruta
