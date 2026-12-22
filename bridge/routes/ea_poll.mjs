// bridge/routes/ea_poll.mjs — Endpoint GET /api/ea/poll
import { db } from '../db.mjs';

export function handle(req, since) {
  // since puede ser undefined o un número
  const sinceNum = since !== undefined ? Number(since) : 0;

  // Devolver comandos desde la última marca "desde"
  const stmt = db.prepare(`SELECT * FROM ea_commands WHERE seq > ? ORDER BY seq LIMIT 50`);
  const commands = stmt.all(sinceNum);

  return { status: 200, body: JSON.stringify({ commands }) };
}