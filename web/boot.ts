// web/boot.ts — etapa 1 (PLAN.md): arranque de sonda, sin MT5.
//
// El adapter y el execution son probes que solo registran llamadas en
// http://127.0.0.1:8100/log. Sintaxis JavaScript a propósito: Caddy sirve este
// archivo tal cual (Caddyfile: .ts → application/javascript), sin compilación.

import { Host } from '/assets/host.js';
import { makeAdapter } from './probe-adapter.js';
import { makeExec } from './probe-exec.js';

const LOG_URL = 'http://127.0.0.1:8100/log';
let seq = 0;
const log = (name, ...args) => {
    const entry = [`#${++seq} BOOT:${name}`, ...args];
    window.__probeLog ??= [];
    window.__probeLog.push(entry);
    return fetch(LOG_URL, { method: 'POST', body: JSON.stringify(entry) }).catch(() => {});
};

const container = document.getElementById('chart');
if (!container) throw new Error('falta <div id="chart"> en index.html');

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

// PLAN.md etapa 1, comprobación 4: claves observadas del objeto de opciones.
log('options', Object.keys(options), options);
log('adapterSurface', Object.keys(adapter).sort());
log('execSurface', Object.keys(exec).sort());

const host = new Host(container, options);

// La primera chart.connect() ocurre dentro del constructor; este envoltorio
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
        log('connectExecution:rejected', String(error)),
    );
} catch (error) {
    log('connectExecution:threw', String(error?.message ?? error));
}

// window.__host permite inspeccionar el estado en la consola del navegador.
window.__host = host;
log('ready', { symbol: host.state?.symbol, timeframe: host.state?.timeframe });
