import {
    m as e
} from "./locale-C6Q0WA3I.js";
var t = {
        favorites: `Mis favoritos`,
        "deriv-synthetic": e.s1039cdacf0c1,
        "weltrade-synthetic": e.sd987c091a8c8,
        forex: `Forex`,
        metals: `Metales`,
        crypto: `Cripto`,
        indices: e.s430413690da3,
        other: `Otros`
    },
    n = [`favorites`, `deriv-synthetic`, `weltrade-synthetic`, `forex`, `metals`, `crypto`, `indices`, `other`],
    r = [/^volatility/i, /^boom/i, /^crash/i, /^step/i, /^jump/i, /^range break/i, /^drift|^dex/i];

function i(e) {
    if (e.broker === `Weltrade`) return `weltrade-synthetic`;
    let t = e.market ?? ``;
    return t === `synthetic_index` ? `deriv-synthetic` : t === `forex` ? `forex` : t === `commodities` ? e.submarket === `metals` || /^frxX(AU|AG|PT|PD)/.test(e.id) ? `metals` : `other` : t === `cryptocurrency` ? `crypto` : t === `indices` ? `indices` : /^frxX(AU|AG|PT|PD)/.test(e.id) ? `metals` : e.id.startsWith(`frx`) ? `forex` : e.id.startsWith(`cry`) ? `crypto` : e.id.startsWith(`OTC_`) ? `indices` : t ? `other` : `deriv-synthetic`
}
var a = e => {
        let t = r.findIndex(t => t.test(e));
        return t < 0 ? 99 : t
    },
    o = e => e.normalize(`NFD`).replace(/[\u0300-\u036f]/g, ``).toLowerCase();

function s(e, r = [], s = ``) {
    let c = o(s.trim()),
        l = e => !c || o(e.name).includes(c) || o(e.id).includes(c) || o(t[i(e)]).includes(c),
        u = new Map(e.map(e => [e.id, e])),
        d = new Map;
    for (let e of u.values()) {
        if (!l(e)) continue;
        let t = i(e);
        d.set(t, [...d.get(t) ?? [], e])
    }
    let f = r.map(e => u.get(e)).filter(e => !!e && l(e));
    return f.length && d.set(`favorites`, f), n.flatMap(e => {
        let n = d.get(e);
        if (!n?.length) return [];
        let r = e === `favorites` ? n : [...n].sort((e, t) => a(e.name) - a(t.name) || e.name.localeCompare(t.name, `es`, {
            numeric: !0
        }));
        return [{
            key: e,
            label: t[e],
            tone: e === `favorites` ? `favorite` : e === `deriv-synthetic` ? `deriv` : e === `weltrade-synthetic` ? `weltrade` : `market`,
            items: r
        }]
    })
}

function c(e) {
    return e.open === !1
}
var l = [{
        key: `favorites`,
        label: e.s33b332595fe4,
        tone: `metals`
    }, {
        key: `deriv-synthetic`,
        label: `Deriv`,
        tone: `deriv`
    }, {
        key: `weltrade-synthetic`,
        label: `Weltrade`,
        tone: `weltrade`
    }, {
        key: `forex`,
        label: e.s0f0362b31947,
        tone: `forex`
    }, {
        key: `metals`,
        label: e.sa53439b27b38,
        tone: `metals`
    }, {
        key: `indices`,
        label: e.s430413690da3,
        tone: `indices`
    }, {
        key: `crypto`,
        label: e.s24c77e18ce15,
        tone: `crypto`
    }],
    u = [l[1], {
        key: `forex-metals`,
        label: e.sfd768169317f,
        tone: `forex`
    }];

function d(e, t = !1) {
    return (t ? u : l).find(t => t.key === e)?.key ?? `deriv-synthetic`
}

function f(e, t, n, r = ``) {
    return s(e.filter(e => t === `favorites` ? n.includes(e.id) : t === `forex-metals` ? e.broker === `Deriv` && [`forex`, `metals`].includes(i(e)) : i(e) === t), [], r).flatMap(e => e.items)
}

function p(e) {
    return [`Deriv`, `Weltrade`, `Forex / Metales`].map(t => ({
        label: t,
        markets: e.filter(e => /weltrade/i.test(e.broker) ? t === `Weltrade` : t === (/forex|metal|gold|oro|silver|plata/i.test(e.grupo) || e.instrumentos.some(e => /^frx/i.test(e.simbolo)) ? `Forex / Metales` : `Deriv`))
    })).filter(e => e.markets.length > 0)
}
export {
    f as a, d as i, l as n, c as o, p as r, u as t
};