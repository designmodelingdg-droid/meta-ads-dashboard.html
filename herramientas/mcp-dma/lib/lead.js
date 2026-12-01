// Formulario de la landing /conector → contacto en GoHighLevel (API de contactos).
//
// Lo usa la función de Vercel api/lead.js. No guarda nada: valida, busca el
// contacto en GHL y responde. Lee dos variables de entorno:
//   GHL_LOCATION_ID  la subcuenta (no es secreta)
//   GHL_TOKEN        token privado de la subcuenta (SECRETO: solo vive en Vercel)
//
// Reglas que no se rompen:
//   · el token nunca se escribe en el log ni en una respuesta;
//   · del visitante no se registra nada (ni nombre, ni correo, ni teléfono);
//   · de GHL solo se registra el código de estado y su mensaje de error, con los
//     datos del visitante tachados por si GHL los repite en el mensaje.
//   · un contacto que YA existe en GHL no se toca: solo se le añaden las dos
//     etiquetas. Nombre, source y demás campos se quedan como estaban (1-dic-2026:
//     la prueba de Dayana mostró que el upsert le cambiaba el source y el nombre a
//     un contacto viejo). Solo si no existe se crea con el upsert.

export const URL_GHL = 'https://services.leadconnectorhq.com';
export const URL_GHL_UPSERT = `${URL_GHL}/contacts/upsert`;
export const URL_GHL_DUPLICADO = `${URL_GHL}/contacts/search/duplicate`;
export const urlEtiquetas = (id) => `${URL_GHL}/contacts/${encodeURIComponent(id)}/tags`;
export const VERSION_GHL = '2021-07-28';
export const ETIQUETAS = ['lead-conector-mcp', 'origen-bot-MCP'];
export const FUENTE = 'Landing conector MCP';
export const LIMITE_CUERPO = 4 * 1024; // el formulario manda menos de 400 bytes
const ESPERA_GHL_MS = 10_000;

// Orígenes desde los que se acepta el formulario: el dominio y las URLs de
// vista previa de Vercel del proyecto (mcp-<hash>-… y mcp-dma-git-<rama>-…).
const ORIGEN_PRINCIPAL = 'https://mcp.dgdesignmodeling.com';
const ORIGEN_VISTA_PREVIA = /^https:\/\/mcp-(?:[a-z0-9]{9}|dma(?:-[a-z0-9-]+)?)-design-modeling-academy-s-projects\.vercel\.app$/;

export function origenPermitido(origen) {
  if (typeof origen !== 'string') return false;
  return origen === ORIGEN_PRINCIPAL || ORIGEN_VISTA_PREVIA.test(origen);
}

// Prefijos que ofrece el selector de la landing. El servidor solo acepta estos.
export const PAISES = {
  '593': 'Ecuador', '57': 'Colombia', '51': 'Perú', '52': 'México', '56': 'Chile',
  '54': 'Argentina', '591': 'Bolivia', '58': 'Venezuela', '595': 'Paraguay', '598': 'Uruguay',
  '507': 'Panamá', '506': 'Costa Rica', '502': 'Guatemala', '503': 'El Salvador', '504': 'Honduras',
  '505': 'Nicaragua', '1': 'Estados Unidos o Canadá', '34': 'España',
};

// Caracteres de control e invisibles (incluye espacios de ancho cero y marcas de dirección).
const RANGOS_INVISIBLES = [[0x00, 0x1f], [0x7f, 0x9f], [0x200b, 0x200f], [0x2028, 0x202e], [0x2060, 0x206f], [0xfeff, 0xfeff]];
const CONTROL = new RegExp(`[${RANGOS_INVISIBLES.map(([a, b]) => `${String.fromCharCode(a)}-${String.fromCharCode(b)}`).join('')}]`, 'g');
const limpiar = (v) => (typeof v === 'string' ? v.replace(CONTROL, ' ').replace(/\s+/g, ' ').trim() : '');

