# Estado · el agente de YouTube de DMA
Estado: agente instalado y exportado el 2026-12-13, sin guardia por decisión de Dayana. Una pieza en borrador: la auditoría corta del canal.

## Qué se hizo
- 2026-12-13 · Instalé el agente con instalar.mjs: 21 archivos nuevos, 0 actualizados, 0 tuyos sin tocar.
- 2026-12-13 · Exporté 12 skills a `.claude/skills/` (auditoria, capitulos, comentarios, cortes, empaque, evolucionar, guion, plan-semanal, referentes, retencion, seo, shorts) desde YouTube Architect 1.0.1. Ninguna usa `${CLAUDE_PLUGIN_ROOT}`; los 17 scripts responden sin el plugin.
- 2026-12-13 · Quité la guardia (`.claude/hooks/`) y su registro en `settings.json`, y los bloqueos de WebFetch a YouTube. Reglas de `CLAUDE.md`, `rules/datos.md` y los dos subagentes ajustadas para permitir yt-dlp, WebFetch de YouTube, Apify y la API.
- 2026-12-13 · Sección «Con la matriz de DMA» en `CLAUDE.md` y carpeta por id de pieza en `rules/trabajo.md`.
- 2026-12-13 · `memoria/videos.csv`: 1006 filas (146 largos y 860 shorts) desde las listas del canal con yt-dlp; 12 con fecha tomada del plan de diciembre.
- 2026-12-13 · Borrador `trabajo/2026-12-13-auditoria/` (auditoria.md + recibo.md), esperando el «sí» de Dayana.

## Qué sigue
- Dayana revisa la auditoría y decide si se proponen los títulos «Cómo…» para yt4 (15-dic), yt6 (18-dic) y yt7 (22-dic). Revisión del experimento: 2027-01-10.
- Traer fecha, likes, comentarios y vistas por video: correr la Action «YouTube · canal» con accion=videos (guarda `matriz-viral/fuentes/youtube/`) o exportar la tabla de YouTube Studio. Con eso, repetir `auditoria.mjs analizar` y completar `videos.csv`.
- Exportar de Studio la retención de yt1 a yt7 para el frente de retención.
- Pedir la primera pieza: el paquete de YouTube (guion, título con miniatura, capítulos y SEO) del primer video largo de la matriz de enero, o shorts sacados de las clases de Vimeo con la skill clips-clases-vimeo.
- En una semana, con algunos resultados: «evoluciona mi agente».

## Pendientes de la revisión (lista de agents/revisor.md del plugin, 2026-12-13)
Revisión hecha en la misma sesión, sin subagentes, una vuelta. Pasan los puntos 1 a 10. Los puntos 11 y 12 no pasan a
propósito, por la decisión de Dayana de ir sin guardia:
- Punto 11: `CLAUDE.md` ofrece yt-dlp y WebFetch de YouTube como puertas de datos y `settings.json` ya no niega
  WebFetch a los dominios de YouTube.
- Punto 12: no existen `.claude/hooks/guardia.mjs` ni `guardia-reglas.json`, y `memoria/videos.csv` no está solo con el
  encabezado (se llenó con los datos del canal).
- Menor: el patrón de campos sin rellenar encuentra `«PT1H2M5S»` en un comentario de `comun.mjs` de cada skill; es un
  ejemplo del código, no un campo.
- Menor: `evolucionar` remite a la guía de conectores de `empezar`, que no viaja con `exportar`.
- Menor: las skills exportadas todavía dicen «sin scraping» o «nunca yt-dlp»; manda la regla 9 de `CLAUDE.md`.
- Menor: `scripts/verificar_matriz_mes.py` solo conoce los meses 09 a 12; para enero hay que sumarlo (con aprobación).

## Decisiones
- 2026-12-13 · El agente se armó con la entrevista de YouTube Architect (`.arquitecto/brief.md`), en modo exprés.
- 2026-12-13 · Sin guardia (Dayana): el agente puede ver todo lo de YouTube. Se mantiene: no publicar, mandar ni gastar sin su «sí», y no pedir ni imprimir llaves.
- 2026-12-13 · `sumar_piezas.py` queda en «ask» en `settings.json`: escribe en `guiones-completos.json`.

- 13-dic · Dayana: Acero se queda en $225 (pauta y correo); colores = los del manual de marca (BRAND-KIT-DMA.md), y en video la paleta de video ya aprobada. Resuelto.
- 13-dic · Action «YouTube · canal» (accion=videos) corrida con la API oficial: `matriz-viral/fuentes/youtube/videos.json` trae los últimos 50 videos (31-oct al 13-dic) con fecha confirmada, vistas, me gusta y comentarios. Canal: 15.100 suscriptores, 1.051 videos, 21,58 M vistas. Usar ese archivo como fuente de fechas y cifras; para más videos, correr la Action con un N mayor.
