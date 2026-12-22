// web/probe-exec.js — sonda de ejecución (etapa 1, PLAN.md).
//
// Implementa los comandos de qi (LayoutSession-B8Eug2vV-DmjDyMGG.js:2603-2608
// y 2723+) y connect/disconnect/setMultiplier (AGENTS.md:41-43), y loguea cada
// llamada con sus argumentos en POST http://127.0.0.1:8100/log.
//
// on/off son obligatorios, no inventados: qi suscribe `orders`, `positions`,
// `error`, `fill`, `account` y `marginCall` con e.on(...) y los da de baja con
// e.off(...) (LayoutSession:2697-2707). Sin ellos, connectExecution lanza
// `e.on is not a function` antes de llegar a connect().

// Cada entrada va al bridge (canal oficial) y a window.__probeLog para poder
// leer la traza ordenada desde la consola del navegador.
const L = (...a) => {
    (window.__probeLog ??= []).push(a);
    return fetch('http://127.0.0.1:8100/log', { method: 'POST', body: JSON.stringify(a) }).catch(() => {});
};
const noop = () => {};

export function makeExec(cb) {
    const log = (n) => (...a) => { L('EXEC:' + n, a); };
    const listeners = new Map();
    return {
        connect: (o) => { L('EXEC:connect', o); return Promise.resolve(); },
        disconnect: () => L('EXEC:disconnect'),
        setMultiplier: (m, s) => L('EXEC:setMultiplier', m, s),
        placeOrder: (o, m) => { L('EXEC:placeOrder', o, m); return Promise.resolve({ orderId: 'x1' }); },
        modifyOrder: log('modifyOrder'),
        cancelOrder: log('cancelOrder'),
        modifyPosition: log('modifyPosition'),
        closePosition: log('closePosition'),
        reversePosition: log('reversePosition'),
        placeBracket: log('placeBracket'),
        getPositions: () => [],
        getOrders: () => [],
        getAccount: () => null,
        getBidAsk: () => ({ bid: 1.1, ask: 1.1002 }),

        // Suscripciones de qi (ver nota arriba).
        on: (event, handler) => {
            L('EXEC:on', event);
            if (!listeners.has(event)) listeners.set(event, new Set());
            listeners.get(event).add(handler);
        },
        off: (event, handler) => {
            L('EXEC:off', event);
            listeners.get(event)?.delete(handler);
        },
        // Permite simular eventos (orders/positions/fill/...) en la etapa 4.
        emit: (event, data) => {
            for (const handler of [...(listeners.get(event) ?? [])]) {
                handler({ type: event, data, timestamp: Date.now() });
            }
        },
    };
}
