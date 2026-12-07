# Historias de vacaciones · 12-dic-2026 al 4-ene-2027

**Estado: propuesta para que Dayana la apruebe. No hay nada publicado ni programado con este plan.**
Datos usados: `matriz-viral/fuentes/historias/historias.json` (187 cuadros de Instagram del 22-sep al 7-dic, leídos el 7-dic), lo programado hoy en GoHighLevel (`get-posts`, historias del 12-dic al 4-ene, solo lectura) y la matriz de diciembre. Versión para programar: `historias-vacaciones-dic.json` (misma carpeta).

## En corto

- Las historias dejaron de generar conversación. En septiembre salían 7,8 respuestas por día; en lo que va de diciembre, 0,6. El primer cuadro llegaba a unas 309 personas (mediana); ahora a 142.
- Las que funcionaron tenían un patrón: Gabriel planteaba un problema concreto y el último cuadro decía «Responde PALABRA y te lo mando», con un recurso gratis. Las que fallan solo comparten («Hoy en el feed», «Ya vieron…»): 8 cuadros así, 1 respuesta en total.
- Propuesta: cada día tiene 3 momentos. A la mañana va una pregunta que se contesta con un número o una palabra. Al mediodía va la respuesta y cómo es el producto por dentro. En la tarde va la venta o la prueba social, con una palabra clave.
- Son 24 días y 73 cuadros, todos sin sticker, que en GoHighLevel son 146 publicaciones entre Instagram y Facebook. Se reaprovechan los 18 cuadros que ya están programados y hay que producir 50 piezas nuevas: 43 imágenes y 7 videos cortos.
- La venta fuerte va 2 días por semana, siempre de Navidad: 16, 18, 21, 23, 28 y 30-dic y 4-ene. No se vende el 24, 25 y 31-dic ni el 1-ene. El Máster va sin precio y Acero sin precio.
- Lo que bloquea es una sola cosa. Las respuestas a una historia llegan como DM a GoHighLevel. **Dayana tiene que confirmar antes del jueves que el workflow «Palabras Claves en Historias IG» contesta NIVEL, ACERO, ZAPATA, MEMORIA y NAVIDAD.** Si alguna no está, ese cierre se cambia por «Comenta PALABRA en el post», que contesta OpenReply.

---

## 1. Diagnóstico: qué historias funcionaron y por qué

### Mes a mes

| Mes | Días con historia | Cuadros por día | % de cuadros que son imagen | Alcance del 1.er cuadro (mediana) | Abandono del 1.er cuadro (salir + saltar cuenta) | Respuestas | Respuestas por día |
|---|---|---|---|---|---|---|---|
| Septiembre (desde el 22) | 6 | 4,2 | 4 % | 309 | 30 % | 47 | 7,8 |
| Octubre | 26 | 2,8 | 5 % | 254 | 29 % | 49 | 1,9 |
| Noviembre | 25 | 2,7 | 51 % | 171 | 30 % | 38 | 1,5 |
| Diciembre (1 al 6) | 7 | 3,0 | 43 % | 142 | 35 % | 4 | 0,6 |

Los únicos 6 días con 10 respuestas o más:

| Día | Qué era | Alcance | Respuestas |
|---|---|---|---|
| 29-sep | Secuencia de 4 videos de Gabriel: «Te devolvieron la memoria y NO ERA EL CÁLCULO» → «Guía + plantilla + Excel GRATIS. Responde MEMORIA» | 828 → 619 | 27 |
| 22-sep | Gabriel con los scripts de Dynamo → «Son 5 scripts. Responde DYNAMO y te los mando» | 781 → 612 | 16 |
| 7-nov | Un video suelto por la noche (en los datos no quedó su texto) | 1.256 | 17 |
| 27-oct | Cuenta con números: «a 5 USD por m², una vivienda de 3 niveles te paga 14,71 la hora» | 467 → 369 | 12 |
| 20-oct | Pandeo lateral-torsional, con cierre de recurso de ACERO | 608 → 470 | 11 |
| 24-nov | Chuleta de uniones en acero (soldada o empernada) | 571 → 429 | 10 |

### Qué se ve en los datos

