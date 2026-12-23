// bridge/ea-state.mjs — Estado de la conexión con el EA de MT5.
// Centraliza: detección online/offline, cola de comandos y almacenamiento
// de los datos que empuja el EA (símbolos, velas, cuenta, posiciones).

import { db } from './db.mjs';

export const EA_TIMEOUT_MS = 20000;

// --- Conexión ---------------------------------------------------------------

export function touchHeartbeat() {
  db.prepare(`INSERT INTO ea_heartbeat (id, last_seen, connected) VALUES (1, ?, 1)
              ON CONFLICT(id) DO UPDATE SET last_seen = excluded.last_seen, connected = 1`)
    .run(Date.now());
}

export function isOnline() {
  const row = db.prepare(`SELECT last_seen FROM ea_heartbeat WHERE id = 1`).get();
  return !!row && Date.now() - row.last_seen < EA_TIMEOUT_MS;
}

// --- Cuenta -----------------------------------------------------------------

export function storeAccount(account) {
  if (!account || typeof account !== 'object') return;
  db.prepare(`
    INSERT INTO account (id, login, server, name, currency, leverage, balance, equity, margin,
                         free_margin, margin_level, profit, timestamp)
    VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      login = excluded.login, server = excluded.server, name = excluded.name,
      currency = excluded.currency, leverage = excluded.leverage,
      balance = excluded.balance, equity = excluded.equity, margin = excluded.margin,
      free_margin = excluded.free_margin, margin_level = excluded.margin_level,
      profit = excluded.profit, timestamp = excluded.timestamp
  `).run(
    account.login ?? 0, account.server ?? '', account.name ?? '',
    account.currency ?? 'USD', account.leverage ?? 0,
    account.balance ?? 0, account.equity ?? 0, account.margin ?? 0,
    account.free_margin ?? 0, account.margin_level ?? 0, account.profit ?? 0,
    Date.now()
  );
}

// --- Posiciones y órdenes ---------------------------------------------------

export function replacePositions(positions) {
  if (!Array.isArray(positions)) return;
  db.prepare(`DELETE FROM positions`).run();
  const stmt = db.prepare(`INSERT OR REPLACE INTO positions
    (position_id, symbol, side, volume, entry_price, price_current, profit, sl, tp, ticket, status, timestamp)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'open', ?)`);
  for (const p of positions) {
    stmt.run(
      String(p.ticket ?? ''), p.symbol ?? '', p.type === 1 || p.side === 'sell' ? 'sell' : 'buy',
      p.volume ?? 0, p.price_open ?? p.entry_price ?? 0, p.price_current ?? 0,
      p.profit ?? 0, p.sl ?? 0, p.tp ?? 0, p.ticket ?? 0, Date.now()
    );
  }
}

