import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t as r
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as i
} from "./crosshair-BeTcdGyD.js";
import {
    t as a
} from "./info-CD5ZiUhJ.js";
import {
    t as o
} from "./minus-BIf9XGJa.js";
import {
    t as s
} from "./plus-BNl_c3MO.js";
import {
    t as c
} from "./utils-B6KiDbIe.js";
import {
    t as l
} from "./input-Dd2LDwMy.js";
import {
    c as u,
    d
} from "./mt5-orders-DYW_glTX.js";
import {
    n as f,
    r as p,
    t as m
} from "./popover-Dxme93em.js";
var h = r(`chevrons-left`, [
        [`path`, {
            d: `m11 17-5-5 5-5`,
            key: `13zhaf`
        }],
        [`path`, {
            d: `m18 17-5-5 5-5`,
            key: `h8a8et`
        }]
    ]),
    ee = r(`chevrons-right`, [
        [`path`, {
            d: `m6 17 5-5-5-5`,
            key: `xnjwq`
        }],
        [`path`, {
            d: `m13 17 5-5-5-5`,
            key: `17xmmf`
        }]
    ]),
    g = e => Math.round(e * 100) / 100;

function _(e, t) {
    if (!e) return null;
    let n = [];
    if (e.perTrade != null && e.perTrade > 0 && n.push(e.perTrade), e.day && e.day.cap > 0) {
        let r = t == null ? 0 : e.own[String(t)] ?? 0;
        n.push(Math.max(0, e.day.cap - Math.max(0, -(e.day.closed + e.day.floating - r))))
    }
    return n.length ? g(Math.min(...n)) : null
}

function te(e, t) {
    return !e || !t || !(t > 0) || !(e.tick_size && e.tick_value || e.contract_size) ? null : u(e) * t
}

function ne(e, t, n, r) {
    return r == null ? null : g((n - t) * (e === `sell` ? -1 : 1) * r)
}

function v(e) {
    let t = ne(e.side, e.entry, e.price, e.per);
    if (t == null || e.per == null || e.max == null) return {
        money: t,
        max: e.max,
        capPrice: null,
        over: !1
    };
    let n = 10 ** -Math.max(0, Math.min(8, e.digits)),
        r = e.max / e.per / n,
        i = e.side === `sell` ? 1 : -1,
        a = Number((e.entry + i * Math.floor(r + 1e-9) * n).toFixed(Math.max(0, Math.min(8, e.digits))));
    return {
        money: t,
        max: e.max,
        capPrice: a,
        over: -t > e.max + .005
    }
}

function y(e) {
    let t = [`${e.kind===`sl`?`SL`:`TP`} ${e.price}`];
    return e.read.money != null && t.push(`${e.money(e.read.money,!0)} ${e.currency}`), e.kind === `sl` && e.read.money != null && (e.read.over && e.read.max != null ? t.push(`${e.words.top} ${e.money(-e.read.max,!1)} ${e.currency}`) : e.read.max ?? t.push(e.words.none)), t.join(` · `)
}

function b(e) {
    if (e.sl == null || e.entry == null) return {
        sl: e.sl,
        capped: null
    };
    let t = v({
        side: e.side,
        entry: e.entry,
        price: e.sl,
        per: e.per,
        max: e.max,
        digits: e.digits
    });
    return t.over && t.capPrice != null && t.max != null ? {
        sl: t.capPrice,
        capped: {
            wanted: e.sl,
            sl: t.capPrice,
            max: t.max
        }
    } : {
        sl: e.sl,
        capped: null
    }
}
var x = e => e != null && e > 0 ? e : null;

