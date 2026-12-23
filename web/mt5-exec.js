// web/mt5-exec.js — Execution adapter de producción: chart <-> bridge <-> MT5.
// Mismo contrato que probe-exec.js (on/off/emit + los 6 eventos de qi:
// orders, positions, error, fill, account, marginCall) pero los datos
// provienen del bridge, que los recibe del EA de MT5.

const LOG_URL = '/log';

let E_SEQ = 0;
const L = (name, ...args) => {
    const entry = [`#${++E_SEQ} EXEC:${name}`, ...args];
    try { fetch(LOG_URL, { method: 'POST', body: JSON.stringify(entry) }).catch(() => {}); }
    catch (_) {}
};

const listeners = new Map(); // event -> Set<handler>
let pollTimer = null;
let multiplier = 1;
const lastSeen = {}; // event -> JSON para detectar cambios

// Última copia conocida: los getters deben ser síncronos (el host los lee
// directamente, un Promise le haría leer campos undefined).
let lastAccount = normalizeAccount(null);
let lastPositions = [];
let lastOrders = [];

const emit = (event, data) => {
    const handlers = listeners.get(event);
    if (!handlers) return;
    for (const handler of handlers) {
        try { handler({ type: event, data, timestamp: Date.now() }); } catch (_) {}
    }
};

const emitIfChanged = (event, data) => {
    const key = JSON.stringify(data);
    if (lastSeen[event] === key) return;
    lastSeen[event] = key;
    emit(event, data);
};

async function getJson(path) {
    try {
        const resp = await fetch(path);
        if (!resp.ok) return null;
        return await resp.json();
    } catch (_) {
        return null;
    }
}

function normalizeAccount(a) {
    if (!a) {
        return {
            balance: 0, equity: 0, margin: 0, margin_free: 0, free_margin: 0,
            margin_level: 0, profit: 0, currency: 'USD', leverage: 0,
            login: 0, server: '', name: '',
        };
    }
    return {
        login: a.login ?? 0,
        server: a.server ?? '',
        name: a.name ?? '',
        currency: a.currency ?? 'USD',
        leverage: a.leverage ?? 0,
        balance: a.balance ?? 0,
        equity: a.equity ?? 0,
        margin: a.margin ?? 0,
        marginUsed: a.margin ?? 0,
        margin_used: a.margin ?? 0,
        // El panel del host lee camelCase
        freeMargin: a.free_margin ?? 0,
        marginLevel: a.margin_level ?? 0,
        unrealisedPnl: a.profit ?? 0,
        // Compatibilidad con otros consumidores
        margin_free: a.free_margin ?? 0,
        free_margin: a.free_margin ?? 0,
        margin_level: a.margin_level ?? 0,
        profit: a.profit ?? 0,
    };
}

function normalizePosition(p) {
    return {
        id: p.position_id ?? String(p.ticket ?? ''),
        ticket: p.ticket ?? Number(p.position_id) ?? 0,
        symbol: p.symbol ?? '',
        side: p.side ?? 'buy',
        quantity: p.volume ?? 0,
        closedQuantity: 0,
        volume: p.volume ?? 0,
        entryPrice: p.entry_price ?? 0,
        openPrice: p.entry_price ?? 0,
        currentPrice: p.price_current ?? 0,
        price: p.price_current ?? 0,
        markPrice: p.price_current ?? 0,
        profit: p.profit ?? 0,
        pnl: p.profit ?? 0,
        multiplier: 1,
        sl: p.sl ?? 0,
        tp: p.tp ?? 0,
        stopLoss: p.sl ? p.sl : undefined,
        takeProfit: p.tp ? p.tp : undefined,
    };
}

function normalizeOrder(o) {
    return {
        id: o.client_order_id ?? String(o.ticket ?? ''),
        clientOrderId: o.client_order_id ?? '',
        ticket: o.ticket ?? 0,
        symbol: o.symbol ?? '',
        side: o.side ?? 'buy',
        type: o.type ?? 'market',
        quantity: o.volume ?? 0,
        volume: o.volume ?? 0,
        price: o.price ?? 0,
        sl: o.sl ?? 0,
        tp: o.tp ?? 0,
        stopLoss: o.sl ? o.sl : undefined,
        takeProfit: o.tp ? o.tp : undefined,
        status: o.status ?? '',
    };
}

async function refreshAll() {
    const [account, positions, orders] = await Promise.all([
        getJson('/api/account'),
        getJson('/api/positions'),
        getJson('/api/orders-get'),
    ]);

    if (account && account.account) {
        lastAccount = normalizeAccount(account.account);
        emitIfChanged('account', lastAccount);
    }
    if (positions && Array.isArray(positions.positions)) {
        lastPositions = positions.positions.map(normalizePosition);
        emitIfChanged('positions', lastPositions);
    }
    if (orders && Array.isArray(orders.orders)) {
        lastOrders = orders.orders.map(normalizeOrder);
        emitIfChanged('orders', lastOrders);
    }
}

