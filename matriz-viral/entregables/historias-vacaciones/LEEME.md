# Historias de vacaciones (12-dic-2026 al 4-ene-2027)

Cuadros 1080×1920 de la propuesta aprobada por Dayana el 7-dic (plan en `matriz-viral/matriz/historias-vacaciones-dic.md`). Revisión pieza por pieza en https://claude.ai/artifact/VtZF6bbnVfBS6KfW1eG4u8.

- `*.jpg`: las 48 imágenes finales (P-, R-, C-, D-, S-) y `C-NAV-V.jpg`, el cierre que llevan al final los videos de Navidad.
- `piezas.py`: las genera con el estilo de `plantilla-diciembre/historias2.py` (fuentes de la carpeta de trabajo, `plantilla/fonts`). Render: `NODE_PATH=/opt/node-tools/node_modules node ../plantilla-diciembre/render-h.js out`.
- Los 7 videos no están en el repositorio por su tamaño. Se hicieron con ffmpeg, a 48 kHz y −14 LUFS:
  - V-G1, V-G2, V-G3: gancho de `videos-dma/proyectos/navidad-dic/public/selfie/{robot-a,revit-a,nav1-feed}.mp4` (0–6,2 s, 0–2,95 s y 0–3,6 s), congelado de 2, 3 y 2,5 s, y la pregunta encima a la altura del pecho (PNG transparente). Voz de Gabriel sin música.
  - V-NAV2 y V-NAV3: reels de Navidad del 11 y 17-dic (los que están programados en GHL) + 3,5 s de `C-NAV-V.jpg` con `musica-escondido.wav`.
  - V-RUTA-MASTER y V-RUTA-DIP: `vimeo-clips/editados/pauta/master-ruta/master-ruta-9x16.mp4` (0–28 s) y `diplomado-calculo-ruta/diplomado-calculo-9x16.mp4` (0–39 s), cortados antes del botón final.
