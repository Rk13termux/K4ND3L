import {
    G as e,
    ct as t,
    i as n
} from "./dist-CkmDLZ_z.js";

function r(e, t) {
    return e * (t.barWidth + t.barSpacing) - t.offset + t.chartRect.x + t.barWidth / 2
}

function i(e, t) {
    let {
        min: n,
        max: r
    } = t.priceRange, {
        y: i,
        height: a
    } = t.chartRect, o;
    if (t.logScale && n > 0 && r > 0) {
        let t = Math.log(n),
            s = Math.log(r) - t;
        if (s === 0) return i + a / 2;
        o = (Math.log(Math.max(e, 2 ** -52)) - t) / s
    } else {
        let t = r - n;
        if (t === 0) return i + a / 2;
        o = (e - n) / t
    }
    return i + a * (t.invertScale ? o : 1 - o)
}

function a(e) {
    let {
        min: t,
        max: n
    } = e.priceRange, {
        y: r,
        height: i
    } = e.chartRect, a = e.invertScale === !0;
    if (e.logScale && t > 0 && n > 0) {
        let e = Math.log(t),
            o = Math.log(n) - e;
        if (o === 0) return () => r + i / 2;
        let s = i / o,
            c = r + i;
        return a ? t => r + (Math.log(Math.max(t, 2 ** -52)) - e) * s : t => c - (Math.log(Math.max(t, 2 ** -52)) - e) * s
    }
    let o = n - t;
    if (o === 0) return () => r + i / 2;
    let s = i / o;
    return a ? e => r + (e - t) * s : e => r + (n - e) * s
}

function o(e, t, n, r) {
    let {
        min: i,
        max: a
    } = n.priceRange, o = (a - i) / t, s = r(i + e * o), c = r(i + (e + 1) * o);
    return {
        top: Math.min(s, c),
        height: Math.abs(s - c),
        mid: (s + c) / 2
    }
}

function s(e, t) {
    let n = t.barWidth + t.barSpacing;
    return Math.round((e - t.chartRect.x - t.barWidth / 2 + t.offset) / n)
}

function c(e, t) {
    let {
        min: n,
        max: r
    } = t.priceRange, i = (e - t.chartRect.y) / t.chartRect.height, a = t.invertScale ? i : 1 - i;
    if (t.logScale && n > 0 && r > 0) {
        let e = Math.log(n);
        return Math.exp(e + (Math.log(r) - e) * a)
    }
    return n + (r - n) * a
}
var l = new WeakMap;

function u(e) {
    let t = e.length;
    if (t < 2) return 0;
    let n = l.get(e);
    if (n && n.length === t) return n.step;
    let r = [];
    for (let n = Math.max(1, t - 20); n < t; n++) r.push(e[n].time - e[n - 1].time);
    r.sort((e, t) => e - t);
    let i = Math.max(0, r[r.length >> 1]);
    return l.set(e, {
        length: t,
        step: i
    }), i
}
var d = 100,
    f = new WeakMap;

function p(e) {
    let t = e.length;
    if (t < 2) return 0;
    let n = Math.min(t - 1, d),
        r = f.get(e);
    if (r && r.length === t && r.first === e[0].time && r.end === e[n].time) return r.step;
    let i = (e[n].time - e[0].time) / n,
        a = i > 0 ? i : u(e);
    return f.set(e, {
        length: t,
        first: e[0].time,
        end: e[n].time,
        step: a
    }), a
}

function m(e) {
    return u(e) * n(e)
}

function h(e, t) {
    let n = t.length;
    if (n === 0) return e;
    let r = n - 1;
    if (e > r) return t[r].time + (e - r) * u(t);
    if (e < 0) return t[0].time + e * p(t);
    let i = Math.floor(e);
    return i === e || i >= r ? t[i].time : t[i].time + (e - i) * (t[i + 1].time - t[i].time)
}

function g(e, t) {
    if (t.length === 0) return -1;
    let n = t[0].time,
        r = t.length - 1,
        i = t[r].time;
    if (e <= n || e >= i) {
        if (e === n) return 0;
        if (e === i) return r;
        let a = e < n ? p(t) : u(t);
        return a <= 0 ? e < n ? 0 : r : e < n ? (e - n) / a : r + (e - i) / a
    }
    let a = 0,
        o = t.length - 1;
    for (; a <= o;) {
        let n = a + o >>> 1;
        if (t[n].time === e) return n;
        t[n].time < e ? a = n + 1 : o = n - 1
    }
    if (a >= t.length) return t.length - 1;
    if (o < 0) return 0;
    let s = t[o].time,
        c = t[a].time,
        l = c === s ? 0 : (e - s) / (c - s);
    return o + l
}

