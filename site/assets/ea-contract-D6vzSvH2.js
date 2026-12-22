import {
    m as e
} from "./locale-C6Q0WA3I.js";
import {
    l as t,
    o as n,
    p as r,
    u as i
} from "./types-BUT_bzqT.js";
i({
    login: r().regex(/^\d{1,20}$/),
    server: r().min(1).max(100),
    ea_version: r().min(1).max(20),
    balance: t().finite().min(0).max(0xe8d4a51000).optional(),
    equity: t().finite().min(-0xe8d4a51000).max(0xe8d4a51000).optional(),
    license_key: r().min(20).max(128).optional()
}).omit({
    ea_version: !0,
    balance: !0,
    equity: !0
}).extend({
    type: n([`limit_hit`, `blocked_trade`]),
    which: n([`daily`, `weekly`, `monthly`, `total`]),
    loss: t().finite().min(-0xe8d4a51000).max(0xe8d4a51000),
    limit: t().finite().min(-0xe8d4a51000).max(0xe8d4a51000),
    closed_positions: t().int().min(0).max(1e4),
    time: t().int().min(0).max(4102444800)
});

function a(e, t, n) {
    let r = [`daily`, `weekly`, `monthly`, `total`],
        i = {
            ...e,
            [t]: n
        };
    if (n === 0) return i;
    let a = r.indexOf(t);
    return r.forEach((e, t) => {
        i[e] > 0 && t < a && (i[e] = Math.min(i[e], n)), i[e] > 0 && t > a && (i[e] = Math.max(i[e], n))
    }), i
}

function o(e, t = Date.now()) {
    let n = {
            daily: Number(e.daily_loss_limit),
            weekly: Number(e.weekly_loss_limit),
            monthly: Number(e.monthly_loss_limit),
            total: Number(e.total_loss_limit),
            brake: e.ea_enabled
        },
        r = e.ea_effective_rules && typeof e.ea_effective_rules == `object` ? {
            ...n,
            ...e.ea_effective_rules
        } : n;
    return e.ea_pending_at && Date.parse(e.ea_pending_at) <= t && e.ea_pending_rules && typeof e.ea_pending_rules == `object` ? {
        ...r,
        ...e.ea_pending_rules
    } : r
}

function s(e, t = Date.now()) {
    if (!e.ea_pending_at || Date.parse(e.ea_pending_at) <= t || !e.ea_pending_rules || typeof e.ea_pending_rules != `object`) return null;
    let n = o(e, t),
        r = e.ea_pending_rules,
        i = {};
    for (let e of [`daily`, `weekly`, `monthly`]) {
        let t = r[e];
        t !== void 0 && Number(t) !== n[e] && (i[e] = Number(t))
    }
    return r.brake !== void 0 && r.brake !== n.brake && (i.brake = r.brake), Object.keys(i).length ? {
        at: e.ea_pending_at,
        current: n,
        next: i
    } : null
}

function c(t, n, r, i = Date.now()) {
    return t ? r ? i - Date.parse(r.last_seen) >= 12e5 ? e.seebd2579b330 : n && r.license_active && r.brake_enabled ? `Freno activo` : `Freno apagado` : e.s587d99b40915 : `Plan vencido`
}
export {
    s as i, c as n, o as r, a as t
};