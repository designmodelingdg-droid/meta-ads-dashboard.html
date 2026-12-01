---
name: dma-revit-documentacion
description: Documentación en Revit con el estándar de Design Modeling Academy, siempre en una COPIA del modelo. Crea láminas desde una lista (número, nombre, cajetín) y coloca la planta estructural de cada nivel; crea tablas de cantidades de columnas estructurales, vigas (armazón estructural) y cimentaciones con tipo, nivel, cantidad, longitud y volumen, y las exporta a CSV. Úsala cuando digan «crea las láminas», «arma las láminas desde esta lista», «pon las plantas en las láminas», «tablas de cantidades», «metrado de columnas/vigas/zapatas», «exporta las tablas».
---

# Documentación en Revit (tareas 7 y 8)

Conector: `revit` (rvt-mcp) en **modo escritura** (`--disable-send-code`,
sin `--read-only`). Cada herramienta de escritura pide permiso en Claude Code.

## Puerta de entrada (obligatoria, cada vez)

1. Lee la información del documento activo.
2. **Para** si:
   - el nombre del archivo no lleva `_COPILOTO_`: pide al usuario «Archivo →
     Guardar como → <nombre>_COPILOTO_<AAAA-MM-DD>.rvt» y que lo abra;
   - el modelo tiene worksharing (central o local), está en la nube (ACC,
     BIM 360) o es de solo lectura: pide una copia separada («Guardar como»
     con «Desvincular del archivo central» y descartar subproyectos si no los
     necesita). **No escribes en un modelo con worksharing, aunque insista.**
3. Si el conector está en modo lectura y la escritura falla, explica que hay
   que correr `scripts\modo-revit.ps1 -Modo escritura` y reiniciar Claude Code.

## Tarea 7 · Láminas y vistas desde una lista

Lista (`datos\` o `plantillas\laminas-ejemplo.csv`):
`numero;nombre;vista;escala`.

1. Lee la lista y los niveles y plantas estructurales del modelo. Empareja
   cada fila con su vista **por nombre exacto**. Si una vista no existe o hay
   dos parecidas, pregunta; no adivines.
2. Pregunta qué cajetín usar (familia de cajetín cargada en el modelo). Si
   hay uno solo, propónlo.
3. Muestra el plan: N láminas, número + nombre + vista + escala, cajetín.
   Con el sí, crea las láminas y coloca cada vista. Si la vista ya está en
   otra lámina, Revit no deja colocarla dos veces: avísalo y pregunta si se
   duplica la vista.
4. Entrega la lista creada y cómo comprobarla: Navegador de proyectos →
   Láminas; cada lámina con su vista; Ctrl+Z en Revit deshace.

## Tarea 8 · Tablas de cantidades

1. Crea (con permiso) tres tablas de planificación:
   - Columnas estructurales: Tipo, Nivel base, Cantidad, Longitud, Volumen.
   - Armazón estructural (vigas): Tipo, Nivel de referencia, Cantidad,
     Longitud, Volumen.
   - Cimentación estructural: Tipo, Nivel, Cantidad, Volumen.
   Con «Desglosar cada ejemplar» desactivado y ordenadas por Tipo.
2. Exporta cada tabla a CSV en `informes\`. Si el conector no exporta
   directamente, lee las filas de la tabla y escribe el CSV tú (punto y coma,
   UTF-8), sin cambiar ningún número.
3. Entrega el resumen (cantidad por tipo, longitudes y volúmenes con sus
   unidades de Revit) y **cómo comprobarlo**: abrir cada tabla en Revit y
   compararla con el CSV; un filtro por categoría (seleccionar todo →
   Filtro) para el total por categoría.
4. Si un número tuyo y el de la tabla de Revit no coinciden, gana Revit.

## Si falta una herramienta

Si rvt-mcp no tiene una herramienta para un paso (por ejemplo, colocar una
vista en una lámina), dilo, di qué paso queda a mano y cómo se hace en Revit.
**No** intentes resolverlo enviando código: está prohibido.
