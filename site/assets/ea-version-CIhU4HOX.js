function e(e, t) {
    let n = e.trim().replace(/^v/i, ``).split(`.`).map(e => Number.parseInt(e, 10) || 0),
        r = t.trim().replace(/^v/i, ``).split(`.`).map(e => Number.parseInt(e, 10) || 0);
    for (let e = 0; e < Math.max(n.length, r.length); e++) {
        let t = (n[e] ?? 0) - (r[e] ?? 0);
        if (t !== 0) return t < 0 ? -1 : 1
    }
    return 0
}

function t(t, n) {
    return !t || !n ? !1 : e(t, n) < 0
}

function n(e) {
    let t = e.filter(e => e.ea_version);
    if (!t.length) return null;
    let n = [...t].sort((e, t) => Date.parse(t.last_sync ?? ``) - Date.parse(e.last_sync ?? ``) || 0)[0];
    return {
        version: n.ea_version,
        lastSync: n.last_sync ?? null
    }
}

function r(e, t = Date.now()) {
    if (!e) return null;
    let n = Date.parse(e);
    if (Number.isNaN(n)) return null;
    let r = Math.max(0, Math.round((t - n) / 1e3));
    return {
        seconds: r,
        live: r < 20
    }
}
export {
    n,
    r,
    t
};