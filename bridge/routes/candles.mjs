// bridge/routes/candles.mjs — Endpoint GET /api/candles
import { getCandles } from '../sources/synthetic.mjs';

export function handle(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const symbol = url.searchParams.get('symbol') || 'EURUSD';
  const timeframe = url.searchParams.get('timeframe') || '5m';
  const count = Math.min(Math.max(1, Number(url.searchParams.get('count'))), 300); // count ≤ 300
  const before = url.searchParams.get('before');

  try {
    const candles = getCandles(symbol, timeframe, count, before);
    // Devolver DESCENDENTES (más reciente primero) - ya lo están
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ candles }));
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: err.message }));
  }
}