// «Nombre y apellido» en un solo campo: la primera palabra es el nombre y el resto el apellido.
export function partirNombre(completo) {
  const partes = completo.split(' ');
  return { firstName: partes[0], lastName: partes.slice(1).join(' ') };
}

// El número que escribió la persona + el prefijo elegido → E.164 (+593991234567).
// Acepta espacios, guiones y paréntesis; quita el 0 inicial nacional (09… en Ecuador);
// si la persona ya escribió el prefijo (con + o 00, o repitiéndolo), no lo duplica.
export function telefonoE164(prefijo, numero) {
  const crudo = limpiar(numero);
  if (!crudo || /[^\d\s()+.\-]/.test(crudo)) return null;
  let digitos = crudo.replace(/\D/g, '');
  let completo;
  if (crudo.startsWith('+')) completo = digitos;
  else if (digitos.startsWith('00')) completo = digitos.slice(2);
  else {
    if (!Object.hasOwn(PAISES, prefijo)) return null;
    if (digitos.startsWith(prefijo) && digitos.length >= 11 && digitos.length - prefijo.length >= 8) {
      digitos = digitos.slice(prefijo.length);
    }
    digitos = digitos.replace(/^0+/, '');
    completo = prefijo + digitos;
    // Ecuador, el caso de casi todos: 9 dígitos el celular (9XXXXXXXX), 8 el fijo.
    if (prefijo === '593' && !/^593(?:9\d{8}|[2-7]\d{7})$/.test(completo)) return null;
  }
  return /^[1-9]\d{7,14}$/.test(completo) ? `+${completo}` : null;
}

const CORREO = /^[^\s@<>()",;:\\[\]]{1,64}@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*\.[a-z]{2,24}$/i;

// Devuelve { ok: true, datos } o { ok: false, campos: { campo: mensaje } }.
export function validarLead(cuerpo) {
  const c = cuerpo && typeof cuerpo === 'object' && !Array.isArray(cuerpo) ? cuerpo : {};
  const nombre = limpiar(c.nombre);
  const correo = limpiar(c.correo).toLowerCase();
  const prefijo = limpiar(c.prefijo).replace(/^\+/, '') || '593';
  const campos = {};

  if (nombre.length < 2) campos.nombre = 'Escribe tu nombre.';
  else if (nombre.length > 80) campos.nombre = 'El nombre es demasiado largo (máximo 80 caracteres).';
  else if (/[<>{}\\/@]|https?:|www\./i.test(nombre) || !/\p{L}/u.test(nombre)) campos.nombre = 'Escribe solo tu nombre y apellido.';

  if (!correo) campos.correo = 'Escribe tu correo.';
  else if (correo.length > 254 || !CORREO.test(correo)) campos.correo = 'Revisa el correo: parece incompleto.';

  const telefono = telefonoE164(prefijo, c.whatsapp);
  if (!limpiar(c.whatsapp)) campos.whatsapp = 'Escribe tu número de WhatsApp.';
  else if (!telefono) campos.whatsapp = prefijo === '593'
    ? 'Revisa el número: un celular de Ecuador tiene 10 dígitos y empieza con 09.'
    : 'Revisa el número de WhatsApp y el prefijo del país.';

  if (Object.keys(campos).length) return { ok: false, campos };
  return { ok: true, datos: { ...partirNombre(nombre), email: correo, phone: telefono } };
}

// El campo trampa: invisible para las personas, los robots lo llenan.
export const CAMPO_TRAMPA = 'sitio_web';
export const esRobot = (cuerpo) => Boolean(cuerpo && typeof cuerpo === 'object' && limpiar(cuerpo[CAMPO_TRAMPA]));

// Quita del mensaje de GHL cualquier cosa que no se puede registrar.
export function tachar(texto, prohibidos) {
  let t = String(texto ?? '').slice(0, 300);
  for (const p of prohibidos) {
    if (p && String(p).length >= 3) t = t.split(String(p)).join('[tachado]');
  }
  return t
    .replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, '[correo]')
    .replace(/\+?\d[\d\s-]{6,}\d/g, '[número]')
    .replace(/Bearer\s+\S+/gi, 'Bearer [tachado]');
}

