var e = (e, t, n) => new Intl.NumberFormat(`de-DE`, {
    minimumFractionDigits: t,
    maximumFractionDigits: n,
    useGrouping: !0
});

function t(t, n, r = `es`, i = !1) {
    if (t == null || !Number.isFinite(t)) return `—`;
    let a = Math.max(0, Math.min(12, Math.round(n)));
    return e(r, i ? 0 : a, a).format(t)
}

function n(t, n = `es`, r = !1) {
    let i = e(n, 2, 2).format(Math.abs(t));
    return r ? `${t<0?`−`:`+`}${i}` : t < 0 ? `−${i}` : i
}
var r = (e, t, r = `es`, i = !1) => `${n(e,r,i)} ${t}`,
    i = (e, t = `es`) => `${n(e,t,!0)} %`;
export {
    t as i, r as n, i as r, n as t
};