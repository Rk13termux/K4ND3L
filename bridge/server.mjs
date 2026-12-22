// bridge/server.mjs — Servidor modular Node.js http + better-sqlite3
// Levanta en 127.0.0.1:8100, CORS + endpoints de datos y ejecución.

import http from 'http';
import betterSqlite3 from 'better-sqlite3';
import * as candleRoutes from './routes/candles.mjs';
import * as symbolRoutes from './routes/symbol.mjs';
import * as quotesRoutes from './routes/quotes.mjs';
import * as ordersRoutes from './routes/orders.mjs';
import * as eaPollRoutes from './routes/ea_poll.mjs';
import * as eaResultRoutes from './routes/ea_result.mjs';
import * as eaRatesRoutes from './routes/ea_rates.mjs';
import * as eaSymbolsRoutes from './routes/ea_symbols.mjs';

// Base de datos SQLite compartida
const db = new betterSqlite3(':memory:');
db.pragma('journal_mode = WAL');
db.pragma('synchronous = NORMAL');

// Tablas básicas
db.exec(`
  CREATE TABLE IF NOT EXISTS symbols (symbol TEXT PRIMARY KEY, description TEXT);
  CREATE TABLE IF NOT EXISTS candles (symbol TEXT NOT NULL, timeframe TEXT NOT NULL, time INTEGER NOT NULL, open REAL NOT NULL, high REAL NOT NULL, low REAL NOT NULL, close REAL NOT NULL, volume INTEGER NOT NULL, PRIMARY KEY (symbol, timeframe, time));
  CREATE TABLE IF NOT EXISTS orders (id INTEGER PRIMARY KEY AUTOINCREMENT, client_order_id TEXT UNIQUE, symbol TEXT, side TEXT, type TEXT, volume REAL, price REAL, status TEXT, timestamp INTEGER);
  CREATE TABLE IF NOT EXISTS account (id INTEGER PRIMARY KEY DEFAULT 1, balance REAL DEFAULT 10000, equity REAL DEFAULT 10000, free_margin REAL DEFAULT 9900, margin_level REAL DEFAULT 0, timestamp INTEGER);
`);

// Insertar símbolos seed
function insertSymbol(s) { db.exec(`INSERT OR REPLACE INTO symbols (symbol, description) VALUES ('${s}', '${s}')`); }
['EURUSD', 'GBPUSD', 'XAUUSD'].forEach(insertSymbol);

// Insertar velas de ejemplo
const bases = { EURUSD: 1.085, GBPUSD: 1.27, XAUUSD: 2650 };
const points = { EURUSD: 0.00001, GBPUSD: 0.00001, XAUUSD: 0.01 };
const tfMap = { '1m': 60000, '5m': 300000, '15m': 900000, '1h': 3600000, '4h': 14400000, '1d': 86400000 };
for (const [symbol, base] of Object.entries(bases)) {
  for (const [tf, ms] of Object.entries(tfMap)) {
    for (let i = 0; i < 10; i++) {
      const t = Date.now() - (10 - i) * ms;
      const price = base + (Math.random() - 0.5) * points[symbol] * 2;
      db.exec(`INSERT OR IGNORE INTO candles (symbol, timeframe, time, open, high, low, close, volume) VALUES ('${symbol}', '${tf}', ${t}, ${price}, ${price + points[symbol]}, ${price - points[symbol]}, ${price}, ${100 + i})`);
    }
  }
}
db.exec(`INSERT OR REPLACE INTO account (id, balance, equity, free_margin, margin_level, timestamp) VALUES (1, 10000, 10000, 9900, 0, ${Date.now()})`);

// Rutas GET
const getRoutes = {
  '/api/symbol': symbolRoutes.handle,
  '/api/candles': candleRoutes.handle,
  '/api/bidask': ordersRoutes.handleBidAsk,
  '/api/account': ordersRoutes.handleGetAccount,
  '/api/positions': ordersRoutes.handleGetPositions,
  '/api/orders-get': ordersRoutes.handleGetOrders,
};

// Rutas POST
const postRoutes = {
  '/api/orders': ordersRoutes.handlePost,
  '/api/ea/result': eaResultRoutes.handle,
  '/api/ea/poll': eaPollRoutes.handle,
  '/api/ea/rates': eaRatesRoutes.handle,
  '/api/ea/symbols': eaSymbolsRoutes.handle,
};

// WebSocket handler
function handleQuotesWS(req, res) {
  res.writeHead(101, { 'Upgrade': 'websocket' });
  res.end();
}

// Servidor HTTP
const server = http.createServer((req, res) => {
  // CORS headers - SEMPRE no início do handler
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;

  // OPTIONS preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // Heartbeat
  if (pathname === '/api/ea/heartbeat') {
    global.lastHeartbeat = Date.now();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, timestamp: global.lastHeartbeat }));
    return;
  }

  // GET routes
  if (req.method === 'GET') {
    if (pathname === '/api/quotes') {
      handleQuotesWS(req, res);
      return;
    }
    const handler = getRoutes[pathname];
    if (handler) {
      handler(req, res);
    } else if (pathname === '/api/quotes') {
      handleQuotesWS(req, res);
    } else {
      res.writeHead(404);
      res.end('Not found');
    }
    return;
  }

  // POST routes
  if (req.method === 'POST') {
    if (pathname === '/api/orders') {
      // Ler corpo
      let body = '';
      req.on('data', chunk => { body += chunk; });
      req.on('end', () => {
        try {
          const order = JSON.parse(body);
          const result = ordersRoutes.handlePost(req, order);
          res.writeHead(result.status || 200, { 'Content-Type': 'application/json' });
          res.end(result.body || JSON.stringify({ ok: true }));
        } catch (err) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: err.message }));
        }
      });
      return;
    }
    if (pathname === '/api/ea/result') {
      let body = '';
      req.on('data', chunk => { body += chunk; });
      req.on('end', () => {
        try {
          const result = eaResultRoutes.handle(req);
          res.writeHead(result.status || 200, { 'Content-Type': 'application/json' });
          res.end(result.body || JSON.stringify({ ok: true }));
        } catch (err) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: err.message }));
        }
      });
      return;
    }
    const handler = postRoutes[pathname];
    if (handler) {
      let body = '';
      req.on('data', chunk => { body += chunk; });
      req.on('end', () => {
        try {
          const result = handler(req, body);
          res.writeHead(result.status || 200, { 'Content-Type': 'application/json' });
          res.end(result.body || JSON.stringify({ ok: true }));
        } catch (err) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: err.message }));
        }
      });
      return;
    }
    res.writeHead(404);
    res.end('Not found');
    return;
  }

  // DELETE
  if (req.method === 'DELETE') {
    res.writeHead(200);
    res.end('OK');
    return;
  }

  res.writeHead(404);
  res.end('Not found');
});

// Heartbeat global
global.lastHeartbeat = 0;
setInterval(() => {
  const now = Date.now();
  if (now - global.lastHeartbeat > 15000) {
    console.log('Sem heartbeat >15s');
    global.lastHeartbeat = now;
  }
}, 5000);

// Iniciar servidor
const PORT = 8100;
const HOST = '127.0.0.1';
server.listen(PORT, HOST, () => {
  console.log(`Bridge server running at http://${HOST}:${PORT}`);
});
