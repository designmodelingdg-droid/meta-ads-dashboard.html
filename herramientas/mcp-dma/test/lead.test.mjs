// Pruebas del formulario de /conector → /api/lead → GoHighLevel.
// Nunca se llama a GHL de verdad: fetch se sustituye por uno simulado.
import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer, request } from 'node:http';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { manejarLead, validarLead, telefonoE164, partirNombre, origenPermitido, tachar, URL_GHL_UPSERT, URL_GHL_DUPLICADO, urlEtiquetas, ETIQUETAS, FUENTE } from '../lib/lead.js';
import handlerVercel from '../api/lead.js';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const TOKEN = 'pit-PRUEBA-0f1e2d3c-no-es-un-token-real';
const LOCATION = 'loc-prueba-123';
const ORIGEN = 'https://mcp.dgdesignmodeling.com';
const VALIDO = { nombre: 'Ana María Pérez', correo: 'prueba@example.com', prefijo: '593', whatsapp: '099 123 4567', sitio_web: '' };

// Petición HTTP cruda (no usa fetch, que en algunas pruebas está simulado).
function pedir(puerto, { metodo = 'POST', cabeceras = {}, cuerpo } = {}) {
  const datos = cuerpo === undefined ? '' : typeof cuerpo === 'string' ? cuerpo : JSON.stringify(cuerpo);
  const h = { 'Content-Type': 'application/json', Origin: ORIGEN, ...cabeceras };
  for (const k of Object.keys(h)) if (h[k] === null) delete h[k];
  return new Promise((ok, mal) => {
    const r = request({ host: '127.0.0.1', port: puerto, path: '/api/lead', method: metodo, headers: h }, (res) => {
      let s = '';
      res.on('data', (d) => (s += d));
      res.on('end', () => ok({ estado: res.statusCode, cabeceras: res.headers, texto: s, json: s ? JSON.parse(s) : null }));
    });
    r.on('error', mal);
    if (datos) r.write(datos);
    r.end();
  });
}

function levantar(manejador) {
  const srv = createServer((req, res) => manejador(req, res));
  return new Promise((ok) => srv.listen(0, '127.0.0.1', () => ok(srv)));
}

// Un fetch de GHL simulado que guarda lo que recibió.
// Con `estado` 2xx: la búsqueda de duplicados contesta «no existe» (o el contacto de
// `existente`, por correo o por teléfono), las etiquetas contestan 201 y el upsert
// devuelve `cuerpo`. Con un estado de error, la primera llamada ya falla con `cuerpo`.
function ghlSimulado(estado, cuerpo, { existente = null, fallaEtiquetas = null } = {}) {
  const llamadas = [];
  const fn = async (url, opciones = {}) => {
    const u = new URL(url);
    llamadas.push({ url, ruta: u.pathname, query: Object.fromEntries(u.searchParams), opciones, cuerpo: opciones.body ? JSON.parse(opciones.body) : null });
    let st = estado;
    let c = cuerpo;
    if (estado >= 200 && estado < 300) {
      if (u.pathname === '/contacts/search/duplicate') {
        const hay = existente && ((existente.por === 'correo' && u.searchParams.has('email')) || (existente.por === 'telefono' && u.searchParams.has('number')));
        c = { contact: hay ? { id: existente.id, firstName: 'Nombre de antes', source: 'Otro origen' } : null };
      } else if (u.pathname.endsWith('/tags')) {
        if (fallaEtiquetas) { st = fallaEtiquetas; c = { message: 'no se pudo etiquetar' }; } else { st = 201; c = { tags: ETIQUETAS }; }
      }
    }
    return new Response(typeof c === 'string' ? c : JSON.stringify(c), { status: st, headers: { 'Content-Type': 'application/json' } });
  };
  fn.llamadas = llamadas;
  return fn;
}

function logCapturado() {
  const lineas = [];
  const guardar = (...a) => lineas.push(a.map(String).join(' '));
  return { lineas, log: { error: guardar, warn: guardar, log: guardar, info: guardar } };
}

