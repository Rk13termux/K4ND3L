// bridge/routes/quotes.mjs — Endpoint GET /api/quotes (WebSocket)
// Envía ticks cada 1000 ms y bars cada 60 s. Cierra al desconectar.

import { getTick } from '../sources/synthetic.mjs';
import { getCandles } from '../sources/synthetic.mjs';

let wsClients = new Set();

export function handle(ws, req) {
  wsClients.add(ws);
  console.log(`Quote WS conectados: ${wsClients.size}`);

  // Enviar bienvenida
  ws.send(JSON.stringify({ type: 'connected' }));

  // Configurar intervalos
  const tickInterval = setInterval(() => {
    try {
      const quote = getTick('EURUSD'); // Por ahora fijo EURUSD
      ws.send(JSON.stringify({ type: 'tick', ...quote }));
    } catch (e) {
      console.error('Error sending tick:', e);
    }
  }, 1000);

  const barInterval = setInterval(() => {
    try {
      const candles = getCandles('EURUSD', '5m', 1, Date.now());
      if (candles.length > 0) {
        ws.send(JSON.stringify({
          type: 'bar',
          symbol: 'EURUSD',
          timeframe: '5m',
          bar: { ...candles[0], closed: false },
        }));
      }
    } catch (e) {
      console.error('Error sending bar:', e);
    }
  }, 60000); // 60 segundos

  ws.on('close', () => {
    wsClients.delete(ws);
    console.log(`Quote WS desconectado: ${wsClients.size}`);
    clearInterval(tickInterval);
    clearInterval(barInterval);
  });

  ws.on('error', () => {
    wsClients.delete(ws);
    clearInterval(tickInterval);
    clearInterval(barInterval);
  });
}

// Función para broadcast a todos los clientes conectados
export function broadcast(data) {
  const msg = JSON.stringify(data);
  for (const ws of wsClients) {
    if (ws.readyState === ws.OPEN) {
      ws.send(msg);
    }
  }
}