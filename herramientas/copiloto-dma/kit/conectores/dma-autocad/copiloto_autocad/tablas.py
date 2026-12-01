"""Lectura de tablas CSV tal como salen de Excel en Ecuador y LATAM:
separador coma o punto y coma, decimales con punto o con coma, UTF-8 o
Windows-1252."""

from __future__ import annotations

import csv
import io
from pathlib import Path

from .rutas import ErrorCopiloto


def _texto(ruta: Path) -> str:
    datos = ruta.read_bytes()
    for codificacion in ("utf-8-sig", "cp1252"):
        try:
            return datos.decode(codificacion)
        except UnicodeDecodeError:
            continue
    raise ErrorCopiloto(f"No puedo leer {ruta.name}: guárdalo como CSV UTF-8 desde Excel.")


def leer_csv(ruta: Path) -> list[dict[str, str]]:
    if not ruta.exists():
        raise ErrorCopiloto(f"No encuentro el archivo {ruta}.")
    texto = _texto(ruta)
    primera = texto.splitlines()[0] if texto.strip() else ""
    separador = ";" if primera.count(";") > primera.count(",") else ","
    lector = csv.DictReader(io.StringIO(texto), delimiter=separador)
    filas = []
    for fila in lector:
        limpia = {
            (k or "").strip().lower(): (v or "").strip()
            for k, v in fila.items()
            if k is not None
        }
        if any(limpia.values()):
            filas.append(limpia)
    if not filas:
        raise ErrorCopiloto(f"{ruta.name} no tiene filas con datos.")
    return filas


def numero(valor: str, campo: str, fila: int, archivo: str) -> float:
    texto = (valor or "").strip().replace(" ", "")
    if not texto:
        raise ErrorCopiloto(
            f"{archivo}, fila {fila}: falta «{campo}». No invento medidas: "
            "pídele el dato al ingeniero y completa la tabla."
        )
    if "," in texto and "." not in texto:
        texto = texto.replace(",", ".")
    try:
        return float(texto)
    except ValueError:
        raise ErrorCopiloto(
            f"{archivo}, fila {fila}: «{campo}» = «{valor}» no es un número."
        ) from None


def exigir_columnas(filas: list[dict[str, str]], columnas: list[str], archivo: str) -> None:
    presentes = set(filas[0].keys())
    faltan = [c for c in columnas if c not in presentes]
    if faltan:
        raise ErrorCopiloto(
            f"A {archivo} le faltan las columnas: {', '.join(faltan)}. "
            f"Columnas esperadas: {', '.join(columnas)}."
        )


def escribir_csv(ruta: Path, encabezado: list[str], filas: list[list]) -> Path:
    ruta.parent.mkdir(parents=True, exist_ok=True)
    # utf-8-sig y punto y coma: Excel en español lo abre bien con doble clic.
    with open(ruta, "w", encoding="utf-8-sig", newline="") as f:
        escritor = csv.writer(f, delimiter=";")
        escritor.writerow(encabezado)
        for fila in filas:
            escritor.writerow(fila)
    return ruta