function re(e, t) {
    let n = d(t, e.specs, e.map),
        r = e.specs.find(e => e.name === n),
        i = e.positions.filter(e => e.symbol === n && e.open_price != null).map(e => {
            let t = x(e.sl),
                n = x(e.tp);
            return {
                id: String(e.ticket),
                side: e.side === `sell` ? `sell` : `buy`,
                entryPrice: e.open_price ?? 0,
                quantity: Number(e.volume),
                ...e.current_price == null ? {} : {
                    markPrice: e.current_price
                },
                ...t == null ? {} : {
                    stopLoss: t
                },
                ...n == null ? {} : {
                    takeProfit: n
                }
            }
        }),
        a = e.pendings.filter(e => e.mt5_symbol === n).map(e => (e.sl, e.tp, {
            id: String(e.ticket),
            side: e.side === `sell` ? `sell` : `buy`,
            type: e.order_type === `stop` ? `stop` : `limit`,
            price: e.price,
            quantity: e.volume,
            draggable: !1
        }));
    return {
        mt5Symbol: n,
        spec: r ?? null,
        multiplier: r ? u(r) : 1,
        positions: i,
        orders: a
    }
}
var S = (e, t) => `${e<0?`-`:`+`}${new Intl.NumberFormat(`de-DE`,{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.abs(e))}`,
    C = e => Math.round(e.reduce((e, t) => e + Number(t.profit ?? 0) + Number(t.swap ?? 0), 0) * 100) / 100;

function w(e, t, n, r) {
    return e.filter(e => e.symbol === t && e.open_price != null).map(e => {
        let t = e.side === `sell` ? `sell` : `buy`,
            i = C([e]);
        return {
            ...e.open_time && Number.isFinite(Date.parse(e.open_time)) ? {
                openedAt: Date.parse(e.open_time)
            } : {},
            id: String(e.ticket),
            side: t,
            entry: e.open_price ?? 0,
            sl: x(e.sl),
            tp: x(e.tp),
            pnl: i,
            volume: Number(e.volume),
            price: e.current_price,
            label: `${n[t]} ${Number(e.volume)} · ${S(i,r)}`
        }
    })
}

function T(e, t) {
    return e.filter(e => e.mt5_symbol === t && e.price > 0).map(e => ({
        id: String(e.ticket),
        side: e.side === `sell` ? `sell` : `buy`,
        entry: e.price,
        sl: x(e.sl),
        tp: x(e.tp),
        pnl: 0,
        label: ``,
        volume: Number(e.volume),
        order: !0
    }))
}

function E(e, t) {
    return !!e.order || e.price == null || (e.side === `buy` ? t < e.price : t > e.price)
}

function D(e, t) {
    return e.map(e => {
        let n = t.moving[e.id],
            r = t.capped[e.id],
            i = n && n.sl !== void 0 ? x(n.sl) : e.sl,
            a = n && n.tp !== void 0 ? x(n.tp) : e.tp,
            o = n ? {
                ...n.sl !== void 0 && x(n.sl) !== e.sl ? {
                    sl: !0
                } : {},
                ...n.tp !== void 0 && x(n.tp) !== e.tp ? {
                    tp: !0
                } : {}
            } : {},
            s = t.per(e),
            c = t.max(e),
            l = !!r && i != null && Math.abs(i - r.sl) < 1e-9,
            u = i != null && t.digits != null && v({
                side: e.side,
                entry: e.entry,
                price: i,
                per: s,
                max: c,
                digits: t.digits
            }).capPrice === i,
            d = l || u;
        return {
            ...e,
            sl: i,
            tp: a,
            per: s,
            max: c,
            ...o.sl || o.tp ? {
                sending: o
            } : {},
            ...d ? {
                capped: {
                    wanted: l && r?.ghost ? r.wanted : null
                }
            } : {}
        }
    })
}

function O(e, t, n = 6) {
    let r = null,
        i = 1 / 0;
    for (let a of e) {
        let e = Math.abs(a.y - t);
        if (e > n) continue;
        let o = e + (a.kind === `entry` ? .5 : 0);
        o < i && (r = a, i = o)
    }
    return r
}

function k(e, t, n, r) {
    let i = Number(n.toFixed(Math.max(0, Math.min(8, r))));
    return !Number.isFinite(i) || i <= 0 ? null : t === `sl` ? {
        stopLoss: i
    } : t === `tp` ? {
        takeProfit: i
    } : i === e.entry ? null : e.side === `buy` == i < e.entry ? {
        stopLoss: i
    } : {
        takeProfit: i
    }
}

