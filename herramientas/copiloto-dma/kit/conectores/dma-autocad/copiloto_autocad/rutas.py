"""Rutas permitidas: el conector solo lee y escribe archivos dentro de la
carpeta de trabajo del Copiloto (por defecto C:\\Copiloto-DMA).

No hay opción para saltarse esto. Si el cliente tiene la tabla en otra parte,
la copia a la carpeta `datos\\` del kit.
"""

from __future__ import annotations

import hashlib
import os
from pathlib import Path


class ErrorCopiloto(Exception):
    """Error con un mensaje pensado para que Claude se lo diga al usuario."""


def carpeta_trabajo() -> Path:
    valor = os.environ.get("DMA_CARPETA_TRABAJO")
    base = Path(valor) if valor else Path.cwd()
    return base.resolve()


def ruta_dentro(ruta: str, base: Path | None = None) -> Path:
    """Resuelve `ruta` (relativa a la carpeta de trabajo o absoluta) y
    comprueba que quede dentro de la carpeta de trabajo."""
    base = (base or carpeta_trabajo()).resolve()
    candidata = Path(ruta)
    if not candidata.is_absolute():
        candidata = base / candidata
    candidata = candidata.resolve()
    try:
        candidata.relative_to(base)
    except ValueError:
        raise ErrorCopiloto(
            f"Solo trabajo con archivos dentro de {base}. Copia «{ruta}» a la "
            "carpeta datos\\ del Copiloto y vuelve a pedírmelo."
        ) from None
    return candidata


def subcarpeta(nombre: str, base: Path | None = None) -> Path:
    destino = (base or carpeta_trabajo()) / nombre
    destino.mkdir(parents=True, exist_ok=True)
    return destino


def sha256(ruta: Path) -> str:
    h = hashlib.sha256()
    with open(ruta, "rb") as f:
        for bloque in iter(lambda: f.read(1 << 20), b""):
            h.update(bloque)
    return h.hexdigest().upper()


def nombre_seguro(texto: str) -> str:
    limpio = "".join(c if c.isalnum() or c in "-_" else "_" for c in texto)
    return limpio.strip("_") or "dibujo"
