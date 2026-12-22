// bridge/routes/symbol.mjs — Endpoint GET /api/symbol
import { getSymbolsInfo } from '../sources/synthetic.mjs';

export function handle(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const symbol = url.searchParams.get('symbol') || '';

  try {
    const info = getSymbolsInfo().find(s => s.symbol === symbol) || getSymbolsInfo()[0];
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ symbolInfo: info }));
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: err.message }));
  }
}