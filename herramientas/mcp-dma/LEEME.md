# Conector MCP de Design Modeling Academy

Un servidor MCP **remoto, de solo lectura y sin inicio de sesión** que le da al
agente de IA de cada persona (Claude o ChatGPT) las guías de método de Design
Modeling Academy, siempre en su versión más nueva. Se conecta pegando una
dirección en el menú de conectores de la app; no hay nada que instalar.

Pedido por Dayana el 1-dic-2026, a partir del conector de Bruno Builders.
Fase 1 (1-dic-2026): código, guías y pruebas. Fase 2 (1-dic-2026, aprobada por Dayana):
**publicado en https://mcp.dgdesignmodeling.com/mcp** (Vercel + Hostinger). Ver «Dónde está publicado».

## Qué expone

| Herramienta | Qué hace |
|---|---|
| `listar_guias` | Las guías con id, versión, fecha, estado y resumen. Filtro opcional por bloque: `recursos`, `bim-ia`, `calculo`, `planos` |
| `obtener_guia` | Una guía completa en Markdown, con su versión en la cabecera |
| `buscar_guias` | Búsqueda por palabras, sin tildes ni mayúsculas, con fragmento |

Además, cada guía como recurso `guia://dma/<id>`, y unas instrucciones de uso que
el cliente recibe al conectarse (citar la versión, avisar de lo marcado con 🔶,
no inventar normas, recordar que la persona firma).

Transporte **Streamable HTTP sin estado** en `/mcp` (POST). `GET /mcp` responde
405, que es lo que corresponde sin sesiones. La raíz `/` devuelve una ficha JSON.
Todas las herramientas llevan `readOnlyHint: true`. El servidor MCP no guarda nada,
no llama a ningún servicio externo y no tiene secretos: todo lo que entrega está en
`lib/guias-datos.js`. (La única pieza que habla con fuera es el formulario de la
landing, `/api/lead`, y no comparte código con `/mcp`: ver «La landing y el formulario».)

## Las guías

Viven en `guias/*.md`, una por archivo, con una cabecera:

```
---
id: zapata-aislada
titulo: …
bloque: recursos | bim-ia | calculo | planos
version: 1.0.0
fecha: 2026-12-01
estado: validada | revision-gabriel
resumen: una línea
etiquetas: palabras, separadas, por comas
recurso: Nombre del recurso | https://…
---
```

Y las secciones fijas: **Cuándo usarla · Método paso a paso · Qué revisar antes
de entregar · Errores frecuentes · Fuentes y qué falta confirmar · El cálculo (o
el plano) lo firmas tú**, con el enlace al recurso o curso de la casa, sin precios.

**Regla 0** (de `matriz-viral/CLAUDE.md`): cada dato técnico sale del material
validado del repositorio o de la documentación oficial. Lo que no se pudo
respaldar va marcado con 🔶 y la guía queda en `estado: revision-gabriel`; el
servidor se lo avisa al agente para que no lo presente como definitivo.

### Cambiar o añadir una guía

1. Editar o crear el `.md` en `guias/`.
2. Subir la versión: **parche** (1.0.1) para erratas; **menor** (1.1.0) si cambia o
   se añade contenido; **mayor** (2.0.0) si cambia el método. Actualizar `fecha`.
3. Cuando Gabriel confirme lo marcado con 🔶: quitar la marca, pasar a
   `estado: validada` y subir la versión menor.
4. `npm run guias` (regenera `lib/guias-datos.js`) y `npm test`.
5. Commit y push: el hosting vuelve a desplegar y todos los conectores ven la
   versión nueva sin hacer nada.

## Probarlo

```bash
cd herramientas/mcp-dma
npm install
npm test                    # 60 pruebas: reglas de contenido, cliente MCP oficial, la función de Vercel y el formulario
scripts/sonda-http.sh       # JSON-RPC crudo, sin SDK: initialize, tools/list, listar, buscar, obtener
npm start                   # http://localhost:8787/mcp · /conector · /conector/gracias (sin variables, el formulario da 503)
MCP_URL=https://mcp.dgdesignmodeling.com/mcp node --test test/cliente.test.mjs   # contra el servidor publicado
scripts/sonda-http.sh https://mcp.dgdesignmodeling.com/mcp
```

`test/cliente.test.mjs` usa el cliente oficial `@modelcontextprotocol/sdk` con
`StreamableHTTPClientTransport`, el mismo camino que recorre un conector remoto.

## Dónde está publicado (1-dic-2026)

