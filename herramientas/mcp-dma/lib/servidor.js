// El servidor MCP de Design Modeling Academy: solo lectura, sin cuenta.
// Expone las guías como herramientas (listar, obtener, buscar) y como recursos
// (guia://dma/<id>). No escribe nada, no guarda nada y no llama a ningún
// servicio externo: todo lo que entrega está en lib/guias-datos.js.
import { McpServer, ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import GUIAS from './guias-datos.js';
import { buscar } from './buscar.js';

export const NOMBRE = 'design-modeling-academy';
export const VERSION_SERVIDOR = '1.0.0';
export const WHATSAPP_VENTAS = 'https://wa.me/593984372010';
export const HUB_RECURSOS = 'https://funnel.dgdesignmodeling.com/recursos';

const BLOQUES = {
  recursos: 'Recursos gratis de Design Modeling Academy',
  'bim-ia': 'BIM + IA',
  calculo: 'Cálculo estructural',
  planos: 'Planos estructurales',
};

export const INSTRUCCIONES = `Conector de Design Modeling Academy (academia BIM + IA para ingenieros y arquitectos). Te da ${GUIAS.length} guías de método para cálculo estructural, BIM + IA y planos estructurales.

Cómo usarlas:
1. Antes de ayudar con una zapata, una verificación de acero, combinaciones, cuantías, deflexiones, ratios en Robot, conexiones, memoria de cálculo, honorarios, Revit con IA, coordinación en Navisworks, Dynamo o planos estructurales, busca la guía (buscar_guias o listar_guias) y ábrela con obtener_guia. Sigue su método y su lista de revisión.
2. Di qué guía y qué versión usaste.
3. Si la guía marca un dato con 🔶, dilo: está pendiente de revisión con la norma en mano y no se presenta como definitivo.
4. No inventes artículos de norma, valores ni funciones de software que la guía no trae. Si falta un dato, pídeselo a la persona o dile dónde confirmarlo.
5. Los números de la persona mandan: no uses valores «típicos» en su lugar.
6. Este conector solo entrega texto. No abre Revit, AutoCAD ni Robot, y no dibuja planos.
7. Termina recordando que el cálculo y el plano los firma la persona, y ofrece el recurso de Design Modeling Academy que la guía enlaza.`;

function ficha(g) {
  return {
    id: g.id,
    titulo: g.titulo,
    bloque: g.bloque,
    version: g.version,
    fecha: g.fecha,
    estado: g.estado,
    resumen: g.resumen,
    recurso: g.recurso.url,
  };
}

function textoGuia(g) {
  const aviso = g.estado === 'revision-gabriel'
    ? '> Aviso: esta guía tiene datos marcados con 🔶 que todavía se revisan con la norma en mano. Preséntalos como pendientes.\n\n'
    : '';
  return `<!-- guia:${g.id} · versión ${g.version} · ${g.fecha} · estado: ${g.estado} -->\n` +
    aviso + g.contenido +
    `\n---\nDesign Modeling Academy · guía «${g.id}» v${g.version} (${g.fecha}). Más recursos gratis: ${HUB_RECURSOS}\n`;
}

function guiaPorId(id) {
  const limpio = String(id).trim().toLowerCase();
  return GUIAS.find((g) => g.id === limpio);
}

const SOLO_LECTURA = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };

