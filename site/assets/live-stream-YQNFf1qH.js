import {
    c as e,
    m as t
} from "./locale-C6Q0WA3I.js";

function n(n, r, i) {
    if (!Number.isFinite(n) || !Number.isFinite(r)) return {
        ok: !1,
        error: t.s40a9a1bed02a
    };
    if (n < 0) return {
        ok: !1,
        error: t.s63eb8e12f2bc
    };
    if (r <= n) return {
        ok: !1,
        error: t.s6f173684688b
    };
    if (i != null && i > 0 && r > i + .01) return {
        ok: !1,
        error: t.sfc1c68e9f4dc
    };
    let a = Math.round((r - n) * 100) / 100;
    return a > 60 ? {
        ok: !1,
        error: e(t.sce394daeb3ea, {
            v0: 60
        })
    } : {
        ok: !0,
        start: n,
        end: r,
        length: a
    }
}

function r(e, t) {
    let n = e => Math.max(2, Math.floor(e / 2) * 2),
        r = n(t * 9 / 16),
        i = n(t);
    r > e && (r = n(e), i = n(e * 16 / 9));
    let a = e => Math.max(0, Math.floor(e / 2) * 2);
    return {
        w: r,
        h: i,
        x: a((e - r) / 2),
        y: a((t - i) / 2)
    }
}

function i(e) {
    let t = Math.max(0, Math.floor(e)),
        n = Math.floor(t / 3600),
        r = Math.floor(t % 3600 / 60),
        i = t % 60,
        a = String(r).padStart(n ? 2 : 1, `0`),
        o = String(i).padStart(2, `0`);
    return n ? `${n}:${a}:${o}` : `${a}:${o}`
}

function a(e, t) {
    let n = new Intl.DateTimeFormat(t, {
        day: `numeric`,
        month: `short`,
        timeZone: `America/Bogota`
    }).format(e);
    return t.startsWith(`en`) ? `Live class, ${n}` : t.startsWith(`pt`) ? `Aula ao vivo de ${n}` : `Clase en vivo del ${n}`
}
var o = `https://traders.tradecampus.app`,
    s = e => `${o}/live/${encodeURIComponent(e)}`,
    c = e => e === `public` ? `public` : `members`;
export {
    n as a, c as i, i as n, r as o, s as r, a as t
};