describe('validación', () => {
  test('el WhatsApp de Ecuador sale en E.164 se escriba como se escriba', () => {
    for (const n of ['0991234567', '991234567', '099 123 4567', '099-123-4567', '+593 99 123 4567', '593991234567', '00593991234567', '(09) 9123-4567']) {
      assert.equal(telefonoE164('593', n), '+593991234567', n);
    }
    assert.equal(telefonoE164('593', '022345678'), '+59322345678', 'fijo de Quito');
  });

  test('números de Ecuador que no cuadran se rechazan', () => {
    for (const n of ['12345', '09912345', '099123456789', '0891234567', 'abc0991234567', '099 123 4567 ext 2', '']) {
      assert.equal(telefonoE164('593', n), null, n);
    }
  });

  test('otros países y prefijos', () => {
    assert.equal(telefonoE164('57', '300 123 4567'), '+573001234567', 'Colombia');
    assert.equal(telefonoE164('51', '912 345 678'), '+51912345678', 'Perú');
    assert.equal(telefonoE164('34', '612 34 56 78'), '+34612345678', 'España');
    assert.equal(telefonoE164('999', '612345678'), null, 'prefijo que no está en la lista');
  });

  test('nombre y apellido se parten en la primera palabra', () => {
    assert.deepEqual(partirNombre('Ana María Pérez'), { firstName: 'Ana', lastName: 'María Pérez' });
    assert.deepEqual(partirNombre('Ana'), { firstName: 'Ana', lastName: '' });
  });

  test('un envío correcto queda listo para GHL', () => {
    const v = validarLead({ ...VALIDO, correo: '  Prueba@Example.COM ' });
    assert.equal(v.ok, true);
    assert.deepEqual(v.datos, { firstName: 'Ana', lastName: 'María Pérez', email: 'prueba@example.com', phone: '+593991234567' });
  });

  test('cada campo malo trae su mensaje', () => {
    const v = validarLead({ nombre: 'x', correo: 'no-es-correo', prefijo: '593', whatsapp: '123' });
    assert.equal(v.ok, false);
    assert.deepEqual(Object.keys(v.campos).sort(), ['correo', 'nombre', 'whatsapp']);
    assert.equal(validarLead({ ...VALIDO, nombre: 'Visita https://spam.example' }).campos.nombre, 'Escribe solo tu nombre y apellido.');
    assert.equal(validarLead({ ...VALIDO, nombre: 'a'.repeat(81) }).ok, false);
    assert.equal(validarLead({ ...VALIDO, correo: 'a@b' }).ok, false);
    assert.equal(validarLead(null).ok, false);
    assert.equal(validarLead([]).ok, false);
  });

  test('orígenes: el dominio y las vistas previas del proyecto, nada más', () => {
    assert.equal(origenPermitido('https://mcp.dgdesignmodeling.com'), true);
    assert.equal(origenPermitido('https://mcp-lwfn2v9v6-design-modeling-academy-s-projects.vercel.app'), true);
    assert.equal(origenPermitido('https://mcp-dma-git-claude-apify-reel-st-ea3c5c-design-modeling-academy-s-projects.vercel.app'), true);
    assert.equal(origenPermitido('http://mcp.dgdesignmodeling.com'), false);
    assert.equal(origenPermitido('https://mcp.dgdesignmodeling.com.evil.com'), false);
    assert.equal(origenPermitido('https://otro-design-modeling-academy-s-projects.vercel.app'), false);
    assert.equal(origenPermitido('https://mcp-lwfn2v9v6-design-modeling-academy-s-projects.vercel.app.evil.com'), false);
    assert.equal(origenPermitido(undefined), false);
    assert.equal(origenPermitido('null'), false);
  });

  test('tachar quita correos, teléfonos y tokens del mensaje de GHL', () => {
    const t = tachar(`duplicado: prueba@example.com +593991234567 Bearer ${TOKEN} Ana`, [TOKEN, 'Ana']);
    assert.doesNotMatch(t, /prueba@example\.com|991234567|PRUEBA|Ana/);
  });
});

