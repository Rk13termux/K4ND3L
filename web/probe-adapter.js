// web/probe-adapter.js — etapa 1 (PLAN.md): sonda de datos.
//
// No implementa MT5 ni habla con el EA: responde con barras sintéticas
// deterministas y registra en POST http://127.0.0.1:8100/log cada método que
// invoca la librería, con su número de orden, su nombre y sus argumentos.
//
// Contrato: AGENTS.md:24-35. Además expone subscribeBars, subscribe y listen
// (sondeo pedido) y los métodos on/off/connect/disconnect que el núcleo exige
// a cualquier adapter crudo (dist-CAYyRfQ1.js:31336-31343, clase CA).

const LOG_URL = 'http://127.0.0.1:8100/log';

let seq = 0;
// Cada entrada va al bridge (canal oficial) y a window.__probeLog para poder
// leer la traza ordenada desde la consola del navegador.
const L = (...a) => {
    (window.__probeLog ??= []).push(a);
    return fetch(LOG_URL, { method: 'POST', body: JSON.stringify(a) }).catch(() => {});
};
// El prefijo "#n" hace legible en el bridge el orden exacto de las llamadas.
const log = (name) => (...args) => L(`#${++seq} ADAPTER:${name}`, ...args);

// --- datos sintéticos -------------------------------------------------------

const UNIT_MS = { m: 60000, h: 3600000, d: 86400000, w: 604800000 };

function timeframeMs(timeframe) {
    const match = /^(\d+)([mhdw])$/.exec(String(timeframe));
    if (!match) return 300000; // 5m si el formato no se reconoce
    return Number(match[1]) * UNIT_MS[match[2]];
}

const SYMBOLS = {
    EURUSD: { digits: 5, base: 1.085, type: 'forex', label: 'Euro / Dólar' },
    GBPUSD: { digits: 5, base: 1.27, type: 'forex', label: 'Libra / Dólar' },
    XAUUSD: { digits: 2, base: 2650, type: 'commodity', label: 'Oro / Dólar' },
    BTCUSD: { digits: 2, base: 96500, type: 'crypto', label: 'Bitcoin / Dólar' },
};

function hash(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) {
        h ^= text.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return h >>> 0;
}

function spec(symbol) {
    return (
        SYMBOLS[symbol] ?? {
            digits: 5,
            base: 1 + (hash(String(symbol)) % 10000) / 1000,
            type: 'forex',
            label: String(symbol),
        }
    );
}

// Ruido determinista en [0,1): la misma barra siempre sale igual.
function noise(n) {
    const x = Math.sin(n) * 10000;
    return x - Math.floor(x);
}

function priceAt(symbol, time) {
    const { base } = spec(symbol);
    const k = hash(symbol) % 1000;
    const slow = Math.sin(time / 3600000 + k) * 0.004;
    const fast = Math.sin(time / 600000 + k / 7) * 0.0015;
    const tick = (noise(Math.floor(time / 60000) + k) - 0.5) * 0.001;
    return base * (1 + slow + fast + tick);
}

function round(value, digits) {
    const factor = 10 ** digits;
    return Math.round(value * factor) / factor;
}

function barAt(symbol, timeframe, start) {
    const { digits } = spec(symbol);
    const ms = timeframeMs(timeframe);
    const open = priceAt(symbol, start);
    const close = priceAt(symbol, start + ms);
    const spread = Math.max(open, close) * (0.0002 + 0.0004 * noise(start / 60000 + 3));
    return {
        time: start,
        open: round(open, digits),
        high: round(Math.max(open, close) + spread, digits),
        low: round(Math.min(open, close) - spread, digits),
        close: round(close, digits),
        volume: 1 + Math.floor(noise(start / 60000 + 11) * 80),
    };
}

// `count` barras alineadas al timeframe; la última empieza en el bloque de `end`.
function barsEndingAt(symbol, timeframe, end, count) {
    const ms = timeframeMs(timeframe);
    const last = Math.floor(end / ms) * ms;
    const bars = [];
    for (let i = Math.max(0, Math.floor(count)) - 1; i >= 0; i--) {
        bars.push(barAt(symbol, timeframe, last - i * ms));
    }
    return bars;
}

// Barras estrictamente anteriores a `before` (tercer argumento = timestamp en ms).
function barsBefore(symbol, timeframe, before, count) {
    const ms = timeframeMs(timeframe);
    const last = Math.floor((Number(before) - 1) / ms) * ms;
    const bars = [];
    for (let i = Math.max(0, Math.floor(count)) - 1; i >= 0; i--) {
        bars.push(barAt(symbol, timeframe, last - i * ms));
    }
    return bars;
}

