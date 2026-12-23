// web/probe-adapter.js — etapa 2 (PLAN.md): sonda de datos con emisión real de bar.
// Elimina subscribeBars, subscribe, listen.
// conecta con config {symbol, timeframe, historyLimit?, historyPageSize?} y emite
// `connectionChange` (connected/disconnected) al cambiar de estado y cada segundo
// una nueva vela con closed:false (actualizando la última). Cada llamado se loguea
// a POST /log con formato #n nombre argumentos.
//
// Contrato: AGENTS.md:24-35. Conecta con connect(config), desconecta con
// disconnect(), y expone on/off/emit para que el host pueda escuchar eventos
// como connectionChange, bar, error, symbolInfo, tick, etc.

const LOG_URL = 'http://127.0.0.1:8100/log';

let seq = 0;
const log = (name) => (...args) => {
    const entry = [`#${++seq} ADAPTER:${name}`, ...args];
    try { fetch(LOG_URL, { method: 'POST', body: JSON.stringify(entry) }).catch(() => {}); }
    catch (_) {}
};

// --- datos sintéticos -------------------------------------------------------

const UNIT_MS = { m: 60000, h: 3600000, d: 86400000, w: 604800000 };

function timeframeMs(timeframe) {
    const match = /^(\d+)([mhdw])$/.exec(String(timeframe));
    if (!match) return 300000; // 5m por defecto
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
    return SYMBOLS[symbol] || {
        digits: 5,
        base: 1 + (hash(String(symbol)) % 10000) / 1000,
        type: 'forex',
        label: String(symbol),
    };
}

function noise(n) {
    const x = Math.sin(n) * 10000;
    return x - Math.floor(x);
}

function priceAt(symbol, time) {
    const { base } = spec(symbol);
    const k = hash(symbol) % 1000;
    const slow = Math.sin(time / 3600000 + k) * 0.004;
    const fast = Math.sin(time / 600000 + k / 7) * 0.0015;
    const tick = (noise(time / 60000 + (k % 7)) - 0.5) * 0.001;
    return base * (1 + slow + fast + tick);
}

function roundValue(value, digits) {
    const factor = 10 ** digits;
    return Math.round(value * factor) / factor;
}

function barAt(symbol, time, timeframe = '5m') {
    const { digits } = spec(symbol);
    const open = priceAt(symbol, time);
    const close = priceAt(symbol, time + timeframeMs(timeframe));
    const spread = Math.max(open, close) * (0.0002 + 0.0004 * noise(time / 60000 + 3));
    return {
        time,
        open: roundValue(open, digits),
        high: roundValue(Math.max(open, close) + spread, digits),
        low: roundValue(Math.min(open, close) - spread, digits),
        close: roundValue(close, digits),
        volume: 1 + Math.floor(noise(time / 60000 + 11) * 80),
    };
}

// --- adapter ---------------------------------------------------------------

