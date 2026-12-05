// Reglas de contenido de las guías. Si una falla, la guía no sale.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { leerGuias, BLOQUES, ESTADOS } from '../lib/leer-guias.js';

const guias = leerGuias(join(dirname(fileURLToPath(import.meta.url)), '..', 'guias'));

test('hay entre 12 y 24 guías y los ids no se repiten', () => {
  assert.ok(guias.length >= 12 && guias.length <= 24, `hay ${guias.length}`);
  assert.equal(new Set(guias.map((g) => g.id)).size, guias.length);
});

for (const g of guias) {
  test(`${g.archivo}: estructura y reglas de la casa`, () => {
    assert.match(g.id, /^[a-z0-9-]+$/);
    assert.ok(BLOQUES[g.bloque], `bloque desconocido: ${g.bloque}`);
    assert.ok(ESTADOS[g.estado], `estado desconocido: ${g.estado}`);
    assert.match(g.version, /^\d+\.\d+\.\d+$/);
    assert.match(g.fecha, /^\d{4}-\d{2}-\d{2}$/);
    for (const s of ['## Cuándo usarla', '## Qué revisar antes de', '## Errores frecuentes', '## Fuentes y qué falta confirmar']) {
      assert.ok(g.contenido.includes(s), `falta la sección «${s}»`);
    }
    assert.ok(/## Método paso a paso|## Los límites|## Lo que dice cada norma|## La tabla|## Las seis|## Lo que hay que saber|## Peso por metro/.test(g.contenido), 'falta el método');
    assert.match(g.contenido, /## El (cálculo|plano) lo firmas tú/, 'falta el cierre «El cálculo/plano lo firmas tú»');
    // El cierre enlaza un recurso o curso real de la casa.
    const cierre = g.contenido.split(/## El (?:cálculo|plano) lo firmas tú/)[1];
    assert.match(cierre, /Design Modeling Academy/);
    assert.match(cierre, /\]\(https:\/\/(funnel\.dgdesignmodeling\.com|designmodelingacademy\.com)/);
    assert.match(g.recurso.url, /^https:\/\//);
    // Nunca precios de la casa, ni del Máster.
    assert.doesNotMatch(g.contenido, /\$|2[.,]?699|499[.,]99|199[.,]99|154[.,]99|46[.,]50/);
    // «Design Modeling Academy» completo: nada de «DMA» suelto.
    assert.doesNotMatch(g.contenido, /\bDMA\b/);
    // Si está en revisión, lo dice con 🔶 y nombra a Gabriel.
    if (g.estado === 'revision-gabriel') {
      assert.ok(g.contenido.includes('🔶'), 'en revisión pero sin 🔶');
      assert.ok(/Para Gabriel|Gabriel/.test(g.contenido));
    }
    // Repositorio público: ni correos ni teléfonos (salvo el WhatsApp de ventas).
    assert.doesNotMatch(g.contenido, /[\w.+-]+@[\w-]+\.[\w.]+/);
    assert.doesNotMatch(g.contenido.replace('593984372010', ''), /\+?\d{3}[ -]?\d{3}[ -]?\d{4}/);
  });
}