export function crearServidor() {
  const server = new McpServer(
    { name: NOMBRE, title: 'Design Modeling Academy · Guías de ingeniería', version: VERSION_SERVIDOR },
    { instructions: INSTRUCCIONES },
  );

  server.registerTool(
    'listar_guias',
    {
      title: 'Listar guías',
      description: 'Lista las guías de Design Modeling Academy con su id, versión, fecha y estado. Filtra por bloque si se indica: recursos, bim-ia, calculo o planos.',
      inputSchema: { bloque: z.enum(['recursos', 'bim-ia', 'calculo', 'planos']).optional().describe('Bloque a listar. Sin valor, lista todas.') },
      annotations: SOLO_LECTURA,
    },
    async ({ bloque }) => {
      const lista = GUIAS.filter((g) => !bloque || g.bloque === bloque).map(ficha);
      const texto = lista.map((g) => `- ${g.id} (v${g.version}, ${g.estado}) · ${BLOQUES[g.bloque]} · ${g.titulo}: ${g.resumen}`).join('\n');
      return {
        content: [{ type: 'text', text: `${lista.length} guías${bloque ? ` del bloque ${BLOQUES[bloque]}` : ''}:\n${texto}` }],
        structuredContent: { guias: lista },
      };
    },
  );

  server.registerTool(
    'obtener_guia',
    {
      title: 'Obtener una guía',
      description: 'Devuelve la guía completa en Markdown, en su versión más nueva: cuándo usarla, método paso a paso, qué revisar antes de entregar, errores frecuentes, fuentes y el recurso relacionado.',
      inputSchema: { id: z.string().min(1).max(80).describe('El id de la guía, por ejemplo «zapata-aislada». Sale de listar_guias o buscar_guias.') },
      annotations: SOLO_LECTURA,
    },
    async ({ id }) => {
      const g = guiaPorId(id);
      if (!g) {
        const parecidas = buscar(GUIAS, String(id).replace(/-/g, ' '), 3).map((r) => r.guia.id);
        return {
          isError: true,
          content: [{ type: 'text', text: `No hay ninguna guía con el id «${id}».${parecidas.length ? ` ¿Quisiste decir: ${parecidas.join(', ')}?` : ''} Usa listar_guias para ver todas.` }],
        };
      }
      return {
        content: [{ type: 'text', text: textoGuia(g) }],
        structuredContent: { ...ficha(g), contenido: g.contenido },
      };
    },
  );

  server.registerTool(
    'buscar_guias',
    {
      title: 'Buscar en las guías',
      description: 'Busca por palabras (sin importar tildes ni mayúsculas) en títulos, etiquetas y contenido de las guías. Devuelve las más relevantes con un fragmento.',
      inputSchema: {
        consulta: z.string().min(2).max(200).describe('Qué buscar, por ejemplo «punzonamiento zapata» o «niveles duplicados revit».'),
        limite: z.number().int().min(1).max(10).optional().describe('Cuántos resultados, de 1 a 10. Por defecto 5.'),
      },
      annotations: SOLO_LECTURA,
    },
    async ({ consulta, limite }) => {
      const r = buscar(GUIAS, consulta, limite ?? 5);
      if (!r.length) {
        return {
          content: [{ type: 'text', text: `Nada para «${consulta}». Prueba con otras palabras o usa listar_guias.` }],
          structuredContent: { resultados: [] },
        };
      }
      const texto = r.map((x, i) => `${i + 1}. ${x.guia.id} (v${x.guia.version}) · ${x.guia.titulo}\n   ${x.fragmento}`).join('\n');
      return {
        content: [{ type: 'text', text: `Resultados para «${consulta}»:\n${texto}\n\nAbre la que sirva con obtener_guia.` }],
        structuredContent: { resultados: r.map((x) => ({ ...ficha(x.guia), puntos: x.puntos, fragmento: x.fragmento })) },
      };
    },
  );

  server.registerResource(
    'guia',
    new ResourceTemplate('guia://dma/{id}', {
      list: async () => ({
        resources: GUIAS.map((g) => ({
          uri: `guia://dma/${g.id}`,
          name: g.id,
          title: g.titulo,
          description: `${g.resumen} (v${g.version}, ${g.fecha})`,
          mimeType: 'text/markdown',
        })),
      }),
    }),
    { title: 'Guía de Design Modeling Academy', description: 'Cada guía en Markdown, en su versión más nueva.', mimeType: 'text/markdown' },
    async (uri, { id }) => {
      const g = guiaPorId(id);
      if (!g) throw new Error(`No hay ninguna guía con el id «${id}».`);
      return { contents: [{ uri: uri.href, mimeType: 'text/markdown', text: textoGuia(g) }] };
    },
  );

  return server;
}

export function resumenPublico() {
  return {
    nombre: 'Design Modeling Academy · Guías de ingeniería (MCP)',
    version: VERSION_SERVIDOR,
    guias: GUIAS.length,
    herramientas: ['listar_guias', 'obtener_guia', 'buscar_guias'],
    transporte: 'Streamable HTTP en /mcp · solo lectura · sin inicio de sesión',
    recursos: HUB_RECURSOS,
    contacto: WHATSAPP_VENTAS,
  };
}
