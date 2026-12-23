// bridge/validate.mjs — Validación de órdenes antes de encolarlas.
// Rechaza con 422 y {code, message} según el contrato AGENTS.md.

import { db } from './db.mjs';

const INVALID_SIDE = 'INVALID_SIDE';
const INVALID_TYPE = 'INVALID_TYPE';
const INVALID_VOLUME = 'INVALID_VOLUME';
const MISSING_PRICE = 'MISSING_PRICE';
const INVALID_STOPS = 'INVALID_STOPS';
const UNKNOWN_SYMBOL = 'UNKNOWN_SYMBOL';
const DUPLICATE_CLIENT_ORDER_ID = 'DUPLICATE_CLIENT_ORDER_ID';

const SYMBOLS = ['EURUSD', 'GBPUSD', 'XAUUSD'];
const VOLUME_MIN = 0.01;
const VOLUME_MAX = 100;
const VOLUME_STEP = 0.01;
const POINT = { EURUSD: 0.00001, GBPUSD: 0.00001, XAUUSD: 0.01 };

// Verificar si el símbolo existe (usando la BD compartida)
export function symbolExists(symbol) {
  return SYMBOLS.includes(symbol);
}

// Validar orden completa - usa db para chequear símbolos
export function validateOrder({ symbol, side, type, volume, price, sl, tp }) {
  const errors = [];

  // 1. Símbolo existe
  if (!symbolExists(symbol)) {
    errors.push({ code: UNKNOWN_SYMBOL, message: `Símbolo desconocido: ${symbol}` });
  }

  // 2. Lado válido
  if (side !== 'buy' && side !== 'sell') {
    errors.push({ code: INVALID_SIDE, message: `Lado inválido: ${side}. Debe ser 'buy' o 'sell'` });
  }

  // 3. Type válido
  if (type !== 'market' && type !== 'limit' && type !== 'stop') {
    errors.push({ code: INVALID_TYPE, message: `Tipo inválido: ${type}. Debe ser 'market', 'limit' o 'stop'` });
  }

  // 4. Volume válido
  if (volume === undefined || volume === null) {
    errors.push({ code: INVALID_VOLUME, message: 'Volume es obligatorio' });
  } else {
    if (volume < VOLUME_MIN || volume > VOLUME_MAX) {
      errors.push({
        code: INVALID_VOLUME,
        message: `Volume fuera de rango: ${volume}. Debe ser ≥ ${VOLUME_MIN} y ≤ ${VOLUME_MAX}`,
      });
    }
    // Comprobar múltiplo del step evitando errores de coma flotante
    const steps = volume / VOLUME_STEP;
    if (Math.abs(steps - Math.round(steps)) > 1e-9) {
      errors.push({
        code: INVALID_VOLUME,
        message: `Volume no múltiplo de ${VOLUME_STEP}: ${volume}`,
      });
    }
  }

  // 5. Limit/Stop requieren price
  if ((type === 'limit' || type === 'stop') && (!price || price === '' || price === null)) {
    errors.push({ code: MISSING_PRICE, message: `El tipo ${type} requiere price` });
  }

  // 6. Validar stops (sl/tp del mismo lado que la entrada, o distancia < 5 * point)
  if (sl !== undefined && sl !== null) {
    const minDist = 5 * POINT[symbol] || 0.00001;
    const slAbs = Math.abs((sl || 0) - (price || 0));
    if (slAbs < minDist) {
      errors.push({
        code: INVALID_STOPS,
        message: `Stop loss muy cerca de price (mínimo ${minDist})`,
      });
    }
  }
  if (tp !== undefined && tp !== null) {
    const minDist = 5 * POINT[symbol] || 0.00001;
    const tpAbs = Math.abs((tp || 0) - (price || 0));
    if (tpAbs < minDist) {
      errors.push({
        code: INVALID_STOPS,
        message: `Take profit muy cerca de price (mínimo ${minDist})`,
      });
    }
  }

  // 7. Comprobar que sl y tp no estén del mismo lado que la entrada
  if (sl !== undefined && sl !== null && tp !== undefined && tp !== null && price !== undefined) {
    const isBuy = side === 'buy';
    const slIsBuySide = isBuy ? sl > price : sl < price;
    const tpIsBuySide = isBuy ? tp > price : tp < price;
    if (slIsBuySide) {
      errors.push({
        code: INVALID_STOPS,
        message: `Stop loss del mismo lado que la entrada`,
      });
    }
    if (tpIsBuySide) {
      errors.push({
        code: INVALID_STOPS,
        message: `Take profit del mismo lado que la entrada`,
      });
    }
  }

  return errors;
}

