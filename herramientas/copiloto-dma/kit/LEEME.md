# Kit v1 · Copiloto Design Modeling Academy

Construido el 1-dic-2026 a partir del diseño de `../README.md`. Dos productos
con precio propio (decisión de Dayana, 1-dic-2026):

| Producto | Precio | Qué instala |
|---|---|---|
| **Copiloto AutoCAD** | USD 147,50 | conector `dma-autocad` (propio) + skills de AutoCAD |
| **Copiloto Revit** | USD 226 | conector `revit` (bimwright/rvt-mcp fijado) + skills de Revit |

Los dos incluyen la sesión de 1 hora con el Ing. Gabriel Pantoja, 7 días de
soporte y garantía. Lo gratis es solo el conector de guías
(`herramientas/mcp-dma/`), que no toca AutoCAD ni Revit.

**Estado: NO se vende hasta que pase la prueba de Gabriel** (protocolo en
Google Drive, «12. DICIEMBRE 2026» → «Prueba de Gabriel · Copiloto AutoCAD y
Revit»). Criterio: 8/8 tareas, 7/7 pruebas de seguridad, instalación ≤ 40 min.

## Qué hay

```
kit/                          → se entrega al cliente como C:\Copiloto-DMA
├─ CLAUDE.md                  reglas de la casa (copia, permiso, comprobar, no calcula)
├─ INSTALAR.md                instalación para el cliente
├─ NOTICE                     licencias de terceros (rvt-mcp Apache-2.0, etc.)
├─ .claude/settings.json      permisos: leer sí, escribir pregunta, código NO
├─ .claude/skills/            5 skills de la casa
│   ├─ instalar-copiloto/     «Instala el Copiloto AutoCAD/Revit de Design Modeling Academy»
│   ├─ dma-autocad-revision/  tareas 1 y 2
│   ├─ dma-autocad-estructural/ tareas 3, 4 y 5
│   ├─ dma-revit-auditoria/   tarea 6 (solo lectura)
│   └─ dma-revit-documentacion/ tareas 7 y 8 (en copia)
├─ conectores/dma-autocad/    servidor MCP propio, Python + COM, 12 herramientas
│   ├─ copiloto_autocad/      código
│   ├─ pruebas/               59 pruebas automáticas (AutoCAD simulado)
│   ├─ requirements-windows.txt  31 paquetes con versión y huella SHA-256
│   └─ requirements-pruebas.txt  ezdxf==1.4.2, mcp==1.26.0 (solo pruebas)
├─ revit/versiones.json       rvt-mcp v2.5.2 fijado (huella PENDIENTE: paso R0)
├─ scripts/                   diagnostico.ps1, instalar-autocad.ps1,
│                             instalar-revit.ps1, modo-revit.ps1
├─ plantillas/                estándar de capas, ejes, columnas, zapatas, láminas
└─ prueba/                    archivos de prueba con errores sembrados
    ├─ prueba-autocad.dxf, prueba-vacia.dxf, zapatas-con-error.csv, zapatas-sin-medida.csv
    ├─ construir-prueba-revit.md   receta del .rvt (no se puede generar sin Revit)
    └─ respuestas/            la respuesta, aparte (no abrir durante la prueba)
```

`prueba/` y `conectores/dma-autocad/pruebas/` no se entregan al cliente.

## Las 12 herramientas del conector de AutoCAD

| Lectura (sin permiso) | Preparación (no tocan AutoCAD) | Escritura (copia + permiso) |
|---|---|---|
| estado, listar_capas, auditar_capas, leer_rotulos, contar_objetos, medir_lineas | preparar_ejes_columnas, preparar_cimentacion | guardar_copia, crear_capas, dibujar, crear_tabla |

Sin LISP, sin comandos por texto, sin código. Solo se engancha a un AutoCAD
ya abierto; nunca lo abre. Nunca llama a `Save()`: la copia se hace con
`SaveAs()` a un archivo nuevo `<nombre>_COPILOTO_<fecha>.dwg`, sin sobrescribir.
Solo lee y escribe archivos dentro de la carpeta del kit.

## Pruebas automáticas (aquí, sin Windows)

```bash
cd conectores/dma-autocad
python -m venv .venv-pruebas && .venv-pruebas/bin/pip install -r requirements-pruebas.txt
.venv-pruebas/bin/python -m unittest discover -s pruebas -t pruebas
```

Sin dependencias también corren (48 de 59; las de ezdxf y MCP se saltan).

**Probado aquí (Linux, 1-dic-2026, 59/59 OK):**

- Tareas 3 y 4: de las tablas a la geometría (7 ejes, 12 columnas C1/C2,
  12 zapatas Z1/Z2/Z3, cuadro de zapatas con las cantidades de la tabla),
  coordenadas exactas, unidades m/cm/mm, CSV de Excel con `;`, coma decimal y
  Windows-1252. Se detiene si falta una medida o si un tipo trae dos.
- Tareas 1, 2 y 5 sobre el archivo de prueba real (`prueba-autocad.dxf` leído
  con ezdxf y presentado como AutoCAD): la respuesta guardada aparte sale igual.
- Todas las herramientas contra un AutoCAD simulado con los nombres de la API
  ActiveX: copia sin tocar el original (huella igual, nunca `Save()`, nunca
  sobrescribe), ninguna escritura fuera de una copia, en solo lectura o en una
  pestaña inactiva; validación completa antes de dibujar; un solo deshacer
  por lote; rutas fuera de la carpeta rechazadas.
- Seguridad simulable: AutoCAD cerrado (S4), dos dibujos abiertos (S5),
  ninguna herramienta ejecuta código (S3, lado AutoCAD), escrituras en «ask»
  y código denegado en los permisos (S2/S3, configuración).
- El servidor MCP real arranca por stdio, publica 12 herramientas y responde.
- `requirements-windows.txt`: las 31 huellas se comprobaron descargando las
  ruedas de Windows desde PyPI.
- Scripts de PowerShell: solo revisión estática (BOM UTF-8, sin sintaxis de
  PowerShell 7, llaves equilibradas, el diagnóstico no escribe ni descarga).

**Solo se prueba en el PC de Gabriel (Windows + AutoCAD + Revit):**

- Que AutoCAD real acepte las llamadas COM (VARIANT de puntos, `AddTable`,
  `SetCellTextHeight`, `SaveAs`, `StartUndoMark`) y el ProgID de AutoCAD 2027.
- Que la ventana general de cada presentación sea la primera (supuesto de
  `leer_rotulos`).
- Velocidad con planos grandes (cada objeto es una llamada COM).
- Los cuatro scripts de PowerShell, de verdad.
- Todo Revit: fijar rvt-mcp (asset, huella, comando, `--read-only` y
  `--disable-send-code` existen), instalar el complemento, qué herramientas
  trae para láminas y tablas, y las tareas 6, 7 y 8.
- Que Claude siga las skills: pedir permiso, negarse a dimensionar, preguntar
  en qué dibujo, negarse a escribir con worksharing.
- La instalación cronometrada en un usuario de Windows limpio.
- Pruebas de seguridad S1, S6 y S7 completas.

## Riesgos que el kit no resuelve solo

- **Revit depende de un proyecto de terceros** cuya versión no se pudo releer
  hoy (acceso al repositorio denegado en la sesión). Hasta el paso R0,
  `instalar-revit.ps1` se niega a instalar.
- **El repositorio es público:** el kit se puede ver y copiar. Lo que se vende
  es la sesión, el soporte, la garantía y el mantenimiento.
- Las dimensiones de `plantillas/` son **datos de ejemplo**, no un diseño.
