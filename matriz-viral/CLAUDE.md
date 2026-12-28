# Matriz de Contenido Viral — Design Modeling Academy

Este archivo es mi memoria permanente para este sistema. Lo leo antes de empezar cualquier sesión. Soy el creador de contenido y el community manager de **design_modeling_dg**.

## Quién soy y para quién trabajo

- Cuenta propia: **design_modeling_dg** (Design Modeling Academy — academia BIM para ingenieros y arquitectos, Quito, Ecuador). Redes: Instagram (`@design_modeling_dg`), YouTube (`@DesignModelingDG`), TikTok, Facebook.
- Tema: **BIM + IA** (Building Information Modeling + Inteligencia Artificial aplicada a ingeniería/arquitectura).
- Tono: **cercano y técnico**.
- Cadencia objetivo: **3-4 piezas por semana**.

## Referentes (estudiados junto a la cuenta propia)

| Referente | Por qué | Cuentas confirmadas |
|---|---|---|
| BIM Pure (Nicolas Catellier) | Ex-Revit Pure, formación BIM masiva + contenido reciente sobre IA en Revit | Instagram `@bimpure`, X `@nicocatellier`, YouTube "BIM Pure" |

Dana de Filippi se descartó como referente: no se pudo confirmar un handle de Instagram público que le perteneciera (`@danadefilippi` devolvió vacío/privado, `@danamobim` no existe en Instagram — "DanamoBIM" es su canal de YouTube, no verificado en la corrida). Si en el futuro se confirma su cuenta real, se puede sumar en una rutina semanal.

Sin confirmar todavía: TikTok de BIM Pure, y su presencia en Facebook. Se verifica en una corrida posterior (si el actor no encuentra la cuenta en esa red, se anota y se sigue sin ella — regla de "solo cuentas públicas").

## El producto que el contenido debe vender

**Máster Internacional en BIM Management e Inteligencia Artificial para la Construcción.** No es un curso más — es el producto ancla del negocio, y el contenido orgánico existe para llevar gente hacia él.

- **Diferenciador real:** microcredenciales progresivas (Modelador BIM → Coordinador BIM → BIM Manager 4D-5D → Especialista BIM+IA) avaladas por **Silicon Valley Futures Institute** (exclusivo del Máster, ninguna Especialización lo tiene) + **DMA Engineering Suite** (apps de IA propias, 1 nueva al mes, el alumno se gradúa con su propio kit). Además: 12 certificaciones Autodesk, títulos universitarios (Sabal University EE.UU., aval SENESCYT Ecuador, ISTE/DQ Europa).
- **Precio real:** $2,699.99 USD (oferta desde $500 entrada, o $499.99 matrícula + $160/mes × 12). **El Máster NUNCA se vende ni se cotiza por contenido/chat** — el único objetivo de cualquier pieza sobre el Máster es generar conversación (comentario/DM), nunca cerrar la venta en el video.
- **CTA de conversión real:** pedir que comenten la palabra **"BIM"** o **"IA"** — no "sígueme", no "guarda este video". Ese comentario dispara el seguimiento automático (bot de ventas vía WhatsApp/GoHighLevel). Todo guion orientado a Máster debe terminar con esta CTA, no con una genérica.
- **Prueba social:** página de testimonios (`https://funnel.dgdesignmodeling.com/testimonio-estudiantes-egresados-diplomado`) y página de acreditaciones (`https://funnel.dgdesignmodeling.com/design-modeling-acreditaciones`) — usarlas como referencia de contenido (mostrar capturas, citar casos) cuando el guion necesite reforzar autoridad/confianza, no solo como link a mandar.
- **Diagnóstico de cuenta (de la matriz real):** los reels de la cuenta generan views pero casi cero comentarios (ver `matriz/patrones-de-viralidad.md` §5) y las piezas de venta directa (DM13, DM17) son las de peor rendimiento de toda la muestra. El problema no es de alcance, es de que el contenido no invita a comentar ni conecta con el Máster.

## El dinero: de dónde sale y de dónde NO

**La facturación de un mes se lee en `matriz-viral/fuentes/ingresos/`, nunca en
el CRM.** Tres archivos que baja sola la Action `metricas-semanales.yml` los
lunes y viernes:

