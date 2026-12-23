// web/mt5-adapter.js — Adapter de producción: chart web <-> bridge /api/* <-> MT5
// Mismo contrato que probe-adapter.js (fetchHistory, fetchHistoryBefore,
// resolveSymbol, searchSymbols, subscribeQuotes, on/off/emit, connect, disconnect).
// Sin dependencias: JS plano para correr directo en el navegador.

const LOG_URL = '/log';

let seq = 0;
const log = (name) => (...args) => {
    const entry = [`#${++seq} MT5ADAPTER:${name}`, ...args];
    try { fetch(LOG_URL, { method: 'POST', body: JSON.stringify(entry) }).catch(() => {}); }
    catch (_) {}
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

import { categoryOf } from './symbol-category.js';

// --- Categorización de símbolos -------------------------------------------
// Mapea la especificación del bridge al SymbolInfo que espera el chart
function toSymbolInfo(s) {
    const digits = s.digits ?? 5;
    const point = s.point ?? (1 / 10 ** digits);
    const symbol = String(s.symbol);
    const cat = categoryOf(s);
    return {
        symbol,
        ticker: symbol,
        name: symbol,
        description: s.description || symbol,
        listed_exchange: cat.label,
        type: cat.kind,
        timezone: 'UTC',
        session: '0000-2400:1234567',
        pricescale: 10 ** digits,
        minmov: 1,
        currency_code: s.currency_profit || 'USD',
        logo_urls: {},
        logo: `/web/icons/${cat.key}.svg`,
        category: cat.key,

        // Campos internos que el núcleo lee directamente
        exchange: cat.label,
        timeZone: 'UTC',
        sessions: [{ start: '00:00', end: '23:59' }],
        minTick: point,
        pricePrecision: digits,
        basePrice: 0,
        priceSteps: [{ from: 0, step: point }],
        contractMultiplier: s.contract_size || 100000,
        volumeUnit: s.volume_step || 0.01,
    };
}

// Espera velas: el bridge devuelve [] mientras el EA las sube
async function waitCandles(symbol, timeframe, count, before, tries = 30) {
    const query = new URLSearchParams({ symbol, timeframe, count: String(count) });
    if (before) query.set('before', String(before));
    for (let i = 0; i < tries; i++) {
        try {
            const resp = await fetch(`/api/candles?${query}`);
            if (resp.ok) {
                const data = await resp.json();
                if (Array.isArray(data.candles) && data.candles.length > 0) return data.candles;
            }
        } catch (_) {}
        await sleep(400);
    }
    return [];
}

// Convierte las velas del bridge ({time ms}) al formato del chart
function toBars(candles) {
    return candles.map((c) => ({
        time: c.time > 1e12 ? c.time : c.time * 1000,
        open: c.open,
        high: c.high,
        low: c.low,
        close: c.close,
        volume: c.volume ?? 0,
    }));
}

export function makeMt5Adapter() {
    const listeners = new Map();
    let liveTimer = null;
    let active = null; // { symbol, timeframe }
    let state = 'disconnected';

    const emit = (type, data) => {
        const handlers = listeners.get(type);
        if (handlers) {
            for (const handler of handlers) {
                try { handler({ type, data, timestamp: Date.now() }); } catch (_) {}
            }
        }
    };

    const stopLive = () => {
        if (liveTimer !== null) clearInterval(liveTimer);
        liveTimer = null;
        active = null;
        if (state === 'connected') {
            state = 'disconnected';
            emit('connectionChange', { state: 'disconnected', timestamp: Date.now() });
        }
    };

    const startLive = (symbol, timeframe) => {
        active = { symbol, timeframe };
        if (state !== 'connected') {
            state = 'connected';
            emit('connectionChange', { state: 'connected', timestamp: Date.now() });
        }
        if (liveTimer !== null) clearInterval(liveTimer);
        let lastTime = 0;
        liveTimer = setInterval(async () => {
            if (!active) return;
            try {
                const resp = await fetch(`/api/candles?symbol=${encodeURIComponent(active.symbol)}&timeframe=${encodeURIComponent(active.timeframe)}&count=2`);
                if (!resp.ok) return;
                const data = await resp.json();
                const bars = toBars(data.candles || []);
                if (bars.length === 0) return;
                const last = bars[bars.length - 1];
                if (lastTime && last.time !== lastTime) {
                    // La vela anterior se cerró
                    const prev = bars[bars.length - 2] || last;
                    emit('bar', { bar: prev, closed: true });
                }
                lastTime = last.time;
                emit('bar', { bar: last, closed: false });
            } catch (_) {}
        }, 1000);
    };

    return {
        name: 'mt5',

        async fetchHistory(symbol, timeframe, count) {
            log('fetchHistory')(symbol, timeframe, count);
            const candles = await waitCandles(symbol, timeframe, count);
            return toBars(candles);
        },

        async fetchHistoryBefore(symbol, timeframe, before, count) {
            log('fetchHistoryBefore')(symbol, timeframe, before, count);
            const candles = await waitCandles(symbol, timeframe, count, before);
            return toBars(candles);
        },

        resolveSymbol(symbol) {
            log('resolveSymbol')(symbol, typeof symbol);
            const fallback = {
                symbol: String(symbol), ticker: String(symbol), name: String(symbol),
                description: String(symbol), listed_exchange: 'MT5', type: 'forex',
                timezone: 'UTC', session: '0000-2400:1234567', pricescale: 100000,
                minmov: 1, currency_code: 'USD', logo_urls: {}, exchange: 'MT5',
                timeZone: 'UTC', sessions: [{ start: '00:00', end: '23:59' }],
                minTick: 0.00001, pricePrecision: 5, basePrice: 0,
                priceSteps: [{ from: 0, step: 0.00001 }],
                contractMultiplier: 100000, volumeUnit: 0.01,
            };
            // El bridge responde al momento; usamos el fallback si falla.
            try {
                const xhr = new XMLHttpRequest();
                xhr.open('GET', `/api/symbol?symbol=${encodeURIComponent(symbol)}`, false);
                xhr.send();
                if (xhr.status === 200) {
                    const data = JSON.parse(xhr.responseText);
                    if (data.symbolInfo) return toSymbolInfo(data.symbolInfo);
                }
            } catch (_) {}
            return fallback;
        },

        searchSymbols(query, opts) {
            const limit = opts?.limit ?? 50;
            log('searchSymbols')(query, opts);
            const needle = String(query ?? '').trim().toUpperCase();
            try {
                const xhr = new XMLHttpRequest();
                xhr.open('GET', '/api/symbols', false);
                xhr.send();
                if (xhr.status === 200) {
                    const data = JSON.parse(xhr.responseText);
                    const all = data.symbols || [];
                    if (all.length > 0) {
                        if (needle === '') return all.slice(0, limit).map(toSymbolInfo);
                        // Ranking: exacto > empieza por > contiene en símbolo > contiene en descripción
                        const scored = [];
                        for (const s of all) {
                            const sym = String(s.symbol).toUpperCase();
                            const desc = String(s.description || '').toUpperCase();
                            let score = -1;
                            if (sym === needle) score = 4;
                            else if (sym.startsWith(needle)) score = 3;
                            else if (sym.includes(needle)) score = 2;
                            else if (desc.includes(needle)) score = 1;
                            if (score >= 0) scored.push({ s, score, sym });
                        }
                        scored.sort((a, b) => b.score - a.score || a.sym.length - b.sym.length || a.sym.localeCompare(b.sym));
                        return scored.slice(0, limit).map((x) => toSymbolInfo(x.s));
                    }
                }
            } catch (_) {}
            return [fallbackInfo(query)];
        },

        subscribeQuotes(symbols, cb) {
            log('subscribeQuotes')(symbols, typeof cb);
            return () => {};
        },

        on(type, handler) {
            log('on')(type);
            if (!listeners.has(type)) listeners.set(type, new Set());
            listeners.get(type).add(handler);
        },

        off(type, handler) {
            log('off')(type);
            listeners.get(type)?.delete(handler);
        },

        emit(type, data) {
            log('emit')(type, data);
            emit(type, data);
        },

        connect(config) {
            log('connect')(config);
            // Asíncrono: el chart registra su listener justo después de connect()
            setTimeout(() => startLive(config.symbol, config.timeframe), 0);
            return Promise.resolve();
        },

        disconnect() {
            log('disconnect')();
            stopLive();
        },
    };
}

function fallbackInfo(symbol) {
    return {
        symbol: String(symbol), ticker: String(symbol), name: String(symbol),
        description: String(symbol), listed_exchange: 'MT5', type: 'forex',
        timezone: 'UTC', session: '0000-2400:1234567', pricescale: 100000,
        minmov: 1, currency_code: 'USD', logo_urls: {}, exchange: 'MT5',
        timeZone: 'UTC', sessions: [{ start: '00:00', end: '23:59' }],
        minTick: 0.00001, pricePrecision: 5, basePrice: 0,
        priceSteps: [{ from: 0, step: 0.00001 }],
        contractMultiplier: 100000, volumeUnit: 0.01,
    };
}
