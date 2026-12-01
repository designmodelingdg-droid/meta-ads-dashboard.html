"""Estándar de capas de Design Modeling Academy (o el del cliente).

El archivo es un CSV con columnas `patron;descripcion;color;sistema`.
`patron` admite comodines: `E-COL-*` acepta E-COL-C1, E-COL-C2...
`sistema=si` marca capas propias de AutoCAD (0, Defpoints) que no se cuentan
como «fuera del estándar» ni como «vacías».
"""

from __future__ import annotations

from dataclasses import dataclass
from fnmatch import fnmatchcase
from pathlib import Path

from .tablas import exigir_columnas, leer_csv


@dataclass(frozen=True)
class Regla:
    patron: str
    descripcion: str
    color: int | None
    sistema: bool


@dataclass(frozen=True)
class Estandar:
    reglas: tuple[Regla, ...]

    def regla_de(self, capa: str) -> Regla | None:
        nombre = capa.upper()
        for regla in self.reglas:
            if fnmatchcase(nombre, regla.patron.upper()):
                return regla
        return None

    def es_sistema(self, capa: str) -> bool:
        regla = self.regla_de(capa)
        return bool(regla and regla.sistema)

    def cumple(self, capa: str) -> bool:
        return self.regla_de(capa) is not None


def cargar_estandar(ruta: Path) -> Estandar:
    filas = leer_csv(ruta)
    exigir_columnas(filas, ["patron"], ruta.name)
    reglas = []
    for fila in filas:
        color = fila.get("color", "")
        reglas.append(
            Regla(
                patron=fila["patron"],
                descripcion=fila.get("descripcion", ""),
                color=int(color) if color.isdigit() else None,
                sistema=fila.get("sistema", "").lower() in ("si", "sí", "1", "x"),
            )
        )
    return Estandar(tuple(reglas))
