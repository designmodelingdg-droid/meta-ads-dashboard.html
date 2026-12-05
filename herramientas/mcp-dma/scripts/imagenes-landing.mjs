// Dibuja las dos imágenes de la landing del conector (paginas/img/*.webp) con
// datos REALES del servidor publicado: el resultado de buscar_guias, la guía que
// devuelve obtener_guia (título, versión, filas de su tabla, un error frecuente)
// y los nombres de tools/list. Nada se escribe a mano: si la guía cambia, se
// vuelve a correr y la imagen cambia con ella.
//
//   node scripts/imagenes-landing.mjs [URL]      (por defecto https://mcp.dgdesignmodeling.com/mcp)
//
// Son ilustraciones: una ventana de chat genérica («Tu asistente de IA»), sin el
// logo ni la interfaz de Anthropic ni de OpenAI. Necesita Playwright (raíz del repo).
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(join(process.cwd(), 'package.json'));
const { chromium } = require('playwright');
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const SALIDA = join(RAIZ, 'paginas', 'img');
const URL_MCP = process.argv[2] || 'https://mcp.dgdesignmodeling.com/mcp';

let id = 0;
async function rpc(method, params) {
  const r = await fetch(URL_MCP, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', 'MCP-Protocol-Version': '2025-06-18' },
    body: JSON.stringify({ jsonrpc: '2.0', id: ++id, method, params }),
  });
  const j = await r.json();
  if (j.error) throw new Error(`${method}: ${j.error.message}`);
  return j.result;
}
const llamar = async (name, args) => (await rpc('tools/call', { name, arguments: args })).content[0].text;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

