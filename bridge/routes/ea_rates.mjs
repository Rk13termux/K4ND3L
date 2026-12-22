// bridge/routes/ea_rates.mjs — Endpoint GET /api/ea/rates
import { getCandles } from '../sources/synthetic.mjs';

export function handle(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const symbol = url.searchParams.get('symbol') || 'EURUSD';
  const timeframe = url.searchParams.get('timeframe') || '5m';
  const count = Math.min(Math.max(1, Number(url.searchParams.get('count'))), 500);
  const before = url.searchParams.get('before');

  try {
    const rates = getCandles(symbol, timeframe, count, before);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ rates }));
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: err.message }));
  }
}