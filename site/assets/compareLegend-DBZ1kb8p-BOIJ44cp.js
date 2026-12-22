import {
    _ as e
} from "./dist-CkmDLZ_z.js";
import {
    Cr as t,
    bn as n
} from "./dist-CAYyRfQ1.js";

function r(e) {
    return e.replace(/[&<>"']/g, e => ({
        "&": `&amp;`,
        "<": `&lt;`,
        ">": `&gt;`,
        '"': `&quot;`,
        "'": `&#39;`
    })[e])
}
var i = new Set([`description`, `exchange`, `type`, `logo`]);

function a(e) {
    if (typeof e != `string`) return null;
    let t = e.trim();
    return t && t.length <= 160 ? t : null
}

function o(e) {
    let t = [],
        n = new Map;
    if (!Array.isArray(e)) return {
        names: t,
        info: n
    };
    let r = new Set;
    for (let i of e) {
        let e = typeof i == `object` && !!i,
            o = a(e ? i.symbol : i);
        !o || r.has(o) || (r.add(o), t.push(o), e && n.set(o, s(i, o)))
    }
    return {
        names: t,
        info: n
    }
}

function s(e, t) {
    return {
        ...Object.fromEntries(Object.entries(e).filter(([e, t]) => e !== `__proto__` && (!i.has(e) || typeof t == `string` && t.trim() !== ``))),
        symbol: t
    }
}

function c(e) {
    return Array.isArray(e) ? e.filter(e => typeof e == `object` && !!e && typeof e.symbol == `string` && e.symbol !== ``).map(e => s(e, e.symbol)) : []
}

function l(e, t) {
    if (!t) return e;
    if (!e) return t;
    let n = Object.entries(t).filter(([, e]) => e != null);
    return Object.fromEntries([...Object.entries(e), ...n])
}

function u(e) {
    let t = e.lastIndexOf(`:`);
    return t <= 0 || t === e.length - 1 ? {
        venue: ``,
        ticker: e
    } : {
        venue: e.slice(0, t + 1),
        ticker: e.slice(t + 1)
    }
}
var d = e => u(e).ticker.toUpperCase();

function f(e, t) {
    return !t || typeof t.symbol != `string` ? null : t.symbol.toUpperCase() === e.toUpperCase() || t.symbol.includes(`:`) !== e.includes(`:`) && d(t.symbol) === d(e) ? t : null
}

function p(e) {
    return [e?.description, e?.exchange].filter(Boolean).join(` · `) || null
}

function m(e, t) {
    return t === void 0 ? n(e) : n(e, t)
}
var h = /^[-+−]/;

function g(e, t, n) {
    let r = e.replace(h, ``);
    return r === n.replace(h, ``) ? r : t > 0 ? `+${r}` : t < 0 ? `-${r}` : r
}

function _(e) {
    return e.startsWith(`+`) ? `up` : e.startsWith(`-`) ? `down` : null
}
var v = 2,
    y = 2;

function b(n, r = `en-US`) {
    return e(n, Math.max(v, t(n)), r)
}

function x(t, n = `en-US`) {
    return `${g(e(Math.abs(t),y,n),t,e(0,y,n))}%`
}

function S(e, t = `en-US`, n = !0) {
    return e.map(e => ({
        instanceId: e.id,
        kind: `compare`,
        label: e.label,
        swatch: e.color,
        visible: e.visible,
        ...n ? {
            values: C(e, t)
        } : {
            values: [],
            offChartType: !0
        },
        pane: null
    }))
}

function C(e, t) {
    return [...e.close === null ? [] : [{
        text: b(e.close, t),
        color: null
    }], ...e.change === null ? [] : [{
        text: x(e.change, t),
        color: null
    }]]
}
export {
    u as a, c, f as d, o as f, b as h, s as i, p as l, _ as m, x as n, m as o, l as p, g as r, r as s, S as t, a as u
};