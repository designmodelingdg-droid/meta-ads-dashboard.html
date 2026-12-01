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
Todas las herramientas llevan `readOnlyHint: true`. El servidor no guarda nada, no
llama a ningún servicio externo y no tiene secretos: todo lo que entrega está en
`lib/guias-datos.js`.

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
npm test                    # 30 pruebas: reglas de contenido, cliente MCP oficial y la función de Vercel
scripts/sonda-http.sh       # JSON-RPC crudo, sin SDK: initialize, tools/list, listar, buscar, obtener
npm start                   # http://localhost:8787/mcp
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
| Repositorio | `designmodelingdg-droid/meta-ads-dashboard.html` · Root Directory `herramientas/mcp-dma` · Framework: ninguno · sin build · sin variables |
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