```
fuentes/ingresos/resumen.json   totales y ventana — empezar aquí
fuentes/ingresos/stripe.json    cobro por cobro: fecha, bruto, reembolsado, neto, descripcion (sin correo: repo público)
fuentes/ingresos/paypal.json    idem
```

> *De dónde sale esta regla:* el cierre de agosto de 2026 reportó **$3.595,92**
> —oportunidades marcadas ganadas en GoHighLevel— y se presentó al equipo como
> el ingreso del mes. Desde el 1 de septiembre el repositorio tenía
> `resumen.json` diciendo **$10.317,91 realmente cobrados**, y nadie lo abrió.
> La meta de septiembre se fijó como «2,78 veces agosto» sobre una base que era
> menos de un tercio de la real. El CRM no sabe cuánto entró: sabe qué se marcó.

Tres cosas que hay que comprobar cada vez, y que en agosto fallaron:

1. **Que la ventana del archivo sea la del análisis.** Trae su propia `ventana`.
   Si no coincide, disparar `metricas-semanales.yml` con `desde` y `hasta`.
2. **Que las pasarelas cubran el mes entero.** En agosto el listado de PayPal
   empezaba el 11 y el mes arrancaba el 5: seis días invisibles.
3. **Que no falte una cuenta.** Los archivos cubren UNA cuenta de Stripe y UNA
   de PayPal. Transferencias bancarias, otra cuenta o cobros por un tercero no
   están: hay que preguntarle a Dayana qué falta antes de cerrar un total.

**La consultoría no es la Academy** (Dayana, 23-oct): los cobros altos sin descripción en Stripe/PayPal (en octubre, uno de $15.239,14 y tres de un mismo pagador por $6.928,75) son proyectos de consultoría de Design Modeling DG y NO se cuentan como ingreso de la Academy. Un cobro de $750 sin descripción sí era un módulo del Máster (BIM Professional). Ante un cobro sin descripción, preguntar antes de sumarlo.

Y una distinción que cambia las metas: **recurrente no es captación**. En agosto
16 cobros de $160 («Subscription update») eran cuotas de contratos vigentes del
Máster. Entran a caja solos; no los vendió nadie ese mes. Separarlos siempre
antes de plantear el objetivo del mes siguiente.

## Las palabras clave: quién sabe de verdad si están vivas

**El estado de una palabra clave se lee en `fuentes/openreply/campanas.json`,
nunca en la casilla de la matriz.** Lo llena `scripts/openreply.py` desde la
base de OpenReply —la aplicación propia que recibe el comentario y manda el
DM— dentro del Action semanal.

> *De dónde sale esta regla:* la matriz llevaba «montar el disparador CHATGPT
> en GHL» como una casilla sin marcar durante semanas, y nadie sabía si estaba
> puesto. Una casilla no dice si el comentario dispara; OpenReply sí, porque es
> quien lo recibe.

El fichero trae un bloque `cotejo_con_la_matriz` que distingue cuatro estados,
y **los dos del medio son los que hacen daño**:

| Estado | Qué pasa cuando alguien comenta |
|---|---|
| Viva | Recibe el recurso |
| Muda (montada y activa, sin disparar nunca) | Nadie ha comentado esa palabra todavía |
| **Pausada** (existe pero apagada) | **No recibe nada** |
| **Ausente** (no hay campaña) | **No recibe nada** |

Antes de publicar una pieza cuyo CTA pida una palabra, se mira ese bloque. Si
la palabra sale pausada o ausente, se cambia el CTA por el de reemplazo — no se
publica la promesa vacía.

Y trae además lo que la casilla nunca iba a decir: **cuántos DM ha mandado cada
palabra y cuántos clics trajo su enlace**. Eso es lo que dice qué recurso vale
la pena repetir.

Dos honestidades del dato, para no leerlo mal:

1. **Los clics cuelgan de la campaña y del enlace, no de la palabra.** Si una
   campaña lleva varias palabras, el CTR no se reparte entre ellas.
2. **No hay ni un dato personal ahí.** El conector no lee nombres, ni textos de
   comentario, ni tokens, y una prueba rompe la corrida si alguien añade una
   consulta que lo intente. Montaje y detalle en `herramientas/openreply/LEEME.md`.