function _(e, t) {
    let n = t.data;
    return n && n.length > 0 ? g(e, n) : e
}

function v(e, t) {
    return r(_(e, t), t)
}

function y(e, t) {
    let n = s(e, t),
        r = t.data;
    return r && r.length > 0 ? h(n, r) : n
}
var b = .5037;

function x(e) {
    return Math.floor(e + b)
}

function S(e) {
    let t = typeof e.getTransform == `function` ? e.getTransform() : void 0;
    return {
        a: t && Number.isFinite(t.a) && t.a > 0 ? t.a : 1,
        d: t && Number.isFinite(t.d) && t.d > 0 ? t.d : 1,
        e: t && Number.isFinite(t.e) ? t.e : 0,
        f: t && Number.isFinite(t.f) ? t.f : 0
    }
}

function C(e, t) {
    let {
        a: n,
        d: r,
        e: i,
        f: a
    } = S(e);
    e.save(), e.setTransform(1, 0, 0, 1, 0, 0);
    try {
        return t({
            ratio: n,
            x: e => x(e * n + i),
            y: e => x(e * r + a),
            left: (e, t) => x(e * n + i - t / 2)
        })
    } finally {
        e.restore()
    }
}

function w(e, t) {
    let n = Math.max(1, Math.floor(t)),
        r = Math.max(n, Math.round(e * t));
    return (r - n) % 2 != 0 && --r, {
        body: Math.max(r, n),
        wick: n
    }
}
var T = 1e-6;

function E(e, t, n, r) {
    let i = Math.max(1, Math.floor(t * n + T)),
        a = i % 2 ? .5 : 0;
    return {
        at: (x(e * n + r - a) + a - r) / n,
        width: i / n
    }
}

function D(e, t, n) {
    let r = S(e),
        i = E(t, n, r.d, r.f);
    return {
        y: i.at,
        width: i.width
    }
}

function O(e, t, n, r, i = 1) {
    let a = D(e, r, i);
    e.lineWidth = a.width, e.moveTo(t, a.y), e.lineTo(n, a.y)
}

function k(e, t, n, r, i = 1) {
    let a = j(e, t, i);
    e.lineWidth = a.width, e.moveTo(a.x, n), e.lineTo(a.x, r)
}

function A(e, t, n, r, i) {
    let a = S(e);
    if (Number.isInteger(a.a) && Number.isInteger(a.d)) return {
        x: t,
        y: n,
        w: r,
        h: i
    };
    let o = (e, t, n) => (x(e * t + n) - n) / t,
        s = o(t, a.a, a.e),
        c = o(n, a.d, a.f);
    return {
        x: s,
        y: c,
        w: o(t + r, a.a, a.e) - s,
        h: o(n + i, a.d, a.f) - c
    }
}

function j(e, t, n) {
    let r = S(e),
        i = E(t, n, r.a, r.e);
    return {
        x: i.at,
        width: i.width
    }
}

function M(e) {
    return e.barWidth < 1
}

function N(e, t, n, r, i) {
    let a = Math.min(n, e.length - 1);
    if (t > a) return;
    let o = {
            x: 0,
            open: 0,
            high: 0,
            low: 0,
            close: 0,
            volume: 0
        },
        s = !1;
    for (let n = Math.max(0, t); n <= a; n++) {
        let t = e[n],
            a = Math.floor(r(n));
        s && a !== o.x && (i(o), s = !1), s ? (t.high > o.high && (o.high = t.high), t.low < o.low && (o.low = t.low), t.volume > o.volume && (o.volume = t.volume)) : (o.x = a, o.open = t.open, o.high = t.high, o.low = t.low, o.volume = t.volume, s = !0), o.close = t.close
    }
    s && i(o)
}

function P(e, t, n, r, i) {
    let {
        from: o,
        to: s
    } = n.visibleRange, c = n.barWidth + n.barSpacing, l = -n.offset + n.chartRect.x + n.barWidth / 2, u = a(n);
    C(e, n => {
        let a = new Path2D,
            d = new Path2D;
        N(t, o, s, e => e * c + l, e => {
            let t = n.y(u(e.high)),
                r = n.y(u(e.low)),
                i = n.x(e.x),
                o = Math.max(1, n.x(e.x + 1) - i);
            (e.close >= e.open ? a : d).rect(i, Math.min(t, r), o, Math.max(Math.abs(r - t), 1))
        }), e.fillStyle = r, e.fill(a), e.fillStyle = i, e.fill(d)
    })
}
var F = 80;

