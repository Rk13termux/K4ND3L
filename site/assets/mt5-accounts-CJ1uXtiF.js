var e = `tc-mt5-account`;

function t(e) {
    return e.filter(e => !e.deleted_at && e.status !== `deleted` && e.claim_state !== `rejected`)
}

function n(e) {
    let n = t(e);
    return n.find(e => e.is_primary) ?? [...n].sort((e, t) => Date.parse(t.last_sync ?? `1970-01-01`) - Date.parse(e.last_sync ?? `1970-01-01`))[0] ?? null
}

function r(e, r, i) {
    let a = t(e);
    return r && a.some(e => e.id === r) ? r : i ? `all` : n(a)?.id ?? null
}
var i = {
    deriv: `Deriv`,
    weltrade: `Weltrade`
};

function a(e) {
    let t = (e.broker_key ?? ``).toLowerCase();
    if (i[t]) return i[t];
    let n = `${e.broker??``} ${e.server}`.toLowerCase();
    return n.includes(`deriv`) ? `Deriv` : n.includes(`weltrade`) ? `Weltrade` : e.broker?.trim() || e.server
}

function o(e, t) {
    let n = e.account_type === `demo` ? t.demo : e.account_type === `fondeo` ? t.fondeo : t.real,
        r = e.alias?.trim();
    return `${r?`${r} · `:``}#${e.login} · ${a(e)} · ${n}`
}

function s(e, n) {
    return !!e.is_primary || t(n).length <= 1
}
export {
    r as a, s as i, a as n, t as o, o as r, e as t
};