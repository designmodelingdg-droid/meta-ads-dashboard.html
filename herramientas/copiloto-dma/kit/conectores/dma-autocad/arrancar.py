"""Punto de entrada que lanza Claude Code (ver el .mcp.json que escribe el
instalador).

    python arrancar.py               servidor MCP por stdio (lo usa Claude Code)
    python arrancar.py --autoprueba  comprobación rápida tras instalar
"""

import asyncio
import sys
import warnings
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
warnings.filterwarnings("ignore", module="pydantic_settings")


def autoprueba() -> int:
    from copiloto_autocad import __version__
    from copiloto_autocad.conexion import conectar_real
    from copiloto_autocad.rutas import ErrorCopiloto, carpeta_trabajo
    from copiloto_autocad.servidor import crear_servidor

    print(f"Conector dma-autocad {__version__} · Python {sys.version.split()[0]}")
    print(f"Carpeta de trabajo: {carpeta_trabajo()}")
    try:
        import win32com.client  # noqa: F401
        print("pywin32: OK")
    except ImportError:
        print("pywin32: NO INSTALADO (el conector no podrá hablar con AutoCAD)")
        return 1
    herramientas = asyncio.run(crear_servidor().list_tools())
    print(f"Herramientas: {len(herramientas)} ({', '.join(t.name for t in herramientas)})")
    try:
        app = conectar_real()
        print(f"AutoCAD: conectado a {app.Name} {app.Version}, {app.Documents.Count} dibujo(s) abierto(s)")
    except ErrorCopiloto as exc:
        print(f"AutoCAD: {exc}")
    return 0 if len(herramientas) == 12 else 1


if __name__ == "__main__":
    if "--autoprueba" in sys.argv:
        sys.exit(autoprueba())
    from copiloto_autocad.servidor import main

    main()
