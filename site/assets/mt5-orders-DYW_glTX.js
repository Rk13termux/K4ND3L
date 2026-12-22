import {
    d as e,
    g as t,
    h as n,
    l as r,
    n as i,
    o as a,
    p as o,
    r as s,
    t as c,
    u as l
} from "./types-BUT_bzqT.js";
var u = `2.31`,
    d = [`open_market`, `open_pending`, `modify`, `close`, `close_partial`, `cancel_pending`],
    f = r().finite().positive().max(0xe8d4a51000);
l({
    account_id: o().uuid(),
    client_ref: o().uuid(),
    action: a(d),
    symbol: o().trim().min(1).max(80),
    side: a([`buy`, `sell`]).optional(),
    order_type: a([`market`, `limit`, `stop`]).optional(),
    volume: r().finite().positive().max(1e5).optional(),
    price: f.optional(),
    sl: f.nullable().optional(),
    tp: f.nullable().optional(),
    ticket: r().int().positive().max(2 ** 53 - 1).optional(),
    close_volume: r().finite().positive().max(1e5).optional(),
    comment: o().max(40).optional()
});
var p = o().max(20).optional(),
    m = r().finite().min(-0xe8d4a51000).max(0xe8d4a51000).optional().catch(void 0),
    h = l({
        ticket: r().int().positive().max(2 ** 53 - 1),
        profit: r().finite().min(-0xe8d4a51000).max(0xe8d4a51000),
        swap: m,
        price: r().finite().positive().max(0xe8d4a51000).optional().catch(void 0)
    }),
    g = i(n()).max(500).transform(e => e.flatMap(e => {
        let t = h.safeParse(e);
        return t.success ? [t.data] : []
    })).optional().catch(void 0),
    _ = l({
        login: o().regex(/^\d{1,20}$/),
        server: o().min(1).max(100),
        blocked: p,
        equity: m,
        balance: m,
        floating: m,
        positions: g,
        wait_ms: r().finite().min(0).max(6e5).optional().catch(void 0)
    });
l({
    order_id: o().uuid(),
    ok: s(),
    mt5_ticket: r().int().min(0).max(2 ** 53 - 1).nullish(),
    retcode: r().int().min(0).max(1e9).nullish(),
    error: o().max(500).nullish(),
    price_filled: r().finite().min(0).max(0xe8d4a51000).nullish(),
    volume_filled: r().finite().min(0).max(1e9).nullish(),
    time: r().finite().min(0).max(4102444800).nullish()
});
var v = e => typeof e == `number` && Number.isFinite(e) && e > 0 ? e : null,
    y = e(e => {
        if (!e || typeof e != `object` || Array.isArray(e)) return e;
        let t = e;
        return {
            name: typeof t.name == `string` ? t.name.trim() : t.name,
            description: typeof t.description == `string` ? t.description.slice(0, 200) : null,
            digits: t.digits,
            selected: typeof t.selected == `boolean` ? t.selected : null,
            lot_min: t.lot_min ?? t.volume_min ?? t.vol_min,
            lot_step: t.lot_step ?? t.volume_step ?? t.vol_step,
            lot_max: t.lot_max ?? t.volume_max ?? t.vol_max,
            stops_level: typeof t.stops_level == `number` ? Math.max(0, Math.round(t.stops_level)) : 0,
            contract_size: v(t.contract_size),
            tick_size: v(t.tick_size),
            tick_value: v(t.tick_value)
        }
    }, l({
        name: o().min(1).max(80),
        description: o().nullable(),
        selected: s().nullable(),
        digits: r().int().min(0).max(12),
        lot_min: r().finite().positive().max(0xe8d4a51000),
        lot_step: r().finite().positive().max(0xe8d4a51000),
        lot_max: r().finite().positive().max(0xe8d4a51000),
        stops_level: r().int().min(0).max(1e9),
        contract_size: r().nullable(),
        tick_size: r().nullable(),
        tick_value: r().nullable()
    })),
    b = r().int().min(1).max(500).nullish();
_.extend({
    symbols: i(n()).min(1).max(5e3),
    part: b,
    parts: b,
    total: r().int().min(0).max(1e6).nullish()
}).transform((e, n) => {
    let r = [],
        i = 0,
        a = null;
    if (e.symbols.forEach((e, t) => {
            let n = y.safeParse(e);
            n.success ? r.push(n.data) : (i += 1, a ??= [`symbols`, t, ...n.error.issues[0]?.path ?? []])
        }), !r.length) return n.addIssue({
        code: t.custom,
        path: a ?? [`symbols`],
        message: `no usable symbol`
    }), c;
    let o = Math.max(1, e.parts ?? 1),
        s = Math.min(o, e.part ?? 1);
    return {
        login: e.login,
        server: e.server,
        symbols: r,
        skipped: i,
        part: s,
        parts: o
    }
}), l({
    login: o().regex(/^\d{1,20}$/),
    server: o().min(1).max(100),
    quotes: i(l({
        symbol: o().trim().min(1).max(80),
        bid: f,
        ask: f,
        point_value: r().finite().positive().max(0xe8d4a51000).nullish(),
        time: r().int().positive().max(4102444800).nullish()
    }).refine(e => e.ask >= e.bid, {
        message: `ask_below_bid`
    })).min(1).max(5e3)
}), _.extend({
    symbol: o().trim().min(1).max(80),
    timeframe: o().trim().regex(/^(M|H|D|W|MN)\d{1,2}$/),
    indicator: o().trim().regex(/^[a-z0-9][a-z0-9_-]{1,39}$/),
    bars: i(l({
        time: r().int().positive().max(4102444800),
        values: i(r().finite()).min(1).max(8)
    })).min(1).max(300)
});
var x = e => e.toLowerCase().replace(/[^a-z0-9]/g, ``),
    S = {
        stpRNG: [`Step Index`, `Step Index 100`],
        frxXAUUSD: [`XAUUSD`, `Gold`],
        WT_XAUUSD: [`XAUUSD`, `Gold`],
        frxXAGUSD: [`XAGUSD`, `Silver`],
        WT_XAGUSD: [`XAGUSD`, `Silver`]
    };

