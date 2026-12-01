// Prueba de punta a punta con el cliente MCP oficial (@modelcontextprotocol/sdk):
// levanta server.js en un puerto libre y lista, trae y busca como lo haría
// Claude o ChatGPT al conectarse por Streamable HTTP.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const PUERTO = 18700 + Math.floor(Math.random() * 500);
const URL_MCP = process.env.MCP_URL || `http://127.0.0.1:${PUERTO}/mcp`;
let proceso;
let cliente;

before(async () => {
  if (!process.env.MCP_URL) {
    proceso = spawn(process.execPath, ['server.js'], { cwd: raiz, env: { ...process.env, PORT: String(PUERTO) }, stdio: ['ignore', 'pipe', 'inherit'] });
    await new Promise((ok, mal) => {
      proceso.stdout.on('data', (d) => { if (String(d).includes('/mcp')) ok(); });
      proceso.on('exit', (c) => mal(new Error(`el servidor salió con ${c}`)));
      setTimeout(() => mal(new Error('el servidor no arrancó')), 8000);
    });
  }
  cliente = new Client({ name: 'prueba-dma', version: '1.0.0' });
  await cliente.connect(new StreamableHTTPClientTransport(new URL(URL_MCP)));
});

after(async () => {
  await cliente?.close();
  proceso?.kill();
});

test('se presenta con nombre, versión e instrucciones', () => {
  const info = cliente.getServerVersion();
  assert.equal(info.name, 'design-modeling-academy');
  assert.match(cliente.getInstructions(), /firma/);
});

test('expone exactamente las tres herramientas, todas de solo lectura', async () => {
  const { tools } = await cliente.listTools();
  assert.deepEqual(tools.map((t) => t.name).sort(), ['buscar_guias', 'listar_guias', 'obtener_guia']);
  for (const t of tools) assert.equal(t.annotations?.readOnlyHint, true, t.name);
});

test('lista: las 20 guías con versión, y el filtro por bloque', async () => {
  const r = await cliente.callTool({ name: 'listar_guias', arguments: {} });
  assert.equal(r.structuredContent.guias.length, 20);
  for (const g of r.structuredContent.guias) assert.match(g.version, /^\d+\.\d+\.\d+$/);
  const planos = await cliente.callTool({ name: 'listar_guias', arguments: { bloque: 'planos' } });
  assert.ok(planos.structuredContent.guias.length >= 4);
  assert.ok(planos.structuredContent.guias.every((g) => g.bloque === 'planos'));
});

test('trae: una guía completa, con su versión y su cierre', async () => {
  const r = await cliente.callTool({ name: 'obtener_guia', arguments: { id: 'zapata-aislada' } });
  const t = r.content[0].text;
  assert.match(t, /versión 1\.0\.0/);
  assert.match(t, /Punzonamiento/);
  assert.match(t, /El cálculo lo firmas tú/);
  assert.match(t, /🔶/); // está en revisión de Gabriel y lo avisa
  assert.equal(r.structuredContent.id, 'zapata-aislada');
});

test('trae: un id que no existe da error útil, no se cae', async () => {
  const r = await cliente.callTool({ name: 'obtener_guia', arguments: { id: 'zapatas' } });
  assert.equal(r.isError, true);
  assert.match(r.content[0].text, /zapata-aislada/);
});

test('busca: sin tildes ni mayúsculas, y la guía correcta sale primero', async () => {
  const casos = [
    ['punzonamiento zapata', 'zapata-aislada'],
    ['NIVELES DUPLICADOS revit ia', 'ia-conectada-a-revit'],
    ['cuantia maxima columnas NEC', 'cuantias-aci-nec'],
    ['L/360 correas nave', 'deflexiones-admisibles'],
    ['ratio 1,4 robot pandeo', 'ratios-robot'],
    ['revisar planos antes de aprobacion', 'revision-planos-antes-de-aprobacion'],
    ['laminas tabla de revisiones revit', 'planos-desde-revit'],
    ['clash tolerancia navisworks', 'coordinacion-navisworks'],
  ];
  for (const [consulta, esperado] of casos) {
    const r = await cliente.callTool({ name: 'buscar_guias', arguments: { consulta, limite: 3 } });
    assert.equal(r.structuredContent.resultados[0]?.id, esperado, `«${consulta}» devolvió ${r.structuredContent.resultados.map((x) => x.id)}`);
  }
});

test('recursos: guia://dma/<id> se lista y se lee', async () => {
  const { resources } = await cliente.listResources();
  assert.equal(resources.length, 20);
  const r = await cliente.readResource({ uri: 'guia://dma/memoria-de-calculo' });
  assert.match(r.contents[0].text, /12 secciones/i);
});

test('validación: una consulta vacía se rechaza', async () => {
  const r = await cliente.callTool({ name: 'buscar_guias', arguments: { consulta: '' } }).catch((e) => ({ isError: true, content: [{ text: String(e) }] }));
  assert.equal(r.isError, true);
});
