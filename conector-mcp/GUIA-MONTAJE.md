# Conector MCP de Design Modeling Academy · paquete de montaje en GoHighLevel

Para **Ester y Aylin** (o la sesión de navegador del Mac de Dayana). Preparado el
1-dic-2026. **No se monta nada hasta el Paso 0.**

```
Palabra:        MCP  (la contesta OpenReply en Instagram; ver CAMPANA-OPENREPLY-MCP.md)
Landing:        https://funnel.dgdesignmodeling.com/acceso-gratis-conector-mcp-form
Gracias:        https://funnel.dgdesignmodeling.com/acceso-gratis-conector-mcp-gracias   ← propuesta, confirmar
Conector:       https://mcp.dgdesignmodeling.com/mcp                                     ← todavía no existe
Etiquetas:      lead-conector-mcp · origen-bot-MCP
HTML:           conector-mcp/ghl-landing.html · conector-mcp/ghl-gracias.html
Servidor:       herramientas/mcp-dma/ (código, guías y pruebas)
```

## Qué es

Un «conector» que la persona pega una vez en su Claude o ChatGPT. Con él, su
agente de IA lee 20 guías de Design Modeling Academy (cálculo estructural, BIM +
IA y planos estructurales) cuando las necesita, en su versión más nueva. Comenta
MCP → OpenReply le manda el formulario → lo llena → la página de gracias le da la
dirección y los pasos de cada app.

## Paso 0 · Antes de tocar GHL (bloquea todo lo demás)

1. **El servidor tiene que estar publicado** en `https://mcp.dgdesignmodeling.com/mcp`
   (propuesta y pasos en `herramientas/mcp-dma/LEEME.md`, sección «Publicarlo»;
   lo aprueba Dayana). Comprobación: `herramientas/mcp-dma/scripts/sonda-http.sh https://mcp.dgdesignmodeling.com/mcp`
   devuelve las tres herramientas y las guías.
2. **Agregarlo de verdad en Claude (web)** siguiendo la página de gracias, y en
   un chat pedir «Usa el conector de Design Modeling Academy y dime qué guías
   tienes». Tiene que listar 20.
3. **Acordar los slugs tal cual** antes de escribir un solo enlace. La landing es
   la que pidió Dayana: `acceso-gratis-conector-mcp-form`. La gracias que
   propongo es `acceso-gratis-conector-mcp-gracias`. Quien las cree en GHL
   confirma el slug exacto con que quedaron (el 26-ago, una «s» de más obligó a
   tocar siete archivos).

Si el servidor no responde, la página de gracias entregaría una dirección que no
funciona. Por eso no se publica antes.

## Paso 1 · El formulario nativo

GHL → **Sites → Forms → New Form**, nombre `Conector MCP`. Campos:

| Campo | Tipo | Obligatorio |
|---|---|---|
| Nombre y apellido | Texto | Sí |
| Correo | Email | Sí |
| WhatsApp | Teléfono | Sí |

Botón: **«Quiero el conector»**.
**On Submit → Redirect URL:** la página de gracias (Paso 2), con el slug confirmado.

> **Decisión para Dayana:** pidió un formulario corto (nombre, correo, WhatsApp).
> La regla de la casa es que todo formulario de recursos lleve también
> «¿Cuál es tu perfil actualmente?» mapeado al campo `{{contact.cul_es_tu_perfil_actualmente}}`
> (con `cul_`, sin la `a`). No lo añadí; si lo quiere, va como cuarto campo.

### Si el formulario se clona de otro (casi siempre)

Revisar **cada vez**, porque el clon lo hereda todo:

- [ ] **Reglas condicionales**: borrar cualquier regla. Una regla «si nombre o correo o teléfono está lleno → redirigir a …» gana sobre el destino por defecto en el 100 % de los envíos (pasó en los ocho formularios el 25-ago).
- [ ] Destino por defecto: la gracias de **este** recurso.
- [ ] Texto del botón: «Quiero el conector», no el del original.
- [ ] Asunto del correo de notificación.
- [ ] Nombres de los campos.

Después: `python3 scripts/formularios_destino.py` y **llenarlo de verdad una vez**.

## Paso 2 · Las dos páginas

Funnel nuevo (o dentro del de recursos), dos pasos:

| Paso | Slug | Contenido |
|---|---|---|
| 1 | `acceso-gratis-conector-mcp-form` | `ghl-landing.html` en un Custom Code a ancho completo, sin padding |
| 2 | `acceso-gratis-conector-mcp-gracias` (confirmar) | `ghl-gracias.html` igual |

En `ghl-landing.html`, buscar `const GHL_FORM_IFRAME_URL = '';` y pegar entre las
comillas la URL del widget del formulario
(`https://api.leadconnectorhq.com/widget/form/XXXX`). Mientras esté vacía, la
página muestra un aviso naranja en lugar del formulario: es a propósito.

En `ghl-gracias.html`, `const URL_CONECTOR` ya trae `https://mcp.dgdesignmodeling.com/mcp`.
Si el hosting termina en otra dirección, se cambia ahí (y en la campaña de OpenReply).

**Ojo con los clones de página:** si el paso del embudo se duplica de otro
recurso, conserva su URL. Se revisa la URL del paso, no solo lo que se ve.

Comprobación: las dos URLs dan **200** por HTTP, y la gracias muestra la dirección.

## Paso 3 · Etiquetas y workflow del formulario

Workflow `✅ Formulario · Conector MCP`:

- **Disparador:** Form Submitted → formulario `Conector MCP`.
- **Acciones:** añadir etiquetas `lead-conector-mcp` y `origen-bot-MCP` (esta
  segunda solo si el contacto vino de Instagram; si no se puede distinguir, solo
  la primera) → notificación interna.
- **Opcional:** un correo con la dirección del conector y el enlace a la gracias
  (es la misma información; sirve si cierran la pestaña). **No prometer en la
  página ningún envío por correo o WhatsApp** que no esté montado: hoy la página
  no lo promete.
- Publicar el workflow (no dejarlo en *draft*) y borrar copias a medias.

Comprobación: llenar el formulario una vez y abrir la ficha del contacto: dos
etiquetas, WhatsApp guardado.

## Paso 4 · Hub de recursos

Sumar la tarjeta del conector a `recursos/index.html`, regenerar con
`python3 scripts/build_ghl_landing.py recursos` y volver a pegar en GHL. Imagen de
tarjeta 1672 × 941, fondo claro. **Lo hace el agente de recursos cuando el
servidor esté publicado**; no está hecho.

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

## Prueba de punta a punta (sin esto no sale la pieza con «Comenta MCP»)

1. Comentar `MCP` desde una cuenta ajena en Instagram → llega el DM de «sígueme» o
   el del formulario.
2. El enlace abre la landing (200).
3. Llenar el formulario → aterriza en la gracias de este recurso, no en otra.
4. La gracias muestra `https://mcp.dgdesignmodeling.com/mcp` y el botón copia.
5. Pegar la dirección en Claude (web) con «Sin inicio de sesión» → el chat lista 20 guías.
6. El contacto está en el CRM con sus etiquetas.
7. Borrar el contacto de prueba.
