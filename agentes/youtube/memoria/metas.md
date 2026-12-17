# Metas

Lo que el agente empuja. Cada pieza de `trabajo/` dice en su recibo a qué meta sirve.

## Metas de Dayana
- Que cada video largo y cada short del mes salga de la matriz con su id y llegue a Dayana como borrador listo para aprobar.
- [FALTA: meta numérica de YouTube que fije Dayana: vistas, suscriptores o comentarios]

## Cómo se mide
- Número principal: vistas a los 7 días de cada video largo, con sus comentarios al lado (supuesto: la matriz de DMA premia comentarios y aún no hay retención exportada)
- Cada cuánto se revisa: cada lunes
- De dónde sale el número: export de YouTube Studio o la Action «YouTube · canal» (scripts/youtube_api.py con accion=videos, que guarda matriz-viral/fuentes/youtube/); mientras tanto, la lista del canal con yt-dlp (vistas totales y duración de los largos)

## Punto de partida (2026-12-13)
- Medido el 2026-12-13 con yt-dlp (listas del canal): 146 videos largos y 860 shorts.
- Mediana de vistas de los 146 largos: 408,5. Mediana de los 12 largos más recientes con 10 días o más: 147,5. Las vistas vienen redondeadas por YouTube en esa lista.
- [FALTA: vistas a 7 días, fecha, likes y comentarios por video: YouTube pidió inicio de sesión a yt-dlp desde la nube]
- [FALTA: retención a los 30 s y CTR (export de YouTube Studio)]
