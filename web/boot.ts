// web/boot.ts — etapa 2 (PLAN.md): arranque de sonda, sin MT5.
// Expone window.__tc = host.getChart() y window.__emit = (n, p) => exec.emit(n, p)
// para que la consola pueda disparar comandos de ejecución y escuchar eventos.

import { Host } from '/assets/host.js';
import { makeAdapter } from './probe-adapter.js';
import { makeMt5Adapter } from './mt5-adapter.js?v=6';
import { makeExec } from './probe-exec.js';
import { makeMt5Exec } from './mt5-exec.js?v=8';
import { initPositionsPanel } from './positions-panel.js?v=4';
import { applyK4nd3lTheme } from './theme.js?v=1';
import { initAiChat } from './ai-chat.js?v=7';

const LOG_URL = 'http://127.0.0.1:8100/log';
let seq = 0;
const log = (name, ...args) => {
    const entry = [`#${++seq} BOOT:${name}`, ...args];
    try { fetch(LOG_URL, { method: 'POST', body: JSON.stringify(entry) }).catch(() => {}); }
    catch (_) {}
};

const container = document.getElementById('chart');
if (!container) throw new Error('falta <div id="chart" en index.html');

// Por defecto usa el adapter MT5 (bridge /api/*). ?src=probe mantiene la sonda.
const useProbe = new URLSearchParams(window.location.search).get('src') === 'probe';
const adapter = useProbe ? makeAdapter() : makeMt5Adapter();
const exec = useProbe ? makeExec() : makeMt5Exec();

// Restaurar el último símbolo/timeframe usado tras recargar la página
const LAST_KEY = 'tc.lastChart';
const loadLast = () => {
    try { return JSON.parse(localStorage.getItem(LAST_KEY) || 'null'); } catch (_) { return null; }
};
const last = loadLast();
const baseSymbols = ['EURUSD', 'GBPUSD', 'XAUUSD', 'BTCUSD'];

// Leer los símbolos guardados en la watchlist nativa (localStorage 'tc.watchlist').
// Si encuentra el formato antiguo (array simple), lo migra al formato del host:
// {lists:[{id,name,symbols}], active}.
const WL_KEY = 'tc.watchlist';
const readSavedSymbols = () => {
    try {
        const raw = localStorage.getItem(WL_KEY);
        if (!raw) return [];
        const data = JSON.parse(raw);
        if (Array.isArray(data)) {
            localStorage.setItem(WL_KEY, JSON.stringify({
                lists: [{ id: 'list-1', name: 'Watchlist', symbols: data }],
                active: 'list-1',
            }));
            return data;
        }
        const list = data?.lists?.find((l) => l.id === data.active) || data?.lists?.[0];
        return Array.isArray(list?.symbols) ? list.symbols : [];
    } catch (_) {
        return [];
    }
};

const startSymbol = last?.symbol || 'EURUSD';
const symbols = [...new Set([startSymbol, ...baseSymbols, ...readSavedSymbols()])];

const options = {
    adapter,
    symbols,
    symbol: startSymbol,
    timeframe: last?.timeframe || '5m',
    historyPageSize: 300, // AGENTS.md:35 — límite real de paginación
    chartOptions: { features: { trading: true } }, // AGENTS.md:38
    watchlist: { persist: true, storageKey: 'tc.watchlist' }, // watchlist nativa persistente
};

log('options', Object.keys(options), options);
log('adapterSurface', Object.keys(adapter).sort());
log('execSurface', Object.keys(exec).sort());

const host = new Host(container, options);

// Paleta K4ND3L: fondo negro, relieve morado, texto blanco.
applyK4nd3lTheme();

// Expone el chart para la consola del driver
window.__tc = host.getChart();
window.__exec = exec;

// Función de ayuda: emite eventos hacia el probe-exec
window.__emit = (n, p) => {
    if (exec && typeof exec.emit === 'function') {
        exec.emit(n, p);
    } else {
        log('__emit:no_exec', n, p);
    }
};

// Primera chart.connect() ocurre dentro del constructor; este envoltorio
// registra las siguientes (cambio de símbolo/timeframe) con su configuración,
// incluido historyPageSize.
const chart = host.getChart();
const connect = chart.connect.bind(chart);
chart.connect = (config) => {
    log('chart.connect', config);
    return connect(config);
};

// AGENTS.md:38 — la conexión de ejecución es manual.
try {
    Promise.resolve(chart.connectExecution(exec, { brackets: 'place' })).catch((error) =>
        log('connectExecution:rejected', String(error?.message ?? error)),
    );
} catch (error) {
    log('connectExecution:threw', String(error?.message ?? error));
}

// window.__host permite inspeccionar el estado en la consola del navegador.
window.__host = host;

// Persistir el gráfico actual para restaurarlo al recargar
setInterval(() => {
    const s = host.state?.symbol;
    const tf = host.state?.timeframe;
    if (!s) return;
    const cur = loadLast();
    if (!cur || cur.symbol !== s || cur.timeframe !== tf) {
        try { localStorage.setItem(LAST_KEY, JSON.stringify({ symbol: s, timeframe: tf })); } catch (_) {}
    }
}, 1000);

// Panel de posiciones: SL/TP editables y cierre directo contra MT5.
initPositionsPanel();

// Chat de análisis con IA (Omniroute + gpt-4o-mini)
try {
  initAiChat();
} catch (err) {
  log('ai:init:error', String(err?.message ?? err));
}

log('ready', { symbol: host.state?.symbol, timeframe: host.state?.timeframe });

// --- Driver de consola: placeOrderIntent y family ---
// Estos son manejados por el chart; desde la consola el usuario llama a
// window.__tc.placeOrderIntent(...), etc., y el chart emite events
// que el probe-exec captura y loguea.

log('boot:ready', { tc: !!window.__tc, exec: !!window.__exec });