export function replaceOrders(orders) {
  if (!Array.isArray(orders)) return;
  db.prepare(`DELETE FROM orders`).run();
  const stmt = db.prepare(`INSERT INTO orders
    (client_order_id, ticket, symbol, side, type, volume, price, sl, tp, status, timestamp)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  for (const o of orders) {
    stmt.run(
      String(o.ticket ?? ''), o.ticket ?? 0, o.symbol ?? '',
      o.type === 1 || o.side === 'sell' ? 'sell' : 'buy',
      o.type_string ?? o.type ?? '', o.volume_current ?? o.volume ?? 0,
      o.price_open ?? o.price ?? 0, o.sl ?? 0, o.tp ?? 0,
      o.state ?? 'pending', Date.now()
    );
  }
}

// --- Símbolos ---------------------------------------------------------------

export function storeSymbols(symbols) {
  if (!Array.isArray(symbols)) return 0;
  const stmt = db.prepare(`
    INSERT INTO symbols (symbol, description, digits, point, contract_size, tick_size, tick_value,
                         volume_min, volume_max, volume_step, currency_base, currency_profit, type,
                         spread, trade_mode)
    VALUES (@symbol, @description, @digits, @point, @contract_size, @tick_size, @tick_value,
            @volume_min, @volume_max, @volume_step, @currency_base, @currency_profit, @type,
            @spread, @trade_mode)
    ON CONFLICT(symbol) DO UPDATE SET
      description = excluded.description, digits = excluded.digits, point = excluded.point,
      contract_size = excluded.contract_size, tick_size = excluded.tick_size,
      tick_value = excluded.tick_value, volume_min = excluded.volume_min,
      volume_max = excluded.volume_max, volume_step = excluded.volume_step,
      currency_base = excluded.currency_base, currency_profit = excluded.currency_profit,
      type = excluded.type, spread = excluded.spread, trade_mode = excluded.trade_mode
  `);
  let n = 0;
  const tx = db.transaction((list) => {
    for (const s of list) {
      if (!s || !s.symbol) continue;
      stmt.run({
        symbol: String(s.symbol),
        description: s.description ?? String(s.symbol),
        digits: s.digits ?? 5,
        point: s.point ?? 0.00001,
        contract_size: s.contract_size ?? 100000,
        tick_size: s.tick_size ?? 0.00001,
        tick_value: s.tick_value ?? 1,
        volume_min: s.volume_min ?? 0.01,
        volume_max: s.volume_max ?? 100,
        volume_step: s.volume_step ?? 0.01,
        currency_base: s.currency_base ?? 'USD',
        currency_profit: s.currency_profit ?? 'USD',
        type: s.type ?? 'forex',
        spread: s.spread ?? 0,
        trade_mode: s.trade_mode ?? 4,
      });
      n++;
    }
  });
  tx(symbols);
  return n;
}

export function listSymbols() {
  return db.prepare(`SELECT * FROM symbols ORDER BY symbol`).all();
}

export function getSymbol(symbol) {
  return db.prepare(`SELECT * FROM symbols WHERE symbol = ?`).get(symbol);
}

// --- Velas ------------------------------------------------------------------

// rates del EA: [{time (segundos o ms), open, high, low, close, tick_volume}]
export function storeRates(symbol, timeframe, rates) {
  if (!Array.isArray(rates) || rates.length === 0) return 0;
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO candles (symbol, timeframe, time, open, high, low, close, volume)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  let n = 0;
  const tx = db.transaction((list) => {
    for (const r of list) {
      // MT5 usa segundos; normalizar a milisegundos
      const t = r.time > 1e12 ? r.time : r.time * 1000;
      stmt.run(symbol, timeframe, t, r.open, r.high, r.low, r.close, r.tick_volume ?? r.volume ?? 0);
      n++;
    }
  });
  tx(rates);
  return n;
}

export function getCandles(symbol, timeframe, count = 300, before = null) {
  if (before) {
    return db.prepare(`SELECT time, open, high, low, close, volume FROM candles
                       WHERE symbol = ? AND timeframe = ? AND time < ?
                       ORDER BY time DESC LIMIT ?`).all(symbol, timeframe, Number(before), count).reverse();
  }
  return db.prepare(`SELECT time, open, high, low, close, volume FROM candles
                     WHERE symbol = ? AND timeframe = ?
                     ORDER BY time DESC LIMIT ?`).all(symbol, timeframe, count).reverse();
}

export function hasCandles(symbol, timeframe) {
  const row = db.prepare(`SELECT COUNT(*) AS n FROM candles WHERE symbol = ? AND timeframe = ?`)
    .get(symbol, timeframe);
  return row.n > 0;
}

// --- Suscripciones (datos en vivo para el chart) ----------------------------

export function ensureSubscription(symbol, timeframe) {
  db.prepare(`INSERT INTO subscriptions (symbol, timeframe, last_request) VALUES (?, ?, 0)
              ON CONFLICT(symbol, timeframe) DO NOTHING`).run(symbol, timeframe);
}

// Pide al EA las velas recientes de cada suscripción (como mucho cada N ms)
export function refreshSubscriptions(minIntervalMs = 1500, count = 500) {
  if (!isOnline()) return;
  const subs = db.prepare(`SELECT * FROM subscriptions`).all();
  const now = Date.now();
  for (const s of subs) {
    if (now - (s.last_request || 0) < minIntervalMs) continue;
    queueCommand('getRates', { symbol: s.symbol, timeframe: s.timeframe, count });
    db.prepare(`UPDATE subscriptions SET last_request = ? WHERE symbol = ? AND timeframe = ?`)
      .run(now, s.symbol, s.timeframe);
  }
}

// --- Cola de comandos -------------------------------------------------------

// Encola un comando para el EA. Los getRates se deduplican si ya hay uno pendiente.
export function queueCommand(cmd, args = {}) {
  const argStr = JSON.stringify(args);
  if (cmd === 'getRates') {
    const pending = db.prepare(`SELECT seq FROM ea_commands
      WHERE cmd = 'getRates' AND args = ? AND delivered = 0 LIMIT 1`).get(argStr);
    if (pending) return pending.seq;
  }
  const info = db.prepare(`INSERT INTO ea_commands (cmd, args, status, timestamp)
                           VALUES (?, ?, 'pending', ?)`).run(cmd, argStr, Date.now());
  return info.lastInsertRowid;
}

// Entrega (y marca) los comandos pendientes al EA
export function takeCommands() {
  const rows = db.prepare(`SELECT seq, cmd, args FROM ea_commands
                           WHERE delivered = 0 ORDER BY seq LIMIT 20`).all();
  if (rows.length > 0) {
    const mark = db.prepare(`UPDATE ea_commands SET delivered = 1 WHERE seq = ?`);
    for (const r of rows) mark.run(r.seq);
  }
  return rows.map((r) => ({ seq: r.seq, cmd: r.cmd, args: JSON.parse(r.args || '{}') }));
}

export function markResult(seq, ok, retcode, ticket, price, volume) {
  db.prepare(`UPDATE ea_commands SET retcode = ?, ticket = ?, price = ?, volume = ?, processed = 1, status = ?
              WHERE seq = ?`)
    .run(retcode ?? 0, ticket ?? 0, price ?? 0, volume ?? 0,
      ok ? 'done' : 'error', seq);
}
