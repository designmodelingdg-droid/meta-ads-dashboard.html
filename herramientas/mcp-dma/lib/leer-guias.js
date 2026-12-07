// Lee las guías en Markdown de ./guias y las convierte en objetos.
// Solo lo usa el script de construcción y las pruebas: el servidor carga
// lib/guias-datos.js, que es el resultado ya empaquetado (así el despliegue
// no depende de leer archivos sueltos del disco).
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export const CAMPOS_OBLIGATORIOS = ['id', 'titulo', 'bloque', 'version', 'fecha', 'estado', 'resumen', 'etiquetas', 'recurso'];
export const BLOQUES = {
  recursos: 'Recursos gratis de Design Modeling Academy',
  'bim-ia': 'BIM + IA',
  calculo: 'Cálculo estructural',
  planos: 'Planos estructurales',
};
export const ESTADOS = {
  validada: 'Validada contra el material de Design Modeling Academy y la documentación oficial.',
  'revision-gabriel': 'Tiene datos marcados con 🔶 que Gabriel Pantoja todavía revisa con la norma en mano.',
};

export function parsearGuia(texto, archivo) {
  const m = texto.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${archivo}: falta la cabecera entre ---`);
  const meta = {};
  for (const linea of m[1].split('\n')) {
    const i = linea.indexOf(':');
    if (i < 1) continue;
    meta[linea.slice(0, i).trim()] = linea.slice(i + 1).trim();
  }
  for (const c of CAMPOS_OBLIGATORIOS) {
    if (!meta[c]) throw new Error(`${archivo}: falta el campo «${c}»`);
  }
  const [recursoNombre, recursoUrl] = meta.recurso.split('|').map((s) => s.trim());
  return {
    id: meta.id,
    titulo: meta.titulo,
    bloque: meta.bloque,
    version: meta.version,
    fecha: meta.fecha,
    estado: meta.estado,
    resumen: meta.resumen,
    etiquetas: meta.etiquetas.split(',').map((s) => s.trim()).filter(Boolean),
    recurso: { nombre: recursoNombre, url: recursoUrl },
    archivo,
    contenido: m[2].trim() + '\n',
  };
}

export function leerGuias(carpeta) {
  return readdirSync(carpeta)
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((f) => parsearGuia(readFileSync(join(carpeta, f), 'utf8'), f));
}
