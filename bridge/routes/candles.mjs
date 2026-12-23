// bridge/routes/candles.mjs — GET /api/candles
// Sirve velas reales del EA si existen. Si el EA está online pero aún no hay
// datos, se suscribe y se le piden las velas (el chart reintenta). Sin EA,
// usa el generador sintético.
import { getCandles, hasCandles, isOnline, ensureSubscription, refreshSubscriptions } from '../ea-state.mjs';
import { getCandles as getSynthetic } from '../sources/synthetic.mjs';

export function handle(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const symbol = url.searchParams.get('symbol') || 'EURUSD';
  const timeframe = url.searchParams.get('timeframe') || '5m';
  const count = Math.min(Math.max(1, Number(url.searchParams.get('count'))), 300); // count ≤ 300
  const before = url.searchParams.get('before');

  try {
    let candles;
    let source;

    if (hasCandles(symbol, timeframe)) {
      candles = getCandles(symbol, timeframe, count, before);
      source = 'ea';
    } else {
      if (isOnline()) {
        // Pedir al EA las velas de este símbolo/timeframe
        ensureSubscription(symbol, timeframe);
        refreshSubscriptions(0, 500);
      }
      // Relleno inmediato: sintéticas mientras el EA responde. En cuanto
      // haya velas reales en la BD, estas tienen prioridad.
      candles = getSynthetic(symbol, timeframe, count, before);
      source = isOnline() ? 'synthetic-pending' : 'synthetic';
    }

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ candles, source }));
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: err.message }));
  }
}
