var e = 1920,
    t = 1080,
    n = 4e6,
    r = 128e3,
    i = {
        tl: {
            x: 0,
            y: 0
        },
        tr: {
            x: 1,
            y: 0
        },
        bl: {
            x: 0,
            y: 1
        },
        br: {
            x: 1,
            y: 1
        }
    },
    a = e => Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 0,
    o = .6,
    s = {
        S: .2,
        M: .31,
        L: .45
    };

function c(e, t) {
    let n = t > 0 ? Math.min(o, 120 / t) : s.S / 2;
    return Math.min(o, Math.max(n, Number.isFinite(e) ? e : s.S))
}

function l(e, t, n, r = 28) {
    let i = Math.min(o, Math.max(0, Number.isFinite(e.h) ? e.h : s.S)) * n.h,
        c = i * t,
        l = Math.max(1, n.w - 2 * r);
    return c > l && (c = l, i = c / t), {
        x: Math.round(n.x + r + a(e.x) * (n.w - c - 2 * r)),
        y: Math.round(n.y + r + a(e.y) * Math.max(0, n.h - i - 2 * r)),
        w: Math.round(c),
        h: Math.round(i)
    }
}

function u(e, t) {
    let n = e;
    if (!n || typeof n != `object`) return t;
    let r = e => typeof n[e] == `number` && Number.isFinite(n[e]) ? n[e] : t[e];
    return {
        x: a(r(`x`)),
        y: a(r(`y`)),
        h: Math.min(o, Math.max(.05, r(`h`)))
    }
}
var d = e => e === `circle` ? 1 : 4 / 3;

function f(e, t, n) {
    if (e <= 0 || t <= 0) return n;
    let r = Math.min(n.w / e, n.h / t),
        i = e * r,
        a = t * r;
    return {
        x: n.x + (n.w - i) / 2,
        y: n.y + (n.h - a) / 2,
        w: i,
        h: a
    }
}

function p(e, t, n, r) {
    let i = n / r;
    if (e / t > i) {
        let n = t * i;
        return {
            x: (e - n) / 2,
            y: 0,
            w: n,
            h: t
        }
    }
    let a = e / i;
    return {
        x: 0,
        y: (t - a) / 2,
        w: e,
        h: a
    }
}
var m = [`video/webm;codecs=vp9,opus`, `video/webm;codecs=vp8,opus`, `video/mp4;codecs=avc1.42E01E,mp4a.40.2`, `video/webm`, `video/mp4`];

function h(e) {
    return m.find(e) ?? null
}

function g(e) {
    return e >= .9 ? `red` : e >= .65 ? `amber` : `green`
}

function _(e) {
    if (!e.length) return 0;
    let t = 0;
    for (let n of e) {
        let e = (n - 128) / 128;
        t += e * e
    }
    return Math.min(1, Math.sqrt(t / e.length) * 3.2)
}
var v = .015,
    y = 3e3;

function b(e, t = n, i = r) {
    return Math.round((t + i) / 8 * Math.max(0, e))
}
var x = e => `${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`;
export {
    d as _, r as a, y as c, p as d, b as f, h as g, _ as h, s as i, c as l, g as m, t as n, n as o, f as p, e as r, v as s, i as t, x as u, l as v, u as y
};