| | |
|---|---|
| URL pública | **https://mcp.dgdesignmodeling.com/mcp** (ficha en `/`) |
| Vercel | equipo «Design Modeling Academy's projects» (plan Pro) · proyecto **`mcp-dma`** (`prj_wrWxeeNaOeynnelQIyIUPUh6rMwe`) |
| Repositorio | `designmodelingdg-droid/meta-ads-dashboard.html` · Root Directory `herramientas/mcp-dma` · Framework: ninguno · sin build |
| Variables | `GHL_LOCATION_ID` (no secreta) y `GHL_TOKEN` (secreta, la pega Dayana). Solo las usa `/api/lead`; `/mcp` no lee ninguna |
| Dominio | `mcp.dgdesignmodeling.com` añadido al proyecto **atado a la rama `claude/apify-reel-stats-matrix-iihc3x`** |
| DNS (Hostinger) | un solo registro nuevo: `mcp` CNAME `61545335420f7b1f.vercel-dns-016.com.` (TTL 14400). Ningún otro registro se tocó |
| Protección | Vercel Authentication **apagada en este proyecto** (el conector es público; no hay nada privado: el repositorio es público) |
| Comprobado | `scripts/sonda-http.sh` y `MCP_URL=… node --test test/cliente.test.mjs` (SDK oficial, 8/8) contra la URL de Vercel y contra el dominio |

### La rama, y qué hacer cuando se fusione

El código del conector solo existe en `claude/apify-reel-stats-matrix-iihc3x`; la
rama por defecto del repositorio (`claude/remote-control-setup-GUe3f`) todavía no lo
tiene. Por eso el dominio está **atado a esa rama** (Settings → Domains → Git
Branch): cada push a ella crea un despliegue de vista previa y el dominio pasa
solo a lo último (comprobado el 1-dic con el commit b6b8ff4: la guía
`coordinacion-navisworks` 1.0.1 salió en el dominio sin tocar nada). Los pushes de
otras ramas que no tienen la carpeta (por ejemplo `gh-pages`) crean un despliegue
que falla al no encontrar `herramientas/mcp-dma`: es ruido y **no afecta al dominio**.
El primer despliegue (creado por API) quedó como producción en
`mcp-dma-design-modeling-academy-s-projects.vercel.app`; esa URL no se actualiza
con los pushes y no hay que usarla.

**Cuando el conector se fusione en la rama por defecto:** Vercel → proyecto
`mcp-dma` → Settings → Domains → `mcp.dgdesignmodeling.com` → Edit → quitar la
Git Branch (que quede en Production). Comprobar después con la sonda.

**Costo:** el equipo está en **Pro**; una función con este tráfico cabe en el uso
incluido (costo adicional esperado 0 USD).

**Alternativas** (no usadas): Render o Railway con `npm start`, o el hosting de
Hostinger con Node.js. El paso de DNS sería el mismo.

## La landing y el formulario (camino B, 1-dic-2026)

Dayana eligió servir la landing y la gracias desde este mismo Vercel, con un
formulario propio, en lugar de un formulario nativo de GHL (la API de GHL no crea
formularios y la de workflows da 403 `WORKFLOW_API_NOT_ENABLED_FOR_LOCATION`).

| Ruta | Qué es | Archivo |
|---|---|---|
| `/conector` | Landing con el formulario (nombre y apellido, correo, WhatsApp con prefijo; Ecuador por defecto) | `paginas/conector.html` · `.css` · `.js` |
| `/conector/gracias` | La dirección del conector y los pasos en Claude y ChatGPT (`noindex`) | `paginas/gracias.html` · `.css` · `.js` |
| `POST /api/lead` | Valida y crea o actualiza el contacto en GHL | `api/lead.js` → `lib/lead.js` |

**Flujo.** El navegador valida y manda JSON por `fetch` a `/api/lead`. Si responde
200 va a `/conector/gracias`; si no, muestra el motivo (con enlace a WhatsApp) y
deja lo escrito. `/api/lead` vuelve a validar todo y, con `Version: 2021-07-28`:

1. Busca si el contacto ya existe: `GET /contacts/search/duplicate?locationId=…&email=…`
   y, si no aparece, lo mismo con `number=` (teléfono en E.164).
2. **Si existe, solo le añade las etiquetas** `lead-conector-mcp` y `origen-bot-MCP`
   (`POST /contacts/{id}/tags`). No se toca el nombre, el `source` ni ningún otro campo.
   *Por qué (1-dic-2026):* en la prueba de Dayana el *upsert* le cambió el `source` (quedó
   «Landing conector MCP») y el nombre a un contacto que ya existía.
3. **Si no existe, lo crea** con `POST /contacts/upsert`: `firstName`, `lastName` (si hay),
   `email`, `phone`, las dos etiquetas y `source: "Landing conector MCP"`.

Si la búsqueda falla, no se escribe nada (502): mejor un error que pisar un contacto.

**Respuestas de `/api/lead`:** 200 bien (también, a propósito, cuando un robot llena
el campo trampa `sitio_web`: no se llama a GHL) · 400 campos inválidos o JSON roto
(trae `campos` con el mensaje de cada uno) · 403 `Origin` que no es
`https://mcp.dgdesignmodeling.com` ni una vista previa del proyecto
(`mcp-<hash>-…` o `mcp-dma-git-…-design-modeling-academy-s-projects.vercel.app`) ·
405 si no es POST · 413 más de 4 KB · 415 si no es JSON · **503 «El formulario
todavía no está activo»** si falta `GHL_TOKEN` o `GHL_LOCATION_ID` · 502 mensaje
genérico si GHL no responde 2xx o no se le alcanza.

