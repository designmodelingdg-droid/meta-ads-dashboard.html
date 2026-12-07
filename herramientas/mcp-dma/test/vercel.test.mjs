// La función de Vercel recibe el cuerpo ya leído en req.body (así lo entrega
// el runtime de Node de Vercel). Esta prueba simula eso y habla con el
// cliente MCP oficial, para que api/mcp.js no se pruebe por primera vez en producción.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import handler from '../api/mcp.js';

test('api/mcp.js con el cuerpo ya parseado, como en Vercel', async () => {
  const http = createServer((req, res) => {
    let s = '';
    req.on('data', (d) => (s += d));
    req.on('end', () => { req.body = s ? JSON.parse(s) : undefined; handler(req, res); });
  });
  await new Promise((ok) => http.listen(0, '127.0.0.1', ok));
  const url = new URL(`http://127.0.0.1:${http.address().port}/api/mcp`);
  const cliente = new Client({ name: 'prueba-vercel', version: '1.0.0' });
  try {
    await cliente.connect(new StreamableHTTPClientTransport(url));
    const r = await cliente.callTool({ name: 'obtener_guia', arguments: { id: 'planos-desde-revit' } });
    assert.match(r.content[0].text, /El plano lo firmas tú/);
  } finally {
    await cliente.close();
    http.close();
  }
});
