var e = 365.2425,
    t = 6048e5,
    n = 864e5,
    r = 86400;
r * 7, r * e / 12 * 3;
var i = Symbol.for(`constructDateFrom`);

function a(e, t) {
    return typeof e == `function` ? e(t) : e && typeof e == `object` && i in e ? e[i](t) : e instanceof Date ? new e.constructor(t) : new Date(t)
}

function o(e, t) {
    return a(t || e, e)
}

function s(e, t, n) {
    let r = o(e, n?.in);
    return isNaN(t) ? a(n?.in || e, NaN) : (t && r.setDate(r.getDate() + t), r)
}

function c(e, t) {
    let n = o(e, t?.in);
    return n.setHours(0, 0, 0, 0), n
}

function l(e, t) {
    let n = o(e, t?.in);
    return n.setDate(1), n.setHours(0, 0, 0, 0), n
}
export {
    a,
    o as i,
    c as n,
    n as o,
    s as r,
    t as s,
    l as t
};