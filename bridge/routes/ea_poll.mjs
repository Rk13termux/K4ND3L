// bridge/routes/ea_poll.mjs — GET /api/ea/poll?since=N[&format=text]
// Entrega al EA los comandos pendientes (y los marca como entregados).
// Con format=text devuelve líneas planas fáciles de parsear en MQL5:
//   CMD|seq|cmd|clave=valor;clave=valor
import { takeCommands, isOnline, touchHeartbeat } from '../ea-state.mjs';

export function handle(req) {
  // Cualquier poll cuenta como señal de vida del EA
  touchHeartbeat();

  const url = new URL(req.url, `http://${req.headers.host}`);
  const format = url.searchParams.get('format');
  const commands = takeCommands();

  if (format === 'text') {
    const lines = commands.map((c) => {
      const kv = Object.entries(c.args || {})
        .map(([k, v]) => `${k}=${v}`)
        .join(';');
      // Nunca dejar el campo args vacío: StringSplit de MQL5 descarta el último campo vacío
      return `CMD|${c.seq}|${c.cmd}|${kv === '' ? ' ' : kv}`;
    });
    return { status: 200, body: lines.join('\n') };
  }

  return {
    status: 200,
    body: JSON.stringify({
      commands,
      lastSeq: commands.length > 0 ? commands[commands.length - 1].seq : 0,
      lastErrorCode: 0,
      online: isOnline(),
    }),
  };
}
