// bridge/routes/ea_result.mjs — Endpoint POST /api/ea/result
import { db } from '../db.mjs';

export function handle(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        const result = JSON.parse(body);
        const { seq, ok, retcode, ticket, price, volume } = result;

        // Buscar el comando por seq
        const stmt = db.prepare(`SELECT * FROM ea_commands WHERE seq = ?`);
        const command = stmt.get(seq);

        if (!command) {
          resolve({ status: 404, body: JSON.stringify({ error: 'Command not found' }) });
          return;
        }

        // Actualizar comando con resultado
        const updateStmt = db.prepare(`
          UPDATE ea_commands SET ok = ?, retcode = ?, ticket = ?, price = ?, volume = ?, processed = 1 WHERE seq = ?
        `);
        updateStmt.run(ok !== undefined ? ok : false, retcode || 0, ticket || 0, price || 0, volume || 0, seq);
        updateStmt.finalize();

        // Si ok, insertar fill sintético
        if (ok) {
          const fillId = `fill_${seq}`;
          const fillStmt = db.prepare(`
            INSERT INTO fills (fill_id, order_id, symbol, side, volume, price, timestamp)
            VALUES (?, ?, ?, ?, ?, ?, ?)
          `);
          fillStmt.run(
            fillId,
            command.client_order_id,
            command.symbol,
            command.side,
            volume || 0,
            price || 0,
            Date.now()
          );
          fillStmt.finalize();

          // Log del fill
          console.log('EA result fill:', { orderId: command.client_order_id, symbol: command.symbol, side: command.side, volume: volume || 0, price: price || 0 });
        }

        resolve({ status: 200, body: JSON.stringify({ ok, retcode }) });
      } catch (err) {
        reject({ status: 400, body: JSON.stringify({ error: err.message }) });
      }
    });
  });
}