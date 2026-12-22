import {
    n as e
} from "./ea-sync-fstOSAP0.js";
import {
    r as t
} from "./risk-capital-Cuml9ery.js";

function n(e) {
    return e >= 80 ? `danger` : e >= 50 ? `warn` : `ok`
}

function r(e) {
    return e.filter(e => !e.deleted_at && e.status !== `deleted` && (e.status === `connected` || e.status === `conectada`))
}

function i(e) {
    return r(e).sort((e, t) => Date.parse(t.last_sync ?? `1970-01-01`) - Date.parse(e.last_sync ?? `1970-01-01`))[0] ?? null
}

function a(e = new Date) {
    let t = new Date(e.getTime() - 18e6),
        n = Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate()) + 18e6;
    return {
        day: new Date(n),
        week: new Date(n - (t.getUTCDay() + 6) % 7 * 864e5),
        month: new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), 1) + 18e6)
    }
}

function o(t, n = Date.now()) {
    let i = r(t);
    if (!i.length) return {
        kind: `none`
    };
    let a = i.filter(e => e.connection_mode !== `vps`).map(t => e(t.last_sync, n)).filter(e => e.online).sort((e, t) => (e.seconds ?? 0) - (t.seconds ?? 0))[0];
    return a ? {
        kind: `online`,
        seconds: a.seconds ?? 0
    } : {
        kind: `offline`
    }
}
var s = (e, t, n) => e.reduce((e, r) => r.close_time && Date.parse(r.close_time) >= t.getTime() && Date.parse(r.close_time) <= n.getTime() ? e + Number(r.profit) : e, 0);

function c(e) {
    let r = e.now ?? new Date,
        o = i(e.accounts);
    if (!o) return null;
    let c = e.snapshots.filter(e => e.account_id === o.id).sort((e, t) => Date.parse(t.taken_at) - Date.parse(e.taken_at))[0],
        l = c?.balance ?? o.balance,
        u = c?.equity ?? null,
        d = e.trades.filter(e => e.account_id === o.id),
        f = e.positions.filter(e => e.account_id === o.id),
        p = f.reduce((e, t) => e + Number(t.profit) + Number(t.swap ?? 0), 0),
        m = c?.floating ?? (f.length ? p : u != null && l != null ? u - l : 0),
        h = a(r),
        g = t => {
            let n = s(d, t, r),
                i = (e.balanceOperations ?? []).filter(e => e.account_id === o.id && Date.parse(e.time) >= t.getTime() && Date.parse(e.time) <= r.getTime()).reduce((e, t) => e + t.amount, 0);
            if (l == null) return n + m;
            let a = l - n - i;
            return Math.round((l - a - i + m) * 1e8) / 1e8
        },
        _ = g(h.day),
        v = e.referenceCapital,
        y = v && v > 0 && e.dailyLimitPct ? t(v, e.dailyLimitPct) : null,
        b = y ? Math.max(0, -_) / y * 100 : null,
        x = new Map;
    for (let e of f) x.set(e.symbol, (x.get(e.symbol) ?? 0) + Number(e.volume));
    let S = [...x.entries()].sort((e, t) => t[1] - e[1])[0]?.[0] ?? null;
    return {
        balance: l,
        equity: u,
        currency: o.currency ?? `USD`,
        today: _,
        todayPercent: v && v > 0 ? _ / v * 100 : null,
        week: g(h.week),
        month: g(h.month),
        floating: m,
        dailyCap: y,
        dailyUsed: b,
        tone: n(b ?? 0),
        positions: {
            count: f.length,
            floating: p,
            mainSymbol: S
        }
    }
}

function l(e, t = Date.now()) {
    return e.find(e => e.status === `live`) || (e.filter(e => e.status === `scheduled` && Date.parse(e.scheduled_at) >= t).sort((e, t) => Date.parse(e.scheduled_at) - Date.parse(t.scheduled_at))[0] ?? null)
}

function u(e) {
    if (!e) return {
        key: `noAccount`,
        pct: 0
    };
    let t = Math.round(e.dailyUsed ?? 0);
    return t >= 100 ? {
        key: `capReached`,
        pct: t
    } : t >= 80 ? {
        key: `capHigh`,
        pct: t
    } : t >= 50 ? {
        key: `capHalf`,
        pct: t
    } : e.today > 0 ? {
        key: `green`,
        pct: t
    } : e.positions.count > 0 ? {
        key: `openRisk`,
        pct: t
    } : {
        key: `calm`,
        pct: t
    }
}
export {
    l as a, i, u as n, c as o, a as r, o as t
};