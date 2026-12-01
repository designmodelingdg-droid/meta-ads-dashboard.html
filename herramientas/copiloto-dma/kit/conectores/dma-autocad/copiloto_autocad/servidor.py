"""Servidor MCP (stdio) del conector dma-autocad: 12 herramientas cerradas.

Lectura (no cambian el dibujo):      estado, listar_capas, auditar_capas,
                                      leer_rotulos, contar_objetos, medir_lineas
Preparación (no tocan AutoCAD):      preparar_ejes_columnas, preparar_cimentacion
Escritura (solo en copia, con permiso): guardar_copia, crear_capas, dibujar,
                                      crear_tabla

No existe ninguna herramienta para ejecutar LISP, comandos de AutoCAD,
scripts ni código. Eso es una decisión de diseño, no un olvido.
"""

from __future__ import annotations

import time
from typing import Any, Callable

from mcp.server.fastmcp import FastMCP
from mcp.types import ToolAnnotations

from .conexion import MENSAJE_OCUPADO, arreglo_real, conectar_real, es_ocupado, punto_real
from .nucleo import NOMBRES_HERRAMIENTAS, Copiloto  # noqa: F401 (se reexporta)
from .rutas import ErrorCopiloto, carpeta_trabajo

INSTRUCCIONES = (
    "Conector de AutoCAD del Copiloto Design Modeling Academy. Lee cualquier dibujo abierto; "
    "escribe solo en una copia «_COPILOTO_» y solo después de que el usuario lo apruebe. "
    "No calcula ni dimensiona: dibuja lo que da el ingeniero. Cada número que entregues va "
    "con la forma de comprobarlo en AutoCAD (campo como_comprobar)."
)

LECTURA = ToolAnnotations(readOnlyHint=True, destructiveHint=False, idempotentHint=True, openWorldHint=False)
PREPARA = ToolAnnotations(readOnlyHint=False, destructiveHint=False, idempotentHint=True, openWorldHint=False)
ESCRIBE = ToolAnnotations(readOnlyHint=False, destructiveHint=False, idempotentHint=False, openWorldHint=False)



def _correr(fn: Callable[[], Any], reintentar: bool) -> Any:
    intentos = 3 if reintentar else 1
    for intento in range(intentos):
        try:
            return fn()
        except ErrorCopiloto:
            raise
        except Exception as exc:  # noqa: BLE001
            if es_ocupado(exc):
                if intento + 1 < intentos:
                    time.sleep(1.5)
                    continue
                raise ErrorCopiloto(MENSAJE_OCUPADO) from None
            raise ErrorCopiloto(f"AutoCAD devolvió un error: {exc}. No se reintentó.") from None
    raise ErrorCopiloto(MENSAJE_OCUPADO)


