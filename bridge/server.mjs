// bridge/server.mjs — Servidor modular Node.js http + better-sqlite3
// Levanta en 127.0.0.1:8100, CORS + endpoints de datos y ejecución.

import http from 'http';
import * as candleRoutes from './routes/candles.mjs';
import * as symbolRoutes from './routes/symbol.mjs';
import * as quotesRoutes from './routes/quotes.mjs';
import * as ordersRoutes from './routes/orders.mjs';
import * as eaPollRoutes from './routes/ea_poll.mjs';
import * as eaResultRoutes from './routes/ea_result.mjs';
import * as eaRatesRoutes from './routes/ea_rates.mjs';
import * as eaSymbolsRoutes from './routes/ea_symbols.mjs';
import * as aiRoutes from './routes/ai.mjs';
import { touchHeartbeat, storeAccount, replacePositions, replaceOrders, refreshSubscriptions, queueCommand, isOnline } from './ea-state.mjs';
import { db as sharedDb } from './db.mjs';

// La base de datos es la compartida de ./db.mjs (archivo SQLite persistente).

// Rutas GET
const getRoutes = {
  '/api/symbol': symbolRoutes.handle,
  '/api/symbols': eaSymbolsRoutes.handle,
  '/api/candles': candleRoutes.handle,
  '/api/bidask': ordersRoutes.handleBidAsk,
  '/api/account': ordersRoutes.handleGetAccount,
  '/api/positions': ordersRoutes.handleGetPositions,
  '/api/orders-get': ordersRoutes.handleGetOrders,
  '/api/ea/poll': eaPollRoutes.handle,
  '/api/ea/rates': eaRatesRoutes.handle,
  '/api/ea/symbols': eaSymbolsRoutes.handle,
  '/api/ea/commands': (req, res) => {
    const rows = sharedDb.prepare(`SELECT seq, cmd, substr(args,1,80) AS args, status, retcode, delivered, processed, volume FROM ea_commands ORDER BY seq DESC LIMIT 15`).all();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ commands: rows }));
  },
};

// Rutas POST
const postRoutes = {
  '/api/orders': ordersRoutes.handlePost,
  '/api/ea/result': eaResultRoutes.handle,
  '/api/ea/poll': eaPollRoutes.handle,
  '/api/ea/rates': eaRatesRoutes.handlePost,
  '/api/ea/symbols': eaSymbolsRoutes.handlePost,
  '/api/ea/command': (req, body) => {
    try {
      const { cmd, args } = JSON.parse(body || '{}');
      if (!cmd) return { status: 400, body: JSON.stringify({ error: 'Falta cmd' }) };
      const seq = queueCommand(cmd, args || {});
      return { status: 200, body: JSON.stringify({ ok: true, seq }) };
    } catch (err) {
      return { status: 400, body: JSON.stringify({ error: err.message }) };
    }
  },
  '/api/ai/chat': aiRoutes.handleChat,
};

// WebSocket handler
let lastSymbolsRequest = 0;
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

  // Traza de peticiones para diagnóstico (EA / chart / probes)
  console.log(new Date().toISOString(), req.method, pathname);

  // OPTIONS preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // Heartbeat: el EA envía cuenta, posiciones y órdenes
  if (pathname === '/api/ea/heartbeat') {
    if (req.method === 'POST') {
      let body = '';
      req.on('data', (chunk) => { body += chunk; });
      req.on('end', () => {
        try {
          const data = JSON.parse(body || '{}');
          touchHeartbeat();
          // Pedir el catálogo de símbolos como mucho una vez por minuto
          if (Date.now() - lastSymbolsRequest > 60000) {
            lastSymbolsRequest = Date.now();
            queueCommand('getSymbols', {});
          }
          storeAccount(data.account);
          replacePositions(data.positions);
          replaceOrders(data.orders);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: true, timestamp: Date.now(), online: true }));
        } catch (err) {
          // Aún con payload inválido, el EA está vivo
          console.log('HB parse error:', err.message, 'body:', body.slice(0, 300));
          touchHeartbeat();
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: true, timestamp: Date.now(), warning: err.message }));
        }
      });
      return;
    }
    touchHeartbeat();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, timestamp: Date.now(), online: true }));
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
      // Las rutas pueden escribir en res directamente (candles, symbol)
      // o devolver {status, body} (orders, account, ea/poll). Soportar ambas,
      // incluyendo handlers asíncronos.
      Promise.resolve()
        .then(() => handler(req, res))
        .then((result) => {
          if (res.headersSent || res.writableEnded) return;
          if (result && typeof result === 'object' && 'status' in result) {
            res.writeHead(result.status || 200, { 'Content-Type': 'application/json' });
            res.end(result.body || '');
          } else {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end('');
          }
        })
        .catch((err) => {
          if (res.headersSent) return;
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: err.message }));
        });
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
    if (pathname === '/log') {
      // Receptor de trazas de las sondas del chart (formato #n nombre args)
      let body = '';
      req.on('data', chunk => { body += chunk; });
      req.on('end', () => {
        console.log('LOG:', body);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true }));
      });
      return;
    }
    if (pathname === '/api/orders') {
      // Ler corpo
      let body = '';
      req.on('data', chunk => { body += chunk; });
      req.on('end', () => {
        let order;
        try {
          order = JSON.parse(body);
        } catch (err) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: err.message }));
          return;
        }
        Promise.resolve(ordersRoutes.handlePost(req, order))
          .then((result) => {
            res.writeHead(result.status || 200, { 'Content-Type': 'application/json' });
            res.end(result.body || JSON.stringify({ ok: true }));
          })
          .catch((err) => {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: err.message }));
          });
      });
      return;
    }
    if (pathname === '/api/ea/result') {
      Promise.resolve(eaResultRoutes.handle(req))
        .then((result) => {
          res.writeHead(result.status || 200, { 'Content-Type': 'application/json' });
          res.end(result.body || JSON.stringify({ ok: true }));
        })
        .catch((err) => {
          res.writeHead(err.status || 400, { 'Content-Type': 'application/json' });
          res.end(err.body || JSON.stringify({ error: err.message }));
        });
      return;
    }
    const handler = postRoutes[pathname];
    if (handler) {
      let body = '';
      req.on('data', chunk => { body += chunk; });
      req.on('end', () => {
        Promise.resolve(handler(req, body))
          .then((result) => {
            res.writeHead(result.status || 200, { 'Content-Type': 'application/json' });
            res.end(result.body || JSON.stringify({ ok: true }));
          })
          .catch((err) => {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: err.message }));
          });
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

// Mantiene las velas de las suscripciones activas al día (datos en vivo)
setInterval(() => {
  try { refreshSubscriptions(2000, 500); } catch (err) { console.log('refresh error:', err.message); }
}, 2000);

// Iniciar servidor
const PORT = 8100;
const HOST = '127.0.0.1';
server.listen(PORT, HOST, () => {
  console.log(`Bridge server running at http://${HOST}:${PORT}`);
});