// Validar heartbeat
export function validateHeartbeat({ account, positions, orders }) {
  const errors = [];
  if (!account) {
    errors.push({ code: 'INVALID_HEARTBEAT', message: 'account es obligatorio' });
  }
  return errors;
}

// ==========================================
// MAAPPING RETCODE MT5 - Para compatibilidad EA
// ==========================================

/**
 * Mapea los retcode de MT5 a mensajes del bridge
 * 10009 = OK, 10016 = stops cerca, 10018 = mercado cerrado, 10027 = error
 */
const MT5_RETCODE_MAP = {
  0: 'ORDER_ACCEPTED',      // Order accepted
  10009: 'ORDER_ACCEPTED',  // Order placed OK
  10016: 'STOPS_TOO_CLOSE', // Stops too close to current price
  10018: 'MARKET_CLOSED',   // Market closed
  10027: 'TRADE_DISABLED',  // Auto trading disabled or symbol wrong
  10004: 'QUOTE_REQUOTE',   // Quote change
  10013: 'TERMINAL_BUSY',   // Terminal busy
  10014: 'QUOTES_UNAVAIL',  // Quotes unavailable
};

/**
 * Convierte un retcode MT5 al formato que espera el bridge
 * @param {number} retcode - Código de retorno de MT5
 * @returns {string} - Nombre del estado
 */
function mapMt5Retcode(retcode) {
  return MT5_RETCODE_MAP[retcode] || `MT5_UNKNOWN_${retcode}`;
}

/**
 * Valida una orden según las reglas MT5
 * @param {object} order - Datos de la orden
 * @returns {object} - { ok: boolean, retcode?: number, error?: string }
 */
function validateOrderMt5(order) {
  // Verificar símbolo
  if (!order.symbol || order.symbol === '') {
    return { ok: false, retcode: 10006, error: 'SYMBOL_NOT_DEFINED' };
  }

  // Verificar volumen
  if (!order.volume || order.volume <= 0) {
    return { ok: false, retcode: 10011, error: 'INVALID_VOLUME' };
  }

  // Verificar lado
  if (!order.side || (order.side !== 'buy' && order.side !== 'sell')) {
    return { ok: false, retcode: 10005, error: 'INVALID_SIDE' };
  }

  // Verificar tipo
  if (!order.type) {
    return { ok: false, retcode: 10003, error: 'INVALID_TYPE' };
  }

  // Verificar precio para tipos que lo requieren
  if (order.type === 'limit' && (!order.price || order.price <= 0)) {
    return { ok: false, retcode: 10007, error: 'MISSING_PRICE' };
  }

  // Si todo pasa
  return { ok: true, retcode: 10009 };
}

// Verificar clientOrderId duplicado usando la BD
export async function checkDuplicateClientOrderId(clientOrderId) {
  const row = db.prepare(`SELECT client_order_id FROM orders WHERE client_order_id = ?`).get(clientOrderId);
  return row !== undefined;
}

// Exportar nuevas funciones para usar en routes
export { mapMt5Retcode, validateOrderMt5 };

// Exportar constantes originales
export { INVALID_SIDE, INVALID_TYPE, INVALID_VOLUME, MISSING_PRICE, INVALID_STOPS, UNKNOWN_SYMBOL, DUPLICATE_CLIENT_ORDER_ID };