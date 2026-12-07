# Plantilla de artes de diciembre 2026

Con esto se generaron los carruseles, posts, historias y anuncios de diciembre
(sistema visual de noviembre + toque navideño + logo Autodesk ATC).

- `gen.py pieza.json salida/` → láminas 1080×1350 (HTML) · `node render.js salida/` las pasa a PNG.
- `ads.py anuncio.json salida/` → anuncios en 1:1, 3:4, 9:16 y 16:9 · `node render-ads.js salida/`.
- `historias.py` → cuadros 1080×1920 desde el calendario · `node render-h.js out/hist`.
- `historias2.py [--limpio]` → los cuadros de historia que se publicaron (foto de fondo + velo azul, v2 del 26-nov). Desde el 1-dic-2026 el cuadro que muestra un post **no lleva botón dibujado** («Toca para ver la publicación», triángulo de play): lleva el texto «Ya está en nuestro perfil 👉 @design_modeling_dg» (opción `perfil` para «Sale el … en nuestro perfil»). Carpeta de trabajo en `HIST_TRABAJO`, salida en `HIST_SALIDA`. La hora del cuadro (después del post) la pone `scripts/programador/plan.py`.
- Historias de video (regla de Dayana, 1-dic-2026): **los videos de historias y reels llevan música incorporada con licencia**, porque por API no se puede elegir la música de Instagram. Se usa la música de la casa generada por código (`video-recursos/scripts/musica_original.py` o `musica_energica.py`, sin muestras de terceros) o Higgsfield `generate_audio` instrumental; nunca canciones comerciales. De fondo, con entrada y salida suaves y a −14 LUFS; si hay voz, muy baja debajo de ella. Comprobar antes de subir: `ffprobe` (pista de audio) y `ffmpeg -af volumedetect` (una pista muda da ≈ −91 dB). Los cuadros de imagen no llevan audio.
- `fmt.sh arte.png prefijo` → adapta una foto a los 4 formatos de pauta con el sello DG | ATC.
- `piezas/` y `ads/`: el texto y la composición de cada pieza. Para cambiar un texto se edita su JSON y se regenera.

Las rutas de las capturas reales apuntan al banco de la sesión (`banco-real/`, sacado de las clases de Vimeo);
si no está, hay que volver a sacarlas. Los fondos se guardaron en JPG (los scripts esperan `fondo-*.png`).
Las artes finales están en la página de aprobación (artefacto «Matriz Diciembre DMA»).