**Qué queda en el log de Vercel** (Runtime Logs): solo `[lead] formulario inactivo:
falta …` o `[lead] GHL respondió <estado>: <mensaje de GHL>`. Del mensaje de GHL se
tachan correos, números, el nombre y cualquier token. Nunca se registra el token ni
un dato del visitante; un envío correcto no escribe nada. Las pruebas lo comprueban.

**Seguridad de las páginas** (`vercel.json`): CSP estricta (sin scripts ni estilos
en línea: todo en archivos de `paginas/`; solo Google Fonts, el logo del CDN de GHL
y el iframe de agenda de GHL), `X-Frame-Options: DENY`, `Referrer-Policy`,
`Permissions-Policy` y `Cross-Origin-Opener-Policy`. `server.js` sirve las mismas
páginas con las mismas cabeceras para verlas en local.

**Las imágenes de la landing** (pedido de Dayana del 1-dic: «le hace falta imágenes
de lo que hace») están en `paginas/img/` y se sirven desde el mismo proyecto, así que
la CSP no cambia (`img-src 'self'`). Son dos ilustraciones en WebP, con una ventana de
chat genérica («Tu asistente de IA»), sin logo ni interfaz de Anthropic u OpenAI:

- `conector-como-se-conecta.webp`: Conectores → Agregar conector personalizado →
  el conector encendido con las herramientas que devuelve `tools/list`. La dirección
  va cortada (`…/•••`): la completa se da en la gracias, después del formulario.
- `conector-conversacion.webp`: la pregunta «Cruza el plano de cimentación con mi
  memoria…», la búsqueda, la guía que se abre y la respuesta con su fuente. La
  consulta, el título, la versión, las filas de la tabla, el error frecuente y la
  frase final salen de llamadas reales al servidor.

Se rehacen con `node herramientas/mcp-dma/scripts/imagenes-landing.mjs` desde la
raíz del repositorio (necesita Playwright). El script consulta el servidor publicado
y deja lo que leyó en `paginas/img/datos-del-servidor.json`. Si una guía cambia de
versión, se vuelve a correr y se suben las imágenes nuevas.

### Activarlo: el token (lo hace Dayana)

1. GHL → subcuenta → **Settings → Private Integrations → Create new integration**,
   nombre «Landing conector MCP», con los permisos **View Contacts** y **Edit
   Contacts** (nada más). Copiar el token (`pit-…`): solo se muestra una vez.
2. Vercel → proyecto `mcp-dma` → **Settings → Environment Variables** → `GHL_TOKEN`,
   tipo **Sensitive**, en **Production y Preview**. No se pega en ningún archivo ni
   en un chat.
3. Volver a desplegar (Deployments → el último → Redeploy), porque las variables
   nuevas solo las ve un despliegue nuevo.
4. Prueba de punta a punta: llenar `/conector` con datos propios → aterriza en la
   gracias → el contacto está en GHL con las dos etiquetas y el WhatsApp en +593… →
   borrar el contacto de prueba. Si da 502, mirar el log de Vercel: dice el código
   de GHL (401: token o permisos; 422: dato rechazado).

`GHL_LOCATION_ID` ya está creada en Production y Preview (ver el estado en
`conector-mcp/GUIA-MONTAJE.md`).

## Qué NO hace

- No dibuja, no abre Revit, AutoCAD ni Robot, y no calcula por la persona: entrega
  texto (método, listas de revisión y fuentes).
- No recibe archivos ni planos: solo el id de una guía o las palabras de una búsqueda.
- No guarda conversaciones ni datos personales.

Bruno Builders tiene, además del conector, un «Kit Copiloto AutoCAD» aparte que se
instala con Claude Code en Windows con AutoCAD completo (no LT). Un equivalente
nuestro sería una **fase 2** distinta de este servidor: ver la sección siguiente.

## Fase 2 posible (no construida)

Un kit para que el agente trabaje **dentro** del software:

- **Revit:** hoy ya existen dos caminos de lectura documentados: el *Revit Public
  MCP Server* (Tech Preview de Revit 2027, local) y el AI Connector de NonicaTab
  FREE (Revit 2020-2027). Un kit de Design Modeling Academy sería: instrucciones
  de instalación probadas, un set de *prompts* de revisión que llamen a nuestras
  guías (niveles, duplicados, vistas sin hoja, cantidades) y, si se quiere
  escribir en el modelo, scripts de pyRevit o Dynamo con simulacro (el pack de
  Dynamo ya trae cinco). Haría falta: una máquina Windows con Revit 2027 para
  probarlo, decidir si se permite escritura y Gabriel para validar los flujos.
- **AutoCAD:** como el de Bruno, un kit para Claude Code que maneje AutoCAD
  completo por su API (AutoLISP o .NET). Haría falta: Windows con AutoCAD (no LT),
  Claude Pro o Max, una lista cerrada de tareas (rotular, capas, cuadros, revisar
  bloques) y probar en copias.
- En los dos casos: se distribuye aparte del conector, con permiso explícito antes
  de tocar archivos y trabajando siempre sobre copias.
