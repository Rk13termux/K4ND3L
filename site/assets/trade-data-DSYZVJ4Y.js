function e(e) {
    return e === 0
}
var t = 1e3,
    n = 2e4;
async function r(e, r = n) {
    let i = [];
    for (let n = 0; n < r; n += t) {
        let a = Math.min(n + t, r) - 1,
            o = await e(n, a);
        if (i.push(...o), o.length < 1e3) break
    }
    return i
}
async function i(e, t = n) {
    let r = [],
        i = new Set,
        a = null;
    for (; r.length < t;) {
        let t = await e(a),
            n = 0;
        for (let e of t) i.has(e.ticket) || (i.add(e.ticket), r.push(e), n++);
        let o = t[t.length - 1]?.close_time ?? null;
        if (t.length < 1e3 || !n || !o) break;
        a = o
    }
    return r.slice(0, t)
}
export {
    e as a, i, t as n, r, n as t
};