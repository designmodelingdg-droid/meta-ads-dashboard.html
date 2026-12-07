// Empaqueta ./guias/*.md en lib/guias-datos.js.
//   node scripts/construir-guias.mjs              → escribe el archivo
//   node scripts/construir-guias.mjs --comprobar  → falla si no está al día
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { leerGuias } from '../lib/leer-guias.js';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const destino = join(raiz, 'lib', 'guias-datos.js');
const guias = leerGuias(join(raiz, 'guias'));

const ids = new Set();
for (const g of guias) {
  if (ids.has(g.id)) throw new Error(`id repetido: ${g.id}`);
  ids.add(g.id);
}

const salida =
  '// ARCHIVO GENERADO por scripts/construir-guias.mjs a partir de ./guias/*.md.\n' +
  '// No se edita a mano: se cambia la guía y se vuelve a correr `npm run guias`.\n' +
  'export default ' + JSON.stringify(guias, null, 1) + ';\n';

if (process.argv.includes('--comprobar')) {
  const actual = existsSync(destino) ? readFileSync(destino, 'utf8') : '';
  if (actual !== salida) {
    console.error('lib/guias-datos.js no está al día con ./guias. Corre: npm run guias');
    process.exit(1);
  }
  console.log(`guías al día: ${guias.length}`);
} else {
  writeFileSync(destino, salida);
  console.log(`escritas ${guias.length} guías en lib/guias-datos.js`);
}
