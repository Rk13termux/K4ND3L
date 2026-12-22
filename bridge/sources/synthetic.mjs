// bridge/sources/synthetic.mjs — Fuente sintética de datos MT5.
// Genera ticks/velas/quotes deterministas para cuándo no hay EA online.

import { randomBytes } from 'crypto';
import { db } from '../db.mjs';

// Semilla fija para reproducibilidad
let seed = 202401011200;

function advanceSeed(n = 1) {
  for (let i = 0; i < n; i++) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
  }
}

function deterministicPrice(base, digits, point, time) {
  let h = seed;
  for (let i = 0; i < String(time).length; i++) {
    h ^= String(time).charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h = h >>> 0;
  const variation = ((h & 0x7ffff) / 0x7ffff - 0.5) * point * 20;
  const baseVal = parseFloat(base.toFixed(digits));
  return parseFloat((baseVal + variation).toFixed(digits));
}

const priceState = {
  EURUSD: { base: 1.085, digits: 5, point: 0.00001 },
  GBPUSD: { base: 1.27, digits: 5, point: 0.00001 },
  XAUUSD: { base: 2650, digits: 2, point: 0.01 },
};

advanceSeed();

export function getTick(symbol) {
  const state = priceState[symbol];
  if (!state) return null;
  const price = deterministicPrice(state.base, state.digits, state.point, Date.now());
  const bid = parseFloat((price - state.point * 1.5).toFixed(state.digits));
  const ask = parseFloat((price + state.point * 1.5).toFixed(state.digits));
  return { symbol, bid: parseFloat(bid), ask: parseFloat(ask), time: Date.now() };
}

export function getCandles(symbol, timeframe, count, before) {
  const state = priceState[symbol];
  if (!state) return [];
  const ms = { m: 60000, h: 3600000, d: 86400000 }[timeframe] || 300000;
  const beforeMs = before ? Number(before) : Date.now();
  const last = Math.floor(beforeMs / ms) * ms;
  const candles = [];
  for (let i = count - 1; i >= 0; i--) {
    const t = last - i * ms;
    const price = deterministicPrice(state.base, state.digits, state.point, t);
    const open = parseFloat(price.toFixed(state.digits));
    const close = parseFloat(((price + (Math.random() - 0.5) * state.point * 2) * (1 + (Math.random() - 0.5) * 0.001)).toFixed(state.digits));
    const high = parseFloat(Math.max(open, close) + state.point * (Math.random() * 2 + 1)).toFixed(state.digits);
    const low = parseFloat(Math.min(open, close) - state.point * (Math.random() * 2 + 1)).toFixed(state.digits);
    const volume = 1 + Math.floor(Math.random() * 80);
    candles.push({ time: t, open: parseFloat(open), high: parseFloat(high), low: parseFloat(low), close: parseFloat(close), volume });
  }
  return candles;
}

export function getQuotes(symbols) {
  const result = {};
  for (const sym of symbols) {
    result[sym] = getTick(sym);
  }
  return result;
}

export function getSymbolsInfo() {
  return [
    { symbol: 'EURUSD', type: 'forex', description: 'Euro / Dólar', digits: 5 },
    { symbol: 'GBPUSD', type: 'forex', description: 'Libra / Dólar', digits: 5 },
    { symbol: 'XAUUSD', type: 'commodity', description: 'Oro / Dólar', digits: 2 },
  ];
}

export function recordHeartbeat() {
  advanceSeed();
}