// ---------------------------------------------------------------- datos reales
const CONSULTA = 'plano memoria no coincide';
const herramientas = (await rpc('tools/list', {})).tools;
const nombres = herramientas.map((t) => t.name);
if (!herramientas.every((t) => t.annotations?.readOnlyHint)) throw new Error('Alguna herramienta no es de solo lectura');
const busqueda = await llamar('buscar_guias', { consulta: CONSULTA, limite: 3 });
const primera = busqueda.match(/^1\. ([a-z0-9-]+) \(v([\d.]+)\)/m);
if (!primera) throw new Error('buscar_guias no devolvió resultados');
const [, guiaId, version] = primera;
const nResultados = (busqueda.match(/^\d+\. /gm) || []).length;
const guia = await llamar('obtener_guia', { id: guiaId });
const cabecera = guia.match(/<!-- guia:(\S+) · versión ([\d.]+) · (\S+) · estado: (\S+) -->/);
const titulo = guia.match(/^# (.+)$/m)[1].trim();
const filas = guia.split('\n').filter((l) => /^\| (?!Dato|---)/.test(l)).map((l) => l.split('|').slice(1, -1).map((c) => c.trim()));
const elegidas = ['Norma y versión', "f'c, fy, tipo de acero", 'Suelo: capacidad admisible, desplante, autor del estudio', 'Dimensiones de cada zapata']
  .map((d) => filas.find((f) => f[0] === d)).filter(Boolean);
const paso3 = guia.match(/^3\. (.+)$/m)[1];
const errorSuelo = guia.split('\n').find((l) => /tipo de suelo/.test(l) && l.startsWith('- ')).slice(2);
const firma = guia.split('## El plano lo firmas tú')[1].trim().split('\n')[0];
const decide = firma.split(';')[1].trim(); // «cuál de los dos documentos tiene razón lo decides tú, …»
const datos = { consulta: CONSULTA, guiaId, version, fecha: cabecera[3], estado: cabecera[4], titulo, nResultados, filas: elegidas, paso3, errorSuelo, decide, herramientas: nombres };

// ---------------------------------------------------------------------- estilo
const BASE = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500&display=swap');
:root{--navy:#0B1F3A;--azul:#1565C0;--ambar:#F2A93B;--ambar-osc:#8a5a10;--tinta:#13233a;--suave:#53657d;--linea:#dde5ef;--hielo:#eef4fb}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Inter,system-ui,sans-serif;background:#0B1F3A;-webkit-font-smoothing:antialiased}
.lienzo{background:radial-gradient(120% 90% at 100% 0%,#173a66 0%,var(--navy) 55%);padding:34px 30px 30px;position:relative;overflow:hidden}
.lienzo::before{content:"";position:absolute;inset:0;opacity:.18;background-image:linear-gradient(#2c4f7c 1px,transparent 1px),linear-gradient(90deg,#2c4f7c 1px,transparent 1px);background-size:40px 40px;-webkit-mask-image:linear-gradient(160deg,#000 0%,transparent 60%)}
.ventana{position:relative;background:#fff;border-radius:16px;box-shadow:0 1px 0 rgba(255,255,255,.6) inset,0 28px 60px -18px rgba(0,8,20,.7),0 4px 12px rgba(0,8,20,.25);overflow:hidden}
.barra{display:flex;align-items:center;gap:8px;padding:12px 16px;background:#f4f7fb;border-bottom:1px solid var(--linea);font-size:13px;font-weight:600;color:var(--suave)}
.barra i{width:10px;height:10px;border-radius:50%;background:#cfd8e3}
.barra span{margin-left:8px}
.mono{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:.86em}
`;

const chat = `<!doctype html><html><head><meta charset="utf-8"><style>${BASE}
.lienzo{width:640px}
.chat{padding:20px 20px 22px;display:grid;gap:14px;font-size:16px;line-height:1.5;color:var(--tinta)}
.yo{justify-self:end;max-width:84%;background:var(--azul);color:#fff;padding:12px 16px;border-radius:16px 16px 4px 16px;font-weight:500}
.paso{display:flex;gap:10px;align-items:flex-start;background:var(--hielo);border:1px solid #d6e2f0;border-radius:10px;padding:9px 12px;font-size:13.5px;color:#2a3f5c;line-height:1.45}
.paso svg{flex:none;width:16px;height:16px;margin-top:2px;color:var(--azul)}
.paso b{color:var(--navy)}
.ia{display:grid;gap:10px}
.ia p b{color:var(--navy)}
table{border-collapse:collapse;width:100%;font-size:13.5px;line-height:1.35}
th{background:var(--navy);color:#fff;text-align:left;font-weight:600;padding:7px 9px}
td{padding:7px 9px;border-bottom:1px solid var(--linea);vertical-align:top}
td:first-child{font-weight:600;color:var(--navy);width:40%}
tr:nth-child(even) td{background:#f8fafd}
.marca{display:flex;gap:6px;flex-wrap:wrap}
.marca span{font-size:12.5px;font-weight:600;padding:3px 9px;border-radius:99px;border:1px solid var(--linea);color:var(--suave)}
.fuente{border-left:4px solid var(--ambar);background:#fff8ec;padding:9px 12px;border-radius:0 8px 8px 0;font-size:13px;color:#5a4318}
.fuente b{color:#3d2c0c}
</style></head><body><div class="lienzo" id="lienzo"><div class="ventana">
<div class="barra"><i></i><i></i><i></i><span>Tu asistente de IA</span></div>
<div class="chat">
  <p class="yo">Cruza el plano de cimentación con mi memoria de cálculo y dime qué no coincide.</p>
  <p class="paso"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M13 13l4.5 4.5"/></svg><span>Consultó <b>Design Modeling Academy</b> · <span class="mono">buscar_guias</span> «${esc(CONSULTA)}» · ${nResultados} resultados</span></p>
  <p class="paso"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 2.5h7l3.5 3.5v11.5H5z"/><path d="M12 2.5V6h3.5"/></svg><span>Abrió <span class="mono">obtener_guia</span> · <b>${esc(guiaId)}</b> v${version} · ${esc(datos.estado)}</span></p>
  <div class="ia">
    <p>Sigo la guía <b>«${esc(titulo)}»</b> de Design Modeling Academy. Pásame los dos documentos y lleno esta tabla, una fila por dato:</p>
    <table><tr><th>Dato</th><th>En la memoria</th><th>En el plano</th></tr>
      ${elegidas.map((f) => `<tr><td>${esc(f[0])}</td><td>${esc(f[1])}</td><td>${esc(f[2])}</td></tr>`).join('')}
    </table>
    <p>${md(paso3)}</p>
    <p>Un error frecuente que voy a buscar: ${esc(errorSuelo.charAt(0).toLowerCase() + errorSuelo.slice(1))}</p>
    <p>Y ${esc(decide.replace(/\.$/, ''))}.</p>
    <p class="fuente"><b>Fuente:</b> guía <span class="mono">${esc(guiaId)}</span> v${version} (${datos.fecha}) · Design Modeling Academy</p>
  </div>
</div></div></div></body></html>`;

const conectar = `<!doctype html><html><head><meta charset="utf-8"><style>${BASE}
.lienzo{width:720px;padding:34px 30px 30px}
.cuerpo{display:grid;grid-template-columns:168px 1fr;min-height:420px}
nav{background:#f7f9fc;border-right:1px solid var(--linea);padding:16px 10px;display:grid;align-content:start;gap:4px;font-size:14px;color:var(--suave);font-weight:500}
nav span{padding:8px 10px;border-radius:8px;position:relative}
nav .on{background:#e3edf9;color:var(--navy);font-weight:700}
main{padding:20px 22px 22px;display:grid;gap:14px;align-content:start;color:var(--tinta)}
h1{font-size:19px;font-weight:800;color:var(--navy);letter-spacing:-.01em}
label{display:block;font-size:12.5px;font-weight:700;color:var(--suave);margin-bottom:5px;text-transform:uppercase;letter-spacing:.04em}
.campo{border:1.5px solid #c7d4e4;border-radius:9px;padding:10px 12px;font-size:15px;color:var(--navy);background:#fff}
.campo.url{border-color:var(--azul);box-shadow:0 0 0 3px rgba(21,101,192,.15)}
.nota{font-size:12.5px;color:var(--suave);margin-top:5px}
.radio{display:flex;align-items:center;gap:8px;font-size:14.5px;font-weight:600;color:var(--navy)}
.radio i{width:16px;height:16px;border-radius:50%;border:5px solid var(--azul)}
.btn{justify-self:start;background:var(--azul);color:#fff;font-weight:700;font-size:14.5px;padding:9px 18px;border-radius:9px}
.listo{display:grid;grid-template-columns:1fr auto;gap:4px 14px;align-items:center;border:1px solid var(--linea);border-radius:12px;padding:13px 14px;background:#fbfdff}
.listo b{font-size:15px;color:var(--navy)}
.listo small{grid-column:1;font-size:13px;color:var(--suave)}
.sw{grid-row:1/3;grid-column:2;width:42px;height:24px;border-radius:99px;background:#1e8e4e;position:relative}
.sw::after{content:"";position:absolute;top:3px;right:3px;width:18px;height:18px;border-radius:50%;background:#fff}
.chips{grid-column:1/3;display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
.chips span{font-family:'JetBrains Mono',monospace;font-size:12px;background:var(--hielo);border:1px solid #d6e2f0;color:#20406b;padding:3px 8px;border-radius:6px}
.n{position:absolute;width:26px;height:26px;border-radius:50%;background:var(--ambar);color:var(--navy);font-weight:800;font-size:14px;display:grid;place-items:center;box-shadow:0 4px 10px rgba(0,0,0,.25)}
.rel{position:relative}
</style></head><body><div class="lienzo" id="lienzo"><div class="ventana">
<div class="barra"><i></i><i></i><i></i><span>Tu asistente de IA · Ajustes</span></div>
<div class="cuerpo">
  <nav><span>General</span><span>Cuenta</span><span class="on">Conectores<em class="n" style="right:-16px;top:4px;font-style:normal">1</em></span><span>Privacidad</span></nav>
  <main>
    <h1>Agregar conector personalizado</h1>
    <div><label>Nombre</label><div class="campo">Design Modeling Academy</div></div>
    <div class="rel"><label>Dirección del conector</label><div class="campo url">https://mcp.dgdesignmodeling.com/<span style="color:#8aa0bb">•••</span></div>
      <p class="nota">La dirección completa te llega al llenar el formulario.</p><em class="n" style="left:-36px;top:28px;font-style:normal">2</em></div>
    <div class="radio"><i></i>Sin inicio de sesión</div>
    <span class="btn">Agregar</span>
    <div class="listo rel"><b>Design Modeling Academy</b><span class="sw"></span><small>Conectado · ${herramientas.length} herramientas de solo lectura</small>
      <div class="chips">${nombres.map((n) => `<span>${esc(n)}</span>`).join('')}</div><em class="n" style="left:-36px;top:12px;font-style:normal">3</em></div>
  </main>
</div></div></div></body></html>`;

// ------------------------------------------------------------- render a WebP
await mkdir(SALIDA, { recursive: true });
const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 900, height: 1200 }, deviceScaleFactor: 2 });
const salidas = {};
for (const [nombre, html] of [['conector-conversacion', chat], ['conector-como-se-conecta', conectar]]) {
  await pagina.setContent(html, { waitUntil: 'networkidle' });
  await pagina.evaluate(() => document.fonts.ready);
  const png = await pagina.locator('#lienzo').screenshot();
  // Chromium codifica WebP desde un canvas: no hace falta sharp.
  const webp = await pagina.evaluate(async (b64) => {
    const img = new Image();
    img.src = `data:image/png;base64,${b64}`;
    await img.decode();
    const c = Object.assign(document.createElement('canvas'), { width: img.width, height: img.height });
    c.getContext('2d').drawImage(img, 0, 0);
    return { url: c.toDataURL('image/webp', 0.84), w: img.width, h: img.height };
  }, png.toString('base64'));
  const buf = Buffer.from(webp.url.split(',')[1], 'base64');
  await writeFile(join(SALIDA, `${nombre}.webp`), buf);
  salidas[nombre] = { ancho: webp.w, alto: webp.h, kb: Math.round(buf.length / 1024) };
}
await navegador.close();
await writeFile(join(SALIDA, 'datos-del-servidor.json'), JSON.stringify({ servidor: URL_MCP, consultado: new Date().toISOString(), ...datos, imagenes: salidas }, null, 1) + '\n');
console.log(JSON.stringify(salidas));