function symbolInfo(symbol) {
    const { digits, base, type, label } = spec(symbol);
    return {
        // Contrato de AGENTS.md:26-33 (formato TradingView).
        symbol,
        ticker: symbol,
        name: symbol,
        description: `${label} (sonda sintética)`,
        listed_exchange: 'SYNTH',
        type,
        timezone: 'UTC',
        session: '0000-2400:1234567',
        pricescale: 10 ** digits,
        minmov: 1,
        currency_code: 'USD',
        logo_urls: {},
        // Campos que el núcleo lee directamente sobre el objeto devuelto:
        // exchange, minTick, pricePrecision, sessions[{start,end}], timeZone,
        // symbol (ANALISIS.md §2 y §8; LayoutSession:5945-5966). No existe `digits`.
        exchange: 'SYNTH',
        timeZone: 'UTC',
        sessions: [{ start: '00:00', end: '23:59' }],
        minTick: 1 / 10 ** digits,
        pricePrecision: digits,
        basePrice: base,
    };
}

// Sonda en vivo pedida: subscribeBars / subscribe / listen loguean su nombre y
// sus argumentos y devuelven la baja del temporizador.
const live = (tag) => (symbol, timeframe, cb) => {
    log(tag)(symbol, timeframe);
    const timer = setInterval(() => {
        if (cb) {
            cb({ time: Date.now(), open: 1.1, high: 1.1002, low: 1.0998, close: 1.1, volume: 1, closed: false });
        }
    }, 1000);
    return () => clearInterval(timer);
};

// --- adapter ----------------------------------------------------------------

export function makeAdapter() {
    const listeners = new Map();
    let timer = null;
    let active = null; // { symbol, timeframe, bucket }

    const emit = (type, data) => {
        for (const handler of [...(listeners.get(type) ?? [])]) {
            handler({ type, data, timestamp: Date.now() });
        }
    };

    const stopLive = () => {
        if (timer !== null) clearInterval(timer);
        timer = null;
        active = null;
    };

    // El camino real de las velas para un adapter crudo es el evento `bar`
    // registrado con on(): la librería llama connect() y escucha con on/off
    // (dist-CAYyRfQ1.js:31336-31343, CA.subscribeBars/CA.listen).
    const startLive = (symbol, timeframe) => {
        stopLive();
        active = { symbol, timeframe, bucket: null };
        timer = setInterval(() => {
            if (!active) return;
            const ms = timeframeMs(timeframe);
            const bucket = Math.floor(Date.now() / ms) * ms;
            if (active.bucket !== null && bucket !== active.bucket) {
                emit('bar', { bar: barAt(symbol, timeframe, active.bucket), closed: true });
            }
            active.bucket = bucket;
            emit('bar', { bar: barAt(symbol, timeframe, bucket), closed: false });
        }, 1000);
    };

    return {
        name: 'probe',

        async fetchHistory(symbol, timeframe, count) {
            log('fetchHistory')(symbol, timeframe, count);
            return barsEndingAt(symbol, timeframe, Date.now(), count);
        },

        async fetchHistoryBefore(symbol, timeframe, before, count) {
            log('fetchHistoryBefore')(symbol, timeframe, before, count);
            return barsBefore(symbol, timeframe, before, count);
        },

        resolveSymbol(symbol) {
            log('resolveSymbol')(symbol, typeof symbol);
            return symbolInfo(String(symbol));
        },

        searchSymbols(query, opts) {
            // Se registra `opts` tal cual llega (no una versión reconstruida):
            // la comprobación de la etapa 1 es ver los argumentos reales.
            log('searchSymbols')(query, opts);
            const limit = opts?.limit ?? 20;
            const needle = String(query ?? '').toUpperCase();
            return Object.keys(SYMBOLS)
                .filter((entry) => entry.includes(needle))
                .slice(0, limit)
                .map(symbolInfo);
        },

        subscribeQuotes(symbols, cb) {
            log('subscribeQuotes')(symbols, typeof cb);
            return () => {}; // no-op pedido
        },

        subscribeBars: live('subscribeBars'),
        subscribe: live('subscribe'),
        listen: live('listen'),

        connect(config) {
            log('connect')(config);
            startLive(config.symbol, config.timeframe);
            return Promise.resolve();
        },

        disconnect() {
            log('disconnect')();
            stopLive();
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
    };
}