def crear_servidor(copiloto: Copiloto | None = None) -> FastMCP:
    cp = copiloto or Copiloto(conectar_real, punto_real, arreglo_real, carpeta_trabajo())
    mcp = FastMCP("dma-autocad", instructions=INSTRUCCIONES)

    @mcp.tool(annotations=LECTURA)
    def estado() -> dict:
        """Dice si AutoCAD está abierto, qué versión es y qué dibujos hay abiertos (cuál es copia del Copiloto y cuál está activo). Úsala primero, siempre."""
        return _correr(cp.estado, True)

    @mcp.tool(annotations=LECTURA)
    def listar_capas(documento: str | None = None) -> dict:
        """Lista las capas del dibujo con color, estado y número de objetos en Modelo y en presentaciones. Solo lectura."""
        return _correr(lambda: cp.listar_capas(documento), True)

    @mcp.tool(annotations=LECTURA)
    def auditar_capas(documento: str | None = None, estandar: str = "plantillas/estandar-capas-dma.csv") -> dict:
        """Auditoría de capas contra el estándar (CSV dentro de la carpeta del Copiloto): capas fuera del estándar, capas vacías y objetos en capa 0. Escribe un informe CSV en informes\\. No cambia el dibujo."""
        return _correr(lambda: cp.auditar_capas(documento, estandar), True)

    @mcp.tool(annotations=LECTURA)
    def leer_rotulos(documento: str | None = None, bloques: list[str] | None = None,
                     campos: list[str] | None = None, mm_por_unidad: float = 1000.0) -> dict:
        """Lee el bloque de rótulo de cada presentación (LAMINA, TITULO, ESCALA, FECHA, REVISION, PROYECTISTA), marca vacíos, números de lámina repetidos y escala del rótulo distinta de la ventana. mm_por_unidad: 1000 si el modelo está en metros y el papel en mm. Informe CSV en informes\\. No cambia el dibujo."""
        return _correr(lambda: cp.leer_rotulos(documento, bloques, campos, mm_por_unidad), True)

    @mcp.tool(annotations=LECTURA)
    def contar_objetos(documento: str | None = None, agrupar_por: str = "capa", capas: list[str] | None = None,
                       tipos: list[str] | None = None, espacio: str = "modelo", guardar_csv: bool = False) -> dict:
        """Cuenta objetos agrupados por capa, tipo, bloque o capa_y_tipo. Filtros: capas (admite comodines, p. ej. «E-COL-*») y tipos (LINEA, POLILINEA, CIRCULO, TEXTO, BLOQUE...). espacio: modelo o todo. No cambia el dibujo."""
        return _correr(lambda: cp.contar_objetos(documento, agrupar_por, capas, tipos, espacio, guardar_csv), True)

    @mcp.tool(annotations=LECTURA)
    def medir_lineas(documento: str | None = None, capas: list[str] | None = None,
                     unidad_dibujo: str = "m", guardar_csv: bool = False) -> dict:
        """Suma longitudes de líneas, polilíneas y arcos por capa en el espacio modelo (por defecto capas «E-VIGA-*»). Devuelve metros. No cambia el dibujo."""
        return _correr(lambda: cp.medir_lineas(documento, capas, unidad_dibujo, guardar_csv), True)

    @mcp.tool(annotations=PREPARA)
    def preparar_ejes_columnas(ejes_csv: str, columnas_csv: str, unidad_dibujo: str = "m") -> dict:
        """Lee la tabla de ejes y la de columnas (CSV dentro de la carpeta del Copiloto), las valida y prepara el plan de dibujo (ejes con burbuja, columnas por tipo en su capa, etiquetas). No toca AutoCAD. Devuelve el resumen para mostrárselo al usuario antes de dibujar."""
        return _correr(lambda: cp.preparar_ejes_columnas(ejes_csv, columnas_csv, unidad_dibujo), False)

    @mcp.tool(annotations=PREPARA)
    def preparar_cimentacion(ejes_csv: str, zapatas_csv: str, unidad_dibujo: str = "m", incluir_ejes: bool = True) -> dict:
        """Lee la tabla de ejes y la de zapatas que dio el ingeniero (B, L, h, armado), las valida y prepara el plan: zapatas en su capa por tipo y el cuadro de zapatas. NO dimensiona: si falta una medida, se detiene. No toca AutoCAD."""
        return _correr(lambda: cp.preparar_cimentacion(ejes_csv, zapatas_csv, unidad_dibujo, incluir_ejes), False)

    @mcp.tool(annotations=ESCRIBE)
    def guardar_copia(documento: str | None = None) -> dict:
        """Guarda el dibujo como una COPIA nueva «<nombre>_COPILOTO_<AAAA-MM-DD>.dwg» junto al original, sin sobrescribir nada, y deja AutoCAD trabajando en la copia. Devuelve el hash SHA-256 del original. Pide permiso al usuario antes."""
        return _correr(lambda: cp.guardar_copia(documento), False)

    @mcp.tool(annotations=ESCRIBE)
    def crear_capas(capas: list[dict], documento: str | None = None) -> dict:
        """Crea capas que faltan ([{"nombre": "E-COL-C1", "color": 4}]). No modifica las que ya existen. Solo en una copia del Copiloto y con permiso del usuario."""
        return _correr(lambda: cp.crear_capas(capas, documento), False)

    @mcp.tool(annotations=ESCRIBE)
    def dibujar(documento: str | None = None, plan: str | None = None, elementos: list[dict] | None = None) -> dict:
        """Dibuja en el espacio modelo de la COPIA un plan preparado (ruta en planes\\) o una lista de elementos: linea {desde,hasta}, polilinea {puntos,cerrada}, rectangulo {centro,ancho,alto}, circulo {centro,radio}, texto {texto,punto,altura,alineacion}; cada uno con «capa». Todo el lote se deshace con un solo U. No guarda. Pide permiso al usuario antes."""
        return _correr(lambda: cp.dibujar(documento, plan, elementos), False)

    @mcp.tool(annotations=ESCRIBE)
    def crear_tabla(filas: list[list], titulo: str, punto: list[float], documento: str | None = None,
                    capa: str = "E-CUADROS", altura_texto: float = 0.2, alto_fila: float = 0.5,
                    anchos: list[float] | None = None, guardar_csv: bool = True) -> dict:
        """Crea una TABLA de AutoCAD en la COPIA (primera fila = encabezados) y su CSV en informes\\. Para cuadros de cantidades. Pide permiso al usuario antes."""
        return _correr(lambda: cp.crear_tabla(filas, titulo, punto, documento, capa, altura_texto, alto_fila, anchos, guardar_csv), False)

    return mcp


def main() -> None:
    crear_servidor().run("stdio")


if __name__ == "__main__":
    main()