function A(e, t) {
    if (e.account.id !== t.account) return e;
    let n = new Map((t.positions ?? []).map(e => [Number(e.ticket), e])),
        r = e.positions.map(e => {
            let t = n.get(Number(e.ticket));
            return t && Number.isFinite(t.profit) ? {
                ...e,
                profit: t.profit,
                swap: t.swap ?? e.swap,
                current_price: t.price ?? e.current_price
            } : e
        });
    return {
        ...e,
        account: {
            ...e.account,
            balance: t.balance ?? e.account.balance,
            equity: t.equity ?? e.account.equity
        },
        positions: r
    }
}

function j(e, t) {
    if (!e || e.account !== t.account) return t;
    let n = Number(e.at),
        r = Number(t.at);
    return Number.isFinite(n) && (!Number.isFinite(r) || r < n) ? e : t
}

function M(e, t) {
    if (!e || !Number.isFinite(e.at)) return !1;
    let n = Math.max(t.last_sync ? Date.parse(t.last_sync) : 0, t.quote_saved_at ? Date.parse(t.quote_saved_at) : 0);
    return Number(e.at) * 1e3 > n
}

function N(e, t) {
    let n = new Date(t.at * 1e3).toISOString(),
        r = !1,
        i = e.map(e => t.status === `sent` ? !t.ids?.includes(e.id) || e.status !== `pending` ? e : (r = !0, {
            ...e,
            status: `sent`,
            sent_at: n
        }) : e.id !== t.id || e.status === `done` || e.status === `rejected` ? e : (r = !0, {
            ...e,
            status: t.status,
            mt5_ticket: t.mt5_ticket ?? null,
            mt5_retcode: t.retcode ?? null,
            mt5_error: t.error ?? null,
            price_filled: t.price_filled ?? null,
            volume_filled: t.volume_filled ?? null,
            latency_ms: t.latency_ms ?? null,
            sent_at: e.sent_at ?? n,
            done_at: n
        }));
    return r ? i : e
}

function P(e, t, n = Date.now()) {
    let r = e.account.last_sync ? Date.parse(e.account.last_sync) : 0,
        i = (t ?? []).filter(t => t.account === e.account.id && t.status === `done` && t.at * 1e3 > r && n - t.at * 1e3 < 9e4).sort((e, t) => e.at - t.at);
    if (!i.length) return e;
    let a = e.positions,
        o = e.pendings;
    for (let e of i) {
        let t = e.ticket ?? null,
            n = e.mt5_ticket ?? null,
            r = e.side === `sell` ? `sell` : `buy`;
        e.action === `open_market` && n && e.symbol && e.price_filled && !a.some(e => Number(e.ticket) === n) ? a = [{
            ticket: n,
            symbol: e.symbol,
            side: r,
            volume: e.volume_filled || e.volume || 0,
            open_price: e.price_filled,
            current_price: e.price_filled,
            sl: e.sl ?? null,
            tp: e.tp ?? null,
            profit: 0,
            swap: 0,
            open_time: new Date((e.filled_at ?? e.at) * 1e3).toISOString()
        }, ...a] : e.action === `close` && t ? a = a.filter(e => Number(e.ticket) !== t) : e.action === `close_partial` && t && e.close_volume ? a = a.map(n => Number(n.ticket) === t && Number(n.volume) > e.close_volume ? {
            ...n,
            volume: Math.round((Number(n.volume) - e.close_volume) * 1e8) / 1e8
        } : n) : e.action === `modify` && t ? (a = a.map(n => Number(n.ticket) === t ? {
            ...n,
            sl: e.sl ?? null,
            tp: e.tp ?? null
        } : n), o = o.map(n => n.ticket === t ? {
            ...n,
            sl: e.sl ?? null,
            tp: e.tp ?? null,
            price: e.price ?? n.price
        } : n)) : e.action === `cancel_pending` && t ? o = o.filter(e => e.ticket !== t) : e.action === `open_pending` && n && e.symbol && e.price && !o.some(e => e.ticket === n) && (o = [{
            ticket: n,
            symbol: e.chart_symbol ?? e.symbol,
            mt5_symbol: e.symbol,
            side: r,
            order_type: e.order_type ?? `limit`,
            price: e.price,
            volume: e.volume ?? 0,
            sl: e.sl ?? null,
            tp: e.tp ?? null
        }, ...o])
    }
    return {
        ...e,
        positions: a,
        pendings: o
    }
}

