// Servidor local para probar (y para cualquier hosting con Node: Render, Railway, VPS).
//   PORT=8787 node server.js   →   http://localhost:8787/mcp  ·  /conector  ·  /conector/gracias
// En Vercel no se usa: allí mandan vercel.json y las funciones de api/.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { manejarMcp, manejarInfo } from './lib/http.js';
import { manejarLead } from './lib/lead.js';

const PUERTO = Number(process.env.PORT || 8787);
const raiz = dirname(fileURLToPath(import.meta.url));
const config = JSON.parse(await readFile(join(raiz, 'vercel.json'), 'utf8'));

// Las mismas cabeceras de seguridad que pone Vercel a las páginas.
const cabecerasPaginas = Object.fromEntries(
  config.headers.find((h) => h.source.startsWith('/(conector')).headers.map((h) => [h.key, h.value]),
);
const PAGINAS = { '/conector': 'conector.html', '/conector/gracias': 'gracias.html' };
const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webp': 'image/webp' };

async function servirPagina(res, archivo) {
  const ext = archivo.slice(archivo.lastIndexOf('.'));
  // Solo archivos de paginas/ y de paginas/img/ (las imágenes de la landing), sin subir de carpeta.
  if (!TIPOS[ext] || archivo.includes('..') || !/^(img\/)?[\w.-]+$/.test(archivo)) return false;
  try {
    const contenido = await readFile(join(raiz, 'paginas', archivo));
    res.statusCode = 200;
    res.setHeader('Content-Type', TIPOS[ext]);
    for (const [k, v] of Object.entries(cabecerasPaginas)) res.setHeader(k, v);
    res.end(contenido);
    return true;
  } catch { return false; }
}

// En local se acepta el propio origen del servidor además de los de producción.
const ORIGEN_LOCAL = `http://localhost:${PUERTO}`;

const http = createServer(async (req, res) => {
  const ruta = new URL(req.url, 'http://x').pathname.replace(/\/+$/, '') || '/';
  if (ruta === '/mcp' || ruta === '/api/mcp') return manejarMcp(req, res);
  if (ruta === '/' || ruta === '/salud') return manejarInfo(req, res);
  if (ruta === '/api/lead') {
    if (req.headers.origin === ORIGEN_LOCAL) req.headers.origin = 'https://mcp.dgdesignmodeling.com';
    return manejarLead(req, res);
  }
  if (PAGINAS[ruta] && await servirPagina(res, PAGINAS[ruta])) return;
  if (ruta.startsWith('/paginas/') && await servirPagina(res, ruta.slice('/paginas/'.length))) return;
  res.statusCode = 404;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.end('No existe. El conector está en /mcp');
});

http.listen(PUERTO, () => console.log(`MCP de Design Modeling Academy en http://localhost:${PUERTO}/mcp`));
