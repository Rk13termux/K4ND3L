function e(e, t = Date.now()) {
    if (!e) return !1;
    let n = Date.parse(e);
    return Number.isFinite(n) && n > t
}

function t(t, n = Date.now()) {
    return e(t, n) ? Math.max(1, Math.ceil((Date.parse(t) - n) / 864e5)) : 0
}

function n(e) {
    let t = e.replace(/\D/g, ``);
    return t.length >= 7 && t.length <= 15
}
export {
    n,
    t as r,
    e as t
};