function C(e, t, n = {}) {
    let r = e => t.some(t => t.name === e),
        i = e => {
            let n = t.filter(e);
            return n.length === 1 && n[0] ? n[0].name : null
        },
        a = n[e.id];
    if (a && r(a)) return a;
    if (r(e.name)) return e.name;
    let o = x(e.id.replace(/^(WT_|frx)/, ``)),
        s = x(e.name),
        c = s.replace(/index$/, ``);
    for (let e of [s, o]) {
        let t = i(t => x(t.name) === e);
        if (t) return t
    }
    for (let t of S[e.id] ?? []) {
        if (r(t)) return t;
        let e = i(e => x(e.name) === x(t));
        if (e) return e
    }
    return i(e => x(e.name).replace(/index$/, ``) === c) ?? i(e => {
        let t = x(e.description ?? ``);
        return !!t && (t === s || t.replace(/index$/, ``) === c)
    }) ?? (/^(WT_|frx)/.test(e.id) && o.length >= 6 ? i(e => {
        let t = x(e.name);
        return t.startsWith(o) && t.length <= o.length + 3
    }) : null)
}
var w = (e, t) => Math.round(e / t * 1e6) / 1e6;

function T(e, t) {
    let n = t.lot_step ?? .01,
        r = t.lot_min ?? n,
        i = t.lot_max ?? 1 / 0,
        a = Math.min(i, Math.floor(w(e, n) + 1e-9) * n),
        o = Math.round(a * 1e8) / 1e8;
    return o >= r ? o : 0
}

function E(e) {
    let t = e.lot_step ?? .01;
    for (let e = 0; e <= 8; e++)
        if (Math.abs(t * 10 ** e - Math.round(t * 10 ** e)) < 1e-9) return e;
    return 8
}
var D = (e, t) => e.toFixed(E(t));

function O(e, t) {
    let n = Number(t.web_max_lot),
        r = t.web_symbol_lots[e.name];
    return Math.min(e.lot_max ?? 1 / 0, n > 0 ? n : 1 / 0, typeof r == `number` && r > 0 ? r : 1 / 0)
}

function k(e, t = 1 / 0) {
    let n = e.lot_step ?? .01,
        r = e.lot_min ?? n,
        i = Math.floor(w(Math.min(t, e.lot_max ?? 1 / 0), n) + 1e-9) * n;
    return Number.isFinite(i) ? Math.max(Math.round(i * 1e8) / 1e8, r) : 1 / 0
}

function A(e, t, n = 1 / 0) {
    let r = t.lot_step ?? .01,
        i = t.lot_min ?? r,
        a = Number.isNaN(e) ? i : Math.round(w(e, r)) * r;
    return Math.round(Math.max(i, Math.min(k(t, n), a)) * 1e8) / 1e8
}
var j = (e, t, n, r = 1 / 0) => A(A(e, n, r) + t * (n.lot_step ?? .01), n, r);

function M(e) {
    return e.tick_size && e.tick_value ? e.tick_value / e.tick_size : e.contract_size ?? 1
}

function N(e) {
    if (e.sl == null) return null;
    let t = Math.round(Math.abs(e.entry - e.sl) * M(e.spec) * e.volume * 100) / 100;
    return {
        usd: t,
        pct: e.balance && e.balance > 0 ? Math.round(t / e.balance * 1e4) / 100 : null
    }
}

function P(e) {
    let t = Math.abs(e.entry - e.sl) * M(e.spec);
    return t > 0 && e.riskPct > 0 ? T(e.balance * e.riskPct / 100 / t, e.spec) : 0
}

function F(e) {
    let t = 10 ** -(e.spec.digits ?? 2),
        n = e.side === `buy` == (e.kind === `tp`) ? 1 : -1;
    return Math.round((e.entry + n * e.points * t) / t) * t
}

function I(e, t = Date.now()) {
    return e.some(e => e.status === `pending` && t - Date.parse(e.created_at) >= 5e3)
}
export {
    P as a, M as c, C as d, A as f, O as i, N as l, I as n, D as o, j as p, T as r, k as s, u as t, F as u
};