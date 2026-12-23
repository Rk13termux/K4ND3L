// bridge/routes/orders.mjs — Endpoints POST /api/orders y GET /api/orders
import { db } from '../db.mjs';
import { validateOrder } from '../validate.mjs';
import { checkDuplicateClientOrderId } from '../validate.mjs';
import { getTick } from '../sources/synthetic.mjs';
import { isOnline, queueCommand } from '../ea-state.mjs';

// Extraer el símbolo de la query string de la petición
function symbolFromReq(req, fallback = 'EURUSD') {
  try {
    const url = new URL(req.url, 'http://localhost');
    return url.searchParams.get('symbol') || fallback;
  } catch (_) {
    return fallback;
  }
}

// POST /api/orders
export async function handlePost(req, order) {
  // order ya viene parseado desde el server
  const validationErrors = validateOrder(order);
  if (validationErrors.length > 0) {
    // Si es DUPLICATE_CLIENT_ORDER_ID, devolver la orden existente con 200
    if (validationErrors[0].code === 'DUPLICATE_CLIENT_ORDER_ID') {
      const existing = db.prepare(`SELECT * FROM orders WHERE client_order_id = ?`).get(order.client_order_id);
      return { status: 200, body: JSON.stringify({ existing, idempotent: true }) };
    }
    return { status: 422, body: JSON.stringify({ code: validationErrors[0].code, message: validationErrors[0].message }) };
  }

  // Verificar clientOrderId duplicado
  const duplicate = await checkDuplicateClientOrderId(order.client_order_id);
  if (duplicate) {
    return { status: 200, body: JSON.stringify({ idempotent: true, order: order.client_order_id }) };
  }

  // Insertar orden en la BD
  const stmt = db.prepare(`
    INSERT INTO orders (client_order_id, symbol, side, type, volume, price, sl, tp, status, timestamp)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const timestamp = Date.now();
  const eaOnline = isOnline();
  stmt.run(
    order.client_order_id,
    order.symbol,
    order.side,
    order.type,
    order.volume,
    order.price || 0,
    order.sl || 0,
    order.tp || 0,
    eaOnline ? 'sent' : 'pending',
    timestamp
  );

  // Con MT5 conectado: encolar la orden para el EA (incluye SL/TP)
  if (eaOnline) {
    const seq = queueCommand('orderPlace', {
      clientOrderId: order.client_order_id,
      symbol: order.symbol,
      side: order.side,
      type: order.type,
      volume: order.volume,
      price: order.price || 0,
      sl: order.sl || 0,
      tp: order.tp || 0,
    });
    return {
      status: 201,
      body: JSON.stringify({ orderId: order.client_order_id, status: 'sent_to_mt5', seq }),
    };
  }

  // Sin MT5: modo demo, simular latencia de 300 ms e insertar fill sintético
  setTimeout(() => {
    const fillId = `fill_${order.client_order_id}_${Date.now()}`;
    const fillStmt = db.prepare(`
      INSERT INTO fills (fill_id, order_id, symbol, side, volume, price, timestamp)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    fillStmt.run(
      fillId,
      order.client_order_id,
      order.symbol,
      order.side,
      order.volume,
      order.price,
      timestamp + 300
    );

    // Actualizar cuenta
    updateAccount(timestamp + 300);
  }, 300);

  return { status: 201, body: JSON.stringify({ orderId: order.client_order_id, status: 'placed' }) };
}

// GET /api/orders
export async function handleGetOrders(req) {
  try {
    const sym = symbolFromReq(req);
    const stmt = db.prepare(`SELECT * FROM orders WHERE symbol = ? ORDER BY timestamp DESC LIMIT 100`);
    const orders = stmt.all(sym);
    return { status: 200, body: JSON.stringify({ orders }) };
  } catch (err) {
    return { status: 500, body: JSON.stringify({ error: err.message }) };
  }
}

// GET /api/positions[?symbol=]
export async function handleGetPositions(req) {
  try {
    const sym = symbolFromReq(req, '');
    const stmt = sym
      ? db.prepare(`SELECT * FROM positions WHERE symbol = ? ORDER BY timestamp DESC LIMIT 100`)
      : db.prepare(`SELECT * FROM positions ORDER BY timestamp DESC LIMIT 100`);
    const positions = sym ? stmt.all(sym) : stmt.all();
    return { status: 200, body: JSON.stringify({ positions }) };
  } catch (err) {
    return { status: 500, body: JSON.stringify({ error: err.message }) };
  }
}

// GET /api/account
export async function handleGetAccount(req) {
  try {
    const stmt = db.prepare(`SELECT * FROM account LIMIT 1`);
    const account = stmt.all()[0];
    return { status: 200, body: JSON.stringify({ account }) };
  } catch (err) {
    return { status: 500, body: JSON.stringify({ error: err.message }) };
  }
}

export function handleBidAsk(req) {
  try {
    const tick = getTick(symbolFromReq(req));
    return { status: 200, body: JSON.stringify({ bid: tick.bid, ask: tick.ask }) };
  } catch (err) {
    return { status: 500, body: JSON.stringify({ error: err.message }) };
  }
}

// PUT /api/orders/:id/modify
export async function handleModifyOrder(req, id, newPrice, newQuantity) {
  try {
    const stmt = db.prepare(`UPDATE orders SET price = ?, quantity = ? WHERE client_order_id = ?`);
    stmt.run(newPrice || 0, newQuantity, id);
    return { status: 200, body: JSON.stringify({ updated: true }) };
  } catch (err) {
    return { status: 500, body: JSON.stringify({ error: err.message }) };
  }
}

// DELETE /api/orders/:id/cancel
export async function handleCancelOrder(req, id) {
  try {
    const stmt = db.prepare(`UPDATE orders SET status = 'cancelled' WHERE client_order_id = ?`);
    stmt.run(id);
    return { status: 200, body: JSON.stringify({ cancelled: true }) };
  } catch (err) {
    return { status: 500, body: JSON.stringify({ error: err.message }) };
  }
}

// POST /api/positions/:id/close
export async function handleClosePosition(req, id, volume) {
  try {
    const stmt = db.prepare(`UPDATE positions SET status = 'closed', volume = ? WHERE position_id = ?`);
    stmt.run(volume || 0, id);
    // Insertar fill
    const fillStmt = db.prepare(`INSERT INTO fills (fill_id, position_id, symbol, side, volume, price, timestamp) VALUES (?, ?, ?, ?, ?, ?, ?)`);
    fillStmt.run(`close_${id}`, id, 'EURUSD', 'buy', volume || 0, 0, Date.now());
    return { status: 200, body: JSON.stringify({ closed: true }) };
  } catch (err) {
    return { status: 500, body: JSON.stringify({ error: err.message }) };
  }
}

function updateAccount(timestamp) {
  const stmt = db.prepare(`UPDATE account SET balance = balance - 10, equity = equity - 5, free_margin = free_margin - 2, margin_level = free_margin / balance * 100 WHERE id = 1`);
  stmt.run();
}