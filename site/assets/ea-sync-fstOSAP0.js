import {
    m as e
} from "./locale-C6Q0WA3I.js";
import {
    l as t,
    n,
    o as r,
    p as i,
    r as a,
    u as o
} from "./types-BUT_bzqT.js";
var s = i().regex(/^\d{4}\.\d{2}\.\d{2} \d{2}:\d{2}:\d{2}$/),
    c = t().finite(),
    l = c.nullable().optional();
o({
    login: i().regex(/^\d{1,20}$/),
    server: i().trim().min(1).max(100),
    broker: i().max(120).optional(),
    ea_version: i().min(1).max(20),
    server_offset: t().int().min(-86400).max(86400),
    account: o({
        currency: i().max(10).optional(),
        leverage: t().int().min(0).max(1e5).optional(),
        name: i().max(120).optional(),
        demo: a().optional()
    }).optional(),
    snapshot: o({
        taken_at: s,
        balance: c,
        equity: c,
        margin: l,
        free_margin: l,
        floating: l,
        credit: l
    }).optional(),
    open_positions: n(o({
        ticket: t().int(),
        symbol: i().min(1).max(64),
        side: r([`buy`, `sell`]),
        volume: c,
        open_time: s.optional(),
        open_price: l,
        current_price: l,
        sl: l,
        tp: l,
        profit: c,
        swap: l,
        magic: t().int().nullable().optional(),
        comment: i().max(200).nullable().optional()
    })).max(1e3).optional(),
    trades: n(o({
        position_id: t().int(),
        deal_id: t().int(),
        symbol: i().min(1).max(64),
        side: r([`buy`, `sell`]),
        volume: c,
        open_time: s.optional(),
        close_time: s,
        open_price: l,
        close_price: l,
        sl: l,
        tp: l,
        profit: c,
        swap: l,
        commission: l,
        net: c,
        magic: t().int().nullable().optional(),
        comment: i().max(200).nullable().optional()
    })).max(500).optional(),
    balance_operations: n(o({
        deal_id: t().int(),
        time: s,
        amount: c,
        kind: r([`deposit`, `withdrawal`, `credit`, `other`]),
        comment: i().max(200).nullable().optional()
    })).max(500).optional(),
    more: a().optional(),
    blocked: i().max(20).optional()
});

function u(t) {
    return t === `vps` ? e.s91c5c952d389 : `Asesor`
}

function d(e, t = Date.now()) {
    if (!e) return {
        online: !1,
        seconds: null
    };
    let n = Math.max(0, Math.round((t - Date.parse(e)) / 1e3));
    return {
        online: n <= 300,
        seconds: n
    }
}
export {
    d as n, u as t
};