export function makeAdapter() {
    const listeners = new Map();      // type -> Set<handler>
    let timer = null;                  // intervalo de emisión de velas
    let active = null;                 // { symbol, timeframe, lastTime }
    let state = 'disconnected';        // 'connected' | 'disconnected'

    // Emitir un evento a todos los listeners registrados
    const emit = (type, data) => {
        const handlers = listeners.get(type);
        if (handlers) {
            for (const handler of handlers) {
                try { handler({ type, data, timestamp: Date.now() }); }
                catch (_) {}
            }
        }
    };

    // Conexión activa: emite connectionChange y empieza a emitir velas cada segundo
    const startLive = (symbol, timeframe) => {
        if (!active) {
            state = 'connected';
            emit('connectionChange', { state: 'connected', timestamp: Date.now() });
        }
        active = { symbol, timeframe, lastTime: Date.now() };
        if (timer !== null) clearInterval(timer);
        timer = setInterval(() => {
            if (!active) return;
            const now = Date.now();
            const ms = timeframeMs(active.timeframe);
            const bucket = Math.floor(now / ms) * ms;
            if (active.lastTime !== null && bucket !== active.lastTime) {
                emit('bar', { bar: barAt(active.symbol, bucket, active.timeframe), closed: true });
            }
            emit('bar', { bar: barAt(active.symbol, bucket, active.timeframe), closed: false });
            active.lastTime = bucket;
        }, 1000);
    };

    // Detener intervalo y emitir connectionChange disconnected
    const stopLive = () => {
        if (timer !== null) clearInterval(timer);
        timer = null;
        active = null;
        if (state === 'connected') {
            state = 'disconnected';
            emit('connectionChange', { state: 'disconnected', timestamp: Date.now() });
        }
    };

    // --- API del adapter ----------------------------------------------------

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
            const { digits, base, type } = spec(String(symbol));
            return {
                // Contrato TradingView / AGENTS.md:26-33
                symbol: String(symbol),
                ticker: String(symbol),
                name: String(symbol),
                description: `${type} (sonda sintética)`,
                listed_exchange: 'SYNTH',
                type,
                timezone: 'UTC',
                session: '0000-2400:1234567',
                pricescale: 10 ** digits,
                minmov: 1,
                currency_code: 'USD',
                logo_urls: {},

                // Campos que el núcleo lee directamente (ver ANALISIS.md §2, §8)
                // exchange, minTick, pricePrecision, sessions[{start,end}], timeZone,
                // symbol (sin normalizar), priceSteps, contractMultiplier, volumeUnit
                exchange: 'SYNTH',
                timeZone: 'UTC',
                sessions: [{ start: '00:00', end: '23:59' }],
                minTick: 1 / 10 ** digits,
                pricePrecision: digits,
                basePrice: base,
                priceSteps: [{ from: 0, step: 0.00001 }],
                contractMultiplier: 100000,
                volumeUnit: 0.01,
            };
        },

        searchSymbols(query, opts) {
            const limit = opts?.limit ?? 20;
            log('searchSymbols')(query, opts);
            const needle = String(query ?? '').toUpperCase();
            return Object.keys(SYMBOLS)
                .filter((entry) => entry.includes(needle))
                .slice(0, limit)
                .map(resolveSymbol);
        },

        subscribeQuotes(symbols, cb) {
            log('subscribeQuotes')(symbols, typeof cb);
            return () => {}; // no-op
        },

        // === Nuevos métodos de la Etapa 2 ===

        // on, off, emit: permite al host escuchar eventos del probe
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
            emit(type, data); // internal emit to listeners
        },

        // connect: inicia la emisión de velas cada segundo
        connect(config) {
            log('connect')(config);
            // Emitir en el siguiente tick: el chart registra su listener
            // de connectionChange justo después de llamar a connect().
            setTimeout(() => startLive(config.symbol, config.timeframe), 0);
            return Promise.resolve();
        },

        // disconnect: para la emisión y notifica estado
        disconnect() {
            log('disconnect')();
            stopLive();
        },

        // === Fin métodos Etapa 2 ===
    };
}

// Función auxiliar para barras "ending at": count barras alineadas al timeframe
// que terminan antes o en `end`. Usada por fetchHistory y fetchHistoryBefore.
function barsEndingAt(symbol, timeframe, end, count) {
    const ms = timeframeMs(timeframe);
    const last = Math.floor(end / ms) * ms;
    const bars = [];
    for (let i = Math.max(0, Math.floor(count)) - 1; i >= 0; i--) {
        bars.push(barAt(symbol, last - i * ms, timeframe));
    }
    return bars;
}

function barsBefore(symbol, timeframe, before, count) {
    const ms = timeframeMs(timeframe);
    const last = Math.floor((Number(before) - 1) / ms) * ms;
    const bars = [];
    for (let i = Math.max(0, Math.floor(count)) - 1; i >= 0; i--) {
        bars.push(barAt(symbol, last - i * ms, timeframe));
    }
    return bars;
}