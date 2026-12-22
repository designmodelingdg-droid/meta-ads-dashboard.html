# Design Modeling Academy: cómo se trabaja en este repositorio

Este repositorio es **público**. No se escriben aquí llaves, teléfonos, correos, ingresos ni datos de
alumnos. Las reglas del contenido, la pauta y el dinero están en `matriz-viral/CLAUDE.md`: se leen
antes de tocar la matriz.

## Herramientas

Regla general: **lo mecánico lo hace un programa; lo que pide criterio lo hace Claude.** Antes de
hacer a mano una de estas tareas, se corre la herramienta y se lee solo su resumen. No hace falta
leer el código. Ninguna sobrescribe ni borra originales.

### Seguir el hilo (lo primero)

- **Al empezar el día y antes de contestar cualquier pregunta sobre una pieza**, corre
  `python3 herramientas/tablero.py`. Dice qué está hecho y sin programar, qué tiene versión de pauta y no está
  en ninguna campaña, qué está en revisión y qué recordatorio se acerca. Lo que salga se le dice a Dayana sin
  esperar a que pregunte.
- **Cada pieza que se hace o se cambia se anota en `matriz-viral/memoria/piezas.json`**: sus versiones
  (orgánico y pauta), dónde está programada y en qué campaña va. Si no está ahí, se pierde.
  - Origen: el 16-dic-2026 el reel motion del Copiloto estaba hecho y no estaba programado ni en pauta, y
    nadie lo dijo.
- **Antes de programar o subir a pauta un video**, corre
  `python3 herramientas/revisar_cierre.py VIDEO.mp4 --uso organico|pauta`. El orgánico tiene que pedir comentar
  la palabra; la pauta tiene que mandar a WhatsApp. Si se para, se cambia de versión. Si el video no tiene voz,
  mira `-cierre.jpg`.
  - Origen: el 16-dic-2026 se publicó en orgánico la versión de pauta del reel «¿Qué es un MCP?».

### Video e imagen

- **Antes de entregar o programar cualquier video**, corre
  `python3 herramientas/revisar_video.py VIDEO.mp4`. Da el formato, la duración, el volumen y para qué
  sirve (reel, historia, short). Deja `hoja.jpg`, `portada.jpg` y `portada-3x4.jpg`. Después **mira
  `hoja.jpg`**: que nada tape la cara y que ningún texto se corte. Eso no lo decide el programa.
- **Antes de poner o cambiar la música bajo la voz** de un video ya editado, corre
  `python3 herramientas/mezclar_voz_musica.py VIDEO.mp4 VOZ.wav MUSICA.wav SALIDA.mp4 [--vol 0.10]`.
  Si la música queda a menos de 15 dB de la voz, se para y no escribe nada.
  - Origen: el reel «¿Qué es un MCP?» salió el 16-dic-2026 con la música a 0.3 y tapaba a Gabriel.
    Hubo que borrarlo y volver a publicarlo.
- **Para generar la música de la casa** y mezclarla en un video que solo tiene voz, corre
  `bash video-recursos/scripts/mezclar_musica.sh VIDEO.mp4 navidad|energica|original SALIDA.mp4`.
- **Para pasar una pieza HTML a imagen**, sea historia, post o portada, corre
  `node herramientas/render_html.mjs PIEZA.html [ancho=1080] [alto=1920]`. Deja `.jpg`, `-prev.jpg` y,
  si es 9:16, `-3x4.jpg`. Avisa si una imagen no cargó o si algo se sale por el ancho. Después **abre
  `-prev.jpg`** y míralo.

### Publicar y programar

- **Para tener el enlace público de un archivo**, sea video o imagen para un post de GoHighLevel,
  corre `python3 herramientas/subir_archivo.py ARCHIVO [ARCHIVO...]`. Sube el archivo, comprueba que
  el enlace responde y deja una línea «archivo → enlace» por cada uno.
- **Después de programar o cambiar posts en GoHighLevel**, guarda la salida de `get-posts` en un
  archivo y corre `python3 scripts/revisar_programacion.py SALIDA.json [--media]`. Revisa las reglas de
  Dayana: 1 de feed al día en Instagram, el ritmo de LinkedIn, el orden historia y post, y la palabra
  «real».
- **Para publicar una historia por API**, sin stickers, corre
  `python3 scripts/publicar_historia.py --url URL --red instagram|facebook|ambas --modo previa` primero.
  Publica solo después del «sí» de Dayana y con la misma huella. Si la historia lleva encuesta,
  pregunta o enlace, se le pasa el archivo a Dayana, porque la API no pone stickers.
- **Para responder un comentario de YouTube**, se lanza la Action «YouTube · canal» (`youtube.yml`) con
  `accion=comentarios`, que lista los últimos con su id, y después con `accion=responder`, el `comentario` y
  el `texto`. La respuesta sale como el canal. El texto lo decide Claude o Dayana, no el programa.
- **Para importar videos a la app de contenido como borrador**, corre
  `python3 -I scripts/programador/subir_video.py LISTA.json --previa` y después sin `--previa`.
- Para programar el mes completo se usa la carpeta `scripts/programador/`, con `preparar.py`,
  `plan.py` y `verificar.py`. Ahí está el flujo del agente `programador-dma`.

### Datos

- Matriz del mes, métricas, pauta, ingresos y CRM: los comandos están en
  `.claude/skills/matriz-mensual/SKILL.md`, en el anexo «Catálogo de datos».

## Mantener las herramientas

- **Cuando una tarea repetida salió bien a mano**, se convierte en herramienta en `herramientas/`.
  El script toma la entrada como argumento, nunca rutas fijas, e imprime un resumen corto. Lleva una
  línea en español arriba que dice qué hace y cómo se corre. Se prueba con el mismo caso y se agrega
  su línea aquí arriba.
- **Una vez al mes**, se revisa esta lista: qué herramienta se usa, cuál falla y cuál sobra. Se
  propone arreglar, juntar o quitar, y no se cambia nada sin el OK de Dayana.
- No se automatiza lo que pide criterio: textos, precios, qué se publica, a quién se le escribe.
