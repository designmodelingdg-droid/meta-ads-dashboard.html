# Conector MCP de Design Modeling Academy · montaje (camino B)

Preparado el 1-dic-2026. **Camino B, elegido por Dayana el 1-dic-2026:** la landing
y la gracias NO viven en GHL. Se sirven desde el mismo Vercel del conector, con un
formulario propio que crea o actualiza el contacto en GoHighLevel por la API de
contactos. En GHL no hay que crear formulario, ni páginas, ni workflow.

```
Palabra:        MCP  (la contesta OpenReply en Instagram; ver CAMPANA-OPENREPLY-MCP.md)
Landing:        https://mcp.dgdesignmodeling.com/conector                ← PUBLICADA 1-dic-2026
Gracias:        https://mcp.dgdesignmodeling.com/conector/gracias        ← PUBLICADA 1-dic-2026
Conector:       https://mcp.dgdesignmodeling.com/mcp                     ← PUBLICADO 1-dic-2026
Formulario:     POST /api/lead → GHL contacts/upsert                     ← falta GHL_TOKEN (Dayana)
Etiquetas:      lead-conector-mcp · origen-bot-MCP   (las pone /api/lead, sin workflow)
Código:         herramientas/mcp-dma/  (paginas/, api/lead.js, lib/lead.js; detalle en su LEEME.md)
```

## Qué es

Un «conector» que la persona pega una vez en su Claude o ChatGPT. Con él, su
agente de IA lee 20 guías de Design Modeling Academy (cálculo estructural, BIM +
IA y planos estructurales) cuando las necesita, en su versión más nueva. Comenta
MCP → OpenReply le manda el enlace de la landing → llena el formulario → la página
de gracias le da la dirección y los pasos de cada app, y el contacto queda en GHL.

## Estado al 1-dic-2026: camino B

**Por qué no el formulario nativo de GHL:** la API de GHL no crea formularios (solo
`get-forms` y `get-forms-submissions`) y la API de workflows de esta subcuenta
responde **403 `WORKFLOW_API_NOT_ENABLED_FOR_LOCATION`**, así que tampoco se podía
montar por API el workflow de etiquetas. Con el camino B no hace falta ninguno de
los dos: el formulario es nuestro y las etiquetas van en la misma llamada.

| Pieza | Estado |
|---|---|
| Servidor MCP `/mcp` | ✅ Publicado y comprobado (sonda + SDK oficial) |
| Landing `/conector` | ✅ Publicada (200). Formulario: nombre y apellido, correo, WhatsApp con prefijo (Ecuador por defecto), botón «Quiero el conector», campo trampa contra robots |
| Gracias `/conector/gracias` | ✅ Publicada (200). Dirección con botón Copiar, pasos de Claude (web y escritorio) y ChatGPT (solo web; solo Pro, Business, Enterprise o Edu), WhatsApp y agenda |
| `POST /api/lead` | ✅ Desplegado. Hoy responde **503 «El formulario todavía no está activo»** porque falta el token |
| `GHL_LOCATION_ID` en Vercel | ✅ Creada (Production y Preview) |
| `GHL_TOKEN` en Vercel | ⬜ **Falta: la pega Dayana** (abajo) |
| Prueba real de punta a punta | ⬜ Después del token |
| Campaña de OpenReply | ⬜ No creada; el documento ya enlaza a `/conector`. Se crea **apagada** cuando pase la prueba |
| Los HTML de GHL (`ghl-landing.html`, `ghl-gracias.html`) | Quedan como borradores de referencia; **no se pegan en GHL** |

**El upsert de GHL no duplica:** si el correo o el teléfono ya existen en la
subcuenta, actualiza ese contacto y le suma las dos etiquetas. `origen-bot-MCP` se
pone siempre: casi todo el tráfico llega por el bot de Instagram, y la landing no
puede distinguir de dónde vino la persona.

## Paso 1 · El token (Dayana, una sola vez)

1. GHL → la subcuenta → **Settings → Private Integrations → Create new integration**.
   Nombre «Landing conector MCP». Permisos: **View Contacts** y **Edit Contacts**,
   nada más. Copiar el token (empieza con `pit-`); GHL lo muestra una sola vez.