function F(e) {
    return e === `pending` ? 0 : e === `sent` ? 1 : e === `done` || e === `rejected` ? 2 : null
}
var I = {
        sheet: `Hoja de orden`,
        fold: `Esconder la hoja de orden`,
        unfold: `Mostrar la hoja de orden`,
        simulated: `Simulada`,
        info: `Cómo se ejecuta`,
        live: `En vivo`,
        paused: `En pausa`,
        closed: `Cerrado`,
        off: `Desactivado`,
        chartPrice: `Precio del gráfico`,
        lot: `Lote`,
        lotLess: `Bajar el lote`,
        lotMore: `Subir el lote`,
        chipMin: `mín.`,
        chipHalf: `½ máx.`,
        chipMax: `máx.`,
        lotLimits: `Mínimo {min} · máximo {max} · paso {step}`,
        lotLimitsOpen: `Mínimo {min} · paso {step}`,
        sl: `SL`,
        tp: `TP`,
        slNone: `Sin SL`,
        tpNone: `Sin TP`,
        slLabel: `Stop loss (opcional)`,
        tpLabel: `Take profit (opcional)`,
        place: `Colocar SL y TP arrastrando en el gráfico`,
        placeOff: `Quitar SL y TP del gráfico`,
        placeHint: `Arrastra las líneas SL y TP en el gráfico.`,
        risk: `Riesgo: {usd} USD · {pct} % de la cuenta`,
        riskUsd: `Riesgo: {usd} USD`,
        riskNone: `Riesgo: sin SL no queda acotado`,
        buy: `Comprar`,
        sell: `Vender`,
        more: `Más opciones`,
        mt5Info: `MetaTrader ejecuta al precio de tu bróker en el momento de la orden; el precio del gráfico es una referencia.`,
        lotInvalid: `Lote inválido: entre {min} y {max}, de a {step}.`,
        lotInvalidOpen: `Lote inválido: desde {min}, de a {step}.`
    },
    L = {
        sheet: `Order sheet`,
        fold: `Hide the order sheet`,
        unfold: `Show the order sheet`,
        simulated: `Simulated`,
        info: `How it executes`,
        live: `Live`,
        paused: `Paused`,
        closed: `Closed`,
        off: `Disabled`,
        chartPrice: `Chart price`,
        lot: `Lot`,
        lotLess: `Decrease the lot`,
        lotMore: `Increase the lot`,
        chipMin: `min`,
        chipHalf: `½ max`,
        chipMax: `max`,
        lotLimits: `Minimum {min} · maximum {max} · step {step}`,
        lotLimitsOpen: `Minimum {min} · step {step}`,
        sl: `SL`,
        tp: `TP`,
        slNone: `No SL`,
        tpNone: `No TP`,
        slLabel: `Stop loss (optional)`,
        tpLabel: `Take profit (optional)`,
        place: `Place SL and TP by dragging on the chart`,
        placeOff: `Remove SL and TP from the chart`,
        placeHint: `Drag the SL and TP lines on the chart.`,
        risk: `Risk: {usd} USD · {pct}% of the account`,
        riskUsd: `Risk: {usd} USD`,
        riskNone: `Risk: without an SL it is not capped`,
        buy: `Buy`,
        sell: `Sell`,
        more: `More options`,
        mt5Info: `MetaTrader fills at your broker’s price at the moment of the order; the chart price is a reference.`,
        lotInvalid: `Invalid lot: between {min} and {max}, in steps of {step}.`,
        lotInvalidOpen: `Invalid lot: from {min}, in steps of {step}.`
    },
    R = {
        sheet: `Boleta de ordem`,
        fold: `Esconder a boleta de ordem`,
        unfold: `Mostrar a boleta de ordem`,
        simulated: `Simulada`,
        info: `Como é executada`,
        live: `Ao vivo`,
        paused: `Em pausa`,
        closed: `Fechado`,
        off: `Desativado`,
        chartPrice: `Preço do gráfico`,
        lot: `Lote`,
        lotLess: `Diminuir o lote`,
        lotMore: `Aumentar o lote`,
        chipMin: `mín.`,
        chipHalf: `½ máx.`,
        chipMax: `máx.`,
        lotLimits: `Mínimo {min} · máximo {max} · passo {step}`,
        lotLimitsOpen: `Mínimo {min} · passo {step}`,
        sl: `SL`,
        tp: `TP`,
        slNone: `Sem SL`,
        tpNone: `Sem TP`,
        slLabel: `Stop loss (opcional)`,
        tpLabel: `Take profit (opcional)`,
        place: `Colocar SL e TP arrastando no gráfico`,
        placeOff: `Tirar SL e TP do gráfico`,
        placeHint: `Arraste as linhas SL e TP no gráfico.`,
        risk: `Risco: {usd} USD · {pct} % da conta`,
        riskUsd: `Risco: {usd} USD`,
        riskNone: `Risco: sem SL não fica limitado`,
        buy: `Comprar`,
        sell: `Vender`,
        more: `Mais opções`,
        mt5Info: `O MetaTrader executa no preço da sua corretora no momento da ordem; o preço do gráfico é uma referência.`,
        lotInvalid: `Lote inválido: entre {min} e {max}, de {step} em {step}.`,
        lotInvalidOpen: `Lote inválido: a partir de {min}, de {step} em {step}.`
    },
    z = e => e === `en` ? L : e === `pt-BR` ? R : I,
    B = (e, t) => e.replace(/\{(\w+)\}/g, (e, n) => String(t[n] ?? ``)),
    V = n();

