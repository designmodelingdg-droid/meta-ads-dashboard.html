// Función de Vercel: recibe el formulario de /conector y crea o actualiza el
// contacto en GoHighLevel. Toda la lógica está en lib/lead.js.
import { manejarLead } from '../lib/lead.js';

export default async function handler(req, res) {
  await manejarLead(req, res);
}
