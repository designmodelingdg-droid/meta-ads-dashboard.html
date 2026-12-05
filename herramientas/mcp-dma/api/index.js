// Función de Vercel para la raíz: una ficha JSON pública de qué es el servidor.
import { manejarInfo } from '../lib/http.js';

export default function handler(req, res) {
  manejarInfo(req, res);
}