function H({
    folded: e,
    side: t,
    label: n,
    onToggle: r,
    className: i,
    testId: a
}) {
    let o = t === `left` === e ? ee : h;
    return (0, V.jsx)(`button`, {
        type: `button`,
        className: c(`fold-btn`, i),
        "aria-label": n,
        title: n,
        "aria-expanded": !e,
        "data-testid": a,
        onClick: r,
        children: (0, V.jsx)(o, {
            "aria-hidden": `true`
        })
    })
}

function U({
    label: e,
    title: t,
    onOpen: n,
    className: r
}) {
    return (0, V.jsxs)(`aside`, {
        "aria-label": t,
        "data-testid": `order-sheet-folded`,
        className: c(`order-sheet-folded flex shrink-0 flex-col items-center gap-3 rounded-lg border border-border bg-card py-2`, r),
        children: [(0, V.jsx)(H, {
            folded: !0,
            side: `right`,
            label: e,
            onToggle: n,
            testId: `order-sheet-fold`
        }), (0, V.jsx)(`span`, {
            className: `text-[11px] font-semibold uppercase tracking-widest text-muted-foreground [writing-mode:vertical-rl]`,
            children: t
        })]
    })
}

function W({
    label: e,
    children: t
}) {
    return (0, V.jsxs)(m, {
        children: [(0, V.jsx)(p, {
            asChild: !0,
            children: (0, V.jsx)(`button`, {
                type: `button`,
                "aria-label": e,
                title: e,
                className: `grid h-7 w-7 shrink-0 place-items-center rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground`,
                children: (0, V.jsx)(a, {
                    className: `h-4 w-4`
                })
            })
        }), (0, V.jsx)(f, {
            align: `end`,
            className: `w-[min(18rem,calc(100vw-2rem))] space-y-2 text-xs leading-relaxed text-muted-foreground`,
            children: t
        })]
    })
}

