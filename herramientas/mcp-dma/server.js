// Servidor local para probar (y para cualquier hosting con Node: Render, Railway, VPS).
//   PORT=8787 node server.js   →   http://localhost:8787/mcp
import { createServer } from 'node:http';
import { manejarMcp, manejarInfo } from './lib/http.js';

const PUERTO = Number(process.env.PORT || 8787);

const http = createServer(async (req, res) => {
  const ruta = new URL(req.url, 'http://x').pathname.replace(/\/+$/, '') || '/';
  if (ruta === '/mcp' || ruta === '/api/mcp') return manejarMcp(req, res);
  if (ruta === '/' || ruta === '/salud') return manejarInfo(req, res);
  res.statusCode = 404;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.end('No existe. El conector está en /mcp');
});

http.listen(PUERTO, () => console.log(`MCP de Design Modeling Academy en http://localhost:${PUERTO}/mcp`));