describe('/api/lead', () => {
  let srv, puerto, ghl, cap, env;
  before(async () => {
    srv = await levantar((req, res) => manejarLead(req, res, { env, fetchImpl: ghl, log: cap.log }));
    puerto = srv.address().port;
  });
  after(() => srv.close());
  const preparar = (estado = 200, cuerpo = { contact: { id: 'x' } }, variables = { GHL_TOKEN: TOKEN, GHL_LOCATION_ID: LOCATION }) => {
    ghl = ghlSimulado(estado, cuerpo); cap = logCapturado(); env = variables;
  };

  test('solo POST', async () => {
    preparar();
    const r = await pedir(puerto, { metodo: 'GET' });
    assert.equal(r.estado, 405);
    assert.equal(r.cabeceras.allow, 'POST');
  });

  test('origen ajeno o ausente → 403', async () => {
    preparar();
    assert.equal((await pedir(puerto, { cabeceras: { Origin: 'https://evil.example' }, cuerpo: VALIDO })).estado, 403);
    assert.equal((await pedir(puerto, { cabeceras: { Origin: null }, cuerpo: VALIDO })).estado, 403);
    assert.equal(ghl.llamadas.length, 0);
  });

  test('vista previa de Vercel aceptada', async () => {
    preparar();
    const r = await pedir(puerto, { cabeceras: { Origin: 'https://mcp-lwfn2v9v6-design-modeling-academy-s-projects.vercel.app' }, cuerpo: VALIDO });
    assert.equal(r.estado, 200);
  });

  test('Content-Type que no es JSON → 415', async () => {
    preparar();
    const r = await pedir(puerto, { cabeceras: { 'Content-Type': 'application/x-www-form-urlencoded' }, cuerpo: 'nombre=Ana' });
    assert.equal(r.estado, 415);
  });

  test('cuerpo demasiado grande → 413', async () => {
    preparar();
    const r = await pedir(puerto, { cuerpo: { ...VALIDO, relleno: 'x'.repeat(5000) } });
    assert.equal(r.estado, 413);
    assert.equal(ghl.llamadas.length, 0);
  });

  test('Content-Length declarado por encima del límite → 413 sin leer el cuerpo', async () => {
    preparar();
    const cuerpo = JSON.stringify({ ...VALIDO, relleno: 'x'.repeat(6000) });
    const r = await pedir(puerto, { cabeceras: { 'Content-Length': String(Buffer.byteLength(cuerpo)) }, cuerpo });
    assert.equal(r.estado, 413);
  });

  test('JSON roto → 400', async () => {
    preparar();
    const r = await pedir(puerto, { cuerpo: '{"nombre":' });
    assert.equal(r.estado, 400);
  });

  test('campos inválidos → 400 con el detalle, sin llamar a GHL', async () => {
    preparar();
    const r = await pedir(puerto, { cuerpo: { ...VALIDO, correo: 'mal', whatsapp: '12' } });
    assert.equal(r.estado, 400);
    assert.deepEqual(Object.keys(r.json.campos).sort(), ['correo', 'whatsapp']);
    assert.equal(ghl.llamadas.length, 0);
  });

  test('campo trampa lleno → 200 falso y GHL no se entera', async () => {
    preparar();
    const r = await pedir(puerto, { cuerpo: { ...VALIDO, sitio_web: 'https://spam.example' } });
    assert.equal(r.estado, 200);
    assert.equal(r.json.ok, true);
    assert.equal(ghl.llamadas.length, 0);
  });

  test('falta GHL_TOKEN → 503 y queda en el log', async () => {
    preparar(200, {}, { GHL_LOCATION_ID: LOCATION });
    const r = await pedir(puerto, { cuerpo: VALIDO });
    assert.equal(r.estado, 503);
    assert.match(r.json.error, /El formulario todavía no está activo/);
    assert.equal(ghl.llamadas.length, 0);
    assert.match(cap.lineas.join('\n'), /falta GHL_TOKEN/);
    assert.doesNotMatch(cap.lineas.join('\n'), /prueba@example|991234567|Ana/);
  });

  test('falta GHL_LOCATION_ID → 503', async () => {
    preparar(200, {}, { GHL_TOKEN: TOKEN });
    const r = await pedir(puerto, { cuerpo: VALIDO });
    assert.equal(r.estado, 503);
    assert.match(cap.lineas.join('\n'), /falta GHL_LOCATION_ID/);
    assert.ok(!cap.lineas.join('\n').includes(TOKEN));
  });

  test('GHL responde 200 → 200, con la llamada que pide la API de contactos', async () => {
    preparar(200, { new: true, contact: { id: 'abc' } });
    const r = await pedir(puerto, { cuerpo: VALIDO });
    assert.equal(r.estado, 200);
    assert.deepEqual(r.json, { ok: true });
    assert.equal(r.cabeceras['cache-control'], 'no-store');
    // Primero busca por correo y por teléfono; como no existe, lo crea con el upsert.
    assert.equal(ghl.llamadas.length, 3);
    const [porCorreo, porTelefono, l] = ghl.llamadas;
    assert.equal(porCorreo.ruta, '/contacts/search/duplicate');
    assert.deepEqual(porCorreo.query, { locationId: LOCATION, email: 'prueba@example.com' });
    assert.deepEqual(porTelefono.query, { locationId: LOCATION, number: '+593991234567' });
    assert.equal(porCorreo.opciones.method, 'GET');
    assert.equal(porCorreo.opciones.headers.Authorization, `Bearer ${TOKEN}`);
    assert.equal(l.url, URL_GHL_UPSERT);
    assert.equal(l.opciones.method, 'POST');
    assert.equal(l.opciones.headers.Authorization, `Bearer ${TOKEN}`);
    assert.equal(l.opciones.headers.Version, '2021-07-28');
    assert.equal(l.opciones.headers['Content-Type'], 'application/json');
    assert.deepEqual(l.cuerpo, {
      locationId: LOCATION, firstName: 'Ana', lastName: 'María Pérez', email: 'prueba@example.com',
      phone: '+593991234567', tags: ETIQUETAS, source: FUENTE,
    });
    assert.deepEqual(ETIQUETAS, ['lead-conector-mcp', 'origen-bot-MCP']);
    assert.equal(cap.lineas.length, 0, 'un envío correcto no escribe nada en el log');
  });

  test('sin apellido no se manda lastName', async () => {
    preparar();
    await pedir(puerto, { cuerpo: { ...VALIDO, nombre: 'Ana' } });
    assert.equal('lastName' in ghl.llamadas.find((x) => x.url === URL_GHL_UPSERT).cuerpo, false);
  });

  test('GHL responde 4xx → 502 genérico; el log lleva estado y mensaje, sin datos ni token', async () => {
    preparar(422, { statusCode: 422, message: [`phone +593991234567 invalid for prueba@example.com`, `token ${TOKEN}`] });
    const r = await pedir(puerto, { cuerpo: VALIDO });
    assert.equal(r.estado, 502);
    assert.doesNotMatch(r.texto, /422|phone|invalid/);
    const log = cap.lineas.join('\n');
    assert.match(log, /GHL respondió 422: phone \[/);
    for (const prohibido of [TOKEN, 'prueba@example.com', '991234567', 'Ana', 'Pérez']) {
      assert.ok(!log.includes(prohibido), `el log no debe contener ${prohibido}`);
      assert.ok(!r.texto.includes(prohibido), `la respuesta no debe contener ${prohibido}`);
    }
  });

  test('GHL 401 con cuerpo que no es JSON → 502', async () => {
    preparar(401, 'Unauthorized');
    const r = await pedir(puerto, { cuerpo: VALIDO });
    assert.equal(r.estado, 502);
    assert.match(cap.lineas.join('\n'), /GHL respondió 401: Unauthorized/);
  });

  test('contacto que ya existe (por correo): solo se le añaden las etiquetas; nombre y source no se tocan', async () => {
    preparar(200, { contact: { id: 'no-debe-usarse' } });
    ghl = ghlSimulado(200, {}, { existente: { por: 'correo', id: 'c-viejo-1' } });
    const r = await pedir(puerto, { cuerpo: VALIDO });
    assert.equal(r.estado, 200);
    assert.deepEqual(r.json, { ok: true });
    assert.equal(ghl.llamadas.length, 2, 'busca por correo y etiqueta; no busca por teléfono ni hace upsert');
    const [busca, etiqueta] = ghl.llamadas;
    assert.equal(busca.url.startsWith(URL_GHL_DUPLICADO), true);
    assert.equal(etiqueta.url, urlEtiquetas('c-viejo-1'));
    assert.equal(etiqueta.opciones.method, 'POST');
    assert.deepEqual(etiqueta.cuerpo, { tags: ETIQUETAS }, 'solo las etiquetas: ni nombre, ni source, ni correo');
    assert.ok(!ghl.llamadas.some((x) => x.url === URL_GHL_UPSERT));
    assert.equal(cap.lineas.length, 0);
  });

  test('contacto que ya existe (solo por teléfono): busca por correo, luego por teléfono, y solo etiqueta', async () => {
    preparar();
    ghl = ghlSimulado(200, {}, { existente: { por: 'telefono', id: 'c-viejo-2' } });
    const r = await pedir(puerto, { cuerpo: VALIDO });
    assert.equal(r.estado, 200);
    assert.deepEqual(ghl.llamadas.map((x) => x.ruta), ['/contacts/search/duplicate', '/contacts/search/duplicate', '/contacts/c-viejo-2/tags']);
    assert.deepEqual(ghl.llamadas[1].query, { locationId: LOCATION, number: '+593991234567' });
    assert.deepEqual(ghl.llamadas[2].cuerpo, { tags: ETIQUETAS });
    assert.ok(!ghl.llamadas.some((x) => x.url === URL_GHL_UPSERT));
  });

  test('si la búsqueda falla no se escribe nada en GHL → 502', async () => {
    preparar(500, { message: 'error interno' });
    const r = await pedir(puerto, { cuerpo: VALIDO });
    assert.equal(r.estado, 502);
    assert.equal(ghl.llamadas.length, 1);
    assert.equal(ghl.llamadas[0].opciones.method, 'GET');
    assert.match(cap.lineas.join('\n'), /GHL respondió 500: error interno/);
  });

  test('si añadir las etiquetas falla → 502, sin upsert de respaldo', async () => {
    preparar();
    ghl = ghlSimulado(200, {}, { existente: { por: 'correo', id: 'c-viejo-3' }, fallaEtiquetas: 422 });
    const r = await pedir(puerto, { cuerpo: VALIDO });
    assert.equal(r.estado, 502);
    assert.ok(!ghl.llamadas.some((x) => x.url === URL_GHL_UPSERT));
    assert.match(cap.lineas.join('\n'), /GHL respondió 422: no se pudo etiquetar/);
  });

  test('GHL inalcanzable → 502', async () => {
    preparar();
    ghl = async () => { throw new TypeError('fetch failed'); };
    const r = await pedir(puerto, { cuerpo: VALIDO });
    assert.equal(r.estado, 502);
    assert.match(cap.lineas.join('\n'), /GHL respondió 0: sin conexión con GHL \(TypeError\)/);
  });
});

test('api/lead.js (la función de Vercel) lee process.env y usa el fetch global; el token no sale', async () => {
  const antes = { fetch: globalThis.fetch, token: process.env.GHL_TOKEN, loc: process.env.GHL_LOCATION_ID, error: console.error };
  const ghl = ghlSimulado(400, { message: `Bad token ${TOKEN}` });
  const lineas = [];
  globalThis.fetch = ghl;
  console.error = (...a) => lineas.push(a.join(' '));
  process.env.GHL_TOKEN = TOKEN;
  process.env.GHL_LOCATION_ID = LOCATION;
  // Como en Vercel: el cuerpo ya viene leído en req.body.
  const srv = await levantar((req, res) => {
    let s = '';
    req.on('data', (d) => (s += d));
    req.on('end', () => { req.body = s ? JSON.parse(s) : undefined; handlerVercel(req, res); });
  });
  try {
    const r = await pedir(srv.address().port, { cuerpo: VALIDO });
    assert.equal(r.estado, 502);
    assert.equal(ghl.llamadas.length, 1);
    assert.equal(ghl.llamadas[0].query.locationId, LOCATION);
    assert.ok(!r.texto.includes(TOKEN));
    assert.equal(lineas.length, 1);
    assert.ok(!lineas[0].includes(TOKEN), 'el token no aparece en el log');
    assert.match(lineas[0], /Bearer \[tachado\]|Bad token \[tachado\]/);
  } finally {
    srv.close();
    globalThis.fetch = antes.fetch;
    console.error = antes.error;
    if (antes.token === undefined) delete process.env.GHL_TOKEN; else process.env.GHL_TOKEN = antes.token;
    if (antes.loc === undefined) delete process.env.GHL_LOCATION_ID; else process.env.GHL_LOCATION_ID = antes.loc;
  }
});

test('ningún archivo del proyecto trae un token ni el formulario manda nada a otro sitio', () => {
  const archivos = ['lib/lead.js', 'api/lead.js', 'paginas/conector.html', 'paginas/conector.js', 'paginas/gracias.html', 'paginas/gracias.js', 'vercel.json', 'server.js'];
  for (const a of archivos) {
    const t = readFileSync(join(raiz, a), 'utf8');
    assert.doesNotMatch(t, /pit-[0-9a-f]{8}-|eyJhbGciOi/, `${a} parece contener un token`);
  }
  const js = readFileSync(join(raiz, 'paginas/conector.js'), 'utf8');
  assert.match(js, /fetch\('\/api\/lead'/);
  assert.match(js, /location\.assign\('\/conector\/gracias'\)/);
  const html = readFileSync(join(raiz, 'paginas/conector.html'), 'utf8');
  assert.match(html, /name="sitio_web"/, 'el campo trampa está en el formulario');
  assert.match(html, />Quiero el conector</);
  assert.doesNotMatch(html, /USD|\$\s?\d|precio/i, 'sin precios en la landing');
  const vercel = JSON.parse(readFileSync(join(raiz, 'vercel.json'), 'utf8'));
  const rutas = Object.fromEntries(vercel.rewrites.map((r) => [r.source, r.destination]));
  assert.equal(rutas['/mcp'], '/api/mcp');
  assert.equal(rutas['/'], '/api/index');
  assert.equal(rutas['/conector'], '/paginas/conector.html');
  assert.equal(rutas['/conector/gracias'], '/paginas/gracias.html');
});
