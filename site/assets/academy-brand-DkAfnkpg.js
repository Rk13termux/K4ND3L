import {
    m as e
} from "./locale-C6Q0WA3I.js";
var t = .2,
    n = e => Math.round(e * 100) / 100;

function r(e, r = 1) {
    let i = Math.max(0, e),
        a = 5 * Math.max(1, r),
        o = i * t;
    return o >= a ? {
        fee: n(o),
        byMinimum: !1
    } : {
        fee: n(a),
        byMinimum: !0
    }
}

function i(e, t = 1) {
    return r(e, t).fee
}

function a(e, t = 1) {
    return n(Math.max(0, e) - i(e, t))
}

function o({
    students: e,
    studentPrice: t
}) {
    let r = Math.max(0, Math.floor(e)),
        o = Math.max(0, t);
    return {
        students: r,
        gross: n(r * o),
        cost: n(r * i(o)),
        margin: n(r * a(o))
    }
}

function s(e) {
    let t = e.trim().toLowerCase().replace(/^#/, ``),
        n = /^[0-9a-f]{3}$/.test(t) ? t.split(``).map(e => e + e).join(``) : t;
    return /^[0-9a-f]{6}$/.test(n) ? `#${n}` : null
}

function c(e) {
    let t = s(e);
    if (!t) return `#ffffff`;
    let n = parseInt(t.slice(1, 3), 16),
        r = parseInt(t.slice(3, 5), 16),
        i = parseInt(t.slice(5, 7), 16);
    return (.2126 * n + .7152 * r + .0722 * i) / 255 > .62 ? `#0b1220` : `#ffffff`
}

function l(e) {
    let t = s(e);
    if (!t) return {};
    let n = c(t);
    return {
        "--primary": t,
        "--primary-foreground": n,
        "--ring": t,
        "--sidebar-primary": t,
        "--sidebar-primary-foreground": n
    }
}

function u(e) {
    let t = e.normalize(`NFD`).replace(/[\u0300-\u036f]/g, ``).toLowerCase().replace(/[^a-z0-9]+/g, `-`).replace(/^-+|-+$/g, ``).slice(0, 30).replace(/-+$/g, ``);
    return t.length >= 3 ? t : ``
}

function d(t) {
    return t.length < 3 || t.length > 30 ? `Usa entre 3 y 30 caracteres` : /^[a-z0-9-]+$/.test(t) ? t.startsWith(`-`) || t.endsWith(`-`) ? e.s549b1860d254 : null : e.s37b957e77da9
}

function f(e, t, n = Math.random) {
    return `${(u(e||t.split(`@`)[0]||``)||`academia`).slice(0,25).replace(/-+$/g,``)||`academia`}-${Math.floor(n()*36**4).toString(36).padStart(4,`0`)}`
}

function p(e) {
    return `https://traders.tradecampus.app/a/${e}`
}
export {
    l as a, i as c, d as i, r as l, p as n, f as o, o as r, s, t, c as u
};