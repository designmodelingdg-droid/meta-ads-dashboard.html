# Brief de contenido — Matriz Viral BIM+IA (Design Modeling Academy)

**Para:** Patricio (estrategia de contenido / publicaciones)
**De:** Dayana + Claude (análisis de datos reales de Instagram)
**Actualizado:** 2026-07-16 (reescrito sobre el barrido completo)
**Fuente viva:** carpeta `matriz-viral/` en el repo `meta-ads-dashboard.html`, [PR #3](https://github.com/designmodelingdg-droid/meta-ads-dashboard.html/pull/3). Datos legibles por máquina en `matriz/matriz.json`.

> ⚠️ Este brief reemplaza al del 2026-07-08. Aquel se basaba en 17 reels (~14% de la cuenta) y concluía cosas que el barrido completo (124 reels) corrigió. Lee este.

---

## El diagnóstico, en una frase

**La cuenta se viraliza con OBRA/construcción, que trae al público equivocado.** Hay views millonarias (hasta 4.7M en un reel) pero **casi ningún lead que compre el Máster BIM+IA**, porque el 99% del alcance viene de contenido de obra (obreros, curiosos del gremio) y no de ingenieros/arquitectos que modelan desde la computadora — que son quienes compran.

Los números (124 reels reales):

| Eje | % de piezas | % del alcance |
|---|---|---|
| 🏗️ OBRA (construcción/humor de campo) | 62% | **98.8%** |
| 🎯 NÚCLEO BIM + IA (lo que se vende) | 35% | **1.2%** |

El formato viral funciona; está aplicado al tema equivocado.

---

## La estrategia (qué cambiar)

**No hacer más obra viral. Hacer el NÚCLEO (BIM / modelado / coordinación / IA "desde la computadora") con el formato que YA viraliza.**

### El formato que funciona (4 pilares — sacados de 124 reels reales)

**Pilar 1 — Hook de revelación en los primeros 3s.** Tres tipos, en orden de potencia:
1. **REVELACIÓN-TÉCNICA** — "mira este dato/técnica que no conocías" + visual (es el motor: los 4 reels sobre 1M son de este tipo).
2. **DIÁLOGO-HUMOR** — conflicto de roles del gremio (el de mejor cariño: un reel de humor tiene 9.6% de likes).
3. **PREGUNTA-REVELACIÓN** — una duda que el viewer ya se hizo.
Nunca abrir con presentación personal ni promo.

**Pilar 2 — Duración 10-75s.** Lo corto (<15s) tiene el piso más alto; pero un reveal fuerte escala a cualquier duración (el 2º reel más visto dura 72s).

**Pilar 3 — El tema debe ser NÚCLEO, no obra.** Traducir el reveal del sitio de obra a la pantalla:
- "¿Sabías que Revit detecta este choque de instalaciones antes de que cueste miles en obra?"
- "Le pedí a la IA que coordinara un modelo BIM. Mira dónde falló." (línea del reel DM18)
- "Coordinador BIM vs. el que sigue modelando a mano" (humor del núcleo)
- "3 cosas que tu Revit ya hace con IA y no sabías"
Meta de mezcla: **≥60% núcleo**; la obra solo como gancho que *puentea* al núcleo, nunca como fin.

**Pilar 4 — La conversación se diseña con el CTA.** El reach ya existe; lo que falta es conversación. Ni el reel de 4.7M pasó de 0.01% de comentarios. **El único reel que rompió el patrón (1.90%, ~100× la media) fue el que usó el CTA "comenta BIM o IA"** (DM18, un reel de IA). Ese comentario dispara el bot de ventas por WhatsApp.

### Reglas de cierre (sin excepción)
1. CTA siempre **"comenta BIM o IA"** — nunca "sígueme" ni "guarda el video".
2. Nunca precio ni "inscríbete" en el video. El Máster se vende en DM/llamada.
3. Subtítulos quemados, tono cercano y técnico, español neutro.
4. Prueba social (testimonios, acreditaciones) como contenido en pantalla, no solo como link.

---

## Cómo tienes SIEMPRE la matriz fresca (el loop)

La matriz cambia seguido. Para que tú y la app de contenido nunca trabajen con una copia vieja:

- **La fuente de verdad es el repo** (carpeta `matriz-viral/`). Nadie edita copias en Word/PDF.
- **La app** lee `matriz/matriz.json` desde la URL cruda de GitHub (build o runtime) → siempre fresca automáticamente.
- **Tú** ves la última versión abriendo `matriz/matriz-contenido-viral.md` y `matriz/patrones-de-viralidad.md` en GitHub (URL fija).
- **El loop:** cuando tengas resultados reales (views/likes/comentarios "BIM"/"IA" por pieza), pásaselos a Dayana → se re-corre el barrido de Apify → se actualiza la matriz y los patrones → confirmamos qué acertó y qué no → ajustamos los próximos guiones sobre evidencia real. Es un ciclo, no un documento cerrado.

---

## Guiones y sistema del mes
Todo vive en `matriz-viral/` (repo público — siempre la última versión):
- **`guiones/`** — cada pieza con su guion (reel + post plano + carrusel + adaptación por red).
- **`matriz/guia-formatos-y-redes.md`** — cómo llevar una idea a los 3 formatos y adaptarla a IG, LinkedIn, YouTube y TikTok; espacios recurrentes (blog, comunidad, empresa/novedades).
- **`matriz/calendario-2026-08.md`** — el calendario completo del mes.
- **`matriz/matriz.json`** — datos de rendimiento (métricas de lo publicado).
- **`matriz/guiones-completos.json`** — ⭐ **contenido COMPLETO de cada pieza** (hook, cada slide palabra por palabra, guion del reel, caption entero, CTA por red y contenido de comunidad). **La app debe leer ESTE archivo para generar el post correcto sin inventar.** URL pública: `https://designmodelingdg-droid.github.io/meta-ads-dashboard.html/guiones-completos.json`

### De dónde salen los datos (automático desde 2026-07-27)
| Fuente | Para qué | Estado |
|---|---|---|
| **Meta Graph API** (token propio, no expira) | **Nuestras métricas** de IG y FB, por publicación | ✅ Automático cada lunes |
| **Meta `business_discovery`** | **Competencia / sector**: seguidores, likes y comentarios de cuentas públicas | ✅ Automático, gratis |
| **Apify** | Solo si se necesita estimar views/alcance de cuentas AJENAS (Meta no los da) | Opcional |

Nadie tiene que pegar métricas a mano: la Action `metricas-semanales.yml` corre sola.
**Único dato aún manual:** las vistas por publicación de **Facebook** (Meta las eliminó de la API).

Los guiones nuevos nacen del Pilar 3 corregido (núcleo BIM/IA + demo concreta + CTA "comenta BIM o IA").

- **`agente-storytelling/`** — formato **historias**: agente para desmenuzar virales (Modo 1) y construir videos con narrativa personal línea por línea (Modo 2). Las transcripciones de virales van en `agente-storytelling/transcripciones/*.txt`.

---

## Actualización 2026-07-21 — lectura de los últimos 6 posts

Métricas reales (IG Insights). Confirman y afinan la estrategia:

| Post | Formato | Views | Alcance | Guardados | Comentarios | Interacc/Alcance |
|---|---|---|---|---|---|---|
| La IA ya hace 5 tareas de tu trabajo BIM | Carrusel | 3,789 | 1,711 | 46 | 35 | **8.5%** |
| Le pedí a ChatGPT que diseñe una losa | Reel | 2,982 | 1,751 | 37 | 46 | **8.5%** |
| Post zapatas (lead magnet) | Post | 1,424 | 428 | 5 | 13 (+22 FB) | 6.5% |
| De Revit a Power BI | Reel | 1,550 | 1,083 | 8 | 2 | 2% |
| ¿Por qué la IA no reemplaza a un ing. estructural? | Reel | 1,019 | 502 | 2 | 0 | 1.8% |
| 3 FAQ Naves SAP2000 | Reel | 5,195 | 886 | 0 | 0 | **0.45%** |

**Qué aprendimos:**

1. **El ángulo "IA vs criterio del ingeniero" es el ganador.** Los dos posts con mejor engagement (8.5%) son núcleo BIM+IA con ese ángulo — muchos guardados y comentarios. Es el formato a repetir.
2. **Alcance alto ≠ negocio.** "3 FAQ SAP2000" fue el de más views (5,195) pero **0 comentarios, 0 guardados, 0.45%**: atrajo vistas, no conversación ni leads. Promo de curso pura = el patrón que menos convierte (ya diagnosticado en §2.2 / §5).
3. **El hook/CTA decide, no solo el tema.** El reel "IA no reemplaza al ingeniero" es núcleo BIM+IA (bien) pero tuvo 0 comentarios: la pregunta retórica no invitó a comentar ni mostró algo concreto. En cambio el carrusel y la losa (demos concretas + guardable) sí. **Regla: núcleo + demo concreta + CTA de comentar.**
4. **El lead magnet conversa.** El post de zapatas generó 35 comentarios (IG+FB) — el CTA "comenta ZAPATA" funciona para abrir conversación/captar.

**Para los próximos guiones:** priorizar núcleo BIM+IA con ángulo "IA vs criterio" + demo concreta + CTA "comenta BIM o IA". Evitar la promo de curso pura sin gancho.

---

## Actualización 2026-07-28 — semana de prueba (4 piezas estáticas)

| Publicación | Formato | Vistas | Alcance | Comentarios | Guardados | Interacc. |
|---|---|---|---|---|---|---|
| **Calculadora de Zapatas (lead magnet)** | Post | **11,193** (9,103 de FB) | 1,295 | **37** (+170 FB) | 16 | **90** |
| ¿Parece un render de 4 horas? (mito IA) | Carrusel | 2,917 | 1,107 | 0 | 8 | 21 |
| Diálogo Arqui vs Inge | Post (meme) | 1,321 | 687 | 0 | 1 | 6 |
| Los maestros del BIM | Post | 538 | 237 | 0 | 0 | 4 |
| **Total** | | **15,969** | 3,326 | 37 | 25 | 121 |

**Las 4 lecciones de la semana:**

1. **El lead magnet arrasó.** El post de la Calculadora se llevó ~70% de las vistas y 74% de las interacciones de toda la semana. **El formato "herramienta gratuita" es el que más resuena** — y el único que generó conversación real (37 comentarios IG + 170 FB) y seguidores nuevos.
2. **Facebook fue el motor, no Instagram.** 9,103 de las 11,193 vistas vinieron de **Facebook**. Es un canal que estábamos ignorando y que claramente amplifica este tipo de contenido. **Acción: replicar y cuidar FB, no solo IG.**
3. **Sin pregunta directa no hay comentarios.** Las 3 piezas que no pidieron comentar con fuerza cerraron en **0 comentarios**, aunque el carrusel del render sí tuvo buen reach (2,917) y guardados (8). El reveal engancha; la pregunta abierta es la que hace hablar.
4. **El humor pierde en formato estático.** El meme Arqui vs Inge (1,321) no replica lo que el humor logra en reel (los humor en video superan 4.7k). **El humor necesita video y ritmo**; en imagen fija se cae el remate. Y "Los maestros del BIM" (538, el peor) confirma que **el hook tipo trivia no funciona**: la pregunta debe ser una duda que el viewer YA tiene, no un acertijo.

**Ajustes para las próximas piezas:**
- Más **lead magnets / herramientas gratuitas** (es el formato ganador) y publicarlos también en **Facebook**.
- Todo hook de pregunta debe tocar un **dolor o duda real**, no trivia.
- El **humor va en reel**, no en post plano.
- Cerrar SIEMPRE con pregunta directa + CTA de comentar (las de 0 comentarios no lo tenían con fuerza).

---

## Actualización 2026-07-29 — el mes de agosto viene desarrollado pieza por pieza

Hasta ahora el calendario decía *qué* publicar. Desde hoy dice también **exactamente qué escribir y qué mostrar** en cada pieza, para que no haya que inventar nada al momento de producir.

**Qué hay nuevo:**

| Archivo | Qué contiene |
|---|---|
| `matriz/calendario-agosto.json` | El orden del mes: fecha → id de la pieza, formato, redes y por qué va ahí. **Es la fuente que debe leer la app.** |
| `matriz/guiones-completos.json` | El contenido palabra por palabra de las 41 piezas: hook, guion de reel segundo a segundo, texto de cada diapositiva **con su dirección de imagen**, caption completo, CTA por red, prompt para generar las imágenes y copy de los anuncios de pauta. |
| `entregables/Matriz-Contenido-Agosto-2026-DMA.docx` | Todo lo anterior en Word, listo para el equipo. Se genera con `node scripts/build_matriz_docx.js` — **no se edita a mano**, se regenera. |

**Lo que se sumó de contenido:**

1. **Tres piezas de ACERO** (Mié 20 post de conexiones, Sáb 23 blog de las 5 verificaciones, Mié 27 carrusel de sobredimensionamiento). Motivo: ACERO trae **1,086 leads con CPL $0.45–$0.61** en pauta y el orgánico casi no lo cubría. Ver `analisis-campanas.md`.
2. **Tres anuncios de pauta con el copy escrito** (réplica del formato IMG2 para ACERO, el geo-split y el Máster por WhatsApp API). Todos a WhatsApp: la única campaña que fue a landing hizo 1 lead a $164.64.
3. **Un video largo de YouTube** con guion por capítulos, título SEO, descripción y miniatura — de una sola grabación salen el video, el Short y el carrusel del Lun 4.
4. **Dirección de imagen diapositiva por diapositiva** en los carruseles del mes: ya no dice solo el texto, dice qué se ve en cada slide.

**Regla que se mantiene:** el contenido de valor (~70%) abre conversación y nunca pone precio; la venta y la pauta (~30%) van a WhatsApp y nunca a landing.

**Sigue pendiente de Dayana:** el caso de alumno (Vie 22), los datos de la conferencia (Sáb 30) y el nuevo lead magnet BIM+IA (Mié 13 — mientras tanto va la pieza suplente ya escrita).

---

## Actualización 2026-07-29 (2) — se suman las HISTORIAS

Faltaba el formato que más convierte y que no estábamos trabajando: **las historias**. El feed hace que te descubran; la historia es donde la gente levanta la mano.

**La lógica:** en el feed el CTA es "comenta ACERO / BIM / IA" y lo recoge el bot. En historias el CTA es **el sticker**, y lo recoges tú por DM. Es el mismo camino — comentario o sticker → DM → conversación → venta.

**Lo que se subió:**
- **15 secuencias completas**, una por cada pieza del mes, de 3 a 5 frames. Cada frame trae: qué se ve, el texto en pantalla, qué sticker va y **qué hacer con quien responde** (esta última columna es la que convierte).
- **La tabla de stickers**: cuál usar según si buscas volumen (encuesta), leads calificados (quiz), conversación (caja de preguntas) o recordatorio automático (cuenta regresiva).
- **La semana tipo** de historias, incluyendo los días sin pieza de feed.
- **Las 5 destacadas** del perfil por tema, que son la portada para quien llega nuevo.

**Las 3 reglas que no se rompen:**
1. Historia sin sticker = historia que se ve pero no convierte.
2. Todo el que responde un sticker recibe DM, uno por uno y con su nombre.
3. Nunca precio ni "inscríbete" en una historia. El objetivo es que escriban.

Todo está en `matriz/guiones-completos.json` (campo `historias` en cada pieza + bloque `historias_rutina`), en `matriz/guia-formatos-y-redes.md` §2b y en el Word de agosto, sección 6.

---

## Actualización 2026-08-03 — revisión de la semana 27 jul – 2 ago

Semana corta: **tres piezas**. Métricas traídas directo de la Graph API (no manual).

| Fecha | Pieza | Views | Alcance | Likes | Com. | Guardados |
|---|---|---|---|---|---|---|
| 27 jul | **Reel — cliente pide mansión con pasadizos** ⭐ | **8.373** | 5.733 | 183 | 3 | **41** |
| 27 jul | Post — «somos el equipo detrás de DM» | 2.164 | 1.286 | 7 | 0 | 1 |
| 31 jul | Reel — «la IA puede hacer muchas cosas, pero…» | 1.047 | 699 | 6 | 0 | 1 |

### Lecciones

1. **El humor de gremio sigue siendo el mejor motor de alcance, y ya van dos semanas seguidas.** La ganadora hizo 8x el peor reel de la semana y 4x el post institucional publicado *el mismo día* — o sea que no fue el algoritmo, fue la pieza. Se confirma la regla que ya teníamos: el humor va en reel, nunca en post plano.
2. **Pero el humor solo no conversa: 41 guardados y apenas 3 comentarios.** Comparar con el reel del 25 de junio (mismo humor de gremio, *con* pregunta directa): 20.579 views y 623 comentarios en Facebook. La diferencia no es el tema, es que uno cerró preguntando y el otro no. **Sigue siendo la regla que más se nos escapa.**
3. **Lo institucional no compite en el feed.** El post del equipo sacó 7 likes y 0 guardados con 2.164 views. No es que estuviera mal hecho: es que un post de presentación no le resuelve nada a nadie. Ese contenido va en **historias y destacadas**, no como post de feed.
4. **Hook vago = piso.** El reel del 31 («la IA puede hacer muchas cosas pero todavía no puede…») abre curiosidad genérica y se quedó en 1.047 views. El del 15 de julio, mismo eje, con hook concreto («le pedí a ChatGPT que diseñara una losa»), hizo 3x con 45 guardados. **El hook tiene que nombrar la tarea, no el tema.**

### Ajustes que se aplican

- Subir el peso del **humor de gremio en reel** en el calendario de agosto — pero **con pregunta obligatoria al cierre**, que es lo que lo convierte en conversación.
- Mover lo **institucional/equipo** de feed a **historias**.
- Ningún hook de IA sale sin nombrar la **tarea concreta** del oficio.

### Limitación conocida

Las **vistas por publicación de Facebook** ya no las entrega la API de Meta (probado hasta v23; el error es `(#100) The value must be a valid insights metric`). Solo se ven en la interfaz de Insights. Todo lo demás — Instagram completo y comentarios/likes/compartidos de Facebook — es automático. Si se quiere ese dato, hay que cargarlo a mano en `views_facebook`.

---

## Actualización 2026-08-10 — semana 3 al 9 de agosto · el lanzamiento del test

Cuatro piezas. Métricas de la Graph API.

| Fecha | Pieza | Views | Alcance | Likes | Com. IG | Com. FB | Guard. |
|---|---|---|---|---|---|---|---|
| 5 ago | Post — Civil 3D Challenge | **5.469** | 1.915 | 17 | 0 | — | 0 |
| 7 ago | Reel — Challenge en la UEES | 2.623 | 1.895 | 26 | 2 | — | 2 |
| 7 ago | **Post — «Manejo Revit» (lanzamiento del test)** ⭐ | 1.456 | 822 | 12 | **12** | **9** | 4 |
| 9 ago | Post — «¿En qué nivel BIM estás?» | 809 | 444 | 3 | 0 | — | 0 |

### La lección de la semana, y esta vez es medible

**La pieza con menos alcance fue la que más conversación generó.** El post de
«Manejo Revit» sacó 1.456 views —la cuarta parte del Civil 3D— y aun así
**21 comentarios entre Instagram y Facebook, contra 0** del que tuvo cuatro
veces su alcance.

La diferencia es la pregunta de cierre. Y esta vez no es una correlación
encontrada a posteriori: **la pieza se escribió a propósito para probarlo**,
tras la lección del 27-jul (el reel de humor, 8.373 views y 3 comentarios por
cerrar sin preguntar). Se probó y funcionó.

**Y convirtió**: 5 registros al CRM esa noche, 2 de ellos por el bot
—comentario en Instagram, DM, landing y registro en **3 minutos**—.

### Las otras tres lecturas

1. **El alcance de evento es alcance de vanidad.** El Civil 3D Challenge hizo
   5.469 views con 0 comentarios y 0 guardados. Sirve para que te vean, no
   para que te escriban. No compite con el de 1.456 que sacó 21 comentarios:
   son cosas distintas y hay que dejar de compararlas por views.
2. **El reel gana al post plano otra vez**: mismo evento, el reel sacó 26
   likes y 2 comentarios contra 17 y 0 del post. Ya son varias semanas.
3. **El titular del anuncio NO sirve como hook orgánico.** La pieza del 9-ago
   abre con «¿En qué nivel BIM estás realmente?» —que es el titular de la
   pieza gráfica— y se quedó en 809 views y 0 comentarios. La del 7 abre con
   una escena («Manejo Revit») y hace 2x en views y 21 a 0 en comentarios.
   Repetir el anuncio en orgánico no aporta nada nuevo a quien ya lo vio.

### Ajuste que se aplica

- **Toda pieza de lanzamiento se escribe con escena + pregunta de cierre.**
  Deja de ser una recomendación: es lo único que ha generado comentarios en
  tres semanas seguidas de medición.
- **Las piezas de evento no llevan CTA de producto.** Van a presencia. Medir
  las por alcance y no por comentarios, para no leerlas mal.
- **No reciclar el titular del anuncio como hook del post.**

### Advertencia para leer estos números

La **cuenta de anuncios está parada desde el 6 de agosto** por un saldo
pendiente de $104,96. Parte de la caída de alcance de la semana es de la
pauta detenida, no del contenido. Lo que **sí** es comparable son los
comentarios y los guardados, que son orgánicos puros — y ahí la lectura se
sostiene.

### Limitación conocida

Las **vistas por publicación de Facebook** siguen sin estar en la API (Meta
las eliminó). Sí llegan los comentarios de FB, y por eso sabemos que el post
del test sumó 9 comentarios más allí — sin ese dato habríamos contado 12 en
vez de 21.


## Actualización 2026-08-31 — semana 24-30 ago · las piezas de ACERO ganan en las dos métricas

| Pieza | Vistas | 💬 | c/1k | Lectura |
|---|---|---|---|---|
| Sobredimensionar ≠ ir por el lado seguro (28) | **13.306** | **102** | 7,67 | ganadora absoluta |
| La guía de 5 verificaciones (26) | 4.583 | 45 | **9,82** | mejor tasa |
| El error #1 está en el nudo (21) | 3.344 | 16 | 4,78 | sólida |
| «La IA no reemplaza…» (24) | 1.718 | 3 | 1,75 | floja |
| Reel vlog «acompáñenme…» (26) | 198 | 0 | 0 | fracaso |

**Lecciones de la semana:**

1. **Se rompió el trade-off alcance/intención.** «Sobredimensionar» hizo
   13.306 vistas —por encima de la mediana de OBRA— con 7,67 c/1k, 45 veces la
   tasa de OBRA. La combinación: afirmación que incomoda al que firma + palabra
   ACERO + **recurso real montado detrás**. Los 48 compartidos lo confirman:
   se comparte como pulla entre colegas.
2. **Mismo gancho, recurso detrás, resultado distinto.** «El error #1» es el
   tema del post de conexiones de julio — el que prometió una guía que no
   existía. Esta vez la guía existe y la pieza rinde 4,78 c/1k limpia. La
   diferencia no fue el copy: fue cumplir.
3. **La declaración genérica de IA no mueve** («la IA no reemplaza, quita lo
   repetitivo» → 1,75 c/1k). Lo que mueve son las fronteras — ya lo tienes y
   no lo sabes / hasta aquí llega / falla donde tú vales. Está desarrollado en
   `matriz/CRUCE-SEPTIEMBRE-REVIT-IA.md`.
4. **Para los reels que se montan esta semana:** el reel vlog sin gancho hizo
   198 vistas y cero de todo. El formato reel no salva un gancho débil.
   Primer segundo = la frontera, no la invitación.

**Para el bot:** los 102 comentarios de la pieza ganadora son en su mayoría la
palabra ACERO. Cuando esa gente responda al DM, la conversación llega al bot —
el texto de qué contestar sobre la guía y el verificador es el de siempre
(entregar, no vender; el precio del Máster jamás).

---

## Semana del 8 al 14 de septiembre

Datos de la Graph API oficial, bajados el 14-sep. **Salieron 2 piezas.**

| Pieza | Vistas | Coment. | Guard. | Seguidores |
|---|---|---|---|---|
| Vie 11 · Cuantía mínima de columna (post plano) | 27.515 | **95** | **388** | **78** |
| Sáb 12 · De plano 2D a modelo BIM con IA | 6.591 | 40 | 192 | 33 |
| *mediana de agosto, para comparar* | *3.552* | *3* | *7* | *—* |

**Lecciones de la semana:**

1. **La fórmula ganadora batió su propio récord.** El post del Vie 11 es
   exactamente lo que la matriz mandaba hacer: UNA imagen + un dato de cálculo
   verificable. La predicción, sacada de agosto, era 45-62 comentarios. Hizo
   **95**. Contra la mediana de agosto son **32 veces** en comentarios y **55
   veces** en guardados. Y trajo 78 seguidores nuevos en un día.

   El dato era la cuantía mínima del ACI 318 §10.6.1.1, con el cálculo entero
   en la imagen y los dos casos resueltos, uno que cumple y otro que no. No es
   que el formato sea mágico: es que **el dato se puede comprobar**, y eso es
   lo que la gente comenta y guarda.

2. **Lo que dispara comentarios es prometer una capacidad concreta.** La pieza
   del 12 no estaba en el calendario y aun así hizo 13 veces la mediana de
   comentarios de agosto. Su gancho es «¿y si pudieras pasar de un plano 2D a
   un modelo BIM en Revit con ayuda de IA?». Compárala con la declaración
   genérica de IA de la semana pasada, que hizo 1,75 c/1k. Misma cuenta, mismo
   tema, resultado opuesto. **La frontera concreta gana; el titular sobre IA
   no.**

3. **Esta semana el cuello de botella NO fue publicar, fue grabar.** De las
   cuatro piezas planificadas del 8 al 11 salió una:

   | Día | Qué tocaba | Salió | Por qué |
   |---|---|---|---|
   | Mar 8 | REEL lanzamiento CHATGPT | ❌ | **sin grabar** |
   | Mié 9 | REEL `reel-deriva` | ❌ | **sin grabar** |
   | Jue 10 | CARRUSEL 7 slides del recurso | ❌ | sin publicar |
   | Vie 11 | POST PLANO cuantía mínima | ✅ | |

   Los dos primeros son reels y la sesión de grabación era Lun 7 – Mar 8: no
   ocurrió. **El del Jue 10 es distinto** — es un carrusel, no necesita cámara,
   y la guía está publicada desde el 7-sep. Ese sí se quedó sin publicar.

   Conviene separarlo porque en agosto el diagnóstico fue el contrario (18 de
   19 piezas producidas quedaron en borrador). Aplicar aquí la receta de agosto
   —empujar la publicación— no destraba nada: lo que falta es la cámara.

4. **Los 95 comentarios piden ACERO,** que está montado. La conversación llega
   al bot entera.

## Semana del 14 al 20 de septiembre

Datos de la Graph API oficial, bajados hoy 21-sep. **Salieron las 3 piezas
planificadas.** La cámara ocurrió: dos de las tres son reels, y la semana
pasada el cuello de botella era justo ese.

| Pieza | Vistas | Alcance | Coment. | Guard. | **c/1k** |
|---|---|---|---|---|---|
| Lun 14 · Navisworks no coordina solo (carrusel) | 1.998 | 813 | 6 | 6 | 3,00 |
| Mié 16 · Elementos duplicados (reel) | 1.145 | 860 | **19** | 6 | **16,59** |
| Vie 18 · Resistir no es funcionar (reel) | 2.012 | 1.545 | 17 | 9 | **8,45** |
| *mediana de agosto, por pieza* | *3.565* | *—* | *3* | *6* | *1,34* |

### Lecciones de la semana

**1 · Los dos reels son la mejor tasa de conversación del mes, con un tercio
del alcance de las virales.** El reel del miércoles hace **16,59 comentarios
por cada mil vistas**. Las dos piezas que se volvieron virales el 11 y el 12
—36.275 y 10.369 vistas— hicieron 3,31 y 7,91. Es decir: el reel pequeño
convierte a conversación **cinco veces mejor** que la pieza de 36.000 vistas.

Contra la mediana de agosto (1,34 c/1k) son **12 veces**.

Lo que esto dice es incómodo y conviene decirlo entero: **el alcance y la
conversación no son la misma carrera, y hasta ahora se venía midiendo la
equivocada.** Una pieza de 36.000 vistas es buena para que nos conozcan. Una de
1.145 vistas con 19 comentarios es buena para que el bot tenga a quién
escribir. No compiten; hacen cosas distintas y hay que pedirle a cada una la
suya.

**2 · La regla de «acusar un hábito concreto» se confirma por tercera revisión
seguida.** Los dos reels abren igual:

- «Los planos salen bien y el presupuesto sale mal. Casi siempre es lo mismo:
  elementos duplicados.» → 16,59 c/1k
- «Que la estructura resista no significa que el edificio funcione bien.» →
  8,45 c/1k

Ninguno invita, ninguno pregunta al abrir: los dos **acusan algo que el que
mira reconoce**. Es lo mismo que dijeron el 31-ago (ACERO 7+ c/1k contra la
declaración genérica de IA en 1,75) y el 14-sep (la frontera concreta gana, el
titular sobre IA no). Tres veces seguidas: **pasa a regla permanente**, deja de
discutirse cada lunes.

**3 · El mismo gancho rinde menos en carrusel que en reel.** El carrusel del
lunes también acusa —«Navisworks no coordina solo: coordina el criterio de
quien lo maneja»— y se queda en 3,00 c/1k contra 16,59 y 8,45. Es **una sola
pieza**, así que no es regla todavía; es lo que hay que mirar las próximas dos
semanas. Si se repite, el ángulo acusador se lleva a reel y el carrusel se
reserva para lo que se guarda.

**4 · La pieza del viernes no era la del viernes.** El calendario pedía
`reel-advertencias` (los 400 avisos sin leer, CTA: comenta DYNAMO). Lo que
salió es `reel-deriva`, **la pieza del miércoles 9 que se había quedado sin
grabar**, publicada con nueve días de retraso en el hueco del viernes.

No es un problema de calidad —rindió bien— pero sí de contabilidad: si nadie lo
anota, el calendario parece cumplido y hay tres piezas atrasadas que no aparecen
en ningún sitio:

| Pendiente | Qué era | Desde |
|---|---|---|
| `pauta-guia` | REEL de lanzamiento del recurso, CTA CHATGPT | Mar 8 |
| `lm-revit-chatgpt-feed` | CARRUSEL 7 slides del mismo recurso | Jue 10 |
| `reel-advertencias` | REEL de los 400 avisos, CTA DYNAMO | Vie 18 |

El del Jue 10 no necesita cámara y la guía está publicada desde el 7-sep.

**5 · Los 36 comentarios de palabra clave sí tenían a quién contestarles.**
Los dos reels llevan CTA de palabra: CHATGPT el del miércoles, MEMORIA el del
viernes. Entre los dos juntaron **36 comentarios**.

En OpenReply no aparece ninguna de las dos, y esa era la duda. **Está
resuelta:** Dayana confirmó que los disparadores están todos montados en
GoHighLevel, y la sonda de GHL lo corrobora con nombre y estado — las seis
palabras de la matriz tienen workflow `published`:

| Palabra | Workflow en GoHighLevel | Estado |
|---|---|---|
| ZAPATA | Comentario ZAPATA · Calculadora de Zapatas | published |
| ACERO | Comentario ACERO · Verificación de Acero | published |
| NIVEL | Comentario NIVEL · Test de Nivel BIM | published |
| CHATGPT | Comentario CHATGPT · Guía Revit + ChatGPT | published |
| MEMORIA | Comentario MEMORIA · Memoria de Cálculo | published |
| DYNAMO | Comentario DYNAMO · Pack Script Dynamo | published |

Y la comprobación deja de hacerse a mano: el conector cruza ahora las seis
palabras contra los 133 workflows que la sonda ya bajaba cada semana. **Lo que
ese cruce no puede decir** es cómo está configurado el disparador: el listado
de GHL da el nombre y el estado, no si el disparador es «comentario de
Instagram con esta palabra». Un `draft` sí es concluyente — no dispara.

> **CORREGIDO el 23-sep — y la primera corrección también estaba mal.**
> Primero se dio por bueno que las seis palabras tenían bot porque sus
> workflows de GHL estaban publicados. Después, contando etiquetas en GHL, se
> dijo que CHATGPT y DYNAMO no tenían. Faltaba mirar **OpenReply**, donde se
> montan ahora casi todos los recursos, con datos del día y no de dos días
> antes. Cruzando cada campaña con su publicación:
>
> - **El reel del miércoles no pedía CHATGPT, pedía GUIA.** Su campaña es
>   «Guía Revit» en OpenReply (5 DM enviados). El recurso de ChatGPT sale por
>   OpenReply con TUTORIAL (42 envíos) y GUIA. Que el workflow «CHATGPT» de GHL
>   tenga cero es porque esa palabra no la pide nadie.
> - **El reel del viernes pedía MEMORIA** y tiene su campaña (4 DM) además del
>   workflow de GHL (10 etiquetas).
> - **DYNAMO:** la campaña PACK DYNAMO se creó el 23-sep a las 16:27 UTC, ~19 h
>   DESPUÉS de la historia del 22-sep. Las **13 respuestas** de esa historia
>   llegaron sin nada que las contestara.
>
> La lección: una palabra se comprueba contra **la publicación** (qué pidió de
> verdad) y contra **OpenReply y GHL a la vez**, con datos del día.

**Lo que salió al mirar:** la campaña *MEMORIA DE CÁLCULO* está **pausada en
OpenReply** mientras su workflow de GHL sigue publicado. El comentario se
contesta, pero por GHL: no va a haber DM ni medición por OpenReply. Si es a
propósito, bien; si no, es un medidor apagado.

### Lo que la API no da y hace falta pedir

**Las vistas de Facebook de las tres piezas.** Meta las quitó de la API y solo
se ven en la UI de Insights. No es un detalle: el ganador de julio sacó 9.103
de sus 11.193 vistas en Facebook. Sin ese dato, las tres cifras de arriba son
solo la mitad de Instagram.

## Actualización 2026-10-05 — semana 28 sep – 4 oct · MEMORIA y Facebook se llevan la conversación

Datos de la Graph API (Instagram; de Facebook solo hay comentarios, la API no da sus vistas).

| Fecha | Pieza | Formato | Vistas IG | Coment. IG | Coment. FB | Guardados |
|---|---|---|---|---|---|---|
| Jue 1 | Post de MEMORIA («hipótesis que no se declararon») | post | 3.599 | 32 | **192** | 19 |
| Mar 29 | Reel de MEMORIA («la memoria no vuelve por el cálculo») | reel | 1.853 | **50** | 2 | 5 |
| Vie 2 | Dato: fórmula para estimar el acero de un presupuesto | post | **3.813** | 10 | — | **91** |
| Mié 30 | «400 avisos sin leer» | reel | 1.926 | 8 | 7 | 19 |
| Lun 28 | Tutor IA («la duda de las 11 p.m.») | post | 1.357 | 2 | — | 2 |
| Mar 29 | «El Máster cambió de estructura» | post | 1.299 | 1 | — | 5 |

Mediana de la semana: 1.890 vistas, 9 comentarios y 12 guardados por pieza. Septiembre (6-27): 2.217 / 13 / 8. Agosto: 3.015 / 3 / 4.

**Lecciones**
1. **El recurso con palabra sigue siendo el formato ganador.** Las dos piezas de MEMORIA sumaron 82 comentarios en Instagram y 194 en Facebook, y el bot sumó 104 contactos de MEMORIA en 7 días.
2. **Facebook trajo 6 veces más comentarios que Instagram en el mismo post** (192 contra 32). Facebook es canal propio: el post del recurso se publica cuidado ahí y hay que comprobar que esos comentarios reciben el DM.
3. **El dato verificable es lo más guardado (91), pero sin palabra no conversa** (10 comentarios). El calendario pedía la varilla Ø12; salió otra fórmula, igual de buena. A cada dato de cálculo hay que ponerle una palabra de recurso al final.
4. **Anunciar el producto solo no conversa, por segunda semana seguida:** tutor 2 comentarios, Máster 1. El lunes 28 el calendario pedía un carrusel condicionado y salió un post plano.

**Plan contra lo publicado:** salieron las 4 piezas del calendario de la semana 4 (Lun 28, Mar 29, Jue 1, Vie 2), más 2 fuera de calendario (Máster y «400 avisos»). Esta semana el cuello de botella no fue publicar.

**Historias:** el 29-sep (CTA de MEMORIA) tuvo 27 respuestas con 75 % de retención. Los otros días, 0 respuestas: no tenían CTA.

## Actualización 2026-10-12 · semana 5–11 oct: el dato de cálculo gana; anunciar el producto sigue sin conversar

Datos de la Graph API (Instagram). De Facebook solo llegan los comentarios: la API no da sus vistas.

| Fecha | Pieza | Formato | Vistas IG | Coment. IG | Coment. FB | Guardados | Visitas al perfil |
|---|---|---|---|---|---|---|---|
| Vie 9 | Dato: «¿Y la deriva, la revisaste?» (CTA ACERO) | post | 2.852 | **10** | — | **19** | 4 |
| Lun 5 | Tutor IA del Diplomado (CTA DIPLOMADO) | carrusel | **3.230** | 0 | — | 2 | 4 |
| Jue 8 | «Hola, soy Gabriel» (CTA NIVEL) | carrusel | 2.833 | 2 | 2 | 11 | **14** |
| Mié 7 | «Una IA no sabe cuándo no sabe» (CTA GUIA) | reel | 491 | 2 | — | 2 | — |

**Medianas por pieza:**

| Periodo | Vistas | Comentarios | Guardados |
|---|---|---|---|
| Esta semana | 2.843 | **2** | 7 |
| Septiembre (7-sep a 4-oct) | 2.224 | 11 | 8 |

Más vistas que septiembre y muchos menos comentarios.

**Lecciones**
1. **El dato de cálculo verificable con palabra volvió a ganar.** La deriva sacó 10 comentarios y 19 guardados con menos vistas que el carrusel del tutor. Es la misma regla de DM168 y de la fórmula del acero.
2. **Anunciar el producto no conversa, por tercera semana seguida.** El tutor del Diplomado tuvo la mayor cantidad de vistas (3.230) y 0 comentarios. El CTA pedía DIPLOMADO o DM, y no hay ninguna palabra montada que lo recoja. Desde ya, toda pieza de producto lleva una palabra viva y una pregunta al lector.
3. **El reel de opinión sobre la IA es el peor formato de la cuenta:** 491 vistas y 2 comentarios. Lo que gana en el nicho es la demo en pantalla con titular fijo arriba («Tres bandas», ver `matriz/EDICION-GANADORA-NICHO.md`), no la frase de opinión.
4. **La historia del creador presenta, pero no vende.** Trajo 14 visitas al perfil, el máximo de la semana, y solo 4 comentarios entre IG y FB. Funciona como pieza de confianza; no hay que medirla por comentarios.

**Plan contra lo publicado:**
- De las 5 piezas del feed de la semana 1 salieron 4 (Lun 5, Mié 7, Jue 8 y Vie 9).
- No salió el reel del sábado 10 (`oct-clase-chatgpt-seguidor-reel`), que estaba EDITADO y listo para publicar. **Esa falta es de publicación, no de producción.**

**Historias:** 15 frames en 4 días con 2 respuestas en total. El jueves 8, día de venta (tutor), tuvo 0 respuestas, con 66 % de retención. La mejor retención fue la del viernes 9 (76 %, 1 respuesta).

**Embudos:**
- **ACERO no sumó ningún contacto en 7 días**, aunque el post de la deriva que pedía ACERO sacó 10 comentarios. Hay que revisar que el disparador de GHL escuche ese post.
- NIVEL sumó 1.
- MEMORIA siguió sola con 24 contactos nuevos.

## Actualización 2026-10-19 · semana 12–18 oct: el gancho que acusa y el recurso con palabra se llevan todo; los reels no conversan

Datos de la Graph API (Instagram). De Facebook solo llegan comentarios y likes: la API no da sus vistas.

| Fecha | Pieza | Formato | Vistas IG | Coment. IG | Guardados | Compartidos | Seguidores nuevos |
|---|---|---|---|---|---|---|---|
| Lun 12 | «La IA no te sirve para calcular por ti» (CTA NIVEL) | post | **9.945** | 13 | **144** | **28** | **14** |
| Jue 15 | COTIZA: «Lo que no está escrito te lo piden gratis» | post | 3.835 | **21** | 45 | 9 | 1 |
| Vie 16 | «¿A cuántas naves dijiste que no?» (CTA ACERO) | post | 3.933 | 18 | 15 | 0 | 2 |
| Mié 14 | Reel «me recomendó la opción A» (fuera del calendario) | reel | 1.041 | 0 (4 en FB) | 3 | 0 | — |
| Jue 15 | Clases grabadas del Diplomado (tutor IA) | post | 946 | 0 | 0 | 0 | 0 |
| Sáb 17 | Clase real: OneFilter (CTA NIVEL) | reel | 787 | 0 | 2 | 0 | — |

**Medianas por pieza:**

| Periodo | Vistas | Comentarios | Guardados |
|---|---|---|---|
| Esta semana (6 piezas) | 2.438 | **6,5** | 9 |
| Semana anterior (5–11 oct) | 3.405 | 4 | 8,5 |
| Septiembre | 2.224 | 8,5 | 7 |

Los comentarios se recuperan frente a la semana pasada, pero todos vienen de tres posts. Los dos reels y el post del producto sacaron 0.

**Lecciones**
1. **La pieza más grande de octubre acusa un hábito y da el trabajo útil de alrededor.** «La IA no te sirve para calcular por ti»: 9.945 vistas, 144 guardados, 28 compartidos y 14 seguidores nuevos. Igual que DM168, se guarda más de lo que se comenta: es contenido de consulta. La palabra NIVEL recogió solo 2 contactos nuevos, así que a los datos de consulta les conviene una palabra de recurso concreto, no el test.
2. **El recurso gratis con palabra es lo que más conversa.** COTIZA (21 comentarios) y las naves rechazadas con ACERO (18) hicieron 39 de los 52 comentarios de la semana. Es lo mismo que pasó con la deriva (semana pasada) y con MEMORIA (la anterior).
3. **Los reels no conversan este mes.** Los tres reels de octubre suman 2 comentarios en Instagram (491, 1.041 y 787 vistas). Los que vienen la semana del 26 tienen que salir con la edición ganadora del nicho (demo en pantalla con titular fijo, `matriz/EDICION-GANADORA-NICHO.md`) y cerrar con una pregunta directa más la palabra. El reel de opinión sobre la IA no se repite.
4. **Anunciar el producto no conversa, cuarta semana seguida.** El post de las clases grabadas del Diplomado: 946 vistas y 0 en todo. Pasa a regla permanente.

**Plan contra lo publicado:**
- Salieron 5 de las 6 piezas del feed de la semana (Lun 12, Jue 15 ×2, Vie 16, Sáb 17). El post del tutor se corrió del Mié 14 al Jue 15 y compartió día con COTIZA.
- El testimonio de Acero del Mar 13 no salió; ya está editado y pasa al Vie 23 (cambio del 17-oct).
- El Mié 14 salió un reel que no estaba en el calendario.

**Historias:** 18 frames en 5 días, 10 respuestas en total. Retención entre 64 % y 71 % (la referencia es 77 %), salvo el jueves 15: 94 %, pero con solo 102 personas de alcance. El primer frame es donde más se van, todos los días (90 salidas el lunes, 137 el viernes): el arranque tiene que enganchar más.

**Embudos (7 días):**
- ACERO sumó 21 contactos del bot y 21 leads, pero solo 3 accesos (14 %). El disparador ya funciona; la caída sigue en el formulario.
- COTIZA sumó 1 contacto del bot con 21 comentarios en el carrusel. No hay campaña de COTIZA en OpenReply. Hay que comprobar quién recibió el cotizador.
- NIVEL sumó 2. MEMORIA y ZAPATA casi en cero: no hubo piezas que los pidieran.

## Actualización 2026-10-26 · semana 19–25 oct: las chuletas se llevan el 81 % de las vistas, y NIVEL se dispara solo

Datos de la Graph API (Instagram). De Facebook llegan comentarios y likes, no vistas.

| Fecha | Pieza | Formato | Vistas IG | Coment. IG | Coment. FB | Guardados | Compartidos |
|---|---|---|---|---|---|---|---|
| Mar 20 | «Simbología de niveles» (fuera del calendario) | reel · chuleta sin voz | **67.573** | **331** | **627** | **2.939** | **900** |
| Lun 19 | «5 tipos de cimentación» (fuera del calendario) | reel · pizarra con voz | 9.314 | 77 | 0 | 320 | 86 |
| Vie 23 | Testimonio de alumno de Acero | reel | 4.612 | 2 | 0 | 21 | 3 |
| Mar 20 | Pandeo lateral-torsional (CTA ACERO) | carrusel | 3.464 | 20 | 0 | 12 | 4 |
| Lun 19 | Ranking «¿en qué fila estás?» (CTA NIVEL) | carrusel | 2.355 | 4 | 0 | 7 | 2 |
| Jue 22 | «¿Ese certificado sirve fuera de tu país?» (CTA NIVEL) | carrusel | 2.332 | 0 | 0 | 5 | 0 |
| Mié 21 | «Sabes montar una nave…» (CTA ACERO) | carrusel | 2.066 | 20 | 2 | 4 | 0 |
| Mié 21 | Carrusel del workshop (fuera del calendario) | carrusel | 1.658 | 3 | 3 | 8 | 1 |
| Sáb 24 | Clip de clase: «tu add-in no piensa por ti» (CTA GUIA) | reel | 967 | 0 | 0 | 1 | 0 |

**Medianas por pieza:**

| Periodo | Vistas | Comentarios | Guardados |
|---|---|---|---|
| Esta semana (9 piezas) | 2.355 | 4 | 8 |
| 30 días anteriores (25 piezas) | 2.167 | 6 | 8 |

La semana sumó 94.341 vistas. Las dos chuletas hicieron 76.887 (81 %), 408 de los 457 comentarios de Instagram y 3.259 de los 3.317 guardados.

**Lecciones**
1. **Corrección de la semana pasada: el reel sí conversa cuando es chuleta.** Dijimos «los reels no conversan este mes». Lo que no conversa son los clips de clase, el testimonio y el reel de opinión. Las dos chuletas (lista visual y pizarra con voz) son las piezas con más comentarios del año. Noviembre ya abre la serie Chuleta (4 reels, uno por semana); con este dato se confirma.
2. **Facebook vuelve a pesar más que Instagram en conversación.** «Simbología de niveles» sacó 627 comentarios en Facebook contra 331 en Instagram. Cada chuleta se publica cuidada en Facebook (regla permanente).
3. **El bot de NIVEL se está disparando con palabras sueltas.** NIVEL sumó 416 contactos en 7 días (la semana anterior, 2), con solo 26 accesos al test (6 %). Coincide con «Simbología de niveles»: la gente responde «nivel…» a la pregunta del reel. Probablemente esto también llena a los asesores de contactos que no pidieron nada. Hay que limitar el disparador de NIVEL a la palabra exacta y solo en las piezas que la piden.
4. **Las objeciones de producto no conversan.** El carrusel del certificado: 2.332 vistas y 0 comentarios. Es la misma familia que «anunciar el producto» (regla permanente desde el 19-oct). El dolor técnico con palabra (pandeo, naves) sí conversa: 20 comentarios cada uno.
5. **El clip de clase de los sábados no conversa, tercera semana seguida** (OneFilter 787 vistas y 0 comentarios; add-in 967 y 0). Pasa a regla permanente: los sábados se usan para la chuleta o se dejan libres.

**Plan contra lo publicado:**
- Salieron 6 de las 7 piezas del feed de la semana. No salió el post «Perdió el concurso» (Vie 23).
- Fuera del calendario salieron las dos chuletas (las ganadoras) y el carrusel viejo del workshop.

**Historias:** 15 frames en 6 días, 17 respuestas. Retención entre 76 % y 90 %, por encima de la semana anterior (64-71 %) y en línea con la referencia (77 %). El martes 20 fue el mejor: 608 de alcance y 11 respuestas.

**Embudos (7 días):** ZAPATA 38 contactos del bot y 7 accesos. ACERO 15 contactos y 3 accesos: la caída sigue en el formulario. NIVEL 416 contactos y 26 accesos (ver lección 3).

## Actualización 2026-11-02 · semana 26 oct – 1 nov: semana de objeciones y del puente, la conversación cae a cero

Datos: Graph API (Action «Métricas semanales» del 2-nov), historias y embudos de GHL. Las piezas tienen entre 1 y 7 días: las vistas todavía crecen, pero los comentarios casi siempre llegan en los primeros 2 días.

| Fecha | Pieza | Formato | Vistas | Coment. | Guard. | Comp. |
|---|---|---|---|---|---|---|
| Dom 1-nov | «Lo caro no es el curso» (objeción dinero) | post | 3.758 | 2 | 5 | 1 |
| Jue 30 | Ranking de software estructural | reel | 1.551 | 0 | 17 | 7 |
| Jue 30 | Halloween / cupón SUSTO | post | 1.393 | 3 | 2 | 1 |
| Lun 27 | «¿Cuánto cobras por hora a 5 USD el m²?» (COTIZA) | reel | 1.238 | 11 | 7 | 1 |
| Sáb 31 | «¿La IA te va a reemplazar?» (pizarra con voz IA) | reel | 1.086 | 0 | 5 | 1 |
| Lun 26 | «No tengo tiempo» (objeción) | reel | 811 | 0 | 0 | 0 |
| Jue 29 | «Ver tutoriales no es perder el tiempo» (objeción) | reel | 662 | 0 | 1 | 0 |
| Sáb 31 | Demo del workshop (WORKSHOP) | reel | 640 | 0 | 4 | 0 |

**Medianas por pieza**

| Periodo | Vistas | Comentarios | Guardados |
|---|---|---|---|
| Esta semana (8 piezas) | 1.162 | 0 | 4,5 |
| 4 semanas anteriores (25 piezas) | 2.910 | 6 | 9 |

**Lecciones**
1. **Cinco de ocho piezas eran objeciones o producto, y ninguna conversó.** Tiempo, tutoriales, «la IA te va a reemplazar» y la demo del workshop tuvieron 0 comentarios. La única pieza con conversación fue la que acusa un hábito concreto («cobras 5 USD por m²»: 11 comentarios, y COTIZA tuvo 9 contactos al bot). Es la regla de siempre. Una semana con casi todo objeción se cae entera, así que conviene mezclar: máximo una objeción por cada dos piezas de dato o acusación.
2. **La prueba de la pizarra con voz IA no se puede leer todavía.** «¿La IA te va a reemplazar?» sacó 0 comentarios y 5 guardados, frente a 87 y 346 de «5 tipos de cimentación» con el mismo formato. El tema ya había fallado en julio (0 comentarios). La chuleta de cerchas (10-nov), que sale en pizarra, dirá si el problema es el formato o el tema.
3. **El ranking guarda, como la chuleta.** «Ranking de software estructural» fue lo más guardado (17) y compartido (7). Es otro formato de lista que la gente guarda para después. Encaja con la serie Chuleta.
4. **La demo del workshop no generó comentarios con WORKSHOP en 2 días.** El 3, el 5 y el 16 vuelven a pedir WORKSHOP, así que hay que mirar los registros por la landing y no solo los comentarios. Si al 9-nov siguen bajos, se refuerza con la pauta de registro.
5. **El error de la app publicó de golpe lo aprobado (30-oct).** Se archivaron dos posts y «Lo caro no es el curso» salió el 1-nov. Fue la pieza más vista de la semana (3.758 en 1 día), pero solo tuvo 2 comentarios.

**Plan contra lo publicado (feed)**
- Salieron 6 de las 7 piezas planificadas entre el 26 y el 31. No salió «La IA ordena, tú decides» (27-oct).
- «Cotiza» salió un día antes (27 en vez de 28) y «Lo caro no es el curso» dos días después (1-nov).
- Fuera del plan del feed salieron el post de Halloween y «¿La IA te va a reemplazar?» (pieza de la prueba de formatos).

**Historias:** 16 frames en 7 días, 20 respuestas en total y 239 de alcance promedio. El mejor día fue el lunes 27 (11 respuestas en un frame). Sábado y domingo se publicaron 3 frames con 0 respuestas, lo que confirma la regla nueva: sin historias el fin de semana, salvo una promo en un solo frame.

**Embudos (7 días)**

| Embudo | Contactos al bot | Accesos |
|---|---|---|
| ZAPATA | 12 | 37 |
| ACERO | 11 | 21 |
| MEMORIA | 6 | 24 |
| COTIZA | 9 | 5 |
| NIVEL | 224 | 32 |

NIVEL sigue disparándose con palabras sueltas: 224 contactos y solo 32 accesos al test. Esto viene de la lección 3 de la semana pasada y sigue pendiente.

**Ajustes que se aplican**
- Ningún cambio de formato en el calendario: esta semana ningún formato ganó claro.
- Noviembre ya cambió por pedido de Dayana: sin historias en feriados ni fines de semana, las 6 uniones el 4-nov y 4 videos de valor de octubre. Eso sube la proporción de dato técnico frente a objeción, que es justo lo que pide la lección 1.

## Actualización 2026-11-09 · semana 2–8 nov: el dato técnico de estructuras vuelve a conversar y el workshop sigue sin hacerlo

Datos: Graph API (Action «Métricas semanales» del 9-nov), historias y embudos de GHL. Las piezas tienen entre 2 y 7 días.

| Fecha | Pieza | Formato | Vistas | Coment. IG | Coment. FB | Guard. | Comp. |
|---|---|---|---|---|---|---|---|
| Sáb 7 | «Mismo sismo, 3 cimentaciones» (ZAPATA) | reel | 5.311 | 18 | 4 | 22 | 7 |
| Mié 4 | 6 uniones viga de acero–columna de hormigón (ACERO) | reel | 2.070 | 8 | 9 | 42 | 8 |
| Mar 3 | «Le hice 5 preguntas a mi modelo de Revit» (WORKSHOP) | carrusel | 1.873 | 6 | 0 | 2 | 2 |
| Vie 6 | 40 mm de recubrimiento (ZAPATA) | post | 9.597 | 1 | 0 | 35 | 3 |
| Lun 2 | «Perdió el concurso antes de presentar» (fuera del plan) | imagen | 3.666 | 0 | 2 | 13 | 0 |
| Lun 2 | Día de Difuntos: 6 hábitos que el BIM enterró (NIVEL) | carrusel | 2.379 | 0 | 0 | 8 | 0 |
| Jue 5 | Para quién es el workshop (WORKSHOP) | reel | 628 | 0 | 0 | 2 | 1 |

**Medianas por pieza**

| Periodo | Vistas | Comentarios | Guardados |
|---|---|---|---|
| Esta semana (7 piezas) | 2.379 | 1 | 13 |
| 4 semanas anteriores (27 piezas) | 2.500 | 2 | 7 |

**Lecciones**
1. **Los dos videos de estructuras se llevaron la conversación.** «Mismo sismo, 3 cimentaciones» (18 comentarios, 4× la mediana de reels) y las 6 uniones (8 comentarios, 42 guardados, 9 comentarios en Facebook) juntan 39 de los 48 comentarios de la semana contando Facebook. Cimentaciones repite lo del 19-oct. El dato técnico de estructuras con una pregunta concreta es lo que conversa; no hace falta producir un formato nuevo para eso.
2. **El post de 40 mm tuvo el mayor alcance (9.597) pero solo 1 comentario.** Se guarda (35), pero no invita a responder. Un dato suelto necesita una pregunta que acuse un hábito («¿cuánto le pones tú?») para convertir vistas en conversación.
3. **Las piezas del workshop siguen sin conversar en reel.** «Para quién es» sacó 628 vistas y 0 comentarios, como la demo del 31-oct. El carrusel de las 5 preguntas sí tuvo 6 comentarios. Al workshop le sirve mostrar lo que hace la IA, no explicar el evento. Los registros se miden en la landing y la pauta, no en los comentarios.
4. **La efeméride no funcionó.** El carrusel de Día de Difuntos quedó por debajo de la mediana de carruseles de octubre (2.379 vistas y 0 comentarios contra 3.047 y 6).
5. **Se publicó todo lo planificado.** Salieron las 6 piezas del plan del 2 al 7-nov en su día, más 1 imagen fuera del plan. Esta semana el cuello de botella no fue publicar.

**Plan contra lo publicado (feed):** 6 de 6 piezas planificadas, todas en su fecha. Fuera del plan salió «Perdió el concurso antes de presentar» (2-nov).

**Historias:** 11 frames en la semana y 19 respuestas, 17 de ellas en un solo frame del domingo 8 (1.256 de alcance). De lunes a viernes salieron 10 frames con 2 respuestas: los días hábiles casi no conversaron.

**Embudos (7 días, contactos nuevos al bot / accesos nuevos)**

| Embudo | Bot | Accesos |
|---|---|---|
| ZAPATA | 15 | 9 |
| ACERO | 9 | 4 |
| NIVEL | 92 | 5 |
| MEMORIA | 0 | 0 |
| COTIZA | 0 | 1 |

ZAPATA y ACERO suben con las piezas de estructuras de la semana. NIVEL sigue con muchos contactos y pocos accesos al test (92 contra 5): sigue pendiente revisar qué palabras sueltas lo disparan.

**Ajustes que se aplican**
- Ningún cambio de formato en el calendario: los dos ganadores son videos de valor de octubre que ya estaban dentro de noviembre.
- A la chuleta visual le falta una segunda pieza con 7 días para decidir. Las 6 uniones entran en la revisión del 30-nov junto a la chuleta de perfiles.
- Para el workshop, de aquí al 17 conviene reforzar con piezas que muestren la IA respondiendo, al estilo del carrusel de las 5 preguntas, y no con reels que expliquen el evento.

## Actualización 2026-11-16 · semana 9–15 nov: la zapata se lleva toda la conversación y el resto de la semana queda en cero

Datos: Graph API (Action «Métricas semanales» del 16-nov), historias y embudos de GHL. Las piezas tienen entre 3 y 7 días.

| Fecha | Pieza | Formato | Vistas | Coment. IG | Coment. FB | Guard. | Comp. |
|---|---|---|---|---|---|---|---|
| Mié 11 | «La misma zapata no se comporta igual en arcilla, arena, limo…» (ZAPATA) | reel | 3.555 | 69 | 2 | 52 | 17 |
| Lun 9 | «Perú ya exige BIM» (NIVEL) | carrusel | 3.534 | 0 | — | 11 | 2 |
| Jue 12 | Día Mundial de la Calidad: checklist del modelo (NIVEL) | imagen | 2.442 | 0 | — | 16 | 4 |
| Vie 13 | ¿Máster completo o por bloques? (NIVEL) | imagen | 1.327 | 0 | — | 1 | 0 |
| Vie 13 | Combo: especialización + diplomado por $50 (COMBO) | imagen | 1.148 | 0 | — | 0 | 0 |
| Mar 10 | Chuleta 2 · tipos de cercha (ACERO) | reel | 1.139 | 0 | — | 13 | 4 |

**Medianas por pieza**

| Periodo | Vistas | Comentarios | Guardados |
|---|---|---|---|
| Esta semana (6 piezas) | 1.885 | 0 | 12 |
| 4 semanas anteriores (30 piezas) | 2.472 | 2 | 8,5 |

**Lecciones**
1. **El video de cimentaciones con ZAPATA es el único que conversó.** 69 de los 69 comentarios de la semana en Instagram, 52 guardados y 37 contactos nuevos al bot de ZAPATA en 7 días. Es la segunda semana seguida en que cimentaciones + palabra de recurso gana (el 9-nov fue «Mismo sismo, 3 cimentaciones»). Si la del 23-nov repite, pasa a regla permanente.
2. **Los tres posts que pedían NIVEL sacaron 0 comentarios en Instagram.** Aun así el bot de NIVEL sumó 85 contactos en 7 días con 14 accesos al test. Esos contactos no vinieron de las piezas de la semana: siguen entrando por «Simbología de niveles», que dispara NIVEL con cualquier respuesta que diga «nivel» (recomendación #28, sigue abierta).
3. **Explicar el producto en el feed sigue sin conversar.** El combo de $50 y el Máster por bloques sacaron 0 comentarios y 4 y 1 me gusta. Ya es regla: la oferta se mueve por pauta, historias y DM; en el feed solo entra pegada a un dato útil.
4. **La chuleta de lista no conversa.** La de cerchas abrió con «Tipos de cercha para naves industriales 👇», sin acusar un error ni pedir criterio, y quedó en 0 comentarios. Las chuletas que conversaron en octubre traían un error o una decisión.
5. **La efeméride falla por segunda vez.** El checklist del Día de la Calidad (0 comentarios) repite lo del Día de Difuntos (2-nov).

**Plan contra lo publicado (feed):** salieron 6 de las 7 piezas planificadas.
- El reel de Gabriel «el error que más veo» (Sáb 14) no salió porque estaba POR GRABAR: fue falta de producción, no de publicación.
- El combo se planificó para el lun 9 y salió el vie 13.
- El checklist de la calidad se planificó como carrusel de 9 láminas y salió como una sola imagen.

**Historias:** 16 frames entre el lunes y el viernes, con un alcance mediano de 123 y 2 respuestas en total. Es la semana más floja en historias desde septiembre.

**Embudos (7 días, contactos nuevos al bot / accesos nuevos)**

| Embudo | Bot | Accesos |
|---|---|---|
| ZAPATA | 37 | 6 |
| NIVEL | 85 | 14 |
| ACERO | 6 | 2 |
| MEMORIA | 1 | 2 |
| COTIZA | 0 | 0 |

ZAPATA trae la gente: 37 contactos nuevos al bot contra 6 accesos nuevos a la calculadora. El conteo de 7 días solo mira contactos creados en la semana, así que no es una tasa comparable con el 71 % de octubre (que medía a todos los que la pidieron). Sirve como alerta para probar la entrega, no como conclusión.

**Ajustes que se aplican**
- No cambia el formato del calendario: el video ganador ya tiene su par en el calendario (`nov-valor-grava-zapata-reel`, jue 26).
- Las chuletas que quedan (LOD el 17, uniones el 24 y perfiles el 30) abren con un gancho que acuse un error o pida criterio («¿Sigues usando la misma cercha para todo?»), no con «Tipos de…».
- El reel de Gabriel pendiente se graba junto con «no compres por el descuento» (25-nov). Si no se graba esta semana, pasa al banco de reserva.

## Actualización 2026-11-23 · semana 16–22 nov: se publicó todo y casi nada conversó

> Dato de la API al **20-nov** (el refresco de hoy no se pudo lanzar desde la sesión; la Action
> del lunes lo trae sola). Las piezas tenían entre 0 y 4 días al medir: las **vistas** todavía
> crecen; los **comentarios** de Instagram casi no cambian después del día 3.

| Semana | Piezas | Vistas/pieza | Comentarios/pieza | Guardados/pieza |
|---|---|---|---|---|
| Octubre (referencia) | 28 | 7.632 | 36,2 | 213,9 |
| 2–8 nov | 7 | 4.533 | 7,4 | 24,0 |
| 9–15 nov | 6 | 2.448 | 13,5 | 17,0 |
| **16–22 nov** | **8** | **1.044** | **3,2** | **2,1** |

| Fecha | Pieza | Vistas | Coment. | Guard. |
|---|---|---|---|---|
| 16 | Carrusel «300 veces» (parámetros a mano) | 1.655 | 5 | 4 |
| 17 | Chuleta LOD 100 a 500 | 705 | 0 | 0 |
| 18 | Post «Ayer le hice preguntas a un modelo real» (carrusel workshop) | 2.541 | 2 | 5 |
| 18 | Reel combo «Dos formaciones por el precio de una» | 476 | 2 | 0 |
| 19 | Clip workshop «resumen de un modelo real» | 1.047 | 2 | 0 |
| 19 | Reel Gabriel «¿Todavía revisas tu nave a ojo?» | 719 | **6** | 2 |
| 20 | Clip workshop «comprobar la conexión» | 649 | 1 | 5 |
| 20 | Post «Antes de preguntar el precio…» | 564 | **8** | 1 |

**Lecciones**
1. **No faltó publicar: faltó conversación.** Salieron las 6 piezas planificadas del 16 al 20 más 2 clips del workshop y el reel del combo. El cuello de botella de agosto (producir sin publicar) no es el problema esta semana.
2. **La chuleta de LOD salió con el gancho viejo.** Se publicó «Los niveles de desarrollo LOD, de 100 a 500 👇», no «¿Tu modelo es LOD 300… o solo lo parece?», y sacó 0 comentarios, igual que la de cerchas. Antes de subir las de uniones (24) y perfiles (30), hay que mirar que la primera línea sea la que acusa el error.
3. **Lo que conversó acusa un hábito o responde una duda de compra.** «¿Todavía revisas tu nave a ojo?» (Gabriel a cámara, 6) y «Antes de preguntar el precio…» (8) son los dos mejores. Los clips del workshop quedan en 1–2: muestran, pero no le preguntan nada a quien mira.
4. **La conversación se fue a la pauta.** En Facebook el anuncio «Acero · con voz» juntó 34 comentarios con ACERO entre el 19 y el 23-nov, más que todo el orgánico de la semana. La API no está trayendo los comentarios de Facebook de las piezas orgánicas nuevas (campo vacío): no es que haya cero, es que no llegan.
5. **Las vistas caen tres semanas seguidas** (4.533 → 2.448 → 1.044), aunque esta cifra se va a mover con el refresco. Si el viernes las piezas del 16–20 siguen bajo 1.500, la caída es real y no de edad.

**Plan contra lo publicado (feed):** 6 de 6 piezas del 16 al 20, más 3 extra (2 clips del workshop y el reel del combo). El clip del 21 queda para la próxima lectura.

**Ajustes que se aplican**
- Uniones (24) y perfiles (30): revisar el caption antes de publicar; la primera línea es la que acusa el error (ya está en los prompts del 19-nov).
- Clips del workshop que quedan: cerrar con una pregunta a quien mira («¿Qué le preguntarías tú a tu modelo?») además de NIVEL.
- El jueves 26 sale `nov-valor-grava-zapata-reel`: si repite lo de las dos zapatas anteriores, cimentaciones + palabra de recurso pasa a regla permanente.
- Pendiente técnico: los comentarios de Facebook orgánico no llegan en `meta_organico.py` para las piezas nuevas.

## Actualización 2026-11-30 · semana 23–29 nov (Black Friday): MEMORIA se lleva la semana y la promo del feed queda en cero

Datos: Graph API (Action «Métricas semanales» lanzada hoy, 30-nov), OpenReply y embudos de GHL al 30-nov. Las piezas tienen entre 1 y 7 días. Las vistas de Facebook solo llegan para algunos reels; donde no vienen, `s/d`.

| Semana | Piezas | Vistas/pieza | Comentarios/pieza | Guardados/pieza |
|---|---|---|---|---|
| Octubre (referencia) | 28 | 7.632 | 36,2 | 213,9 |
| 1–22 nov | 25 | 3.404 | 7,0 | 14,2 |
| **23–29 nov** | **12** | **1.283** | **16,8** | **9,6** |
| 23–29 nov sin la de MEMORIA | 11 | 945 | 3,6 | 5,3 |

Medianas: 726 vistas, 0 comentarios y 4 guardados (octubre 2.560 / 3 / 8,5; 1–22 nov 2.147 / 2 / 5). La media de comentarios sube por una sola pieza.

| Fecha | Pieza | Formato | Vistas IG | Vistas FB | Coment. IG | Coment. FB | Guard. |
|---|---|---|---|---|---|---|---|
| Mié 25 | «Te devolvieron la memoria de cálculo. Otra vez.» (MEMORIA) · fuera de plan | post | 5.006 | s/d | **161** | 2 | 57 |
| Jue 26 | «Un suelo saturado pierde resistencia…» (ZAPATA) | reel | 2.243 | 329 | **20** | s/d | 14 |
| Lun 23 | «Tu zapata no falla por el cálculo…» (ZAPATA) · fuera de plan | reel | 1.315 | 43 | **12** | 2 | 10 |
| Lun 23 | «Black Friday sin letra pequeña. Del lunes 23 al lunes 30» · fuera de plan | imagen | 682 | s/d | 5 | s/d | 1 |
| Mar 24 | Chuleta 3 «Uniones en acero y para qué sirve cada una» (ACERO) | reel | 733 | 4 | 3 | 2 | 3 |
| Lun 23 | «Elige la frase que más se parece a tu trabajo hoy» (Máster, NIVEL) | carrusel | 1.534 | s/d | 0 | s/d | 3 |
| Mar 24 | Clip workshop «Un dato que casi nadie dice…» · fuera de plan | reel | 821 | s/d | 0 | s/d | 5 |
| Mié 25 | Clip workshop «Lo mínimo viable…» · fuera de plan | reel | 718 | 14 | 0 | s/d | 5 |
| Sáb 28 | Clip workshop «IA a Revit en 3 pasos» (NIVEL) | reel | 686 | s/d | 0 | s/d | 13 |
| Dom 29 | Clip workshop «…tu criterio» · fuera de plan | reel | 603 | s/d | 0 | s/d | 2 |
| Mié 25 | Gabriel «No compres un curso solo por el descuento» (TEMARIO) | reel | 552 | 1 | 0 | s/d | 2 |
| Vie 27 | «Black Friday del viernes 27 al lunes 30» (BLACK) | reel | 506 | s/d | 0 | s/d | 0 |

**Lecciones**
1. **El dolor de MEMORIA es el formato ganador del mes.** «Te devolvieron la memoria de cálculo. Otra vez.» sacó 161 comentarios: 80 % de los de la semana y lo más alto en Instagram desde «Simbología de niveles» (20-oct). Su campaña de OpenReply mandó 50 DM y MEMORIA sumó 37 contactos al bot y 17 accesos en 7 días. Es la tercera vez que ese mismo dolor gana (29-sep: 56; 1-oct: 48 IG + 240 FB), siempre igual: un rechazo que el ingeniero ya vivió + recurso con palabra. Y salió en imagen fija, no en reel.
2. **Cimentaciones + ZAPATA pasa a regla permanente.** Las dos zapatas de la semana (20 y 12 comentarios) son la 2.ª y la 3.ª pieza; con las del 7 y el 11-nov (34 y 87) son cuatro de cuatro en noviembre. Pendiente: la campaña de «Tu zapata no falla…» registra 1 DM enviado y 3 fallidos.
3. **La promo en el feed no conversa, ni siquiera en Black Friday.** Las cuatro piezas de venta (autodiagnóstico del Máster, BF del 23, «no compres por el descuento» y BF del 27) suman 5 comentarios con 3.274 vistas. Ya es regla y se repite con la oferta más fuerte del año: el descuento se mueve por historias, DM y pauta.
4. **Los clips del workshop se guardan, pero nadie comenta.** Salieron cinco esta semana (cuatro fuera del plan): 0 comentarios en todos, aunque «3 pasos» sacó 13 guardados. No llevaban pregunta a quien mira, el ajuste del 23-nov no se aplicó.
5. **La chuleta salió otra vez con el gancho de lista.** «Uniones en acero y para qué sirve cada una 👇»: 3 comentarios. Es la tercera seguida (cerchas, LOD, uniones) que ignora el gancho que acusa un error, y las tres quedaron en 0–3.
6. **Reglas viejas que se confirman:** el humor en imagen plana no conversa («GTA VI», 22-nov: 4.126 vistas, 0 comentarios), y el gancho de trivia da alcance sin conversación («¿Los videojuegos evolucionan?», 21-nov: 12.031 vistas, 0 comentarios).

**Plan contra lo publicado (feed, grupo 1):** salieron las 6 piezas planificadas del lun 23 al sáb 28, más 6 fuera del plan (la de MEMORIA, la zapata del 23, el BF del 23 y 3 clips del workshop). La chuleta 4 (perfiles) es de hoy, lun 30, y entra en la próxima lectura.
- El BF del vie 27 estaba planificado como post de 1 imagen («lo que de verdad incluye cada opción») y salió como reel de anuncio, sin el desglose.
- El post del lun 23 anunció el Black Friday «del lunes 23 al lunes 30», cuando el plan (y el reel del 27) dicen del viernes 27 al lunes 30. Hay que confirmar con Dayana si se adelantó a propósito.
- Las palabras del plan: TEMARIO tiene la campaña de OpenReply pausada (en GHL hay un workflow publicado); BLACK no tiene campaña en OpenReply (en GHL existen las etiquetas `origen-bot-black` y `lead-black`).

**Historias:** 17 frames entre el lun 23 y el dom 29, con 12 respuestas (10 el mar 24, con alcance de 571 en el primer frame). Del mié 25 al vie 27 no hubo ni una respuesta, y el viernes del Black Friday el primer frame llegó a 81 personas.

**Embudos (7 días, contactos nuevos al bot / accesos nuevos)**

| Embudo | Bot | Accesos |
|---|---|---|
| MEMORIA | 37 | 17 |
| NIVEL | 38 | 4 |
| ZAPATA | 8 | 2 |
| ACERO | 3 | 2 |
| COTIZA | 0 | 0 |

**Preguntas para Dayana** (la API no lo trae)
- Vistas y comentarios en Facebook del post de MEMORIA (25-nov) y de los dos de Black Friday. En octubre MEMORIA sacó 240 comentarios en FB; aquí la API solo ve 2.
- ¿El Black Friday se adelantó al lun 23 o el post de ese día tenía mal las fechas?

**Propuesta para diciembre (solo propuesta: el calendario ya está aprobado y no se ha tocado)**
- Las 3 piezas de MEMORIA de diciembre (5, 10 y 12-dic) deberían abrir con el dolor del rechazo («Te devolvieron…», «Te la observaron…») y no con el dato. Y la del 12-dic, que es un reel animado, se podría pasar a imagen fija o carrusel, que es el formato que ganó.
- Diciembre trae 10 piezas de venta NAVIDAD en el feed. Con lo que dio el Black Friday (5 comentarios en 4 piezas de venta), conviene que cada una lleve un dato útil o un dolor antes de la oferta, o que dos o tres pasen a historias.
- El clip del workshop del 20-dic y el reel «tres bandas» del 6-dic necesitan una pregunta directa a quien mira, además de NIVEL. Sin eso, el dato de noviembre apunta a 0 comentarios.

---

## Actualización 2026-12-07 · semana 30 nov – 6 dic: los dos reels animados se llevan el 93 % de los comentarios

Datos: Graph API (Action «Métricas semanales» lanzada hoy, 7-dic), OpenReply e historias al 7-dic, embudos de GHL de 7 días. Las piezas tienen entre 1 y 7 días; las de noviembre, hasta 5 semanas. La API solo da vistas de Facebook para videos y no las da para imágenes ni carruseles; donde no vienen, `s/d`. Fechas en hora de Ecuador.

| Periodo | Piezas | Vistas/pieza (IG+FB) | Comentarios/pieza (IG+FB) | Guardados/pieza |
|---|---|---|---|---|
| Noviembre (1–29 nov, referencia) | 37 | 2.796 | 11,9 | 13,1 |
| **30 nov – 6 dic** | **10** | **2.805** | **13,6** | **36,0** |
| 30 nov – 6 dic sin los 2 reels animados | 8 | 1.775 | 1,1 | 9,8 |

Medianas: 2.200 vistas, 0 comentarios y 5 guardados (noviembre: 1.685 / 2 / 5). La media sube por dos piezas: las otras ocho suman 10 comentarios.

| Fecha | Pieza | Formato | Vistas IG | Vistas FB | Coment. IG | Coment. FB | Guard. |
|---|---|---|---|---|---|---|---|
| Mié 2 | «Esta zapata se está levantando de un lado…» (ZAPATA) | reel animado | 8.080 | 23 | **81** | 1 | 167 |
| Jue 3 | «6 formas de unir una viga de acero a una columna» (ACERO) | reel animado | 5.719 | 34 | **45** | 0 | 115 |
| Lun 30 | Chuleta 4 «Perfiles de acero» (plan de noviembre) | reel | 2.372 | 1 | 6 | 0 | 37 |
| Sáb 5 | «Te devolvieron la memoria y el cálculo estaba bien» · cuantía ACI/NEC (MEMORIA) | carrusel¹ | 3.600 | s/d | 3 | 0 | 23 |
| Mar 1 | «Llevas años en BIM y sigues siendo el que modela» (NIVEL) | carrusel¹ | 2.530 | s/d | 0 | 0 | 6 |
| Vie 4 | Testimonio de Acero «Ustedes han sido una gran solución» (TEMARIO) | post | 2.028 | s/d | 0 | s/d | 1 |
| Vie 4 | «Tu año en Revit, resumido» · fuera del plan | post | 1.762 | s/d | 0 | 0 | 2 |
| Mié 2 | Short s1 del workshop «1.880 muros» | reel | 796 | s/d | 0 | s/d | 4 |
| Dom 6 | «Lo que uso según lo que necesito» · IA + Revit (NIVEL) | reel tres bandas | 616 | s/d | 0 | s/d | 4 |
| Jue 3 | Short s5 del workshop «Si entra cualquier cosa…» | reel | 493 | s/d | 0 | s/d | 1 |

¹ El calendario dice carrusel; la API no distingue carrusel de imagen fija.

**Lecciones**
1. **El reel animado de un problema de estructuras es el formato ganador.** Era la primera semana del formato del replan del 26-nov (pizarra o isométrico, voz de Gabriel con IA, sin grabar), y salieron dos de dos: zapata 81 comentarios y uniones 45. Juntos suman el 93 % de los comentarios y el 78 % de los guardados de la semana. Los dos muestran un problema que se ve, cierran con una pregunta que se contesta con un número y terminan con la palabra. La zapata es además la quinta seguida que gana.
2. **La pregunta sola no basta en imagen fija.** Los tres guiones del plan en imagen (autodiagnóstico, testimonio y cuantía) cerraban con pregunta directa, y entre las cuatro imágenes de la semana sacaron 3 comentarios con 9.920 vistas. Esto corrige la lección 1 del 30-nov: el dolor de «te devolvieron la memoria» no se repite solo. El 25-nov ganó (161 comentarios) porque regalaba la guía; el 5-dic la misma frase abría una tabla de norma y sacó 3. **Me equivoqué al proponer el 30-nov que la pieza del 12-dic pasara de reel animado a imagen fija:** el dato de esta semana dice lo contrario.
3. **Lo del Máster y la IA no conversa en el feed.** Las cinco piezas NÚCLEO-IA (autodiagnóstico, dos shorts del workshop, tres bandas y «Tu año en Revit») suman 0 comentarios con 6.197 vistas, y sus campañas NIVEL de OpenReply mandaron 0 DM. Los clips del workshop llevan tres semanas en cero. GHL sí sumó 42 contactos nuevos al bot de NIVEL en 7 días, pero no salen de estas piezas: hay que mirar de dónde vienen.
4. **El bot de ZAPATA falló en la mejor pieza.** La campaña de OpenReply del reel de la zapata se creó el 3-dic, un día después de publicar, y registra 6 DM enviados y 18 fallidos con 81 comentarios. El calendario decía que ZAPATA va por GHL, que sumó 19 contactos nuevos al bot. Hay que confirmar quién contesta esa palabra y mandar el recurso a mano a quien se quedó sin él. La de ACERO sí funcionó: 20 DM sin fallos y 16 clics.

**Plan contra lo publicado (feed, grupo 1):** salieron las 6 piezas del 1 al 6-dic, en su día y con su palabra, más la chuleta 4 del lun 30 (plan de noviembre). Los shorts s1 (2-dic) y s5 (3-dic) del grupo de YouTube también salieron como reel. Fuera del plan solo salió «Tu año en Revit» (vie 4). No faltó nada: no hay huecos ni de producción ni de publicación.

**Historias:** 24 frames entre el lun 30 y el dom 6, con 4 respuestas. El primer frame llegó a entre 58 y 218 personas.

**Embudos (7 días, contactos nuevos al bot / accesos nuevos)**

| Embudo | Bot | Accesos |
|---|---|---|
| NIVEL | 42 | 3 |
| ZAPATA | 19 | 5 |
| MEMORIA | 6 | 2 |
| ACERO | 5 | 5 |
| COTIZA | 0 | 0 |

**Preguntas para Dayana** (la API no lo trae)
- Vistas y comentarios en Facebook de los dos reels animados (zapata e uniones). La API solo ve 23 y 34 vistas de video, y un comentario.
- ¿Quién contesta ZAPATA: el bot de GHL, la campaña de OpenReply o los dos?

**Propuesta para diciembre (solo propuesta: el calendario no se ha tocado)**
- **Sáb 12-dic, `dic-combinaciones-no-se-mezclan`:** que vuelva a ser reel animado de pizarra, su formato antes del cambio del 30-nov. Es un problema de estructuras con MEMORIA, como los dos ganadores. Hay 5 días para animarlo; si no llega, mejor que salga como imagen antes que dejar el día vacío.
- **Sáb 19-dic, `dic-deflexiones-l360-carrusel` (ACERO):** pasarlo de carrusel a reel animado isométrico, como el de las 6 uniones, con el reto en forma de número («¿con qué límite revisas tú: 1, 2 o 3?»). Hay 12 días.
- Mirar el mar 8-dic (`dic-revit-3-origenes-vinculo-reel`): es el primer reel animado sobre un tema BIM y no de estructuras. Si conversa, el formato sirve para el Máster; si sale en cero como el resto de NÚCLEO-IA, el problema es el tema y no el formato.

## Actualización 2026-12-14 · semana 7–13 dic: 12 piezas, 7 comentarios — se cambió el plan y salieron sin reel animado

Datos: Graph API (Action «Métricas semanales» lanzada hoy 14-dic), publicaciones de GHL, embudos de GHL de 7 días. Las piezas tienen entre 1 y 7 días; la del 12-dic (Copiloto) y la del 13-dic, menos de 48 h. Facebook: la API solo da vistas de video (3–5 por reel) y no de imágenes. Fechas en hora de Ecuador.

| Periodo | Piezas | Vistas/pieza IG | Comentarios/pieza | Guardados/pieza |
|---|---|---|---|---|
| Noviembre (referencia) | 38 | 2.804 | 11,1 | 13,8 |
| 30 nov – 6 dic | 10 | 3.137 | 14,3 | 38,1 |
| **7 – 13 dic** | **12** | **1.374** | **0,6** | **5,3** |

| Fecha | Pieza | Formato | Vistas IG | Coment. | Guard. | ¿Del plan? |
|---|---|---|---|---|---|---|
| Vie 11 | «¿Cada cuánto va un estribo en una columna?» ACI 318-19 | post | **2.888** | 2 IG + 2 FB | **18** | No (el plan era nav-que-incluye) |
| Mié 9 | Proyecto del mes: Daniel, edificio de acero | post | 2.260 | 2 | 7 | No |
| Mar 8 | Revit: 3 orígenes del vínculo (NIVEL) | reel animado | 2.226 | 0 | 17 | Sí |
| Dom 13 | Honorarios: «perdiste plata en la tercera ronda» (COTIZA) | carrusel | 2.129 | **3** | 8 | Sí |
| Sáb 12 | «Te devolvieron la memoria…» (MEMORIA) | post | 2.108 | 0 | 2 | No: mismo texto del 5-dic; el plan era el reel de combinaciones |
| Mié 9 | Los 40 cursos de la promo (NAVIDAD) | carrusel | 1.167 | 0 | 2 | Sí |
| Jue 10 | Noticia Snaptrude | reel | 948 | 0 | 9 | No (el plan era dic-selfie-chatgpt-firma, MEMORIA) |
| Lun 7 | ChatGPT + pyRevit | reel | 711 | 0 | 0 | No (2.º reel del día) |
| Lun 7 | «En enero te van a pedir…» lanzamiento Navidad | reel | 674 | 0 | 0 | Sí |
| Mar 8 (19:08) | «Me voy de vacaciones» humor Navidad | reel | 665 | 0 | 0 | No |
| Mié 9 (18:10) | IA + Revit 3 pasos (pieza de noviembre) | reel | 555 | 0 | 0 | No |
| Sáb 12 | Copiloto: Claude + Revit (MCP) | reel | 156 | 0 | 1 | No (adelantado) |

**Lecciones**
1. **Sin reel animado de estructuras, no hay comentarios.** La semana pasada la zapata y las uniones sacaron 134 de 143 comentarios. Esta semana no salió ninguno de los dos reels animados de estructuras del plan (selfie-ChatGPT-firma del 10 y combinaciones del 12, los dos con MEMORIA); las combinaciones salieron solo en TikTok, donde sí pidieron «Memoria». Resultado: 7 comentarios en Instagram (y 2 en Facebook) en 12 piezas. Confirma la lección 1 del 7-dic por la vía contraria.
2. **Publicar más no da más.** Se publicaron 12 piezas en 7 días (dos el lun 7 y cuatro el mié 9 contando la noche del mar 8). Los 5 reels que entraron fuera de plan (ChatGPT+pyRevit, humor de vacaciones, IA+Revit de noviembre, Snaptrude y Copiloto) promedian 607 vistas y 0 comentarios. Las dos imágenes fuera de plan sí rindieron (estribos y Daniel), porque son un dato de cálculo y un alumno. La regla de una pieza de feed al día existe por esto.
3. **La promo de Navidad no conversa en el feed.** Lanzamiento, 40 cursos y humor de vacaciones: 2.506 vistas y 0 comentarios entre los tres, y 0 ventas en la semana. Lo único que pidió algo y lo obtuvo fue la pieza técnica con palabra (honorarios, estribos). La venta tiene que entrar por la conversación que abren las piezas técnicas (el DM) y por los grupos, no por posts de oferta.
4. **NIVEL sigue llenando el bot (49 contactos nuevos en 7 días, 4 accesos)** sin que el feed lo pida: viene de pauta o historias, no del orgánico. ACERO 2 accesos, ZAPATA 3 al bot, MEMORIA 1, COTIZA 0 (el carrusel tiene menos de 24 h).
5. **Repetir una pieza no rinde.** «Te devolvieron la memoria» salió el 5-dic (3.600 vistas, 3 comentarios) y otra vez el 12-dic: 2.108 y 0.

**Plan contra lo publicado (feed, grupo 1):** de las 7 piezas del plan salieron 4 en su día (lanzamiento, Revit orígenes, 40 cursos, honorarios). No salieron 3: selfie-ChatGPT-firma (10), nav-que-incluye (11) y combinaciones (12, solo TikTok). En su lugar y además salieron 8 piezas fuera de plan. No es falta de producción: es que se cambió el plan al programar.

**Propuesta (solo propuesta: el calendario no se ha tocado)**
- Del 15 al 20-dic, una sola pieza de feed por día y la del plan: ratios Robot (ACERO, reel), qué es MCP, objeción del Máster, regala Navidad, deflexiones L/360 (ACERO) y conector MCP.
- Reponer **combinaciones (MEMORIA)** en Instagram y Facebook en una fecha libre de enero: en TikTok ya pidió la palabra.
- Sigue en pie pasar **deflexiones L/360 (sáb 19-dic)** a reel animado isométrico, como las 6 uniones.

## Actualización 2026-12-21 · semana 14–20 dic: una pieza al día y la demo del Copiloto se lleva la conversación

Datos: Graph API (`matriz.json`, actualizado hoy 21-dic), publicaciones de GHL (fotos del 17 al 21-dic) y OpenReply (`campanas.json` de hoy). Las piezas tienen entre 1 y 7 días; las del 19 y 20-dic, menos de 72 h. Fechas en hora de Ecuador (todas salieron entre 10:00 y 18:10, así que la fecha UTC de la API coincide). Facebook: la API da 1–3 «vistas de video» por pieza, un dato que no es creíble; las vistas de FB quedan **s/d**.

| Periodo | Piezas | Vistas IG (mediana · media) | Comentarios IG (mediana · media) | Guardados (mediana · media) | Coment. FB | Piezas en 0 coment. |
|---|---|---|---|---|---|---|
| Noviembre (referencia) | 38 | 1.723 · 2.805 | 2 · 11,3 | 5 · 13,9 | 31 (en 8 piezas) | 15 (39 %) |
| 7 – 13 dic (datos de hoy) | 12 | 1.248 · 1.641 | 1 · 1,5 | 3 · 6,6 | 5 | 6 (50 %) |
| **14 – 20 dic** | **7** | **1.733 · 2.041** | **5 · 8,1** | **10 · 15,9** | **2** | **2 (29 %)** |

| Fecha | Pieza | Formato | Vistas IG | Coment. | Guard. | ¿Del plan? |
|---|---|---|---|---|---|---|
| Vie 18 (18:10) | Copiloto: «Conectamos Claude a Revit y le dimos un plano de AutoCAD» (MCP) | reel motion | 1.623 | **31 IG + 2 FB** | 28 | Sí, adelantado del 21 (Dayana) |
| Dom 20 | Conector MCP: «Le pides a la IA que revise tu plano…» (MCP) | carrusel | **3.768** | 12 | 13 | Sí |
| Sáb 19 | «L/360, L/240, L/180» (ACERO) | carrusel | 3.566 | 6 | **54** | Sí |
| Mié 16 | «¿Le preguntas a la IA por tu modelo…? Le falta un MCP» | reel | 1.004 | 5 | 10 | Sí |
| Jue 17 | «No tengo tiempo» (objeción, MÁSTER) | carrusel | 1.883 | 3 | 3 | Sí |
| Lun 14 | Proyectos DG: 30 chalets en León, España | post | 1.733 | 0 | 0 | No (el plan era nav-fragmento-clase-1) |
| Mar 15 | Gabriel: ratios de 1,4 en Robot (ACERO + TEMARIO) | reel | 708 | 0 | 3 | Sí |

**Lecciones**
1. **En la serie MCP, la demo gana a la explicación.** El Copiloto (23 s, sin Gabriel, con números del resultado: 7 ejes, 12 columnas, 5 niveles, 5 muros) sacó 31 comentarios en Instagram y 2 en Facebook con 1.623 vistas (1,9 por cada 100 vistas). «Qué es un MCP», que explica el concepto, sacó 5 con 1.004 (0,5). Es la primera pieza NÚCLEO-IA de diciembre que pasa de 5 comentarios. Corrige la lectura del 7-dic («lo de NÚCLEO-IA, 0»): el tema IA sí conversa cuando se ve el resultado y se regala la herramienta. La campaña MCP de OpenReply (cualquier publicación) mandó 18 DM sin fallos y 10 clics del 16 al 21-dic. Los DM son de las tres piezas juntas: no se pueden repartir entre ellas.
2. **Esta semana pidió el comentario el recurso, y no la pregunta.** El reel de Robot preguntaba («¿Cuál fue el ratio más alto…?») y cerraba con dos palabras (ACERO y TEMARIO): 0 comentarios y 0 DM. El Copiloto no preguntaba nada, pidió una sola palabra a cambio de un conector gratis y sacó 31. Va en contra de la regla «sin pregunta directa no hay comentarios». Es una semana sola y no cambia la regla, pero hay que volver a mirarlo.
3. **La tabla de norma se guarda y se comenta poco.** L/360 fue lo más guardado de la semana (54) y sacó 6 comentarios y 3 DM de ACERO. Pasó lo mismo con la cuantía del 5-dic (25 guardados y 3 comentarios). Las piezas de acero que sí conversan plantean un caso donde hay que elegir (las 6 uniones del 3-dic: 49 comentarios), no una tabla.
4. **El portafolio y la objeción no conversan en el feed.** Los chalets de la consultoría: 1.733 vistas y 0 en comentarios, guardados y visitas al perfil. «No tengo tiempo» del Máster: 3 comentarios y 1 DM de MÁSTER, aunque pedía elegir un número (2, 5 o 10 horas). Confirma la regla permanente: la venta en el feed no conversa.
5. **Una pieza de feed al día funcionó.** Salieron 7 piezas en 7 días, contra 12 la semana anterior. La mediana de comentarios subió de 1 a 5 y la de guardados, de 3 a 10. La media de comentarios (8,1) sigue por debajo de la de noviembre (11,3) porque esta semana no hubo una pieza de cimentaciones ni de MEMORIA.

**Plan contra lo publicado (feed, grupo 1; el calendario de diciembre empieza el 1-dic):** salieron en su día 5 de las 7 piezas del plan: Robot, qué es MCP, «No tengo tiempo», L/360 y el carrusel del conector. Las otras dos eran la venta de Navidad: nav-fragmento-clase-1 (14) y nav-regala (18). Las dos están hechas y siguen en borrador en GHL desde el 9-dic, por la regla de Dayana de que los posts de venta no van al feed. **No faltó producción ni publicación: fue una decisión.** Sus huecos los ocuparon los chalets (0 comentarios) y el Copiloto (31). Otros dos borradores son a propósito: el reel de Navidad del 17 a las 19:00, que pasó a historias, y el reel de niveles del 20, que volvió al banco de reserva el 12-dic. El calendario todavía lista las nav-* como piezas del feed y tiene el Copiloto el 21-dic.

**Propuesta (solo propuesta: el calendario no se ha tocado; un reel no basta para hablar de un formato ganador)**
- En los dos huecos de venta que quedan en el feed (mié 23 nav-que-curso-te-toca y lun 28 nav-fragmento-clase-2), poner una demo corta del conector o del Copiloto con «Comenta MCP» en vez de dejar el día vacío o con venta.
- Mantener el reel animado de zapatas del dom 27 (ZAPATA): cimentaciones es la regla que asegura comentarios en una semana.
- Pasar al calendario lo que ya pasó: el Copiloto salió el 18 y «Más pernos» va el 21. Las nav-* del feed van marcadas en borrador por la regla del 9-dic.
- Volver a mirar el 28-dic el carrusel del conector (tenía 1 día) y L/360 (tenía 2).

## Actualización 2026-12-28 · semana 21–27 dic (fiestas): el reel animado de la zapata salva una semana floja

Datos: Graph API (`matriz.json`, actualizado hoy 28-dic con la Action disparada a las 14:09Z), publicaciones de GHL (`publicaciones.json` del 21 al 28-dic) y OpenReply (`campanas.json` de hoy). Las piezas tienen entre 1 y 7 días. La del 27 tiene menos de 24 h y la del 26, unas 48. Facebook: la API da entre 3 y 17 «vistas de video» por reel y 0 comentarios en las 7 piezas. Las vistas de FB quedan **s/d**.

| Periodo | Piezas | Vistas IG (mediana · media) | Comentarios IG (mediana · media) | Guardados (mediana · media) | Coment. FB (API) | Piezas en 0 coment. |
|---|---|---|---|---|---|---|
| Noviembre (referencia) | 38 | 1.722 · 2.805 | 2 · 11,3 | 5 · 13,9 | 31 | 15 (39 %) |
| 14 – 20 dic (datos de hoy) | 7 | 2.022 · 2.997 | 5 · 12,9 | 12 · 23,3 | 4 | 2 (29 %) |
| **21 – 27 dic** | **7** | **995 · 1.324** | **0 · 3,1** | **2 · 7,7** | **0** | **4 (57 %)** |

Dos de las 7 son saludos de fiestas sin palabra (fuera de cuota). Sin ellos, las 5 piezas de cuota suman 22 comentarios (mediana 2, media 4,4). Siguen por debajo de noviembre en todo.

| Fecha | Pieza | Formato | Vistas IG | Coment. | Guard. | ¿Del plan? |
|---|---|---|---|---|---|---|
| Dom 27 | «¿Dónde revisas el cortante de tu zapata: en la cara, a d o a d/2?» (ZAPATA) | reel animado | **2.558** | **17** | **45** | Sí (dic-zapata-5-medidas-aci-reel) |
| Mar 22 | «Sabes Revit, pero no sabes BIM» (NIVEL + MÁSTER) | reel selfie | 750 | 3 | 3 | Sí |
| Lun 21 | «Más pernos “por si acaso” no es criterio» (ACERO) | reel | 941 | 2 | 2 | Ocupa el día del Copiloto, que salió el 18 |
| Sáb 26 | «Haces todo dos veces: AutoCAD y Excel» (BIM) | carrusel | 1.970 | 0 | 3 | Sí |
| Mié 23 | Tutorial ParaManager «Deja de crear parámetros uno por uno» (NIVEL) | reel | 837 | 0 | 1 | No (tocaba nav-que-curso-te-toca) |
| Jue 24 | Nochebuena | post | 1.214 | 0 | 0 | Sí (fuera de cuota) |
| Vie 25 | Navidad | post | 995 | 0 | 0 | Sí (fuera de cuota) |

**Lo de la semana pasada, con 8 días más:** el carrusel del conector MCP pasó de 12 a **35 comentarios** y de 3.768 a **8.078 vistas**. El Copiloto pasó de 31 a 39 comentarios en IG y tiene 4 en FB. L/360 pasó de 54 a 71 guardados. La campaña MCP de OpenReply sube de 18 a **30 DM**, sin fallos, y el último salió el 26-dic.

**Lecciones**
1. **El reel animado de cimentaciones vuelve a ganar, y en fiestas.** La zapata del 27 sacó 17 comentarios, 45 guardados y 6 DM de ZAPATA sin fallos en menos de 24 h. Las otras 6 piezas juntas suman 5 comentarios. Es la misma receta que la zapata del 2-dic (87 comentarios): un error de cálculo, un gancho que obliga a elegir entre opciones (cara, d o d/2) y la calculadora como recurso. La campaña de OpenReply se creó una hora después de publicar: hay que crearla antes.
2. **Un carrusel no se juzga a las 72 h.** El conector MCP triplicó sus comentarios en la segunda semana. Las piezas que regalan una herramienta siguen sumando DM después del primer fin de semana. Por eso el carrusel AutoCAD + Excel (2 días, 0 comentarios) se vuelve a mirar el 4-ene antes de darlo por perdido. Aun así, su síntoma es de dibujante o contratista y no le pide al ingeniero ni un dato ni una elección.
3. **Dos palabras en el cierre, poca conversación (segunda semana).** El selfie de Gabriel cerró con NIVEL y MÁSTER y sacó 3 comentarios. El reel de Robot del 15-dic cerró con ACERO y TEMARIO y sacó 0. La zapata y el Copiloto pidieron una sola palabra. Todavía no es regla, pero hay que volver a mirarlo.
4. **El tutorial de software suelto no conversa.** ParaManager entró fuera de plan a las 18:00 y sacó 0 comentarios y 1 guardado con 837 vistas, aunque pedía NIVEL. Lo mismo pasó en noviembre con LOD y con los tipos de cercha (0 y 1 comentarios): explicar una herramienta sin un error que el ingeniero reconozca no abre conversación.
5. **Saludos de fiestas: 0, como se esperaba.** No pedían nada y no cuentan contra el formato.

**Plan contra lo publicado (feed, grupo 1; el calendario de diciembre empieza el 1-dic y va hasta el 6-ene):** de las 7 piezas del plan para la semana, 5 salieron en su día: el selfie (22), Nochebuena (24), Navidad (25), el carrusel AutoCAD + Excel (26) y el reel de la zapata (27). El Copiloto (21) ya había salido el 18 por decisión de Dayana, y en su lugar salió «Más pernos». nav-que-curso-te-toca (23) está hecho y sigue en borrador en GHL por la regla del 9-dic: los posts de venta no van al feed. En su lugar salió el tutorial ParaManager. **Salió una pieza al día, 7 en 7 días: no hubo problema de producción ni de publicación.** La semana floja viene de los temas y de las fiestas, no de huecos. Hoy, 28-dic, el hueco de las 10:00 (nav-fragmento-clase-2 en el plan) tiene un reel de zapata en **borrador** en GHL: si no se programa, el día queda sin pieza de feed por la mañana.

**Calendario: no se toca.** El reel animado de cimentaciones ya es el formato con más peso del plan. No queda ningún reel animado nuevo por mover antes del 6-ene, y una pieza con menos de 24 h no basta para cambiar la mezcla. Lo que sí sale de aquí es una propuesta para enero: abrir el mes con un reel animado de cimentaciones con palabra y con su campaña creada antes de publicar.
