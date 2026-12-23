// bridge/routes/ea_result.mjs — POST /api/ea/result
// El EA envía aquí el resultado de un comando: {seq, ok, retcode, ticket, price, volume}
import { markResult, touchHeartbeat } from '../ea-state.mjs';

export function handle(req) {
  return new Promise((resolve) => {
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', () => {
      try {
        const result = JSON.parse(body || '{}');
        const { seq, ok, retcode, ticket, price, volume } = result;

        touchHeartbeat();

        if (seq === undefined || seq === null) {
          resolve({ status: 400, body: JSON.stringify({ error: 'Falta seq' }) });
          return;
        }

        markResult(Number(seq), !!ok, retcode, ticket, price, volume);

        resolve({
          status: 200,
          body: JSON.stringify({ ok: true, seq, retcode: retcode ?? 0 }),
        });
      } catch (err) {
        resolve({ status: 400, body: JSON.stringify({ error: err.message }) });
      }
    });
  });
}