function mensajeDeGhl(json, texto) {
  if (json && typeof json === 'object') {
    const m = json.message ?? json.error ?? json.msg;
    if (Array.isArray(m)) return m.join('; ');
    if (m) return String(m);
  }
  return texto ? String(texto) : 'sin mensaje';
}

// Una llamada a GHL. Devuelve { ok, estado, json } o { ok: false, estado, mensaje } (mensaje ya tachado).
async function llamarGhl(fetchImpl, url, { token, metodo = 'GET', cuerpo } = {}, prohibidos = []) {
  const headers = { Authorization: `Bearer ${token}`, Version: VERSION_GHL, Accept: 'application/json' };
  if (cuerpo !== undefined) headers['Content-Type'] = 'application/json';
  let r;
  try {
    r = await fetchImpl(url, {
      method: metodo,
      headers,
      ...(cuerpo !== undefined ? { body: JSON.stringify(cuerpo) } : {}),
      signal: AbortSignal.timeout(ESPERA_GHL_MS),
    });
  } catch (e) {
    return { ok: false, estado: 0, mensaje: tachar(e?.name === 'TimeoutError' ? 'GHL no respondió a tiempo' : `sin conexión con GHL (${e?.name || 'error'})`, prohibidos) };
  }
  let texto = '';
  let json = null;
  try { texto = await r.text(); json = texto ? JSON.parse(texto) : null; } catch { /* el cuerpo no era JSON */ }
  if (r.ok) return { ok: true, estado: r.status, json };
  return { ok: false, estado: r.status, mensaje: tachar(mensajeDeGhl(json, texto), prohibidos) };
}

// Busca un contacto que ya exista: primero por correo y, si no, por teléfono
// (GET /contacts/search/duplicate). Devuelve { ok: true, id } (id null si no hay) o el error.
export async function buscarContacto(datos, { token, locationId, fetchImpl = globalThis.fetch, prohibidos = [] } = {}) {
  for (const [campo, valor] of [['email', datos.email], ['number', datos.phone]]) {
    if (!valor) continue;
    const url = `${URL_GHL_DUPLICADO}?${new URLSearchParams({ locationId, [campo]: valor })}`;
    const r = await llamarGhl(fetchImpl, url, { token }, prohibidos);
    if (!r.ok) return r;
    const id = r.json?.contact?.id;
    if (id) return { ok: true, id: String(id) };
  }
  return { ok: true, id: null };
}

// Manda el lead a GHL. Si el contacto ya existe, SOLO le añade las etiquetas
// (POST /contacts/{id}/tags): no se cambia el nombre, el source ni ningún otro campo.
// Si no existe, lo crea con POST /contacts/upsert como antes.
// Devuelve { ok: true, existente } o { ok: false, estado, mensaje } (mensaje ya tachado).
export async function enviarAGhl(datos, { token, locationId, fetchImpl = globalThis.fetch } = {}) {
  const prohibidos = [token, datos.email, datos.phone, datos.phone?.slice(1), datos.firstName, datos.lastName];
  const b = await buscarContacto(datos, { token, locationId, fetchImpl, prohibidos });
  // Si no se puede buscar, no se escribe nada: mejor un error que pisar un contacto.
  if (!b.ok) return b;
  if (b.id) {
    const r = await llamarGhl(fetchImpl, urlEtiquetas(b.id), { token, metodo: 'POST', cuerpo: { tags: ETIQUETAS } }, prohibidos);
    return r.ok ? { ok: true, existente: true } : r;
  }
  const cuerpo = { locationId, firstName: datos.firstName, email: datos.email, phone: datos.phone, tags: ETIQUETAS, source: FUENTE };
  if (datos.lastName) cuerpo.lastName = datos.lastName;
  const r = await llamarGhl(fetchImpl, URL_GHL_UPSERT, { token, metodo: 'POST', cuerpo }, prohibidos);
  return r.ok ? { ok: true, existente: false } : r;
}

