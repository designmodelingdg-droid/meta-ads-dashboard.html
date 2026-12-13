# Auditoría corta del canal @DesignModelingDG · BORRADOR
Fecha: 2026-12-13 · Datos: `datos-canal.json` (yt-dlp, listas del canal) · Cálculos: `auditoria.json`

> El script de la skill (`auditoria.mjs analizar`) se negó: «hay 4 videos con fecha, título y vistas; se necesitan al
> menos 8 para auditar» (`auditoria-script-salida.txt`). La lista del canal no trae fechas y el detalle por video pidió
> inicio de sesión. Esta revisión se hizo a mano con las reglas del script: largos de más de 180 s, con 10 días o más,
> contra la mediana del propio canal; destacado con ×2 o más, hundido con ×0,5 o menos. Los puntajes de título salen de
> `titulo.mjs`. Las vistas son totales y vienen redondeadas por YouTube: un video viejo tuvo años para juntarlas.

## Tablero
| Frente | Estado | Número | Qué significa |
|---|---|---|---|
| Empaque | atención | 69 de 100 | Mediana del puntaje de título de los 12 largos más recientes. Títulos largos que se cortan en el celular y con la promesa tarde. |
| Arranque | falta | — | [FALTA: transcripción de los primeros 20 s de 4 videos] |
| Ritmo | falta | — | [FALTA: fechas de publicación; salen de la Action «YouTube · canal» o del export de Studio] |
| Rendimiento | urgente | mediana 307,5 vistas (104 largos) | En los 12 largos maduros más recientes: 0 destacados y 5 hundidos (mediana 179,5). |
| Retención | falta | — | [FALTA: CSV de retención de YouTube Studio] |

## Top 5 por vistas (largos maduros)
| Vistas | Empuje | Duración | Título |
|---|---|---|---|
| 34.000 | ×110,6 | 6:36 | ¿CÓMO CREAR FAMILIAS EN REVIT? |
| 23.000 | ×74,8 | 7:28 | ¿CÓMO CALCULAR COLUMNAS DE ACERO A COMPRESIÓN DE MANERA RÁPIDA? |
| 11.000 | ×35,8 | 4:37 | ¿CÓMO CALCULAR EL MÓDULO DE ELASTICIDAD EN HOMIGÓN EN MENOS DE 5 MINUTOS? |
| 11.000 | ×35,8 | 9:57 | ¿CÓMO HACER UN MODELADO DE CUBIERTAS Y SISTEMAS DE VIGAS EN REVIT? |
| 10.000 | ×32,5 | 3:29 | ¿CÓMO PASAR TU MODELO ESTRUCTURAL DE ROBOT STRUCTURAL ANALYSIS A REVIT? |

## Bottom 5 por vistas (largos maduros)
| Vistas | Empuje | Duración | Título |
|---|---|---|---|
| 38 | ×0,12 | 39:27 | APLICACIÓN DE LAS CONEXIONES METÁLICAS EN PROYECTOS ESTRUCTURALES |
| 46 | ×0,15 | 51:38 | ¿Cuál es el diseño sismorresistente correcto en edificaciones de Hormigón Armado? |
| 48 | ×0,16 | 3:45 | La IA no hace magia: el criterio del BIM Manager que ningún prompt reemplaza (yt1, 12 días) |
| 50 | ×0,16 | 18:34 | ¿CUÁL ES EL PROCESO DE DISEÑO IDEAL PARA TANQUES ELEVADOS? |
| 52 | ×0,17 | 57:17 | IMPORTANCIA DEL DETALLADO DE REFUERZO DE ACERO EN ELEMENTOS DE HORMIGÓN ARMADO |

## Qué tienen en común
- **Arriba:** los 5 son «Cómo + una tarea concreta en un programa o un cálculo» (Revit, Robot, acero, hormigón), de 3,5 a
  10 minutos. En todo el canal, los títulos que empiezan con «Cómo» tienen una mediana de 825 vistas (37 videos); el
  resto, 257 (67 videos). Entre los 39 destacados, 23 empiezan con «Cómo»; entre los 27 hundidos, 4.
- **Abajo:** 4 de 5 son webinars de 18 a 57 minutos con títulos de concepto («Aplicación de…», «Importancia de…», «¿Cuál
  es el… correcto?»): no prometen una tarea. Entre los hundidos, 14 de 27 pasan de 20 minutos.
- **Lo nuevo también está abajo:** yt1 (clip del workshop, título de opinión) lleva 48 vistas a los 12 días. En la
  misma época, el único largo que pasó de ×2 fue «¿Cómo presentar planillas de acero o tablas de despiece en Revit?»
  (6.800).
- Ojo con leerlo de más: el top es viejo (posiciones 57 a 87 de 146) y las mayúsculas y emojis de esos títulos son de
  su época, no la causa. Las reglas de voz de hoy los quitan.

## Experimento de 4 semanas (rendimiento)
- **Hipótesis:** en este canal, el largo que promete una tarea concreta en un programa («Cómo <tarea> en <programa>»)
  junta más vistas que el título de opinión o de concepto.
- **Qué cambia:** proponer a Dayana estos títulos para lo que falta de diciembre: yt4 «Cómo conectar tu GPT a Revit:
  qué cambia y qué no» (100, hoy 73); yt6 «Cómo comprobar en Revit lo que cuenta la IA: 1.880 contra 1.859 muros» (83,
  hoy 73); yt7 «Cómo conectar Claude a Revit con NonicaTab AI Connector (paso a paso)» (83, hoy 73). Los largos de
  enero salen con la misma forma.
- **Cómo se mide:** vistas a los 7 días de yt4, yt6 y yt7 contra las de yt1, yt2, yt3 y yt5 a los 7 días (misma serie,
  mismo formato). Salen del export de Studio o de la Action «YouTube · canal».
- **Revisión:** 2027-01-10.

## No tocar (funciona)
- Los tutoriales cortos de tarea concreta en Revit, Robot o cálculo de acero y hormigón: son 23 de los 39 destacados.
- La duración de 3 a 10 minutos: 30 de los 39 destacados están por debajo de 10 minutos.

## Hallazgo aparte
- El largo «Te convertiremos en un Modelador BIM que genera Ingresos de $80K USD/año…» (posición 11, 411 vistas)
  promete ingresos, lo que va contra «no prometer resultados garantizados, empleo o ingresos». Que Dayana decida si se
  cambia el título.

¿Lo apruebas?