function G({
    name: e,
    live: t,
    stateLabel: n,
    price: r,
    children: i
}) {
    return (0, V.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-1.5`,
        "data-testid": `order-sheet-quote`,
        children: [(0, V.jsx)(`h2`, {
            className: `min-w-0 flex-1 truncate text-sm font-semibold`,
            title: e,
            children: e
        }), (0, V.jsx)(`span`, {
            role: `img`,
            "aria-label": n,
            title: n,
            "data-state": t ? `live` : `paused`,
            className: c(`h-2 w-2 shrink-0 rounded-full`, t ? `bg-success shadow-[0_0_8px_var(--success)]` : `bg-warn`)
        }), (0, V.jsx)(`span`, {
            className: `shrink-0 font-mono text-[11px] text-muted-foreground`,
            "data-testid": `order-sheet-price`,
            children: r
        }), i]
    })
}

function K({
    t: e,
    value: t,
    onChange: n,
    onSettle: r,
    onStep: i,
    canLess: a,
    canMore: c,
    chips: u,
    picked: d,
    onChip: f,
    lotLabel: p,
    limits: m
}) {
    let h = {
        min: e.chipMin,
        half: e.chipHalf,
        max: e.chipMax
    };
    return (0, V.jsxs)(`div`, {
        className: `grid gap-1`,
        children: [(0, V.jsxs)(`div`, {
            className: `grid grid-cols-[auto_minmax(0,1fr)_auto] gap-1`,
            children: [(0, V.jsx)(`button`, {
                type: `button`,
                className: `sheet-step`,
                "aria-label": e.lotLess,
                disabled: !a,
                onClick: () => i(-1),
                children: (0, V.jsx)(o, {})
            }), (0, V.jsx)(l, {
                "aria-label": p,
                inputMode: `decimal`,
                className: `h-9 text-center font-mono`,
                value: t,
                onChange: e => n(e.target.value),
                onBlur: r,
                onKeyDown: e => {
                    e.key === `Enter` ? r() : e.key === `ArrowUp` ? (e.preventDefault(), i(1)) : e.key === `ArrowDown` && (e.preventDefault(), i(-1))
                }
            }), (0, V.jsx)(`button`, {
                type: `button`,
                className: `sheet-step`,
                "aria-label": e.lotMore,
                disabled: !c,
                onClick: () => i(1),
                children: (0, V.jsx)(s, {})
            })]
        }), u.length > 1 && (0, V.jsx)(`div`, {
            className: `flex gap-1`,
            role: `group`,
            "aria-label": e.lot,
            children: u.map(e => (0, V.jsx)(`button`, {
                type: `button`,
                "aria-pressed": d === e.lot,
                "data-testid": `lot-chip-${e.id}`,
                className: `sheet-chip`,
                onClick: () => f(e.lot),
                children: h[e.id]
            }, e.id))
        }), (0, V.jsx)(`p`, {
            className: `text-[10px] leading-tight text-muted-foreground`,
            "data-testid": `order-sheet-limits`,
            children: m
        })]
    })
}

function q({
    t: e,
    sl: t,
    tp: n,
    onSl: r,
    onTp: a,
    placing: o,
    onPlace: s,
    slLabel: c,
    tpLabel: u,
    canPlace: d = !0
}) {
    return (0, V.jsxs)(`div`, {
        className: `grid gap-1`,
        children: [(0, V.jsxs)(`div`, {
            className: `grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] gap-1`,
            children: [(0, V.jsxs)(`label`, {
                className: `relative block`,
                children: [(0, V.jsx)(`span`, {
                    className: `pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-[10px] font-semibold text-loss`,
                    children: e.sl
                }), (0, V.jsx)(l, {
                    "aria-label": c ?? e.slLabel,
                    inputMode: `decimal`,
                    placeholder: e.slNone,
                    className: `h-9 pl-7 pr-1.5 font-mono text-xs`,
                    value: t,
                    onChange: e => r(e.target.value)
                })]
            }), (0, V.jsxs)(`label`, {
                className: `relative block`,
                children: [(0, V.jsx)(`span`, {
                    className: `pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-[10px] font-semibold text-profit`,
                    children: e.tp
                }), (0, V.jsx)(l, {
                    "aria-label": u ?? e.tpLabel,
                    inputMode: `decimal`,
                    placeholder: e.tpNone,
                    className: `h-9 pl-7 pr-1.5 font-mono text-xs`,
                    value: n,
                    onChange: e => a(e.target.value)
                })]
            }), (0, V.jsx)(`button`, {
                type: `button`,
                className: `sheet-step`,
                "data-on": o ? `` : void 0,
                "aria-pressed": o,
                disabled: !d,
                "aria-label": o ? e.placeOff : e.place,
                title: o ? e.placeOff : e.place,
                "data-testid": `order-sheet-place`,
                onClick: s,
                children: (0, V.jsx)(i, {})
            })]
        }), o && (0, V.jsx)(`p`, {
            className: `text-[10px] leading-tight text-primary`,
            children: e.placeHint
        })]
    })
}

function J({
    t: e,
    risk: t,
    money: n
}) {
    return (0, V.jsx)(`p`, {
        className: c(`text-[11px] leading-tight`, t ? `text-foreground` : `text-muted-foreground`),
        "data-testid": `order-sheet-risk`,
        children: t ? t.pct == null ? B(e.riskUsd, {
            usd: n(t.usd)
        }) : B(e.risk, {
            usd: n(t.usd),
            pct: n(t.pct)
        }) : e.riskNone
    })
}

function Y({
    t: e,
    buy: t,
    sell: n,
    disabled: r,
    onBuy: i,
    onSell: a
}) {
    return (0, V.jsxs)(`div`, {
        className: `grid grid-cols-2 gap-1.5`,
        children: [(0, V.jsxs)(`button`, {
            type: `button`,
            className: `sheet-side bg-profit`,
            disabled: r,
            "data-testid": `order-buy`,
            onClick: i,
            children: [(0, V.jsx)(`span`, {
                children: e.buy
            }), t && (0, V.jsx)(`span`, {
                className: `font-mono text-[11px] font-medium opacity-95`,
                children: t
            })]
        }), (0, V.jsxs)(`button`, {
            type: `button`,
            className: `sheet-side bg-loss`,
            disabled: r,
            "data-testid": `order-sell`,
            onClick: a,
            children: [(0, V.jsx)(`span`, {
                children: e.sell
            }), n && (0, V.jsx)(`span`, {
                className: `font-mono text-[11px] font-medium opacity-95`,
                children: n
            })]
        })]
    })
}

function X({
    tone: e = `warn`,
    children: t,
    testId: n
}) {
    return (0, V.jsx)(`p`, {
        role: `alert`,
        title: t,
        "data-testid": n,
        className: c(`sheet-notice`, e === `loss` ? `border-loss text-loss` : e === `muted` ? `border-border text-muted-foreground` : `border-warn text-warn`),
        children: t
    })
}
var Z = e(t(), 1),
    Q = (e, t) => `tc-fold-${e}-${t||`anon`}`;

function ie(e, t, n) {
    try {
        return n?.getItem(Q(e, t)) === `1`
    } catch {
        return !1
    }
}

function $(e, t, n, r) {
    try {
        r?.setItem(Q(e, t), n ? `1` : `0`)
    } catch {}
}

function ae(e) {
    return (e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === `b`
}

function oe(e, t) {
    let [n, r] = (0, Z.useState)(!1), [i, a] = (0, Z.useState)(!1);
    return (0, Z.useEffect)(() => {
        t && (r(ie(e, t, window.localStorage)), a(!0))
    }, [e, t]), {
        folded: n,
        ready: i,
        set: (0, Z.useCallback)(n => {
            r(n), $(e, t, n, window.localStorage)
        }, [e, t]),
        toggle: (0, Z.useCallback)(() => r(n => ($(e, t, !n, window.localStorage), !n)), [e, t])
    }
}
export {
    y as A, T as C, M as D, w as E, te as M, v as N, S as O, j as S, N as T, re as _, q as a, O as b, J as c, X as d, B as f, E as g, A as h, U as i, _ as j, b as k, W as l, P as m, ae as n, K as o, z as p, H as r, G as s, oe as t, Y as u, k as v, F as w, D as x, C as y
};