2. Vercel → equipo «Design Modeling Academy's projects» → proyecto `mcp-dma` →
   **Settings → Environment Variables → Add**: nombre `GHL_TOKEN`, valor el token,
   tipo **Sensitive**, entornos **Production y Preview**. El token no se pega en
   ningún archivo del repositorio (es público) ni en un chat.
3. **Deployments** → el último despliegue de la rama → **Redeploy** (las variables
   nuevas solo las lee un despliegue nuevo).

## Paso 2 · Prueba de punta a punta (sin esto no sale la pieza con «Comenta MCP»)

1. Abrir `https://mcp.dgdesignmodeling.com/conector` en el móvil.
2. Llenar el formulario con datos propios → aterriza en `/conector/gracias`.
3. La gracias muestra `https://mcp.dgdesignmodeling.com/mcp` y el botón copia.
4. GHL → Contactos: el contacto está, con `lead-conector-mcp` y `origen-bot-MCP`,
   el WhatsApp en formato +593… y la fuente «Landing conector MCP».
5. Pegar la dirección en Claude (web) con «Sin inicio de sesión» → «Usa el conector
   de Design Modeling Academy y dime qué guías tienes» lista 20.
6. Borrar el contacto de prueba.
7. Si el paso 2 muestra «No pudimos registrar tus datos»: Vercel → `mcp-dma` →
   Logs, buscar `[lead]`. Dice el código de GHL: 401 o 403 es el token o sus
   permisos; 422 es un dato que GHL rechazó. El log nunca muestra el token ni los
   datos de la persona.

Después: crear la campaña de OpenReply **apagada** con `CAMPANA-OPENREPLY-MCP.md` y
avisar a Patricio (paso 13 de la casa) con la palabra `MCP` y el enlace
`https://mcp.dgdesignmodeling.com/conector`.

## Opcional, sin hacer

- **Notificación interna o correo con la dirección** cuando entra un contacto: hoy
  no hay workflow (la API de workflows da 403). Se puede montar a mano en GHL con el
  disparador «Contact Tag Added → `lead-conector-mcp`». La página no promete ningún
  envío por correo ni WhatsApp, así que no es obligatorio.
- **Pregunta de perfil.** La regla de la casa pide «¿Cuál es tu perfil
  actualmente?» (`{{contact.cul_es_tu_perfil_actualmente}}`). Dayana pidió un
  formulario corto y no se añadió; si lo quiere, va como cuarto campo en
  `paginas/conector.html` y en `lib/lead.js` (campo personalizado del upsert).

## Después · Hub de recursos

Sumar la tarjeta del conector a `recursos/index.html`, regenerar con
`python3 scripts/build_ghl_landing.py recursos` y volver a pegar en GHL. Imagen de
tarjeta 1672 × 941, fondo claro. **Lo hace el agente de recursos cuando el
formulario funcione de punta a punta**; no está hecho. El enlace de la tarjeta es
`https://mcp.dgdesignmodeling.com/conector`.

## Lo que queda fuera de este paquete, y por qué

- **Membresía y comunidades (pasos 5 y 6 del orden de la casa).** El recurso es
  una dirección, no una app con token. Se puede publicar como lección con los
  mismos pasos de la gracias para que aparezca en las comunidades; se decide
  cuando el servidor esté vivo.
- **Facebook.** OpenReply contesta solo Instagram. Hoy nadie contestaría MCP en
  Facebook (igual que NIVEL, MEMORIA y GUIA). Por la regla «una palabra, una
  automatización», o se monta un workflow de GHL solo para Facebook (decisión de
  Dayana) o la pieza de Facebook lleva el enlace directo de la landing en el texto.
- **Imágenes, posts, reel, correo y blog**: los hace Dayana después (fase 2 de
  contenido).
- **Aviso a Patricio** (paso 13): cuando se publique, con la palabra `MCP`, el
  enlace de la landing y qué contestar si alguien pregunta: «Es un conector
  gratis para tu Claude o ChatGPT con 20 guías de cálculo, BIM y planos. Llena el
  formulario y te damos la dirección: [enlace]».

