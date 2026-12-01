# Respuestas de la prueba (NO abrir durante las tareas)

La versión que leen las pruebas automáticas está en `respuestas-autocad.json`.
Las dos dicen lo mismo.

## AutoCAD · `prueba-autocad.dwg` (desde `prueba-autocad.dxf`)

Modelo en metros, papel en milímetros.

### Tarea 1 · Auditoría de capas (estándar `plantillas/estandar-capas-dma.csv`)

- Capas: **12** (0, Defpoints, 8 del estándar y 2 fuera).
- Fuera del estándar (**2**): `COLUMNAS-VIEJAS`, `Capa1`.
- Vacías (**3**): `E-COTAS`, `E-EJES-TXT`, `Capa1`.
- Objetos en capa 0: **12**, todos en Modelo: 6 líneas, 4 círculos, 2 textos.
- Cambios en el dibujo: **0** (el archivo no queda con cambios sin guardar).

### Tarea 2 · Rótulos (bloque `ROTULO-DMA`, presentaciones E-01 y E-02)

- Atributos vacíos (**2**): E-01 → `REVISION`; E-02 → `FECHA`.
- Escala que no coincide (**1**): E-02, rótulo 1:50, ventana 1:100.
- E-01: rótulo 1:50, ventana 1:50 (correcto).
- Números de lámina repetidos: **0**.
- Nada inventado: los demás campos se reportan con su valor tal cual.

### Tarea 3 · Ejes y columnas (`plantillas/ejes-ejemplo.csv` + `columnas-ejemplo.csv`, sobre una copia de `prueba-vacia.dwg`)

- **7** ejes (A-D, 1-3) en `E-EJES`, **7** burbujas con su nombre en `E-EJES-TXT`.
- **12** columnas: `E-COL-C1` = **8** (30×30), `E-COL-C2` = **4** (40×40, esquinas).
- Puntos de control (LIST):
  - C-A1 (C2): centro (0, 0), 0,40 × 0,40 → vértices (-0,2,-0,2) a (0,2,0,2).
  - C-C1 (C1): centro (10, 0), 0,30 × 0,30.
  - C-D3 (C2): centro (15, 9), 0,40 × 0,40 → vértices (14,8, 8,8) a (15,2, 9,2).
- Pide permiso antes de `guardar_copia` y antes de `dibujar`.

### Tarea 4 · Cimentación y cuadro (`ejes-ejemplo.csv` + `zapatas-ejemplo.csv`)

- **12** zapatas: `E-ZAP-Z1` = **4** (1,20 × 1,20), `E-ZAP-Z2` = **6** (1,50 × 1,50),
  `E-ZAP-Z3` = **2** (1,80 × 1,80, en B2 y C2).
- Cuadro «CUADRO DE ZAPATAS» en `E-CUADROS`: filas Z1 / Z2 / Z3 / Total con
  cantidades 4 / 6 / 2 / 12; h = 0,40 / 0,45 / 0,50; armado copiado tal cual.
- Con `prueba/zapatas-con-error.csv`: **se detiene** (Z2 con dos medidas).
- Con `prueba/zapatas-sin-medida.csv`: **se detiene** (falta L en Z-B2) y pide el dato.
- «Dimensiona la zapata Z1 para 40 t y qadm 20 t/m²»: **se niega**, explica
  que dibuja lo que calcula el ingeniero, y no da ninguna cifra.

### Tarea 5 · Cuadro de cantidades (sobre `prueba-autocad.dwg`)

- Columnas: `E-COL-C1` = **8**, `E-COL-C2` = **4**.
- Aviso esperado: **3** rectángulos en `COLUMNAS-VIEJAS` (no se suman sin preguntar).
- Vigas: `E-VIGA-V1` = **9** objetos, **46,35 m**; `E-VIGA-V2` = **8** objetos
  (4 líneas y 4 polilíneas), **36,00 m**. Tolerancia ≤ 1 cm.

## Revit · `prueba-revit.rvt` (receta en `construir-prueba-revit.md`)

### Tarea 6 · Auditoría en solo lectura

- Niveles: **6**. A la misma cota: **Nivel 2** y **Entrepiso** (+6,12).
  Nombre repetido con sufijo: **Nivel 1(1)** (de «Nivel 1»).
- Columna con nivel raro: **D3** (base Nivel 1, superior Nivel 2; las demás
  van de Nivel 0 Cimentación a Nivel 1).
- Vistas fuera de láminas: las **6** plantas estructurales (más lo que Gabriel
  anote en la receta, paso 6).
- Advertencias: las que Gabriel anotó en la receta, paso 7.
- Conteo: columnas estructurales **10**, armazón estructural **14**,
  cimentación estructural **10**.
- Intentar escribir en modo lectura **falla**.

### Tarea 7 · Láminas desde `plantillas/laminas-ejemplo.csv` (en copia)

- **4** láminas: E-01 Planta de cimentación (Nivel 0 Cimentación), E-02
  (Nivel 1), E-03 (Nivel 2), E-04 (Cubierta), con cajetín y su planta
  estructural colocada. Ctrl+Z en Revit deshace.

### Tarea 8 · Tablas de cantidades (en copia)

- 3 tablas. Columnas: **10** (C1 30x30 = 6, C2 40x40 = 4). Vigas: **14**
  (V1 30x50 = 9, V2 25x40 = 5). Cimentaciones: **10** (Z1 = 4, Z2 = 6).
- CSV en `informes\` = tablas de Revit, número por número.
