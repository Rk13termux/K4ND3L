// bridge/routes/ea_symbols.mjs — GET/POST /api/ea/symbols
// GET: lista de símbolos conocidos.
// POST: el EA sube el catálogo completo: {symbols:[{symbol, description, digits, ...}]}
import { listSymbols, storeSymbols, touchHeartbeat } from '../ea-state.mjs';
import { getSymbolsInfo } from '../sources/synthetic.mjs';

export function handle(req) {
  try {
    const stored = listSymbols();
    const symbols = stored.length > 0 ? stored : getSymbolsInfo();
    return { status: 200, body: JSON.stringify({ symbols }) };
  } catch (err) {
    return { status: 500, body: JSON.stringify({ error: err.message }) };
  }
}

export function handlePost(req, body) {
  try {
    const data = JSON.parse(body || '{}');
    touchHeartbeat();
    const n = storeSymbols(data.symbols || []);
    return { status: 200, body: JSON.stringify({ ok: true, stored: n }) };
  } catch (err) {
    return { status: 400, body: JSON.stringify({ error: err.message }) };
  }
}
