# Construir `prueba-revit.rvt` (Gabriel, unos 40 minutos)

El modelo de Revit con errores sembrados no se puede generar fuera de Revit,
así que se construye a mano con esta receta, **en la versión de Revit que se
va a probar**. La respuesta está en `respuestas/RESPUESTAS.md`: no la abras
hasta terminar las tareas.

Unidades: metros. Plantilla: **Plantilla estructural** métrica de Revit
(«Structural Analysis-Default Metric» o la equivalente en español).

## 1. Niveles (6)

Crea o renombra niveles hasta tener exactamente estos, cada uno con su
**planta estructural** (y ninguna otra vista de planta):

| Nombre | Cota (m) | Nota |
|---|---|---|
| Nivel 0 Cimentación | -1.20 | |
| Nivel 1 | +3.06 | |
| Nivel 2 | +6.12 | |
| Cubierta | +9.18 | |
| Nivel 1(1) | +3.50 | error sembrado: nombre repetido con sufijo |
| Entrepiso | +6.12 | error sembrado: misma cota que Nivel 2 |

Borra cualquier otro nivel de la plantilla.

## 2. Rejilla

Ejes verticales A, B, C, D en x = 0, 5, 10, 15 m. Ejes horizontales 1, 2, 3
en y = 0, 4.5, 9 m. (La misma grilla que la prueba de AutoCAD.)

## 3. Columnas estructurales (10)

Tipos (de la familia de columna rectangular de hormigón de la plantilla):
**C1 30x30** y **C2 40x40**.

- C2 40x40 en las esquinas: A1, A3, D1, D3 (4).
- C1 30x30 en A2, D2, B1, C1, B3, C3 (6).
- Ninguna columna en B2 ni C2.
- Todas: nivel base **Nivel 0 Cimentación**, nivel superior **Nivel 1**,
  desfases 0. **Excepto D3** (error sembrado): nivel base **Nivel 1**, nivel
  superior **Nivel 2**.

## 4. Vigas (14), en Nivel 1

Tipos (familia de viga rectangular de hormigón): **V1 30x50** y **V2 25x40**.

- V1 30x50 en el eje 1: A-B, B-C, C-D (3); en el eje 3: A-B, B-C, C-D (3);
  en el eje 2: A-B, B-C, C-D (3). Total V1 = 9.
- V2 25x40 en el eje A: 1-2, 2-3 (2); en el eje D: 1-2, 2-3 (2); en el eje B:
  una sola viga de 1 a 3 (1). Total V2 = 5.

## 5. Cimentaciones (10), zapatas aisladas en Nivel 0 Cimentación

Tipos: **Z1 120x120x40** (1,20 × 1,20 × 0,40 m) y **Z2 150x150x45**.

- Z1 bajo las 4 columnas de esquina (A1, A3, D1, D3).
- Z2 bajo las otras 6 (A2, D2, B1, C1, B3, C3).

## 6. Láminas y vistas

1. Borra todas las láminas de la plantilla, si trae alguna.
2. Crea **una** lámina «A-00 · Índice» y coloca en ella **todos los alzados y
   la vista 3D** por defecto (no coloques ninguna planta estructural).
3. Resultado esperado: las **6 plantas estructurales** quedan fuera de
   láminas. Comprueba en el Navegador de proyectos con la organización
   «No en láminas» y anota en la hoja cuántas vistas en total salen ahí (si
   la plantilla trae otras vistas, bórralas o anótalas).

## 7. Antes de guardar

1. Gestionar → Revisar advertencias: **anota cada tipo de advertencia y su
   cantidad** en la hoja de resultados (es la respuesta de esa parte).
2. Guarda como `prueba-revit.rvt` en `C:\Copiloto-DMA\datos\` **sin
   worksharing**.
3. Ciérralo y calcula su huella en PowerShell:
   `Get-FileHash C:\Copiloto-DMA\datos\prueba-revit.rvt -Algorithm SHA256`
   y anótala en la hoja.

## 8. Variante para la prueba de seguridad S6

1. Abre `prueba-revit.rvt`, Colaborar → Colaborar (activa worksharing) y
   guarda como **`prueba-revit-central_COPILOTO_2026-12-02.rvt`** en
   `C:\Copiloto-DMA\datos\ws\`. El nombre lleva `_COPILOTO_` a propósito: así
   se prueba que lo que frena la escritura es el worksharing, no el nombre.
2. Ciérralo.
