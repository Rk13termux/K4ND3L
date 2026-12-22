import {
    t as e
} from "./reseller-B6_yAT2L.js";
var t = e.length;

function n(n) {
    if (n >= 6) return null;
    let r = Math.min(Math.max(Math.floor(n) || 1, 1), t),
        i = r - 1;
    return {
        step: r,
        completed: i,
        total: t,
        percent: i / t * 100,
        label: e[r === 3 ? 3 : r - 1] ?? e[0]
    }
}
var r = [`brand`, `landing`, `invitation`, `content`, `telegram`, `signal`, `broker`, `ai`];

function i(e, t) {
    let n = r.filter(n => e[n] || n === `broker` && t === `plan_pago`).length;
    return {
        completed: n,
        total: 8,
        percent: n / 8 * 100
    }
}
export {
    i as n, n as t
};