1. **Sin palabra y sin un recurso concreto, nadie responde.** Los 8 cuadros con «Responde…» en el texto reunieron 45 de las 138 respuestas del periodo. Los que solo comparten un post sacaron 1 respuesta entre 8.
2. **Lo que sube el alcance es la conversación.** Los días con muchas respuestas también tuvieron el alcance más alto. Instagram dice que en historias pesan la probabilidad de que la persona toque la historia y le dé me gusta, y el historial de interacción con la cuenta, que incluye los DM ([Instagram](https://about.instagram.com/blog/announcements/instagram-ranking-explained), [Social Media Today sobre Mosseri, 2025](https://www.socialmediatoday.com/news/instagram-stories-ranking-factors-2025/738541/)). Si un día no hay respuestas, al día siguiente la historia le llega a menos gente.
3. **El horario de la mañana no ayuda.** La mediana del primer cuadro fue de 166 personas antes de las 12:00, 216 entre las 12:00 y las 18:00 y 291 después de las 18:00. Desde noviembre casi todo sale a las 9:00. El mes y el tipo de pieza también influyen, así que esto es una tendencia y no una prueba.
4. **El problema no es la imagen fija.** Por cuadro, la imagen fija y el video sacan casi las mismas respuestas (0,73 y 0,75). Lo que cambió desde noviembre es el contenido: «Hoy en el feed», cajas y encuestas que se iban a poner a mano y muchas veces no se pusieron, y casi ningún cuadro de Gabriel planteando un problema.
5. **Nadie ve el producto por dentro.** En 187 cuadros casi no aparecen el campus, una clase, un certificado ni un alumno. Dayana lo dijo: las historias son para que se entienda qué vendemos y cómo.

### Qué hace el nicho

- Las historias de otras cuentas no se pueden medir: duran 24 horas y la API de Meta no las entrega de cuentas ajenas. `competencia.json` solo trae posts. No se gastó Apify.
- Las guías de venta por historias que revisamos coinciden en una secuencia de 3 a 5 cuadros: gancho o pregunta, contexto o prueba, oferta y una llamada a responder. La venta se cierra en el DM ([guía de Andrea Rubiano](https://d1yei2z3i6k35z.cloudfront.net/6054527/65df7ff233e05_GuiahistoriasquevendenporAndreaRubiano.pdf), [Platzi](https://platzi.com/cursos/ig-stories/creacion-de-historias-en-instagram-para/), [Creatorflow](https://creatorflow.so/es/learn/story-automation)). Es la estructura que Dayana usaba: interacción, respuesta y venta.
- Los anuncios que más tiempo llevan activos en el nicho (`patrones-virales-dma`) tienen una persona real, una prueba visual (la clase, el modelo, los alumnos) y una oferta clara. Eso es lo que va al mediodía y en la tarde.

---

## 2. La estructura diaria nueva

| Momento | Hora (Ecuador) | Qué es | Cómo se pide la interacción, sin sticker |
|---|---|---|---|
| **Mañana · gancho** | 8:30 (sáb y dom, 9:30) | Una pregunta del tema del post del día, con 2 a 4 opciones numeradas. Si hay material, la hace Gabriel con un corte de 6 a 8 s de un video suyo | «Respóndeme el número 👇» escrito en la imagen, con la barra de respuesta dibujada como en los cierres ya aprobados |
| **Mediodía · respuesta y producto por dentro** | 12:30 | La respuesta correcta, con el dato del post aprobado, más un cuadro del producto por dentro: clase, campus, herramienta, certificado o ruta del programa. Si muestra el post del día, «Ya está en nuestro perfil 👉 @design_modeling_dg» | No pide nada: solo da valor |
| **Tarde · venta o prueba social** | 19:30 | Los días de venta, video o cierre de Navidad con precio. Los demás días, un testimonio o un recurso gratis | «Respóndeme PALABRA» (lo contesta GoHighLevel) o «Comenta PALABRA en el post de hoy» (lo contesta OpenReply) |
| Saludo | 10:30 | 24, 25 y 31-dic y 1-ene: un cuadro con el arte del post de ese día | Ninguna. Sin venta |

Reglas:
- **Como máximo 4 cuadros por día.** Es la regla de la casa y los datos la sostienen: con 5 cuadros la retención caía. Sábado y domingo llevan 2 o 3, y los feriados, 1.
- **Venta fuerte solo 2 días por semana.** Semana del 14 al 20: 16 y 18. Semana del 21 al 27: 21 y 23. Semana del 28 al 3: 28 y 30. Además, el 4-ene, último día completo de la promo. Los demás días la tarde es un recurso gratis o una prueba social.
- **Navidad:** «40 cursos a $46.50 (antes $154.99) hasta el 5 de enero a las 23:59». Sin «certificación Autodesk» en los cuadros de la promo, y «Design Modeling Academy» completo. **El Máster, sin precio. Acero, sin precio:** los $225 solo van en pauta y correo.
- **Nunca se inventa el resultado de una votación.** El cuadro del mediodía dice cuál es la respuesta correcta, no «el 70 % dijo…»: cuando se programa, nadie sabe todavía qué votó la gente.
- **Las palabras:** «Respóndeme PALABRA» solo con palabras que conteste GoHighLevel. Las que viven solo en OpenReply van como «Comenta PALABRA en el post», según la regla del 1-dic.
- **Música:** los videos nuevos la llevan incorporada, salvo los cortes en que Gabriel habla a cámara. Las imágenes no llevan sonido.
- Los cuadros que iban a mano en la matriz de diciembre (encuestas, quiz, cajas de preguntas, enlaces a YouTube) se quitan todos: la interacción pasa al texto de la imagen.

### Palabras clave durante las vacaciones

| Palabra | Dónde se pide | Quién contesta | Qué falta |
|---|---|---|---|
| NIVEL, ACERO, ZAPATA, MEMORIA | «Respóndeme» en la historia | GoHighLevel, por DM | **Que Dayana confirme que están en el workflow «Palabras Claves en Historias IG».** Las de comentario de NIVEL y MEMORIA en GHL están apagadas, pero eso es otro workflow |
| NAVIDAD | «Respóndeme» en la historia | GoHighLevel, por DM | Lo mismo. Respaldo: «Comenta NAVIDAD en cualquier post». La campaña de OpenReply escucha cualquier publicación y está encendida |
| Números (1, 2, 3, 4) | Pregunta de la mañana | Nadie: el cuadro del mediodía da la respuesta | Llegan como DM a GoHighLevel. Si el bot contesta cualquier DM, comprobar que no responda algo raro a un «2» |
| COTIZA, MCP, GUIA | «Comenta… en el carrusel» | OpenReply | COTIZA la enciende la tarea diaria el 12-dic y MCP, el 15-dic. GUIA la crea el flujo cuando sale el post |
| MÁSTER | «Comenta MÁSTER en el post» (3-ene) | OpenReply, que manda al WhatsApp de ventas | Que alguien de ventas atienda el WhatsApp esos días |
| DIPLOMADO | «Comenta DIPLOMADO en el post» (2-ene) | OpenReply, **pero hoy no hay campaña para ese post** | Crearla atada al post del 2-ene ese mismo día, o quitar la frase del cuadro |
| ESTRUCTURAS y BIM | Se retiran | — | ESTRUCTURAS no tiene automatización y en GoHighLevel no consta ningún workflow de BIM |

---

## 3. Plan día por día (12-dic al 4-ene)

Para leer la tabla: «P-» es una pregunta, «R-» una respuesta, «C-» un cierre con palabra, «D-» un cuadro del producto por dentro, «S-» un saludo y «V-» un video. Si una pieza dice «ya existe», el archivo ya está hecho o ya está programado. Las horas son de Ecuador (UTC−5): 19:30 de Ecuador es 00:30Z del día siguiente. El JSON trae la hora en UTC de cada cuadro.

### Sáb 12-dic · fin de semana

Feed del día: post «1,4 y 1,7 o 1,2 y 1,6: no se mezclan» (MEMORIA) · 18:00 Acero orgánico 1.

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 09:30 | Mañana · gancho | **P-01** (nueva). Plantilla «Pregunta del día» (azul, titular Bebas, barra de respuesta dibujada «1 · 2 · Enviar») | ¿Con qué factores diseñas tú? 1 = 1,4 y 1,7 · 2 = 1,2 y 1,6. Respóndeme el número 👇 | número |
| 19:30 | Tarde · venta o prueba social | **R-01** (nueva). Plantilla «La respuesta» con la portada del post del día | Las dos valen, pero no mezcladas: cada combinación trae su φ. Si mayoras con 1,2 y 1,6 y reduces el cortante con 0,85, te regalas un 13 % de resistencia que no existe. Ya está en nuestro perfil 👉 @design_modeling_dg | — |
| 19:31 | Tarde · venta o prueba social | **C-MEMORIA** (nueva). Cierre naranja «RESPÓNDEME MEMORIA» (mismo estilo que los cierres ya aprobados) | Respóndeme MEMORIA y te mando la plantilla de memoria de cálculo. | MEMORIA |

### Dom 13-dic · fin de semana

Feed del día: carrusel honorarios (COTIZA, TEMARIO).

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 09:30 | Mañana · gancho | **P-02** (nueva). Pregunta del día | ¿Cuántas rondas de revisión incluyes en tu cotización? 1 = ninguna · 2 = una · 3 = dos · 4 = las que pidan. Respóndeme el número 👇 | número |
| 19:30 | Tarde · venta o prueba social | **R-02** (nueva). La respuesta + portada del carrusel | Si respondiste 4, ahí se va la plata: cotiza por entregable, deja escritas las rondas incluidas y ponle precio a la siguiente antes de firmar. Comenta COTIZA en el carrusel de hoy y te mando el cotizador de honorarios. Ya está en nuestro perfil 👉 @design_modeling_dg | COTIZA |

### Lun 14-dic · valor

Feed del día: reel «Así se ve por dentro un curso de la promo» (fragmento de clase 1, NAVIDAD).

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 08:30 | Mañana · gancho | **P-03** (nueva). Pregunta del día con foto de nave (banco de imágenes) → *reusar el hueco de g-1214-c1 (edit-post: medio nuevo, 13:30Z)* | Correas de una nave sin cielo raso, carga viva: ¿qué límite de deflexión usas? 1 = L/180 · 2 = L/240 · 3 = L/360. Respóndeme el número 👇 | número |
| 12:30 | Mediodía · respuesta / por dentro | **R-03** (nueva). La respuesta | Es la 1: L/180 con carga viva (L/120 con carga total), IBC 2021, tabla 1604.3. Con L/360 «por seguridad» sobredimensionas las correas. El sábado 19 sale el carrusel con todos los límites 👉 @design_modeling_dg | — |
| 12:31 | Mediodía · respuesta / por dentro | **nav-fragmento-clase-1-reel** (ya existe). El reel del feed de hoy como historia (ya tiene música) | Así se ve por dentro un curso de la promo. Ya está en nuestro perfil 👉 @design_modeling_dg | — |
| 19:30 | Tarde · venta o prueba social | **historia test de nivel BIM (con música, cierra «Respóndeme NIVEL»)** (ya existe). Video ya hecho el 1-dic: …/externos/videos/1ae0656c-…/01-historia-test-nivel-bim-musica-01dic.mp4 | ¿En qué nivel BIM estás? Respóndeme NIVEL y te mando el test (20 preguntas, 5 minutos). | NIVEL |

### Mar 15-dic · valor

Feed del día: reel de Gabriel «Ratios de 1,4» (ACERO, TEMARIO).

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 08:30 | Mañana · gancho | **V-G1** (nueva). Gabriel a cámara: corte de 6-8 s del gancho de robot-a.mp4 (el reel del día), título a la altura del pecho, sin música añadida | Tu modelo da ratios de 1,4. ¿Qué haces? 1 = subo el perfil · 2 = reviso el modelo. Respóndeme el número 👇 | número |
| 12:30 | Mediodía · respuesta / por dentro | **g-1215-texto** (ya existe). Ya programado → *edit-post: 15:45Z → 17:30Z* | Antes de cambiar la sección: apoyos, longitudes de pandeo y viento. | — |
| 12:31 | Mediodía · respuesta / por dentro | **D-01** (nueva). «Por dentro»: captura real de la herramienta de las 5 verificaciones (campus/verificaciones-acero.png) en marco 9:16 | Así se ve la herramienta de las 5 verificaciones que hago antes de dar por buena una nave. | — |
| 19:30 | Tarde · venta o prueba social | **g-1215-acero** (ya existe). Ya programado → *edit-post: 15:46Z → 00:30Z del 16-dic* | Respóndeme ACERO y te mando las 5 verificaciones. | ACERO |

### Mié 16-dic · VENTA FUERTE (Navidad)

Feed del día: carrusel conector MCP (MCP) · 18:00 tutorial t1.

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 08:30 | Mañana · gancho | **P-04** (nueva). Pregunta del día (fondo de manos sobre un plano, el mismo de la encuesta que iba a mano) | ¿Tu IA te dice de dónde sacó el método? 1 = Sí · 2 = Nunca. Respóndeme el número 👇 | número |
| 12:30 | Mediodía · respuesta / por dentro | **g-1216-mcp1** (ya existe). Ya programado → *edit-post: 15:15Z → 17:30Z* | ¿Tu IA te dice con qué método revisó tu plano? Ya está en nuestro perfil 👉 @design_modeling_dg | — |
| 12:31 | Mediodía · respuesta / por dentro | **g-1216-mcp3** (ya existe). Ya programado → *edit-post: 15:45Z → 17:31Z* | Comenta MCP en el carrusel y te mando el enlace para pedir el conector gratis. | MCP |
| 19:30 | Tarde · venta o prueba social | **g-1216-navregalo** (ya existe). Ya programado (video con música; cierra con «Comenta NAVIDAD») → *edit-post: 15:00Z → 00:30Z del 17-dic* | Cursos BIM con IA aplicada a $46.50 (antes $154.99), hasta el 5 de enero. | NAVIDAD |

### Jue 17-dic · valor

Feed del día: carrusel «No tengo tiempo» (MÁSTER) · 19:00 reel Navidad «¿No sabes qué regalar?».

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 08:30 | Mañana · gancho | **g-1217-selfie** (ya existe). Gabriel a cámara (selfie ya programada, sin música) → *edit-post: 14:00Z → 13:30Z* | Este año, ¿cuántas veces te devolvieron un cálculo que estaba bien? | — |
| 12:30 | Mediodía · respuesta / por dentro | **g-1217-luis** (ya existe). Ya programado → *edit-post: 14:30Z → 17:30Z* | «Una inversión clave para mantenerse vigente en la ingeniería moderna.» — Luis Fernández, alumno del diplomado. | — |
| 12:31 | Mediodía · respuesta / por dentro | **V-RUTA-DIP** (nueva). «Por dentro»: 8-10 s de RutaDiplomado-vertical (composición ya hecha en historias-dma), con música de la casa, sin precio | Así se avanza en el diplomado: grabado, a tu ritmo, módulo por módulo. | — |
| 19:30 | Tarde · venta o prueba social | **C-MEMORIA** (nueva). Cierre MEMORIA (el mismo del 12-dic) → *reusar el hueco de g-1217-estructuras (edit-post: medio C-MEMORIA, 00:30Z del 18-dic). Si Dayana prefiere dejar ESTRUCTURAS, solo si una persona del equipo de ventas contesta esos DM en vacaciones* | Respóndeme MEMORIA y te mando la plantilla de memoria de cálculo, para que no te la devuelvan por la escritura. | MEMORIA |

### Vie 18-dic · VENTA FUERTE (Navidad)

Feed del día: carrusel «Regala un curso» (NAVIDAD) · YouTube yt6.

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 08:30 | Mañana · gancho | **P-05** (nueva). Pregunta del día con toque navideño | ¿A quién le regalarías un curso esta Navidad? 1 = a un colega · 2 = a mi equipo · 3 = a mí mismo 😅 Respóndeme el número 👇 | número |
| 12:30 | Mediodía · respuesta / por dentro | **D-02** (nueva). «Por dentro»: así se regala, 3 pasos sobre capturas reales de la landing (correo de quien lo recibe → le llega el acceso → certificado al terminar) | Así se regala un curso: pones el correo de quien lo recibe y el acceso le llega directo, con su certificado al terminar. Ya está en nuestro perfil 👉 @design_modeling_dg | — |
| 12:31 | Mediodía · respuesta / por dentro | **g-1218-horario** (ya existe). Ya programado → *edit-post: 15:45Z → 17:31Z (confirmar el texto con Dayana)* | Del 24 al 25 y del 31 al 1 el equipo descansa. El resto de días respondemos como siempre. | — |
| 19:30 | Tarde · venta o prueba social | **V-NAV3** (nueva). Montaje: reel de Gabriel «¿No sabes qué regalar?» (nav3-feed, salió ayer a las 19:00) + cierre de 3 s «Respóndeme NAVIDAD» | ¿No sabes qué regalar? Respóndeme NAVIDAD y te mando los 40 cursos a $46.50. Hasta el 5 de enero. | NAVIDAD |

### Sáb 19-dic · fin de semana

Feed del día: carrusel deflexiones (ACERO) · 18:00 tutorial t2.

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 09:30 | Mañana · gancho | **P-06** (nueva). Pregunta del día | Vigas de entrepiso, carga viva: ¿L/180 o L/360? 1 = L/180 · 2 = L/360. Respóndeme el número 👇 | número |
| 19:30 | Tarde · venta o prueba social | **R-06** (nueva). La respuesta + portada del carrusel | L/360. Con L/180 la viga vibra y fisura los acabados. Todos los límites (IBC 2021, tabla 1604.3) en el carrusel de hoy. Ya está en nuestro perfil 👉 @design_modeling_dg | — |
| 19:31 | Tarde · venta o prueba social | **g-1214-acero** (ya existe). Cierre ACERO ya programado para el 14-dic → *edit-post: 14-dic 14:30Z → 20-dic 00:31Z* | Respóndeme ACERO y te mando las 5 verificaciones que hago antes de dar por buena una nave. | ACERO |

### Dom 20-dic · fin de semana

Feed del día: reel «3 niveles a la misma altura» (NIVEL) · 18:00 Acero orgánico 2.

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 09:30 | Mañana · gancho | **P-07** (nueva). Pregunta del día | ¿Revisas niveles duplicados antes de entregar un modelo? 1 = siempre · 2 = nunca · 3 = ¿eso pasa? Respóndeme el número 👇 | número |
| 19:30 | Tarde · venta o prueba social | **R-07** (nueva). La respuesta + fotograma del reel | Pasa. La IA encontró 3 niveles a la misma altura (8,70 m) en un modelo real. Míralo en el reel de hoy. Ya está en nuestro perfil 👉 @design_modeling_dg | — |
| 19:31 | Tarde · venta o prueba social | **testimonio de Mark (30 s)** (ya existe). Video del 3-dic (scratchpad hist1203), con su voz y música baja | Lo que cambió para Mark con la Especialización en Acero. | — |

### Lun 21-dic · VENTA FUERTE (Navidad)

Feed del día: carrusel «Le pediste que modelara y no hizo nada» (GUIA).

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 08:30 | Mañana · gancho | **P-08** (nueva). Pregunta del día → *reusar el hueco de g-1221-bim (edit-post: medio P-08, 13:30Z)* | Conectaste la IA a Revit, le pediste que modelara y no hizo nada. ¿Por qué? 1 = está mal instalada · 2 = la conexión solo lee · 3 = Revit no deja. Respóndeme el número 👇 | número |
| 12:30 | Mediodía · respuesta / por dentro | **R-08** (nueva). La respuesta + portada del carrusel | La 2. La conexión que mostramos en vivo (ChatGPT + pyRevit + un servidor MCP de código abierto) consulta el modelo: no crea, no mueve, no borra. Comenta GUIA en el carrusel de hoy y te mando la guía Revit + IA. Ya está en nuestro perfil 👉 @design_modeling_dg | GUIA |
| 12:31 | Mediodía · respuesta / por dentro | **clip del workshop c3-conexion (o s3-conectar-chatgpt)** (ya existe). Clip ya editado del workshop del 17-nov, recortado a 15 s con música | Así fue en vivo, en el workshop. | — |
| 19:30 | Tarde · venta o prueba social | **g-1221-navequipo** (ya existe). Ya programado (video Navidad) → *edit-post: 15:00Z → 00:30Z del 22-dic* | Cursos BIM con IA aplicada a $46.50, hasta el 5 de enero. | NAVIDAD |

### Mar 22-dic · valor

Feed del día: reel «Sabes Revit, pero no sabes BIM» (TEST, MÁSTER).

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 08:30 | Mañana · gancho | **V-G2** (nueva). Gabriel a cámara: corte de 6-8 s del gancho de revit-a.mp4, título a la altura del pecho | ¿Tú eres de Revit o de BIM? 1 = Revit · 2 = BIM. Respóndeme el número 👇 | número |
| 12:30 | Mediodía · respuesta / por dentro | **R-09** (nueva). La respuesta | Revit es el programa. BIM es saber qué información lleva cada elemento, quién la usa y cuándo se entrega. Ya está en nuestro perfil 👉 @design_modeling_dg | — |
| 12:31 | Mediodía · respuesta / por dentro | **V-RUTA-MASTER** (nueva). «Por dentro»: 8-10 s de RutaMaster-vertical (bloques modelado → coordinación → gestión → IA), música de la casa, SIN precio | Así se pasa de modelar a coordinar: por bloques, empezando por el que resuelve tu problema de hoy. | — |
| 19:30 | Tarde · venta o prueba social | **C-NIVEL** (nueva). Cierre naranja «RESPÓNDEME NIVEL» | Respóndeme NIVEL y te mando el test para ver en qué bloque estás (5 minutos). | NIVEL |

### Mié 23-dic · VENTA FUERTE (Navidad)

Feed del día: post «¿Qué curso te toca?» (NAVIDAD) · 18:00 tutorial t3.

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 08:30 | Mañana · gancho | **P-10** (nueva). Pregunta del día | ¿Qué haces todos los días? 1 = arquitecto · 2 = ingeniero civil · 3 = dibujante. Respóndeme el número y a mediodía te digo qué curso te toca 👇 | número |
| 12:30 | Mediodía · respuesta / por dentro | **R-10** (nueva). La respuesta, con los 3 íconos | 1 → Diseño y Modelado BIM aplicado a Arquitectura · 2 → Diseño Estructural en Hormigón Armado en Edificaciones · 3 → AutoCAD 2D o Planos Estructurales con BIM. Cada uno a $46.50 (antes $154.99). | — |
| 12:31 | Mediodía · respuesta / por dentro | **D-04** (nueva). «Por dentro»: 2 capturas reales del nuevo Campus Design Modeling Academy (web y app Android) | Así se ve el campus por dentro: web y app, a tu ritmo. | — |
| 19:30 | Tarde · venta o prueba social | **C-NAV-1** (nueva). Cierre Navidad «RESPÓNDEME NAVIDAD» con precio | Último día hábil antes de Navidad. Respóndeme NAVIDAD y te mando los 40 cursos a $46.50. Hasta el 5 de enero a las 23:59. | NAVIDAD |

### Jue 24-dic · saludo, sin venta

Feed del día: post «Feliz Nochebuena».

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 10:30 | Saludo (sin venta) | **S-01** (nueva). Versión 9:16 del arte del post de Nochebuena | Feliz Nochebuena de parte de todo el equipo de Design Modeling Academy 🎄 | — |

### Vie 25-dic · saludo, sin venta

Feed del día: post «Feliz Navidad».

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 10:30 | Saludo (sin venta) | **S-02** (nueva). Versión 9:16 del arte del post de Navidad | Feliz Navidad 🎄 Gracias por este año con nosotros. | — |

### Sáb 26-dic · fin de semana

Feed del día: carrusel «Haces todo dos veces» (BIM).

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 09:30 | Mañana · gancho | **P-11** (nueva). Pregunta del día | ¿Cuántas horas a la semana se te van en volver a medir? 1 = menos de 2 · 2 = de 2 a 5 · 3 = más de 5. Respóndeme el número 👇 | número |
| 19:30 | Tarde · venta o prueba social | **R-11** (nueva). La respuesta + portada del carrusel | En un modelo BIM la cantidad sale del mismo elemento que dibujas: cambias el muro y la tabla se actualiza. Te lo contamos en el carrusel de hoy. Ya está en nuestro perfil 👉 @design_modeling_dg | — |
| 19:31 | Tarde · venta o prueba social | **C-NIVEL** (nueva). Cierre NIVEL (el mismo del 22-dic) | Respóndeme NIVEL y te mando el test para ver en qué nivel BIM estás. | NIVEL |

### Dom 27-dic · fin de semana

Feed del día: reel «5 medidas de una zapata» (ZAPATA).

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 09:30 | Mañana · gancho | **P-12** (nueva). Pregunta del día | ¿Dónde revisas el cortante en una dirección de tu zapata? 1 = en la cara de la columna · 2 = a d · 3 = a d/2. Respóndeme el número 👇 | número |
| 19:30 | Tarde · venta o prueba social | **R-12** (nueva). La respuesta + fotograma del reel | La 2: a d de la cara. El punzonamiento va a d/2 y la flexión, en la cara (ACI 318-19; revisa tu norma local). Las 5 medidas en el reel de hoy. Ya está en nuestro perfil 👉 @design_modeling_dg | — |
| 19:31 | Tarde · venta o prueba social | **g-1223-cimentaciones** (ya existe). Ya programado para el 23-dic → *edit-post: 23-dic 14:00Z → 28-dic 00:31Z* | Las 5 cimentaciones y cuándo va cada una. Guárdalo. | — |
| 19:32 | Tarde · venta o prueba social | **g-1223-zapata** (ya existe). Ya programado para el 23-dic → *edit-post: 23-dic 14:01Z → 28-dic 00:32Z* | Respóndeme ZAPATA y te mando la calculadora de zapatas gratis. | ZAPATA |

### Lun 28-dic · VENTA FUERTE (Navidad)

Feed del día: reel «Otra clase por dentro: cimentaciones» (NAVIDAD) · 18:00 Acero orgánico 3.

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 08:30 | Mañana · gancho | **V-G3** (nueva). Gabriel a cámara: corte de 6-8 s de nav1-feed («Me voy de vacaciones…») | Los jefes siguen de vacaciones 😎 ¿Aprovechaste estos días para aprender algo? 1 = sí · 2 = todavía no. Respóndeme el número 👇 | número |
| 12:30 | Mediodía · respuesta / por dentro | **nav-fragmento-clase-2-reel** (ya existe). El reel del feed de hoy como historia (ya tiene música) | Otra clase por dentro: cimentaciones. Ya está en nuestro perfil 👉 @design_modeling_dg | — |
| 12:31 | Mediodía · respuesta / por dentro | **D-05** (nueva). «Por dentro»: el certificado real de Design Modeling DG S.A.S. (sin QR, firma ni datos personales) | Al terminar, tu certificado. | — |
| 19:30 | Tarde · venta o prueba social | **C-NAV-2** (nueva). Cierre Navidad con cuenta de días | Quedan 8 días. 40 cursos a $46.50 (antes $154.99) hasta el 5 de enero. Respóndeme NAVIDAD y te mando el enlace. | NAVIDAD |

### Mar 29-dic · valor

Feed del día: carrusel «Te pidieron coordinar» (NIVEL, MÁSTER) · YouTube niveles duplicados.

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 08:30 | Mañana · gancho | **P-13** (nueva). Pregunta del día | ¿Cuántos choques llevaste a tu última reunión de coordinación? 1 = menos de 50 · 2 = de 50 a 300 · 3 = más de 300 · 4 = todavía no coordino. Respóndeme el número 👇 | número |
| 12:30 | Mediodía · respuesta / por dentro | **R-13** (nueva). La respuesta + portada del carrusel | Coordinar no es correr el programa de choques: filtra con tolerancias, agrupa por nivel y sistema, y lleva a la mesa solo lo que necesita una decisión, con responsable y fecha. Ya está en nuestro perfil 👉 @design_modeling_dg | — |
| 12:31 | Mediodía · respuesta / por dentro | **V-RUTA-MASTER** (ya existe). El del 22-dic, otra vez (bloque de coordinación) | Coordinar es un bloque del Máster: se aprende. | — |
| 19:30 | Tarde · venta o prueba social | **g-1228-nivel** (ya existe). Ya programado para el 28-dic → *edit-post: 28-dic 14:30Z → 30-dic 00:30Z* | Respóndeme NIVEL y te mando el test para ver si estás listo para coordinar. | NIVEL |

### Mié 30-dic · VENTA FUERTE (Navidad)

Feed del día: post «¿Cuánto pesa cada varilla?» (NIVEL).

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 08:30 | Mañana · gancho | **P-14** (nueva). Pregunta del día con foto de varillas (banco) | Sin tabla: ¿cuánto pesa una varilla de 12 mm y 12 m? 1 = 8 kg · 2 = 10,66 kg · 3 = 12 kg. Respóndeme el número 👇 | número |
| 12:30 | Mediodía · respuesta / por dentro | **R-14** (nueva). La respuesta | La 2: 0,888 kg/m × 12 m = 10,66 kg. Peso por metro = 0,00617 × d² (d en mm). | — |
| 12:31 | Mediodía · respuesta / por dentro | **g-1230-tabla** (ya existe). Ya programado → *edit-post: 15:15Z → 17:31Z* | La tabla de pesos por varilla. Para tu primer presupuesto de 2027. Ya está en nuestro perfil 👉 @design_modeling_dg | — |
| 19:30 | Tarde · venta o prueba social | **V-NAV2** (nueva). Montaje: reel de Gabriel «Este año te tengo un regalo…» (nav2-feed) + cierre de 3 s «Respóndeme NAVIDAD» | Últimos días del año: cursos a $46.50 hasta el 5 de enero. Respóndeme NAVIDAD. | NAVIDAD |

### Jue 31-dic · saludo, sin venta

Feed del día: post «Cierre de 2026» (NIVEL).

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 10:30 | Saludo (sin venta) | **S-03** (nueva). Versión 9:16 del arte del post de fin de año | Gracias por este 2026. Nos vemos en enero con más BIM e IA 🥂 | — |

### Vie 1-ene · saludo, sin venta

Feed del día: post «Feliz 2027».

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 10:30 | Saludo (sin venta) | **S-04** (nueva). Versión 9:16 del arte del post de año nuevo | Feliz 2027 de parte de todo el equipo de Design Modeling Academy ✨ | — |

### Sáb 2-ene · fin de semana

Feed del día: post «Hice tres cursos de Revit…» (DIPLOMADO) · 18:00 Acero orgánico 4.

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 09:30 | Mañana · gancho | **P-15** (nueva). Pregunta del día | ¿Cuántos cursos de Revit hiciste en 2026? 1 = ninguno · 2 = uno · 3 = tres o más. Respóndeme el número 👇 | número |
| 19:30 | Tarde · venta o prueba social | **R-15** (nueva). La respuesta + portada del post → *reusar el hueco de g-0104-diplomado (edit-post: medio R-15, 3-ene 00:30Z). Solo si existe la campaña DIPLOMADO atada al post del 2-ene; si no, quitar la última frase* | Los cursos enseñan botones; un proyecto se entrega con un orden: qué se modela, con qué información y para quién. El Diplomado BIM es grabado: empiezas hoy. Comenta DIPLOMADO en el post de hoy y te mando gratis el primer módulo. Ya está en nuestro perfil 👉 @design_modeling_dg | DIPLOMADO |

### Dom 3-ene · fin de semana

Feed del día: post testimonio de Albino Piñeiro (MÁSTER).

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 09:30 | Mañana · gancho | **P-16** (nueva). Pregunta del día | ¿En qué bloque te ves empezando 2027? 1 = modelado · 2 = coordinación · 3 = gestión · 4 = IA. Respóndeme el número 👇 | número |
| 19:30 | Tarde · venta o prueba social | **R-16** (nueva). Prueba social: cita sobre la portada del post | «La mejor decisión que he tomado en mi formación profesional.» — Albino Piñeiro, egresado del Diplomado BIM. Su siguiente paso: el Máster por bloques. La cohorte empieza en febrero. Comenta MÁSTER en el post de hoy y agendamos 20 minutos. Ya está en nuestro perfil 👉 @design_modeling_dg | MÁSTER |

### Lun 4-ene · VENTA FUERTE (Navidad, último día completo)

Feed del día: post «Los jefes vuelven mañana» (NAVIDAD).

| Hora | Momento | Qué se ve | Texto del cuadro | Palabra |
|---|---|---|---|---|
| 08:30 | Mañana · gancho | **P-17** (nueva). Pregunta del día (tema «los jefes vuelven») | Mañana vuelven los jefes 😬 ¿Llegas a enero sabiendo lo mismo que en diciembre? 1 = sí · 2 = no, ya me puse al día. Respóndeme el número 👇 | número |
| 12:30 | Mediodía · respuesta / por dentro | **D-04** (ya existe). El campus por dentro (el del 23-dic) | Así se ve el campus: web y app, a tu ritmo, con certificado al terminar. Ya está en nuestro perfil 👉 @design_modeling_dg | — |
| 19:30 | Tarde · venta o prueba social | **C-NAV-3** (nueva). Cierre Navidad «últimas horas» | Últimas horas: hasta mañana martes 5 de enero a las 23:59. 40 cursos a $46.50 (antes $154.99). Respóndeme NAVIDAD y te mando el enlace. | NAVIDAD |

---

## 4. Qué pasa con lo que ya está programado en GoHighLevel

Hoy hay 36 historias programadas entre el 12-dic y el 4-ene: 18 cuadros, cada uno en Instagram y en Facebook. Todas son nuestras. Las 18 se reaprovechan y no hay que borrar ninguna. 14 solo cambian de hora o de día. En las otras 4 se cambia la imagen por una pieza nueva: el hueco ya existe y se reemplaza el medio con `edit-post`, que necesita `userId`. Para los días 12, 13, 19, 20, 22, 24 al 27, 29, 31-dic y 1 al 3-ene hoy no hay nada programado.

| Hoy (hora UTC) | Qué es | Pasa a (Ecuador) | Cambio | Id Instagram / Facebook |
|---|---|---|---|---|
| 2026-12-14 14:00Z | 93870d07 · portada deflexiones «Sale el sábado 19…» | 2026-12-14 08:30 | reusar el hueco de g-1214-c1 (edit-post: medio nuevo, 13:30Z) | `6b08fc7e189fcd9e6ace15a1` / `6b08fc8842a04d31fb6b70af` |
| 2026-12-14 14:30Z | fa538b1b · cierre «Respóndeme ACERO y te mando las 5 verificaciones…» | 2026-12-19 19:31 | edit-post: 14-dic 14:30Z → 20-dic 00:31Z | `6b08fc91f8f0854ff5d3b4c0` / `6b08fc9b9355530b76c2dac7` |
| 2026-12-15 15:45Z | 75282d76 · «Antes de cambiar la sección: apoyos, longitudes de pandeo y viento» | 2026-12-15 12:30 | edit-post: 15:45Z → 17:30Z | `6b08fcb5d08ef427e360974a` / `6b08fcbf1729c3201d60a099` |
| 2026-12-15 15:46Z | c937c89d · cierre «Respóndeme ACERO y te mando las 5 verificaciones» | 2026-12-15 19:30 | edit-post: 15:46Z → 00:30Z del 16-dic | `6b08fcc90666d29181c356fe` / `6b08fcd2189fcd9e6ace7b27` |
| 2026-12-16 15:00Z | video nav-regalo-reel (Navidad, termina en «Comenta NAVIDAD») | 2026-12-16 19:30 | edit-post: 15:00Z → 00:30Z del 17-dic | `6b0f2fb7efaf2740ad4110c6` / `6b0f2fbbc2da902654ddd67d` |
| 2026-12-16 15:15Z | portada del carrusel MCP «Ya está en nuestro perfil» | 2026-12-16 12:30 | edit-post: 15:15Z → 17:30Z | `6b08fcdd49a8c818eece8e23` / `6b08fce8aefb7f28ae3840db` |
| 2026-12-16 15:45Z | cierre «Comenta MCP en el carrusel…» (FB con su versión) | 2026-12-16 12:31 | edit-post: 15:45Z → 17:31Z | `6b08fcf29355530b76c32704` / `6b08fcfc6f47c196589f29a4` |
| 2026-12-17 14:00Z | video selfie de Gabriel h1217 «Este año, ¿cuántas veces te devolvieron un cálculo que estaba bien?» | 2026-12-17 08:30 | edit-post: 14:00Z → 13:30Z | `6b12b9f4ff6e23c4981a951a` / `6b12b9f5a500378c6f6d80af` |
| 2026-12-17 14:30Z | bd4acfa7 · cita de Luis Fernández (alumno del diplomado) | 2026-12-17 12:30 | edit-post: 14:30Z → 17:30Z | `6b08fb9bf8f0854ff5d2ebfa` / `6b08fba570b7e36c02e65c62` |
| 2026-12-17 14:31Z | 796dbf96 · cierre «Respóndeme ESTRUCTURAS…» | 2026-12-17 19:30 | reusar el hueco de g-1217-estructuras (edit-post: medio C-MEMORIA, 00:30Z del 18-dic). Si Dayana prefiere dejar ESTRUCTURAS, solo si una persona del equipo de ventas contesta esos DM en vacaciones | `6b08fbae2bb3696e857c2f0f` / `6b08fbb749a8c818eecdd626` |
| 2026-12-18 15:45Z | e357c186 · horario de fiestas | 2026-12-18 12:31 | edit-post: 15:45Z → 17:31Z (confirmar el texto con Dayana) | `6b08fbceaefb7f28ae373908` / `6b08fbd720d3ff2256b4fc35` |
| 2026-12-21 14:30Z | 19be6464 · cierre «Respóndeme BIM…» | 2026-12-21 08:30 | reusar el hueco de g-1221-bim (edit-post: medio P-08, 13:30Z) | `6b08fc5ab58e3812b8414a8e` / `6b08fc63aefb7f28ae37befc` |
| 2026-12-21 15:00Z | video nav-equipo-escondido-reel (Navidad) | 2026-12-21 19:30 | edit-post: 15:00Z → 00:30Z del 22-dic | `6b0f2fbf781551b81687a5e5` / `6b0f2fc325837a41f6cbf908` |
| 2026-12-23 14:00Z | c6ddd5b5 · portada reel «5 cimentaciones» «Ya está en nuestro perfil» | 2026-12-27 19:31 | edit-post: 23-dic 14:00Z → 28-dic 00:31Z | `6b08fc7b6f47c196589eae63` / `6b08fc849355530b76c2c428` |
| 2026-12-23 14:01Z | 8bdd059a · cierre «Respóndeme ZAPATA…» | 2026-12-27 19:32 | edit-post: 23-dic 14:01Z → 28-dic 00:32Z | `6b08fc8d189fcd9e6ace221f` / `6b08fc96189fcd9e6ace301d` |
| 2026-12-28 14:30Z | fd99bb4a · cierre «Respóndeme NIVEL… listo para coordinar» | 2026-12-29 19:30 | edit-post: 28-dic 14:30Z → 30-dic 00:30Z | `6b08fbb01729c3201d5fd8bf` / `6b08fbb72bb3696e857c3357` |
| 2026-12-30 15:15Z | 9168209e · tabla de pesos por varilla «Ya está en nuestro perfil» | 2026-12-30 12:31 | edit-post: 15:15Z → 17:31Z | `6b08fc22189fcd9e6acdbc79` / `6b08fc29189fcd9e6acdc425` |
| 2027-01-04 14:30Z | ee2329e8 · cierre «Respóndeme DIPLOMADO…» | 2027-01-02 19:30 | reusar el hueco de g-0104-diplomado (edit-post: medio R-15, 3-ene 00:30Z). Solo si existe la campaña DIPLOMADO atada al post del 2-ene; si no, quitar la última frase | `6b08fcb6b58e3812b841c399` / `6b08fcbd1eaabb4277894221` |

---

## 5. Qué hay que producir y cuánto trabajo es

| Grupo | Piezas | Cómo se hace | Tiempo |
|---|---|---|---|
| Preguntas de la mañana (P-01 a P-17, sin P-09) | 16 imágenes | Plantilla de historia de la casa (`historias2.py`, tipo nuevo «pregunta» con opciones numeradas y la barra «1 · 2 · 3 · Enviar» dibujada), con foto del banco `recursos/img/historias/` | 2 h |
| Respuestas del mediodía (R-) | 14 imágenes | La misma plantilla, tipo «respuesta», con la portada del post del día cuando lo muestra. Todos los datos salen del texto ya aprobado de cada post | 2 h |
| Cierres con palabra (C-MEMORIA, C-NIVEL, C-NAV-1/2/3) | 5 imágenes | El cierre naranja ya aprobado, con «RESPÓNDEME PALABRA» y la barra dibujada | 45 min |
| Producto por dentro (D-01, D-02, D-04, D-05) | 4 imágenes | Capturas reales: la herramienta de las 5 verificaciones (ya está), la landing de Navidad (se toma hoy), el campus en la web y en la app (**faltan las capturas: pedirlas a Ester o tomarlas con una cuenta de prueba**) y el certificado sin QR, firma ni datos personales (hay uno del 10-nov; revisarlo) | 1,5 h |
| Saludos (S-01 a S-04) | 4 imágenes | El arte aprobado del post de ese día, pasado a 9:16 | 30 min |
| Gabriel a cámara (V-G1, V-G2, V-G3) | 3 videos de 6 a 8 s | Corte del gancho de `robot-a.mp4`, `revit-a.mp4` y `nav1-feed.mp4` (ya editados), con la pregunta escrita a la altura del pecho y la voz de Gabriel sin música añadida | 1,5 h |
| Navidad con cierre (V-NAV3, V-NAV2) | 2 videos | Los reels de Gabriel ya aprobados, más 3 s de cierre «Respóndeme NAVIDAD», con música a −14 LUFS | 1 h |
| Ruta del producto (V-RUTA-MASTER, V-RUTA-DIP) | 2 videos de 8 a 10 s | Composiciones `RutaMaster` y `RutaDiplomado` del proyecto `historias-dma`, ya hechas, renderizadas en corto, con música y sin precio | 1,5 h |
| **Total** | **50 piezas nuevas** (43 imágenes y 7 videos), más 7 videos que ya existen | | **unas 11 h de producción, más revisión** |

Programación: 55 cuadros nuevos × 2 redes = **110 `create-post`**, y 18 cuadros existentes × 2 = **36 `edit-post`**. Después se verifica todo con `get-posts`. Son unas 3 h con la cola de `scripts/programador/`.

Calendario para llegar al viernes:
- **Lun 7-dic (hoy):** Dayana aprueba la estructura, responde las preguntas de abajo y Ester manda las capturas del campus.
- **Mar 8:** se producen las 50 piezas y se suben a la página de aprobación.
- **Mié 9:** Dayana revisa pieza por pieza y se corrige.
- **Jue 10:** se programa y verifica la primera semana (12 al 20-dic) y Dayana le da el visto bueno.
- **Vie 11:** se programa el resto (21-dic al 4-ene), se verifica y se apagan o cambian los avisos diarios de las 7:12, 9:04 y 10:11, porque durante las vacaciones no habrá nada a mano.

Los videos nuevos no se duplican en TikTok ni en Shorts. Los cortes de Gabriel y los de Navidad son partes de reels que ya salen ahí, y los de la ruta duran 8 a 10 s y no sirven solos. Si Dayana quiere, los dos de la ruta se publican como Short con su cierre propio.

---

## 6. Lo que necesita de Dayana antes del jueves

1. **El sí a la estructura** (3 momentos, horas 8:30, 12:30 y 19:30, 2 días de venta por semana) y al plan día por día. Cambia la regla de la casa de que las historias salen a las 9:00.
2. **Qué palabras contesta el workflow «Palabras Claves en Historias IG»** de GoHighLevel: NIVEL, ACERO, ZAPATA, MEMORIA y NAVIDAD. Las que no estén pasan a «Comenta PALABRA en el post».
3. **Quién atiende los DM y el WhatsApp de ventas** del 12-dic al 4-ene (MÁSTER, preguntas de Navidad, respuestas con números). Si nadie, se dejan solo palabras que contesta un bot.
4. **17-dic:** se cambia el cierre «Respóndeme ESTRUCTURAS» (no tiene automatización) por MEMORIA. Si quiere mantener ESTRUCTURAS, tiene que contestarlo una persona.
5. **2-ene:** se crea la campaña DIPLOMADO atada al post de ese día (con la plantilla preparada el 27-nov) o se quita la frase del cuadro.
6. **El horario de fiestas del 18-dic** dice «el resto de días respondemos como siempre». ¿Sigue siendo cierto con ella de vacaciones?
7. **Las capturas del campus** (web y app) y el certificado que se puede mostrar.

## 7. Lo que puede fallar

- Si el workflow de historias no tiene una palabra, quien responde «NIVEL» se queda sin respuesta. Por eso la pregunta 2 bloquea.
- GoHighLevel no deja poner encuesta, quiz ni enlace. La interacción depende de que la gente escriba, y escribir cuesta más que tocar. Por eso las preguntas piden un número.
- Los avisos diarios de las 7:12, 9:04 y 10:11 que se le mandan a Dayana mencionan cuadros a mano que con este plan desaparecen. Si no se cambian, le seguirán llegando.
- Las horas de la tarde (19:30) caen al día siguiente en UTC. `plan.py` y la cola tienen que usar `hora_utc` del JSON, no la fecha del día.
- Una semana después de empezar (19-dic) conviene volver a leer `historias.json` y comparar respuestas, alcance y abandono con los números de la sección 1.