function responder(res, estado, cuerpo) {
  res.statusCode = estado;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.end(JSON.stringify(cuerpo));
}

const GENERICO = 'No pudimos registrar tus datos en este momento. Inténtalo de nuevo en unos minutos o escríbenos por WhatsApp.';

function leerCrudo(req) {
  return new Promise((resolve, reject) => {
    let total = 0;
    const partes = [];
    req.on('data', (c) => {
      total += c.length;
      // Se deja de guardar y se descarta el resto, sin cortar la conexión: así el 413 llega.
      if (total > LIMITE_CUERPO) { partes.length = 0; reject(Object.assign(new Error('grande'), { status: 413 })); return; }
      partes.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(partes).toString('utf8')));
    req.on('error', reject);
  });
}

// En Vercel el cuerpo llega ya leído en req.body; con node:http hay que leerlo.
async function leerCuerpo(req) {
  let crudo;
  try { crudo = req.body; } catch { throw Object.assign(new Error('json'), { status: 400 }); }
  if (crudo === undefined) crudo = await leerCrudo(req);
  if (Buffer.isBuffer(crudo)) crudo = crudo.toString('utf8');
  if (typeof crudo === 'string') {
    if (Buffer.byteLength(crudo) > LIMITE_CUERPO) throw Object.assign(new Error('grande'), { status: 413 });
    try { return crudo ? JSON.parse(crudo) : {}; } catch { throw Object.assign(new Error('json'), { status: 400 }); }
  }
  if (Buffer.byteLength(JSON.stringify(crudo ?? {})) > LIMITE_CUERPO) throw Object.assign(new Error('grande'), { status: 413 });
  return crudo;
}

export async function manejarLead(req, res, { env = process.env, fetchImpl = globalThis.fetch, log = console } = {}) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return responder(res, 405, { ok: false, error: 'Método no permitido.' });
  }
  if (!origenPermitido(req.headers.origin)) {
    return responder(res, 403, { ok: false, error: 'Origen no permitido.' });
  }
  const tipo = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
  if (tipo !== 'application/json') {
    return responder(res, 415, { ok: false, error: 'El formulario debe enviarse como JSON.' });
  }
  if (Number(req.headers['content-length'] || 0) > LIMITE_CUERPO) {
    req.resume(); // se descarta el cuerpo para que la respuesta llegue entera
    return responder(res, 413, { ok: false, error: 'El envío es demasiado grande.' });
  }

  let cuerpo;
  try { cuerpo = await leerCuerpo(req); } catch (e) {
    return e.status === 413
      ? responder(res, 413, { ok: false, error: 'El envío es demasiado grande.' })
      : responder(res, 400, { ok: false, error: 'No pudimos leer el formulario.' });
  }

  // Un robot llenó el campo trampa: se le contesta como si todo hubiera ido bien
  // (así no aprende a esquivarlo) y no se llama a GHL.
  if (esRobot(cuerpo)) return responder(res, 200, { ok: true });

  const v = validarLead(cuerpo);
  if (!v.ok) return responder(res, 400, { ok: false, error: 'Revisa los campos marcados.', campos: v.campos });

  const token = env.GHL_TOKEN;
  const locationId = env.GHL_LOCATION_ID;
  if (!token || !locationId) {
    const faltan = [!token && 'GHL_TOKEN', !locationId && 'GHL_LOCATION_ID'].filter(Boolean).join(' y ');
    log.error(`[lead] formulario inactivo: falta ${faltan} en las variables de entorno`);
    return responder(res, 503, { ok: false, error: 'El formulario todavía no está activo. Escríbenos por WhatsApp y te pasamos el conector.' });
  }

  const r = await enviarAGhl(v.datos, { token, locationId, fetchImpl });
  if (!r.ok) {
    log.error(`[lead] GHL respondió ${r.estado}: ${r.mensaje}`);
    return responder(res, 502, { ok: false, error: GENERICO });
  }
  return responder(res, 200, { ok: true });
}
