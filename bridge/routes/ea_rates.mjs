// bridge/routes/ea_rates.mjs — GET/POST /api/ea/rates
// GET: consulta velas (reales si hay, sintéticas si no).
// POST: el EA sube velas reales: {symbol, timeframe, rates:[{time,open,high,low,close,tick_volume}]}
import { storeRates, getCandles, hasCandles, isOnline, touchHeartbeat } from '../ea-state.mjs';
import { getCandles as getSynthetic } from '../sources/synthetic.mjs';

export function handle(req) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const symbol = url.searchParams.get('symbol') || 'EURUSD';
  const timeframe = url.searchParams.get('timeframe') || '5m';
  const count = Math.min(Math.max(1, Number(url.searchParams.get('count'))), 500);
  const before = url.searchParams.get('before');

  try {
    const rates = hasCandles(symbol, timeframe)
      ? getCandles(symbol, timeframe, count, before)
      : getSynthetic(symbol, timeframe, count, before);
    return { status: 200, body: JSON.stringify({ rates }) };
  } catch (err) {
    return { status: 500, body: JSON.stringify({ error: err.message }) };
  }
}

// POST: subida de velas desde el EA
// Acepta JSON {symbol, timeframe, rates:[...]} o texto plano:
//   symbol=EURUSD
//   timeframe=5m
//   time;open;high;low;close;volume
export function handlePost(req, body) {
  try {
    touchHeartbeat();
    const text = String(body || '').trim();

    if (!text.startsWith('{')) {
      // Formato texto
      const rows = text.split(/\r?\n/);
      let symbol = 'EURUSD';
      let timeframe = '5m';
      const rates = [];
      for (const row of rows) {
        if (row.startsWith('symbol=')) symbol = row.slice(7).trim();
        else if (row.startsWith('timeframe=')) timeframe = row.slice(10).trim();
        else {
          const p = row.split(';');
          if (p.length >= 6 && p[0] !== '') {
            rates.push({
              time: Number(p[0]),
              open: Number(p[1]),
              high: Number(p[2]),
              low: Number(p[3]),
              close: Number(p[4]),
              tick_volume: Number(p[5]),
            });
          }
        }
      }
      const n = storeRates(symbol, timeframe, rates);
      return { status: 200, body: JSON.stringify({ ok: true, stored: n, symbol, timeframe }) };
    }

    const data = JSON.parse(text);
    const n = storeRates(data.symbol, data.timeframe, data.rates);
    return { status: 200, body: JSON.stringify({ ok: true, stored: n }) };
  } catch (err) {
    return { status: 400, body: JSON.stringify({ error: err.message }) };
  }
}
