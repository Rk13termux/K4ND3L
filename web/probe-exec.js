// web/probe-exec.js — etapa 2 (PLAN.md): emitter real de ejecución.
// Expone on/off/emit con los 6 eventos que qi espera:
//   orders, positions, error, fill, account, marginCall.
// Cada comando se loguea a POST /log con sus argumentos + meta.
// placeOrder devuelve {orderId} tras 300 ms (simulando latencia).

const LOG_URL = 'http://127.0.0.1:8100/log';

const L = (...a) => {
    const entry = [`#${++E2E_SEQ} EXEC:${a[0] ? String(a[0]) : 'unknown'}`, ...a.slice(1)];
    try { fetch(LOG_URL, { method: 'POST', body: JSON.stringify(entry) }).catch(() => {}); }
    catch (_) {}
};
let E2E_SEQ = 0;

// === Estado interno ===
const listeners = new Map(); // event -> Set<handler>
let multiplier = 1;

// === API del execution adapter ===

export function makeExec(cb) {
    // L wrapper que incluye el prefijo numérico de orden
    const log = (n) => (...a) => {
        L(`EXEC:${n}`, a);
    };

    // --- comandos ---

    const placeOrder = async (order, meta) => {
        L('placeOrder', order, meta);
        // Simular latencia de 300 ms y devolver orderId
        await new Promise(resolve => setTimeout(resolve, 300));
        const orderId = meta?.clientOrderId ?? `x${Math.floor(Math.random() * 9000) + 1000}`;
        return Promise.resolve({ orderId });
    };

    const cancelOrder = (orderId) => {
        L('cancelOrder', orderId);
    };

    const modifyOrder = (orderId, newPrice, newQuantity) => {
        L('modifyOrder', orderId, newPrice, newQuantity);
    };

    const cancelOrderById = (orderId) => {
        L('cancelOrderById', orderId);
    };

    const modifyPosition = (positionId, newPrice, newQuantity) => {
        L('modifyPosition', positionId, newPrice, newQuantity);
    };

    const closePosition = (positionId) => {
        L('closePosition', positionId);
    };

    const reversePosition = (positionData) => {
        L('reversePosition', positionData);
    };

    const placeBracket = (order, meta) => {
        L('placeBracket', order, meta);
    };

    const getPositions = () => {
        L('getPositions');
        return Promise.resolve([]);
    };

    const getOrders = () => {
        L('getOrders');
        return Promise.resolve([]);
    };

    const getAccount = () => {
        L('getAccount');
        return Promise.resolve(null);
    };

    const getBidAsk = () => {
        L('getBidAsk');
        return { bid: 1.1, ask: 1.1002 };
    };

    // === on / off / emit: empaquetado para qi ===

    const on = (event, handler) => {
        L('on', event);
        if (!listeners.has(event)) listeners.set(event, new Set());
        listeners.get(event).add(handler);
    };

    const off = (event, handler) => {
        L('off', event);
        listeners.get(event)?.delete(handler);
    };

    const emit = (event, data) => {
        L('emit', event, data);
        const handlers = listeners.get(event);
        if (handlers) {
            for (const handler of handlers) {
                try { handler({ type: event, data, timestamp: Date.now() }); }
                catch (_) {}
            }
        }
    };

    // === Método setMultiplier ===

    const setMultiplier = (m, symbol) => {
        multiplier = typeof m === 'number' ? m : 1;
        L('setMultiplier', multiplier, symbol);
    };

    // === Devolver la API completa ===

    return {
        // === Comandos de qi (AGENTS.md:41-43) ===
        connect: (o) => { L('EXEC:connect', o); return Promise.resolve(); },
        disconnect: () => { L('EXEC:disconnect'); },

        setMultiplier: setMultiplier,

        // Comandos de órdenes y posiciones
        placeOrder,
        cancelOrder,
        modifyOrder,
        modifyPosition,
        closePosition,
        reversePosition,
        placeBracket,
        getPositions,
        getOrders,
        getAccount,
        getBidAsk,

        // === on / off / emit para qi ===
        on,
        off,
        emit,

        // === Para simular eventos en la etapa 2 ===
        emitRaw: (event, data) => {
            emit(event, data);
        }
    };
}