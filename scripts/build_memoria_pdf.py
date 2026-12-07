"""Versiones PDF de solo lectura de las plantillas de memoria de cálculo.

Por qué existen (7-dic-2026): un lead que llegó por Messenger no pudo bajar
el Word ni el Excel desde el celular. El navegador interno de Facebook,
Messenger e Instagram no descarga .docx/.xlsx (en Android no hace nada, en
iPhone muestra una página en blanco). El PDF se puede VER en el teléfono sin
instalar nada, y la página memoria-calculo/plantillas.html lo ofrece junto al
visor en línea y a los archivos editables.

Los PDF se sacan de los mismos .docx/.xlsx del repositorio, así que no
añaden contenido nuevo: si cambia la plantilla, se vuelve a correr esto.

    python3 scripts/build_memoria_pdf.py

Requiere LibreOffice (soffice) y openpyxl. El .xlsx original NO se toca: solo
a una copia temporal se le pone «horizontal y ajustar al ancho de la página»,
para que cada hoja salga en una sola página de ancho en el PDF.
"""
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from openpyxl import load_workbook

ROOT = Path(__file__).resolve().parent.parent
CARPETA = ROOT / "memoria-calculo"
WORD = CARPETA / "Plantilla-Memoria-de-Calculo-DMA.docx"
EXCEL = CARPETA / "Resumen-Verificaciones-DMA.xlsx"


def excel_para_imprimir(origen: Path, destino: Path) -> None:
    wb = load_workbook(origen)
    for ws in wb.worksheets:
        ws.page_setup.orientation = "landscape"
        ws.page_setup.paperSize = ws.PAPERSIZE_A4
        ws.page_setup.fitToWidth = 1
        ws.page_setup.fitToHeight = 1   # cada hoja es corta: una página por hoja
        ws.sheet_properties.pageSetUpPr.fitToPage = True
        ws.print_options.horizontalCentered = True
    wb.save(destino)


def a_pdf(archivo: Path, salida: Path) -> Path:
    subprocess.run(
        ["soffice", "--headless", "--convert-to", "pdf", "--outdir", str(salida), str(archivo)],
        check=True, capture_output=True, timeout=240,
    )
    pdf = salida / (archivo.stem + ".pdf")
    if not pdf.exists():
        sys.exit(f"No se generó {pdf.name}")
    return pdf


def main() -> None:
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        copia_excel = tmp / EXCEL.name
        excel_para_imprimir(EXCEL, copia_excel)
        for fuente in (WORD, copia_excel):
            pdf = a_pdf(fuente, tmp)
            shutil.copyfile(pdf, CARPETA / pdf.name)
            print(f"ok  memoria-calculo/{pdf.name}  ({pdf.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