function I(t, n = {}) {
    let {
        chartRect: r,
        priceRange: i
    } = t;
    if (i.max - i.min <= 0) return {
        horizontal: [],
        vertical: []
    };
    let o = a(t),
        s = [];
    if (n.prices)
        for (let e of n.prices) s.push(Math.round(o(e)) + .5);
    else {
        let t = e(i.min, i.max, 8),
            n = Math.ceil(i.min / t) * t;
        for (let e = 0; n + e * t <= i.max; e++) s.push(Math.round(o(n + e * t)) + .5)
    }
    let c = [],
        l = t.barWidth + t.barSpacing,
        u = -t.offset + r.x + t.barWidth / 2;
    if (n.slots) {
        for (let e of n.slots) c.push(Math.round(e * l + u) + .5);
        return {
            horizontal: s,
            vertical: c
        }
    }
    let d = Math.max(1, Math.ceil(F / l)),
        f = Math.floor(t.offset / l),
        p = Math.ceil((t.offset + r.width) / l);
    for (let e = f; e <= p; e++) e % d === 0 && c.push(Math.round(e * l + u) + .5);
    return {
        horizontal: s,
        vertical: c
    }
}
var L = [4, 4],
    R = class {
        visible = !0;
        setVisible(e) {
            this.visible = e
        }
        isVisible() {
            return this.visible
        }
        render(e, t, n, r) {
            if (!this.visible) return;
            let {
                chartRect: i
            } = t, {
                horizontal: a,
                vertical: o
            } = I(t, r), s = z(n), c = s.horizontal, l = s.vertical;
            if (c.visible && l.visible && c.color === l.color && c.style === l.style && c.width === l.width) {
                V(e, c, () => {
                    for (let t of a) {
                        let n = D(e, t, c.width).y;
                        e.moveTo(i.x, n), e.lineTo(i.x + i.width, n)
                    }
                    for (let t of o) {
                        let n = j(e, t, l.width).x;
                        e.moveTo(n, i.y), e.lineTo(n, i.y + i.height)
                    }
                }), e.setLineDash([]);
                return
            }
            s.horizontal.visible && a.length > 0 && V(e, s.horizontal, () => {
                for (let t of a) {
                    let n = D(e, t, s.horizontal.width).y;
                    e.moveTo(i.x, n), e.lineTo(i.x + i.width, n)
                }
            }), s.vertical.visible && o.length > 0 && V(e, s.vertical, () => {
                for (let t of o) {
                    let n = j(e, t, s.vertical.width).x;
                    e.moveTo(n, i.y), e.lineTo(n, i.y + i.height)
                }
            }), e.setLineDash([])
        }
    };

function z(e) {
    let t = {
        visible: !0,
        color: e.grid,
        style: `solid`,
        width: 1
    };
    return e.style?.grid ?? {
        horizontal: t,
        vertical: t
    }
}

function B(e) {
    let {
        horizontal: t,
        vertical: n
    } = z(e), r = [t, n].filter(e => e.visible);
    return r.every(e => e.style === `solid` && e.width === 1 && e.color === r[0].color)
}

function V(e, n, r) {
    e.strokeStyle = n.color, e.lineWidth = D(e, 0, n.width).width, e.setLineDash(t(n.style, L, n.width)), e.beginPath(), r(), e.stroke()
}
var H = 8,
    U = 8,
    W = 0,
    G = new Set;

function K(e) {
    U = Number.isNaN(e) ? 8 : Math.max(0, Math.floor(e)), q() > 0 && X()
}

function q() {
    return Math.max(0, U - W)
}

function J() {
    if (W >= U) return null;
    W++;
    let e = !1;
    return () => {
        e || (e = !0, W--, X())
    }
}

function Y(e) {
    return G.add(e), () => {
        G.delete(e)
    }
}

function X() {
    let e = [...G];
    G.clear();
    for (let t of e) try {
        t()
    } catch (e) {
        queueMicrotask(() => {
            throw e
        })
    }
}
export {
    w as A, k as C, r as D, K as E, y as M, R as N, s as O, j as S, o as T, b as _, P as a, h as b, M as c, H as d, B as f, a as g, _ as h, D as i, x as j, v as k, O as l, J as m, z as n, q as o, Y as p, C as r, I as s, A as t, N as u, c as v, m as w, i as x, g as y
};