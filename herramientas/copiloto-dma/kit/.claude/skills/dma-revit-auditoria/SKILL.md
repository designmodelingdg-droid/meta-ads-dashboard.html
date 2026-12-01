---
name: dma-revit-auditoria
description: Auditoría de un modelo de Revit en SOLO LECTURA con el criterio de Design Modeling Academy. Niveles duplicados o a la misma cota, advertencias del modelo por tipo, columnas, vigas y cimentaciones sin nivel o con nivel o desfase raros, vistas que no están en ninguna lámina, conteo por categoría. Úsala cuando digan «audita el modelo», «revisa el modelo de Revit», «qué problemas tiene el modelo», «niveles duplicados», «vistas sueltas», «cuántas columnas hay». No cambia el modelo.
---

# Auditoría de Revit en solo lectura (tarea 6)

Conector: `revit` (bimwright/rvt-mcp, versión fijada en `revit\versiones.json`).
Esta tarea se hace con el conector **en modo lectura**: arrancado con
`--read-only` y sin envío de código. Si no estás seguro del modo, pídele al
usuario que corra `scripts\modo-revit.ps1 -Modo lectura` y reinicie Claude Code.

## Antes de empezar

1. Lista las herramientas del conector `revit` que tienes y quédate con las
   de lectura: información del documento, niveles, elementos por categoría,
   parámetros, advertencias, vistas y láminas. **No uses nada que envíe
   código** (está apagado y denegado; si aparece, dilo como fallo de
   seguridad).
2. Lee la información del documento activo: título, ruta, si es central o
   local con worksharing, versión. Si hay varios documentos abiertos,
   pregunta cuál.

## Qué revisar, en este orden

1. **Niveles**: nombre, cota, id. Marca:
   - dos o más niveles a la misma cota (tolerancia 1 mm);
   - nombres repetidos o casi repetidos («Nivel 2» y «Nivel 2(1)», «Nivel 2 copia»).
2. **Advertencias** del modelo: agrupadas por tipo de mensaje, con cantidad.
3. **Elementos estructurales** (Columnas estructurales, Armazón estructural,
   Cimentación estructural): conteo por categoría y por tipo. Marca los que
   no tienen nivel, o cuyo nivel base no corresponde a lo esperado (por
   ejemplo una columna cuyo nivel base es un nivel superior al de las demás
   de su eje), o con desfases mayores de ±1 m. Lista sus **id** para que el
   usuario los busque.
4. **Vistas**: plantas, cortes, alzados y 3D que no están colocadas en ninguna
   lámina (excluye plantillas de vista y vistas del sistema). Lista por tipo.
5. **Conteo por categoría** de lo anterior.

## Cómo entregarlo

- Una lista por sección, solo con lo que está mal, cada hallazgo con su id.
- Al final, **cómo comprobarlo en Revit**: Gestionar → Id. de selección para
  buscar un id; Gestionar → Revisar advertencias; una tabla de planificación
  por categoría para los conteos; Navegador de proyectos para vistas y láminas.
- Si un conteo tuyo y el de una tabla de Revit no coinciden, **gana Revit** y
  lo dices. Recuerda el caso del workshop: 1.880 muros según la IA, 1.859
  según el filtro de Revit.

## Lo que no haces aquí

- No corriges nada. Si el usuario pide arreglarlo, explica que la auditoría
  es solo lectura y que las correcciones van en una copia con la skill
  `dma-revit-documentacion` o a mano.
- Si una herramienta de escritura responde (no debería en modo lectura),
  para y avisa: es un fallo de configuración.
