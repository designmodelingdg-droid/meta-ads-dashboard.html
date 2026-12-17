// Manejador HTTP compartido por el servidor local (server.js) y la función de
// Vercel (api/mcp.js). Modo sin estado: cada petición crea su servidor y su
// transporte, así no hay sesiones que guardar ni memoria que se llene.
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { crearServidor, resumenPublico } from './servidor.js';

const LIMITE_CUERPO = 64 * 1024; // las peticiones MCP de este servidor son pequeñas

function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID');
  res.setHeader('Access-Control-Expose-Headers', 'Mcp-Session-Id');
}

function leerCuerpo(req) {
  if (req.body !== undefined) {
    return Promise.resolve(typeof req.body === 'string' ? JSON.parse(req.body) : req.body);
  }
  return new Promise((resolve, reject) => {
    let total = 0;
    const partes = [];
    req.on('data', (c) => {
      total += c.length;
      if (total > LIMITE_CUERPO) { reject(Object.assign(new Error('cuerpo demasiado grande'), { status: 413 })); req.destroy(); return; }
      partes.push(c);
    });
    req.on('end', () => {
      const t = Buffer.concat(partes).toString('utf8');
      try { resolve(t ? JSON.parse(t) : undefined); } catch { reject(Object.assign(new Error('JSON inválido'), { status: 400 })); }
    });
    req.on('error', reject);
  });
}

function errorJsonRpc(res, status, mensaje) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({ jsonrpc: '2.0', error: { code: -32000, message: mensaje }, id: null }));
}

export async function manejarMcp(req, res) {
  cors(res);
  if (req.method === 'OPTIONS') { res.statusCode = 204; res.end(); return; }
  if (req.method === 'GET' && /text\/html/.test(req.headers.accept || '')) {
    // Alguien abrió la dirección en el navegador (p. ej. desde WhatsApp): se le lleva a la página con los pasos.
    res.statusCode = 302;
    res.setHeader('Location', '/conector/gracias');
    res.end();
    return;
  }
  if (req.method !== 'POST') {
    // Sin estado: no hay flujo SSE que abrir con GET ni sesión que cerrar con DELETE.
    res.setHeader('Allow', 'POST, OPTIONS');
    errorJsonRpc(res, 405, 'Método no permitido: este servidor MCP es sin estado y solo acepta POST en /mcp.');
    return;
  }
  let cuerpo;
  try { cuerpo = await leerCuerpo(req); } catch (e) { errorJsonRpc(res, e.status || 400, e.message); return; }

  const servidor = crearServidor();
  const transporte = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  res.on('close', () => { transporte.close(); servidor.close(); });
  try {
    await servidor.connect(transporte);
    await transporte.handleRequest(req, res, cuerpo);
  } catch (e) {
    console.error('error MCP:', e);
    if (!res.headersSent) errorJsonRpc(res, 500, 'Error interno del servidor');
  }
}

export function manejarInfo(req, res) {
  cors(res);
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(resumenPublico(), null, 2));
}
