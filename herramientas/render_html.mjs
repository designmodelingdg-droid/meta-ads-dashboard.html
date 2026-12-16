// Convierte una pieza HTML (historia, post, portada) en imagen. Uso: node herramientas/render_html.mjs PIEZA.html [ancho=1080] [alto=1920]
// Escribe junto al HTML: <nombre>.png, <nombre>.jpg (calidad 92, la que se sube) y <nombre>-prev.jpg (mitad de tamaño, para mirarla).
// Si es vertical 9:16 también <nombre>-3x4.jpg (lo que se ve en la cuadrícula del perfil). Espera a que carguen fuentes e imágenes.
// Lo que sigue siendo trabajo de Claude: ABRIR <nombre>-prev.jpg y mirar que nada tape la cara ni se salga del borde.
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright'); // el Playwright ya instalado en el entorno
const [html, W = '1080', H = '1920'] = process.argv.slice(2);
if (!html) { console.error('Uso: node herramientas/render_html.mjs PIEZA.html [ancho] [alto]'); process.exit(1); }
const abs = path.resolve(html), base = abs.replace(/\.html?$/i, '');
const w = +W, h = +H;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: w, height: h } });
const rotas = [];
p.on('requestfailed', r => rotas.push(r.url()));
await p.goto('file://' + abs, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
const sinCargar = await p.evaluate(() => [...document.images].filter(i => !i.complete || !i.naturalWidth).map(i => i.getAttribute('src')));
const desborde = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
await p.screenshot({ path: base + '.png' });
await b.close();
const py = `from PIL import Image
im=Image.open(${JSON.stringify(base + '.png')}).convert('RGB'); im.save(${JSON.stringify(base + '.jpg')},quality=92)
im.resize((im.width//2,im.height//2)).save(${JSON.stringify(base + '-prev.jpg')},quality=85)
w,h=im.size
if abs(w/h-9/16)<0.02:
  c=int(w*4/3); y=(h-c)//2; im.crop((0,y,w,y+c)).save(${JSON.stringify(base + '-3x4.jpg')},quality=90)`;
execFileSync('python3', ['-c', py]);
console.log(`listo: ${path.basename(base)}.jpg (${w}x${h}) + -prev.jpg${Math.abs(w / h - 9 / 16) < 0.02 ? ' + -3x4.jpg' : ''}`);
if (sinCargar.length || rotas.length) console.log('AVISO imágenes que no cargaron: ' + [...new Set([...sinCargar, ...rotas])].join(', '));
if (desborde) console.log('AVISO: algo se sale por el ancho (mira si es a propósito, p. ej. una foto recortada en el borde)');