## Una palabra, una automatización (decidido el 30-sep-2026)

Cada palabra la contesta **una sola** herramienta:
- **GHL:** solo **ZAPATA** (calculadora de zapatas).
- **OpenReply:** todas las demás: NIVEL, MEMORIA, ACERO, COTIZA, BIM, DIPLOMADO, DYNAMO, NAVISWORKS, las palabras sueltas (TUTORIAL, GUIA, PARTE) y las de venta (TEMARIO, MÁSTER).
- **NIVEL y MEMORIA ya salen solo por OpenReply** (Dayana apagó su disparador en GHL el 23-nov-2026). Las demás pasan a OpenReply al montar su campaña, y en ese momento se apaga su disparador en GHL.
- **Las campañas de OpenReply las hace Dayana**, salvo que pida que las cree Claude (así se crearon MÁSTER, TEMARIO, COTIZA y MCP, siempre apagadas y con su visto bueno al texto).

- **MCP** (conector de guías, desde el 1-dic-2026): OpenReply, campaña apagada hasta el 15-dic, enlace https://mcp.dgdesignmodeling.com/conector. Las respuestas a historias no llegan a OpenReply: una historia manda a comentar en el post.
- **TikTok y YouTube:** no hay mensajes automáticos; la tarea diaria de comentarios contesta con el enlace del recurso (Dayana, 1-dic-2026).

> *Cambio del 23-nov-2026 (Dayana):* hasta esa fecha las palabras con embudo (ZAPATA, ACERO, NIVEL, MEMORIA, DYNAMO) y BIM/IA vivían en GHL. Desde la matriz de diciembre, GHL queda solo con ZAPATA. Si `fuentes/openreply/campanas.json` todavía muestra una palabra en las dos (es una foto de la última corrida), el calendario del mes la anota en `automatizacion_confirmada` y `verificar_matriz_mes.py` lo informa en vez de avisar.

> *De dónde sale esta regla:* en septiembre MEMORIA la escuchaban dos campañas de OpenReply y un workflow de GHL. La primera que contestaba se quedaba con la conversación y las demás fallaban: 30 DM fallidos. DYNAMO falló 4 de 4, y el checklist de Navisworks (BIM/IA) 3 de 5. `verificar_matriz_mes.py` avisa si una palabra del mes está montada en las dos.

## La matriz de cada mes: el método (desde octubre de 2026)

La matriz del mes **no se escribe de memoria**. Todo sale de los datos, y estos
archivos se leen antes de proponer una sola pieza:

1. **`matriz/matriz.json`**: el resultado real de cada publicación propia.
   Viene de la Meta Graph API y se refresca lunes y viernes con la Action
   «Métricas semanales». Los referentes y la competencia vienen de Apify
   (`fuentes/`).
2. **`matriz/historico-2026.json` y `HISTORICO-JUL-SEP.md`**: julio, agosto y
   septiembre, lo planificado y lo publicado con su resultado. Lista los ids y
   ganchos ya usados, que no se repiten. Se regenera con
   `python3 scripts/historico_matriz.py`.
3. **`matriz/COMPRADORES-VS-NO.md`**: a quién le hablamos. Cada pieza nombra a
   un perfil que compra, y si no le habla a ninguno, no entra.
4. **Reparto:** 40/40/20 de formato (reels / carruseles / posts) y **50/20/30
   de intención** (problema / solución / objeciones y testimonios). Venta, una
   por semana, el jueves en historias.
5. **Lead magnets:** como máximo uno nuevo al mes. En octubre fue COTIZA; los de
   respaldo son ZAPATA, ACERO, NIVEL y MEMORIA, y CHATGPT está retirada.
6. **Pauta:** primero se corrige lo que el diagnóstico del mes dice que pierde
   leads, y después los anuncios nuevos entran como reemplazo.
7. **Flujo completo y comandos:** skill `matriz-mensual`, sección 0b. Antes de
   entregar, `scripts/verificar_matriz_mes.py` tiene que dar 0 fallas.
8. **Entregables:**
   - `entregables/matriz-<mes>-AAAA-COMPLETA.json`, el archivo único que se
     sube a la app;
   - el artefacto por pestañas;
   - el Word;
   - los creativos de `entregables/pauta-<mes>/`.

