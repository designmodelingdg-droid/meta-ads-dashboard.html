// Búsqueda simple y predecible, sin dependencias: sin tildes, sin mayúsculas,
// con peso por dónde aparece la palabra. Es suficiente para 20 guías y se
// puede explicar en una línea a quien pregunte por qué salió una guía primero.
const VACIAS = new Set('a al como con cual de del el en es la las lo los mi mis o para por que se sin su sus tu tus un una uno y yo me te le les cuando donde hay'.split(' '));

export function normalizar(s) {
  return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

export function palabras(s) {
  return normalizar(s).split(/[^a-z0-9ñ/.]+/).map((p) => p.replace(/^[./]+|[./]+$/g, '')).filter((p) => p.length > 1 && !VACIAS.has(p));
}

export function buscar(guias, consulta, limite = 5) {
  const terminos = [...new Set(palabras(consulta))];
  if (!terminos.length) return [];
  const resultados = [];
  for (const g of guias) {
    const titulo = normalizar(g.titulo);
    const etiquetas = normalizar(g.etiquetas.join(' | '));
    const resumen = normalizar(g.resumen);
    const cuerpo = normalizar(g.contenido);
    let puntos = 0;
    let encontrados = 0;
    for (const t of terminos) {
      let p = 0;
      if (titulo.includes(t)) p += 6;
      if (etiquetas.includes(t)) p += 5;
      if (resumen.includes(t)) p += 3;
      if (normalizar(g.id).includes(t)) p += 3;
      const veces = cuerpo.split(t).length - 1;
      p += Math.min(veces, 5);
      if (p > 0) encontrados += 1;
      puntos += p;
    }
    if (!puntos) continue;
    // Premia cubrir más términos de la consulta, no repetir uno solo.
    puntos *= encontrados / terminos.length + 0.5;
    resultados.push({ guia: g, puntos: Math.round(puntos * 10) / 10, fragmento: fragmento(g.contenido, terminos) });
  }
  return resultados.sort((a, b) => b.puntos - a.puntos).slice(0, limite);
}

function fragmento(texto, terminos) {
  const lineas = texto.split('\n').filter((l) => l.trim() && !l.startsWith('#'));
  let mejor = '';
  let mejorN = 0;
  for (const l of lineas) {
    const n = normalizar(l);
    const c = terminos.filter((t) => n.includes(t)).length;
    if (c > mejorN) { mejor = l; mejorN = c; }
  }
  const limpio = mejor.replace(/\s+/g, ' ').trim();
  return limpio.length > 240 ? limpio.slice(0, 237) + '…' : limpio;
}