export function makeMt5Exec() {
    const on = (event, handler) => {
        L('on', event);
        if (!listeners.has(event)) listeners.set(event, new Set());
        listeners.get(event).add(handler);
    };

    const off = (event, handler) => {
        L('off', event);
        listeners.get(event)?.delete(handler);
    };

    const emitCommand = (event, data) => {
        L('emit', event, data);
        emit(event, data);
    };

    return {
        // --- ciclo de vida ---
        connect: (o) => {
            L('connect', o);
            if (pollTimer !== null) clearInterval(pollTimer);
            // Carga síncrona de la cuenta: así el host nunca ve una cuenta
            // vacía en el primer render (evita el TypeError de toLocaleString).
            try {
                const xhr = new XMLHttpRequest();
                xhr.open('GET', '/api/account', false);
                xhr.send();
                if (xhr.status === 200) {
                    const data = JSON.parse(xhr.responseText);
                    if (data.account) lastAccount = normalizeAccount(data.account);
                }
            } catch (_) {}
            emit('account', lastAccount);
            pollTimer = setInterval(refreshAll, 2000);
            refreshAll();
            return Promise.resolve();
        },
        disconnect: () => {
            L('disconnect');
            if (pollTimer !== null) clearInterval(pollTimer);
            pollTimer = null;
        },

        setMultiplier: (m, symbol) => {
            multiplier = typeof m === 'number' ? m : 1;
            L('setMultiplier', multiplier, symbol);
        },

        // --- órdenes y posiciones (encolan comandos para el EA) ---
        placeOrder: async (order, meta) => {
            L('placeOrder', order, meta);
            const clientOrderId = meta?.clientOrderId ?? order?.clientOrderId ??
                `tc-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
            const payload = {
                client_order_id: clientOrderId,
                symbol: order?.symbol,
                side: order?.side,
                type: order?.type ?? 'market',
                volume: order?.quantity ?? order?.volume,
                price: order?.price,
                sl: order?.stopLoss ?? order?.sl,
                tp: order?.takeProfit ?? order?.tp,
            };
            try {
                const resp = await fetch('/api/orders', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                });
                const data = await resp.json().catch(() => ({}));
                if (data && data.code) {
                    emit('error', { command: 'orderPlace', clientOrderId, message: data.message || data.code });
                }
                setTimeout(refreshAll, 600);
                return { orderId: data?.orderId ?? clientOrderId };
            } catch (err) {
                emit('error', { command: 'orderPlace', clientOrderId, message: String(err?.message ?? err) });
                return { orderId: clientOrderId };
            }
        },

        cancelOrder: async (orderId) => {
            L('cancelOrder', orderId);
            await fetch('/api/ea/command', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cmd: 'orderCancel', args: { ticket: orderId } }),
            }).catch(() => {});
        },

        modifyOrder: async (orderId, newPrice, newQuantity) => {
            L('modifyOrder', orderId, newPrice, newQuantity);
            await fetch('/api/ea/command', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cmd: 'orderModify', args: { ticket: orderId, price: newPrice, volume: newQuantity } }),
            }).catch(() => {});
        },

        modifyPosition: async (args) => {
            L('modifyPosition', args);
            // El núcleo llama con un objeto:
            //   { positionId, stopLoss } | { positionId, takeProfit } |
            //   { positionId, takeProfits: [...] } | { positionId, trailingStop }
            const a = args && typeof args === 'object' ? args : { positionId: args };
            const id = a.positionId ?? a.id ?? a.ticket;
            const cur = lastPositions.find((p) =>
                String(p.id) === String(id) || String(p.ticket) === String(id)) || {};

            // Se parte del SL/TP actuales para no borrar el que no se toca
            let sl = cur.sl ?? 0;
            let tp = cur.tp ?? 0;
            if ('stopLoss' in a) sl = a.stopLoss ?? 0;
            if ('takeProfit' in a) tp = a.takeProfit ?? 0;
            if (Array.isArray(a.takeProfits) && a.takeProfits.length > 0) {
                const last = a.takeProfits[a.takeProfits.length - 1];
                tp = last && typeof last === 'object' ? (last.price ?? last.value ?? tp) : last;
            }

            await fetch('/api/ea/command', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cmd: 'positionModify', args: { ticket: id, sl, tp } }),
            }).catch(() => {});
            setTimeout(refreshAll, 1200);
        },

        closePosition: async (arg) => {
            L('closePosition', arg);
            // Puede llegar como string, número o { positionId }
            const id = arg && typeof arg === 'object'
                ? (arg.positionId ?? arg.id ?? arg.ticket) : arg;
            await fetch('/api/ea/command', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cmd: 'closePosition', args: { ticket: id } }),
            }).catch(() => {});
            setTimeout(refreshAll, 800);
        },

        reversePosition: async (arg) => {
            L('reversePosition', arg);
            const p = (arg && typeof arg === 'object') ? arg :
                lastPositions.find((x) => String(x.id) === String(arg) || String(x.ticket) === String(arg)) || {};
            const id = p.positionId ?? p.ticket ?? p.id ?? arg;
            const symbol = p.symbol;
            const qty = p.quantity ?? p.volume ?? 0.01;
            const side = p.side === 'sell' ? 'buy' : 'sell';
            const send = (cmd, args) => fetch('/api/ea/command', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cmd, args }),
            }).catch(() => {});
            // El EA ejecuta en orden: primero cierra, luego abre al otro lado
            await send('closePosition', { ticket: id });
            if (symbol) await send('orderPlace', { symbol, side, type: 'market', volume: qty });
            setTimeout(refreshAll, 1500);
        },

        placeBracket: async (order, meta) => {
            L('placeBracket', order, meta);
        },

        // --- consultas (síncronas: el host las lee directamente) ---
        getPositions: () => {
            L('getPositions');
            return lastPositions;
        },

        getOrders: () => {
            L('getOrders');
            return lastOrders;
        },

        getAccount: () => {
            L('getAccount');
            return lastAccount;
        },

        getBidAsk: () => {
            L('getBidAsk');
            return { bid: 0, ask: 0 };
        },

        // --- eventos ---
        on,
        off,
        emit: emitCommand,
        emitRaw: (event, data) => emitCommand(event, data),
    };
}
