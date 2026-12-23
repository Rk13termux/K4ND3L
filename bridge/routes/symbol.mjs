// bridge/routes/symbol.mjs — GET /api/symbol
// Devuelve la especificación real del símbolo (subida por el EA) o la sintética.
import { getSymbol } from '../ea-state.mjs';
import { getSymbolsInfo } from '../sources/synthetic.mjs';

export function handle(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const symbol = url.searchParams.get('symbol') || '';

  try {
    const real = symbol ? getSymbol(symbol) : null;
    let info;

    if (real) {
      info = {
        symbol: real.symbol,
        description: real.description,
        digits: real.digits,
        point: real.point,
        contract_size: real.contract_size,
        tick_size: real.tick_size,
        tick_value: real.tick_value,
        volume_min: real.volume_min,
        volume_max: real.volume_max,
        volume_step: real.volume_step,
        currency_base: real.currency_base,
        currency_profit: real.currency_profit,
        type: real.type,
        spread: real.spread,
      };
    } else {
      info = getSymbolsInfo().find((s) => s.symbol === symbol) || getSymbolsInfo()[0];
    }

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ symbolInfo: info }));
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: err.message }));
  }
}
