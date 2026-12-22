// web/boot.ts — etapa 2 (PLAN.md): arranque de sonda, sin MT5.
// Expone window.__tc = host.getChart() y window.__emit = (n, p) => exec.emit(n, p)
// para que la consola pueda disparar comandos de ejecución y escuchar eventos.

import { Host } from '/assets/host.js';
import { makeAdapter } from './probe-adapter.js';
import { makeExec } from './probe-exec.js';

const LOG_URL = 'http://127.0.0.1:8100/log';
let seq = 0;
const log = (name, ...args) => {
    const entry = [`#${++seq} BOOT:${name}`, ...args];
    try { fetch(LOG_URL, { method: 'POST', body: JSON.stringify(entry) }).catch(() => {}); }
    catch (_) {}
};

const container = document.getElementById('chart');
if (!container) throw new Error('falta <div id="chart" en index.html');

const adapter = makeAdapter();
const exec = makeExec();

const options = {
    adapter,
    symbols: ['EURUSD', 'GBPUSD', 'XAUUSD', 'BTCUSD'],
    symbol: 'EURUSD',
    timeframe: '5m',
    historyPageSize: 300, // AGENTS.md:35 — límite real de paginación
    chartOptions: { features: { trading: true } }, // AGENTS.md:38
};

log('options', Object.keys(options), options);
log('adapterSurface', Object.keys(adapter).sort());
log('execSurface', Object.keys(exec).sort());

const host = new Host(container, options);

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
log('ready', { symbol: host.state?.symbol, timeframe: host.state?.timeframe });

// --- Driver de consola: placeOrderIntent y family ---
// Estos son manejados por el chart; desde la consola el usuario llama a
// window.__tc.placeOrderIntent(...), etc., y el chart emite events
// que el probe-exec captura y loguea.

log('boot:ready', { tc: !!window.__tc, exec: !!window.__exec });