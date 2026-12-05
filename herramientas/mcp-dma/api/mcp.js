// Función de Vercel. vercel.json reescribe /mcp → /api/mcp.
import { manejarMcp } from '../lib/http.js';

export default async function handler(req, res) {
  await manejarMcp(req, res);
}