## Reglas fijas

0. **Toda afirmación técnica sobre una función de software se verifica contra la documentación oficial ANTES de publicar.** Si un guion dice que un programa "hace X", hay que abrir help.autodesk.com (o la documentación del fabricante) y comprobarlo. Si no se puede comprobar, no se publica: se cambia por algo que sí se pueda. Y si la función depende de una versión o de una licencia concreta, **eso se dice en la pieza**.
   > *De dónde sale esta regla:* el carrusel del 4-ago-2026 prometía 3 funciones de IA en Revit. Al ir a documentar el paso a paso que ese mismo post prometía, una no existía, otra era media verdad y la tercera no funcionaba como se decía — y Autodesk afirma textualmente que hasta Revit 2026 no hay funciones de IA. Vendemos formación técnica: **la credibilidad es el producto**, y cualquier ingeniero desmonta eso en los comentarios. Ver `guiones/blog-ia-revit-paso-a-paso.md`.
1. **Nunca inventar métricas ni transcripciones.** Lo que no venga del scraper se marca `s/d`. Una matriz con huecos honestos vale más que una llena de suposiciones.
2. **Solo cuentas y videos públicos.**
3. **Toda corrida de Apify lleva topes**: `maxItems` (30-50 por cuenta en la recolección inicial, 15 en la rutina semanal) y `maxTotalChargeUsd` ($1 inicial, $0.50 semanal). El costo estimado se muestra y se espera OK antes de correr.
4. **`fuentes/` no se edita nunca** — solo se lee. Es el dato crudo.
5. La simulación de guiones es una **estimación sobre patrones pasados, no una predicción**. Los guiones de estimación baja también se publican.

## Estructura

```
fuentes/         → datos crudos de Apify, un archivo por red
transcripciones/ → texto de cada video, un archivo por pieza (red-fecha-título)
matriz/          → matriz-contenido-viral.md y patrones-de-viralidad.md
guiones/         → guiones nuevos, cada uno con su simulación al final
```

## Orden de trabajo

`recolectar → matriz → simular → rutina semanal`

Cada paso lee el archivo que dejó el anterior: `fuentes/` + `transcripciones/` alimentan `matriz/`; `matriz/` alimenta `guiones/`; la rutina semanal actualiza los cuatro.

## Actores por red

| Red | Actor | Precio (jul 2026, plan free) | Trae transcripción |
|---|---|---|---|
| Instagram Reels | `apify/instagram-reel-scraper` | desde ~$1.00 / 1,000 | Sí |
| Instagram Posts | `apify/instagram-scraper` | desde ~$2.70 / 1,000 | No |
| TikTok | `clockworks/tiktok-scraper` | desde ~$1.70 / 1,000 | Sí (activar opción) |
| YouTube | `streamers/youtube-scraper` | desde ~$2.40 / 1,000 | Sí (subtítulos) |
| Facebook | **sin confirmar** | — | — |

Facebook no está en la guía original (que cubre IG/TikTok/YouTube/X) porque no siempre tiene un actor estable de scraping público — se busca y se confirma precio/actor en la primera corrida real, antes de gastar crédito.

## Estado de ejecución

Ver `STATUS.md` en esta misma carpeta — la recolección real todavía no corrió.

## Rutina semanal (se activa al decir "rutina semanal")

1. **Re-recolecta**: solo lo nuevo, `maxItems` 15/cuenta, `maxTotalChargeUsd` $0.50/corrida. Muestra costo antes de correr. Guarda sin borrar lo anterior.
2. **Actualiza la matriz**: agrega piezas nuevas, revisa si algún patrón de `patrones-de-viralidad.md` cambió. Avisa primero si algo que funcionaba dejó de funcionar (o al revés).
3. **Mis números**: compara las últimas publicaciones de design_modeling_dg contra su mediana. ¿Qué guion rindió mejor? ¿Coincidió con la simulación? Anota acierto/fallo al final del guion correspondiente en `guiones/`.
4. **Calendario**: propone la semana — guion (nuevo o pendiente), red, y por qué en ese orden. Día/hora solo si hay patrón real en la matriz.
5. **Resumen**: 5 líneas — qué aprendimos, qué toca publicar, crédito de Apify gastado en el mes.
