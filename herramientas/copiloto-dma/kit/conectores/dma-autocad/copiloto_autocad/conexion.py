"""Conexión con AutoCAD por ActiveX/COM (solo Windows, solo AutoCAD completo).

Reglas:
- Solo se engancha a un AutoCAD que YA está abierto (GetActiveObject). Nunca
  abre uno nuevo: si AutoCAD está cerrado, lo dice y para.
- AutoCAD LT no acepta programas externos (documentado por Autodesk), así que
  aquí no hay nada que hacer con LT: el diagnóstico lo detecta antes.
- Se conecta en cada llamada: si el usuario cerró y abrió AutoCAD, sigue
  funcionando sin reiniciar el conector.
"""

from __future__ import annotations

import os

from .rutas import ErrorCopiloto

# ProgID independiente de versión primero; después los de cada versión, de la
# más nueva a la más antigua (AutoCAD 2021 = 24.0 ... 2026 = 25.1). Si la
# versión del cliente usa otro, el diagnóstico lo lista y se fija con la
# variable DMA_AUTOCAD_PROGID. VERIFICAR en el PC de Gabriel con 2027.
PROGIDS = (
    "AutoCAD.Application",
    "AutoCAD.Application.26.0",
    "AutoCAD.Application.25.1",
    "AutoCAD.Application.25.0",
    "AutoCAD.Application.24.3",
    "AutoCAD.Application.24.2",
    "AutoCAD.Application.24.1",
    "AutoCAD.Application.24.0",
)

# HRESULT que devuelve AutoCAD cuando está ocupado (un comando a medias, un
# cuadro de diálogo abierto).
OCUPADO = {-2147418111, -2147417846}  # RPC_E_CALL_REJECTED, RPC_E_SERVERCALL_RETRYLATER

MENSAJE_CERRADO = (
    "AutoCAD no está abierto (o no es AutoCAD completo). Ábrelo con tu dibujo "
    "y vuelve a pedírmelo. No abro AutoCAD por mi cuenta."
)
MENSAJE_OCUPADO = (
    "AutoCAD está ocupado: hay un comando a medias o una ventana abierta. "
    "Pulsa Esc en AutoCAD, cierra la ventana y repite la petición."
)


class AutoCADNoAbierto(ErrorCopiloto):
    pass


def conectar_real():
    try:
        import pythoncom
        import win32com.client
    except ImportError:
        raise ErrorCopiloto(
            "Este conector solo funciona en Windows con pywin32 instalado. "
            "Corre scripts\\instalar-autocad.ps1."
        ) from None
    pythoncom.CoInitialize()
    preferido = os.environ.get("DMA_AUTOCAD_PROGID")
    for progid in ((preferido,) if preferido else PROGIDS):
        try:
            return win32com.client.GetActiveObject(progid)
        except Exception:  # noqa: BLE001 - cualquier fallo = no hay AutoCAD con ese ProgID
            continue
    raise AutoCADNoAbierto(MENSAJE_CERRADO)


def punto_real(x: float, y: float, z: float = 0.0):
    import pythoncom
    from win32com.client import VARIANT

    return VARIANT(pythoncom.VT_ARRAY | pythoncom.VT_R8, (float(x), float(y), float(z)))


def arreglo_real(valores):
    import pythoncom
    from win32com.client import VARIANT

    return VARIANT(pythoncom.VT_ARRAY | pythoncom.VT_R8, tuple(float(v) for v in valores))


def hresult(exc: BaseException) -> int | None:
    """Devuelve el HRESULT de un com_error de pywin32 (o de su simulación)."""
    valor = getattr(exc, "hresult", None)
    if isinstance(valor, int):
        return valor
    if exc.args and isinstance(exc.args[0], int):
        return exc.args[0]
    return None


def es_ocupado(exc: BaseException) -> bool:
    return hresult(exc) in OCUPADO
