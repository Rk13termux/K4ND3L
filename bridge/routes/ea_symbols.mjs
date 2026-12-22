// bridge/routes/ea_symbols.mjs — Endpoint GET /api/ea/symbols
import { getSymbolsInfo } from '../sources/synthetic.mjs';

export function handle(req, res) {
  try {
    const symbols = getSymbolsInfo();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ symbols }));
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: err.message }));
  }
}