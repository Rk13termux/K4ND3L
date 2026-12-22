import {
    c as e,
    m as t
} from "./locale-C6Q0WA3I.js";
var n = {
        swingN: 3,
        atrPeriod: 14,
        fvgMinAtr: .1,
        srTolAtr: .2,
        srMinTouches: 2,
        spikeRangeMult: 4,
        obLookback: 20,
        maxZones: 3
    },
    r = [{
        id: `swing`,
        title: t.s65d8d451ee22,
        text: t.s0863f0e06ac2
    }, {
        id: `atr`,
        title: t.sc6c01afd8a88,
        text: t.sf74ee907328e
    }, {
        id: `fvg`,
        title: t.s6e97d4dc5e06,
        text: t.s26a8413141b2
    }, {
        id: `ob`,
        title: t.s37d3d3d80d25,
        text: t.s35feda0394ab
    }, {
        id: `bos`,
        title: t.s60a907084eef,
        text: t.s3f7970d8e88e
    }, {
        id: `choch`,
        title: t.s1cde1091d15d,
        text: t.s3d4cb23d4639
    }, {
        id: `sr`,
        title: t.s14856c06e6d5,
        text: t.scd66e466dd71
    }, {
        id: `spike`,
        title: t.s44c830e2460f,
        text: t.s75950d2ea071
    }, {
        id: `liq`,
        title: t.s4828c7448269,
        text: t.s1aead33f9474
    }],
    i = [{
        id: `requested`,
        label: t.s3a175d0ef79b,
        on: !0
    }, {
        id: `sr`,
        label: t.s63a72509adfc,
        on: !0
    }, {
        id: `structure`,
        label: t.sde5df3acf8be,
        on: !0
    }, {
        id: `ob`,
        label: t.s11fc3ca86f46,
        on: !0
    }, {
        id: `fvg`,
        label: t.s6e97d4dc5e06,
        on: !0
    }, {
        id: `liquidity`,
        label: t.s4828c7448269,
        on: !1
    }, {
        id: `pd`,
        label: t.s8fc6f6f178af,
        on: !1
    }, {
        id: `ema`,
        label: t.saa3a0f2af951,
        on: !1
    }, {
        id: `spikes`,
        label: t.sa7faf21ee79d,
        on: !1
    }, {
        id: `trades`,
        label: t.s1e92ca073efd,
        on: !0
    }, {
        id: `closedTrades`,
        label: t.sbdf947a1b6c8,
        on: !0
    }, {
        id: `watermark`,
        label: t.s5c1d7e2a9b40,
        on: !0
    }, {
        id: `bruno`,
        label: `Bruno`,
        on: !0
    }],
    a = e => e.toLocaleString(`es-CO`, {
        maximumFractionDigits: 3
    }),
    o = e => {
        let t = new Date(e);
        return `${String(t.getUTCHours()).padStart(2,`0`)}:${String(t.getUTCMinutes()).padStart(2,`0`)}`
    },
    s = (e, t) => ({
        role: e,
        time: t.time,
        open: t.open,
        high: t.high,
        low: t.low,
        close: t.close
    }),
    c = e => !!e && !!e.rule && !!e.text && e.candles.length > 0;

function l(e, t = n.atrPeriod) {
    let r = e.map((t, n) => {
        let r = e[n - 1];
        return r ? Math.max(t.high - t.low, Math.abs(t.high - r.close), Math.abs(t.low - r.close)) : t.high - t.low
    });
    return r.map((e, n) => {
        let i = r.slice(Math.max(0, n - t + 1), n + 1);
        return i.reduce((e, t) => e + t, 0) / i.length
    })
}

function u(e, t = n.swingN) {
    let r = [];
    for (let n = t; n < e.length - t; n++) {
        let i = e[n],
            a = !0,
            o = !0;
        for (let r = n - t; r <= n + t; r++) {
            if (r === n) continue;
            let t = e[r];
            t.high >= i.high && (a = !1), t.low <= i.low && (o = !1)
        }
        a && r.push({
            kind: `high`,
            time: i.time,
            price: i.high,
            index: n
        }), o && r.push({
            kind: `low`,
            time: i.time,
            price: i.low,
            index: n
        })
    }
    return r
}

function d(r, i = u(r), c = n) {
    let l = [],
        d = [],
        p = null,
        m = null,
        h = null,
        g = 0;
    for (let n = 0; n < r.length; n++) {
        for (; g < i.length && i[g].index + c.swingN < n;) {
            let e = i[g];
            e.kind === `high` ? m = e : h = e, g++
        }
        let u = r[n],
            f = (i, f) => {
                let m = p === null || p === i ? `BOS` : `CHoCH`,
                    h = r[f.index],
                    g = i === `alcista` ? t.sec9cb74e765e : t.sae3f484c6485,
                    _ = e(t.s9aa4523b0842, {
                        v0: m,
                        v1: i,
                        v2: o(u.time),
                        v3: a(u.close),
                        v4: i === `alcista` ? `por encima` : `por debajo`,
                        v5: g,
                        v6: a(f.price),
                        v7: o(f.time),
                        v8: m === `CHoCH` ? `, primer cierre en contra de la tendencia ${p}` : ``
                    });
                l.push({
                    kind: m,
                    dir: i,
                    price: f.price,
                    fromTime: f.time,
                    time: u.time,
                    evidence: {
                        rule: m.toLowerCase(),
                        text: _,
                        candles: [s(`swing`, h), s(`ruptura`, u)]
                    }
                });
                for (let l = n - 1; l >= Math.max(0, n - c.obLookback); l--) {
                    let n = r[l];
                    if (i === `alcista` ? n.close < n.open : n.close > n.open) {
                        d.push({
                            dir: i,
                            top: n.high,
                            bottom: n.low,
                            time: n.time,
                            evidence: {
                                rule: `ob`,
                                text: e(t.sf845e78e586a, {
                                    v0: i,
                                    v1: i === `alcista` ? `bajista` : `alcista`,
                                    v2: o(n.time),
                                    v3: a(n.low),
                                    v4: a(n.high),
                                    v5: g,
                                    v6: a(f.price),
                                    v7: o(u.time)
                                }),
                                candles: [s(`order block`, n), s(`swing`, h), s(`ruptura`, u)]
                            }
                        });
                        break
                    }
                }
                p = i
            };
        m && u.close > m.price ? (f(`alcista`, m), m = null) : h && u.close < h.price && (f(`bajista`, h), h = null)
    }
    let _ = [...d].reverse().find(e => e.dir === `alcista`) ?? null,
        v = [...d].reverse().find(e => e.dir === `bajista`) ?? null;
    return {
        events: l,
        trend: p,
        orderBlocks: f([_, v].filter(e => !!e))
    }
}

function f(e) {
    let t = [];
    for (let n of e) {
        let e = t.find(e => {
            if (e.dir !== n.dir) return !1;
            let t = Math.min(e.top, n.top) - Math.max(e.bottom, n.bottom),
                r = Math.min(e.top - e.bottom, n.top - n.bottom);
            return t > 0 && (r <= 0 || t / r > .5)
        });
        if (!e) {
            t.push(n);
            continue
        }
        e.top = Math.max(e.top, n.top), e.bottom = Math.min(e.bottom, n.bottom), e.time = Math.min(e.time, n.time), e.evidence = {
            rule: e.evidence.rule,
            text: `${e.evidence.text} + ${n.evidence.text} (zonas solapadas unidas: ${a(e.bottom)}–${a(e.top)})`,
            candles: [...e.evidence.candles, ...n.evidence.candles]
        }
    }
    return t
}

function p(r, i = n) {
    let c = l(r, i.atrPeriod),
        u = [];
    for (let n = 2; n < r.length; n++) {
        let l = r[n - 2],
            d = r[n - 1],
            f = r[n],
            p = i.fvgMinAtr * (c[n] ?? 0),
            m = null;
        if (l.high < f.low && f.low - l.high >= p ? m = {
                dir: `alcista`,
                bottom: l.high,
                top: f.low,
                time: l.time
            } : l.low > f.high && l.low - f.high >= p && (m = {
                dir: `bajista`,
                top: l.low,
                bottom: f.high,
                time: l.time
            }), !m) continue;
        let h = r.slice(n + 1);
        if (m.dir === `alcista` ? h.some(e => e.close <= m.bottom) : h.some(e => e.close >= m.top)) continue;
        let g = m.dir === `alcista` ? e(t.s20e4a33d9c90, {
            v0: o(l.time),
            v1: a(l.high),
            v2: o(f.time),
            v3: a(f.low),
            v4: a(f.low - l.high)
        }) : e(t.s5030dd2f813a, {
            v0: o(l.time),
            v1: a(l.low),
            v2: o(f.time),
            v3: a(f.high),
            v4: a(l.low - f.high)
        });
        u.push({
            ...m,
            evidence: {
                rule: `fvg`,
                text: g,
                candles: [s(`vela 1`, l), s(`vela 2`, d), s(`vela 3`, f)]
            }
        })
    }
    return f(u).slice(-i.maxZones)
}

function m(e, r, i = n) {
    let c = e.at(-1);
    if (!c) return {
        support: null,
        resistance: null
    };
    let u = i.srTolAtr * (l(e, i.atrPeriod).at(-1) ?? 0),
        d = n => {
            let l = r.filter(e => e.kind === n),
                d = null;
            for (let r of l) {
                let f = l.filter(e => Math.abs(e.price - r.price) <= u);
                if (f.length < i.srMinTouches) continue;
                let p = n === `high` ? Math.max(...f.map(e => e.price)) : Math.min(...f.map(e => e.price));
                if ((n === `high` ? p <= c.close : p >= c.close) || d && Math.abs(d.price - c.close) <= Math.abs(p - c.close)) continue;
                let m = n === `high` ? `Resistencia` : `Soporte`;
                d = {
                    kind: n === `high` ? `resistance` : `support`,
                    price: p,
                    tolerance: u,
                    touches: f.map(e => e.time),
                    evidence: {
                        rule: `sr`,
                        text: `${m}: ${n===`high`?t.sec9cb74e765e:t.sae3f484c6485} ${a(p)} tocado ${f.length} veces (${f.map(e=>o(e.time)).join(`, `)}), tolerancia ${a(u)}`,
                        candles: f.map(t => s(`toque`, e[t.index]))
                    }
                }
            }
            return d
        };
    return {
        support: d(`low`),
        resistance: d(`high`)
    }
}

function h(r, i, c = n) {
    let u = c.srTolAtr * (l(r, c.atrPeriod).at(-1) ?? 0),
        d = [];
    for (let n of [`high`, `low`]) {
        let c = i.filter(e => e.kind === n).slice(-12);
        for (let i = 1; i < c.length; i++) {
            let l = c[i - 1],
                f = c[i];
            if (u > 0 && Math.abs(l.price - f.price) <= u) {
                let i = n === `high` ? Math.max(l.price, f.price) : Math.min(l.price, f.price),
                    c = r.slice(f.index + 1).find(e => n === `high` ? e.high > i : e.low < i),
                    p = n === `high` ? t.s24fca60c1b9e : t.s1cec27731c82;
                d.push({
                    kind: n === `high` ? `EQH` : `EQL`,
                    price: i,
                    fromTime: l.time,
                    time: f.time,
                    swept: !!c,
                    evidence: {
                        rule: `liq`,
                        text: e(t.sba970c2a0caf, {
                            v0: p,
                            v1: o(l.time),
                            v2: a(l.price),
                            v3: o(f.time),
                            v4: a(f.price),
                            v5: a(u),
                            v6: c ? `, tomada por la vela ${o(c.time)}` : `, sin tomar`
                        }),
                        candles: [s(`swing`, r[l.index]), s(`swing`, r[f.index]), ...c ? [s(`toma`, c)] : []]
                    }
                })
            }
        }
    }
    let f = [];
    for (let n of i.slice(-20)) {
        let i = r.slice(n.index + c.swingN + 1).find(e => n.kind === `high` ? e.high > n.price && e.close < n.price : e.low < n.price && e.close > n.price);
        i && f.push({
            dir: n.kind === `high` ? `bajista` : `alcista`,
            price: n.price,
            time: i.time,
            evidence: {
                rule: `liq`,
                text: e(t.s60ea1cfd1feb, {
                    v0: o(i.time),
                    v1: a(n.price),
                    v2: o(n.time),
                    v3: a(i.close)
                }),
                candles: [s(`swing`, r[n.index]), s(`barrido`, i)]
            }
        })
    }
    return {
        pools: d.slice(-4),
        sweeps: f.slice(-3)
    }
}

function g(e, t) {
    if (e.length < t) return [];
    let n = 2 / (t + 1),
        r = e.slice(0, t).reduce((e, t) => e + t, 0) / t,
        i = e.map((e, n) => n < t - 1 ? null : 0);
    i[t - 1] = r;
    for (let a = t; a < e.length; a++) r = e[a] * n + r * (1 - n), i[a] = r;
    return i
}

function _(e, t, r = n) {
    return v(e, t, r).slice(-30)
}

function v(r, i, c = n) {
    let l = /boom|gainx/i.test(r),
        u = /crash|painx/i.test(r);
    if (!l && !u || !i.length) return [];
    let d = i.reduce((e, t) => e + (t.high - t.low), 0) / i.length,
        f = [];
    for (let n of i) {
        let r = n.high - n.low;
        if (d <= 0 || r < c.spikeRangeMult * d || (l ? n.close <= n.open : n.close >= n.open)) continue;
        let i = f.at(-1);
        f.push({
            time: n.time,
            price: l ? n.high : n.low,
            size: r,
            minutesSincePrev: i ? (n.time - i.time) / 6e4 : null,
            evidence: {
                rule: `spike`,
                text: e(t.s7790c856a63b, {
                    v0: l ? `alcista` : `bajista`,
                    v1: o(n.time),
                    v2: a(r),
                    v3: a(r / d),
                    v4: a(d)
                }),
                candles: [s(`spike`, n)]
            }
        })
    }
    return f
}

function y(n, r) {
    let i = n.slice(-10);
    if (i.length < 2) return null;
    let a = i.slice(1).map((e, t) => (e.time - i[t].time) / 6e4),
        o = Math.round(a.reduce((e, t) => e + t, 0) / a.length),
        s = Math.round(Math.max(...a)),
        c = Math.round((r - i.at(-1).time) / 6e4);
    return {
        count: i.length,
        avgMinutes: o,
        longestMinutes: s,
        sinceLastMinutes: c,
        text: e(t.s103c92398cfe, {
            v0: i.length,
            v1: o,
            v2: s,
            v3: c
        })
    }
}

function b(r, i, c, l = n) {
    let f = u(i, l.swingN),
        v = d(i, f, l),
        b = c.length >= 10 ? d(c, u(c, l.swingN), l) : null,
        x = p(i, l),
        S = m(i, f, l),
        C = h(i, f, l),
        w = i.slice(-50),
        T = w.reduce((e, t) => t.high > e.high ? t : e, w[0]),
        E = w.reduce((e, t) => t.low < e.low ? t : e, w[0]),
        D = T.high,
        O = E.low,
        k = i.at(-1).close,
        A = (D + O) / 2,
        j = {
            high: D,
            low: O,
            mid: A,
            zone: k > A ? `premium` : `discount`,
            evidence: {
                rule: `pd`,
                text: e(t.sbb8178f3b4e6, {
                    v0: a(D),
                    v1: o(T.time),
                    v2: a(O),
                    v3: o(E.time),
                    v4: w.length,
                    v5: a(A)
                }),
                candles: [s(t.sec9cb74e765e, T), s(t.sae3f484c6485, E)]
            }
        },
        M = i.map(e => e.close),
        N = [20, 50, 200].map(e => {
            let t = g(M, e),
                n = i.flatMap((e, n) => {
                    let r = t[n];
                    return r != null && n >= i.length - 150 && (n % 2 == 0 || n === i.length - 1) ? [{
                        time: e.time,
                        price: r
                    }] : []
                });
            return {
                period: e,
                last: t.at(-1) ?? null,
                points: n
            }
        }),
        P = _(r, i, l),
        F = y(P, i.at(-1).time),
        I = [],
        L = v.events.at(-1);
    L && I.push(e(t.s835fedb4d5d3, {
        v0: L.kind,
        v1: L.dir,
        v2: a(L.price)
    }));
    let R = b?.events.at(-1);
    R && I.push(e(t.sb76401baf279, {
        v0: R.kind,
        v1: R.dir
    }));
    let z = x.filter(e => e.bottom > k).at(-1),
        B = x.filter(e => e.top < k).at(-1);
    z && I.push(e(t.s148ea3e8b9f2, {
        v0: z.dir,
        v1: a(z.bottom),
        v2: a(z.top)
    })), B && I.push(e(t.s0759e1729633, {
        v0: B.dir,
        v1: a(B.bottom),
        v2: a(B.top)
    }));
    for (let n of v.orderBlocks) I.push(e(t.s0b6da1485184, {
        v0: n.dir,
        v1: a(n.bottom),
        v2: a(n.top)
    }));
    let V = C.pools.filter(e => !e.swept).at(-1);
    V && I.push(e(t.s84f88fe7ba4a, {
        v0: V.kind === `EQH` ? `de máximos iguales` : `de mínimos iguales`,
        v1: a(V.price)
    }));
    let H = C.sweeps.at(-1);
    return H && I.push(e(t.sba642368fcce, {
        v0: a(H.price)
    })), I.push(e(t.s35174f5fb395, {
        v0: j.zone === `premium` ? `premium (encima del 50 %)` : `de descuento (debajo del 50 %)`
    })), F && I.push(F.text.toLowerCase()), {
        params: l,
        swings: f.slice(-30),
        structure: {
            events: v.events.slice(-4),
            trend: v.trend,
            m15: R ?? null
        },
        orderBlocks: v.orderBlocks,
        fvgs: x,
        sr: S,
        liquidity: C,
        pd: j,
        emas: N,
        spikes: P,
        spikeSummary: F,
        notes: I
    }
}
var x = e => e.toLocaleString(`es-CO`, {
    maximumFractionDigits: 5
});

function S(e, t, n, r, i) {
    let a = [];
    if (t.has(`structure`))
        for (let t of e.structure.events) a.push({
            type: `trendLine`,
            anchors: [{
                time: t.fromTime,
                price: t.price
            }, {
                time: t.time,
                price: t.price
            }],
            color: t.dir === `alcista` ? i.primary : i.white,
            dashed: t.kind === `BOS`,
            text: `${t.kind} ${t.dir===`alcista`?`↑`:`↓`}`,
            evidence: t.evidence
        });
    if (t.has(`ob`))
        for (let t of e.orderBlocks) a.push({
            type: `rectangle`,
            anchors: [{
                time: t.time,
                price: t.top
            }, {
                time: r,
                price: t.bottom
            }],
            color: t.dir === `alcista` ? i.primary : i.white,
            fill: .12,
            text: `OB ${t.dir}`,
            evidence: t.evidence
        });
    if (t.has(`fvg`))
        for (let t of e.fvgs) a.push({
            type: `rectangle`,
            anchors: [{
                time: t.time,
                price: t.top
            }, {
                time: r,
                price: t.bottom
            }],
            color: i.primary,
            fill: .07,
            dashed: !0,
            text: `FVG ${t.dir}`,
            evidence: t.evidence
        });
    if (t.has(`liquidity`)) {
        for (let t of e.liquidity.pools) a.push({
            type: `trendLine`,
            anchors: [{
                time: t.fromTime,
                price: t.price
            }, {
                time: r,
                price: t.price
            }],
            color: i.muted,
            dashed: !0,
            text: `${t.kind}${t.swept?` · barrido`:``} ${x(t.price)}`,
            evidence: t.evidence
        });
        for (let t of e.liquidity.sweeps) a.push({
            type: `text`,
            anchors: [{
                time: t.time,
                price: t.price
            }],
            color: i.white,
            text: `✕ barrido`,
            evidence: t.evidence
        })
    }
    if (t.has(`pd`) && (a.push({
            type: `rectangle`,
            anchors: [{
                time: n,
                price: e.pd.high
            }, {
                time: r,
                price: e.pd.mid
            }],
            color: i.white,
            fill: .04,
            text: `Premium`,
            evidence: e.pd.evidence
        }), a.push({
            type: `rectangle`,
            anchors: [{
                time: n,
                price: e.pd.mid
            }, {
                time: r,
                price: e.pd.low
            }],
            color: i.primary,
            fill: .05,
            text: `Descuento`,
            evidence: e.pd.evidence
        }), a.push({
            type: `horizontalLine`,
            anchors: [{
                time: r,
                price: e.pd.mid
            }],
            color: i.muted,
            dashed: !0,
            text: `50 %`,
            evidence: e.pd.evidence
        })), t.has(`ema`) && e.emas.forEach((e, t) => {
            let n = e.points.filter((t, n) => n % 3 == 0 || n === e.points.length - 1);
            for (let r = 1; r < n.length; r++) a.push({
                type: `trendLine`,
                anchors: [n[r - 1], n[r]],
                color: [i.primary, i.white, i.muted][t],
                width: 1.5,
                ...r === n.length - 1 ? {
                    text: `EMA ${e.period}`
                } : {}
            })
        }), t.has(`spikes`))
        for (let t of e.spikes) a.push({
            type: `dot`,
            anchors: [{
                time: t.time,
                price: t.price
            }],
            color: i.primary,
            evidence: t.evidence
        });
    return a.filter(e => c(e.evidence))
}

function C(e, t, n, r, i, a = 1) {
    let o = e.filter(e => e.time > t + i * (a - .5));
    for (let e of o.slice(0, 60))
        if (e.low <= n && e.high >= r) return e.time;
    return t + i * 60
}
var w = {
        support: `Soporte`,
        resistance: `Resistencia`,
        entry: `Entrada`,
        stop: `Stop`,
        tp1: `Objetivo 1`,
        tp2: `Objetivo 2`
    },
    T = (e, t) => e.x < t.x + t.w && t.x < e.x + e.w && e.y < t.y + t.h && t.y < e.y + e.h;

function E(e, t = [], n = 3) {
    let r = [];
    for (let i of e) {
        let {
            x0: e,
            x1: a,
            y0: o,
            y1: s
        } = i.zone, c = e => !r.some(t => T(t, e)) && !t.some(t => T(t, e)), l = i.align === `top` ? o + n : s - n - i.h, u = [l], d = i.align === `top` ? 1 : -1;
        for (let e = 1;; e++) {
            let t = l + d * e * (i.h + 1);
            if (t < o || t + i.h > s) break;
            u.push(t)
        }
        let f = [];
        for (let t = a - n - i.w; t >= e + n; t -= i.w + 6) f.push(t);
        f.length || f.push(Math.max(e, a - n - i.w));
        let p = null;
        outer: for (let e of f)
            for (let t of u) {
                let n = {
                    x: e,
                    y: t,
                    w: i.w,
                    h: i.h
                };
                if (c(n)) {
                    p = n;
                    break outer
                }
            }
        let m = p ?? {
            x: f[f.length - 1],
            y: l,
            w: i.w,
            h: i.h
        };
        r.push(m)
    }
    return r
}

function D(e, t) {
    let n = e.map(e => ({
        ...e,
        y: e.price
    })).sort((e, t) => e.y - t.y);
    for (let e = 1; e < n.length; e++) n[e].y - n[e - 1].y < t && (n[e].y = n[e - 1].y + t);
    return n
}

function O(e, t, n, r, i, a, o, s, l = []) {
    let u = [],
        d = {
            entry: 0,
            stop: 1,
            tp1: 2,
            support: 3,
            resistance: 4,
            structure: 5,
            fvg: 6,
            ob: 7,
            tp2: 8
        };
    for (let e of t) {
        if (!c(e.evidence)) continue;
        let t = e.kind === `support` || e.kind === `resistance`;
        if (t && !n.has(`sr`)) continue;
        let r = e.kind === `stop` ? s.down : t ? s.muted : s.primary,
            o = e.kind === `stop` ? `stop` : e.kind === `tp1` || e.kind === `tp2` ? `target` : e.kind === `entry` ? `entry` : `line`,
            l = [{
                type: `horizontalLine`,
                anchors: [{
                    time: a,
                    price: e.price
                }],
                color: r,
                dashed: e.kind !== `entry`,
                showPrice: !0,
                role: o
            }];
        e.width > 0 && l.push({
            type: `rectangle`,
            anchors: [{
                time: i,
                price: e.price - e.width
            }, {
                time: a,
                price: e.price + e.width
            }],
            color: r,
            fill: .08,
            role: `band`
        }), u.push({
            rank: d[e.kind],
            ...e.tag ? {
                tag: e.tag
            } : {},
            name: w[e.kind],
            labelPrice: e.price,
            color: r,
            shapes: l,
            evidence: e.evidence
        })
    }
    if (e) {
        let t = n.has(`structure`) ? e.structure.events.filter(e => e.time >= i).at(-1) : void 0;
        if (t) {
            let e = t.dir === `alcista` ? s.primary : s.white;
            u.push({
                rank: d.structure,
                name: `${t.kind} ${t.dir===`alcista`?`↑`:`↓`}`,
                labelPrice: t.price,
                color: e,
                shapes: [{
                    type: `trendLine`,
                    anchors: [{
                        time: t.fromTime,
                        price: t.price
                    }, {
                        time: t.time,
                        price: t.price
                    }],
                    color: e,
                    dashed: t.kind === `BOS`,
                    role: `line`
                }],
                evidence: t.evidence
            })
        }
        let a = e => e.slice().sort((e, t) => Math.abs((e.top + e.bottom) / 2 - r) - Math.abs((t.top + t.bottom) / 2 - r))[0],
            c = n.has(`fvg`) ? a(e.fvgs) : void 0,
            f = c ? C(l, c.time, c.top, c.bottom, o, 2) : 0;
        c && u.push({
            rank: d.fvg,
            name: `FVG ${c.dir}`,
            labelPrice: (c.top + c.bottom) / 2,
            color: s.primary,
            zone: {
                from: c.time,
                to: f,
                top: c.top,
                bottom: c.bottom,
                align: `top`
            },
            shapes: [{
                type: `rectangle`,
                anchors: [{
                    time: c.time,
                    price: c.top
                }, {
                    time: f,
                    price: c.bottom
                }],
                color: s.primary,
                fill: .07,
                dashed: !0,
                role: `zone`,
                extend: !1
            }],
            evidence: c.evidence
        });
        let p = n.has(`ob`) ? a(e.orderBlocks) : void 0;
        if (p) {
            let e = p.dir === `alcista` ? s.primary : s.white,
                t = C(l, p.time, p.top, p.bottom, o, 2);
            u.push({
                rank: d.ob,
                name: `OB ${p.dir}`,
                labelPrice: (p.top + p.bottom) / 2,
                color: e,
                zone: {
                    from: p.time,
                    to: t,
                    top: p.top,
                    bottom: p.bottom,
                    align: `bottom`
                },
                shapes: [{
                    type: `rectangle`,
                    anchors: [{
                        time: p.time,
                        price: p.top
                    }, {
                        time: t,
                        price: p.bottom
                    }],
                    color: e,
                    fill: .12,
                    role: `zone`,
                    extend: !1
                }],
                evidence: p.evidence
            })
        }
    }
    let f = u.filter((e, t) => c(e.evidence) && !u.slice(0, t).some(t => t.name === e.name && Math.abs(t.labelPrice - e.labelPrice) < 1e-9)).sort((e, t) => e.rank - t.rank).slice(0, 6),
        p = new Set(f.flatMap(e => e.tag ? [e.tag] : [])),
        m = 65;
    for (let e of f)
        if (!e.tag) {
            for (; p.has(String.fromCharCode(m));) m++;
            e.tag = String.fromCharCode(m), p.add(e.tag)
        } let h = f.map(e => e.labelPrice).concat(r),
        g = Math.max(...h) - Math.min(...h) || Math.abs(r) * .01 || 1,
        _ = D(f.map((e, t) => ({
            price: e.labelPrice,
            text: e.name,
            tag: e.tag,
            color: e.color,
            group: t
        })), g * .06),
        v = f.flatMap((e, t) => e.shapes.map(n => ({
            ...n,
            group: t,
            evidence: e.evidence
        })));
    for (let e of _) {
        let t = f[e.group].zone;
        v.push({
            type: `text`,
            anchors: [{
                time: a + o * 2,
                price: e.y
            }],
            color: e.color,
            text: e.text,
            tag: e.tag,
            role: `label`,
            group: e.group,
            evidence: f[e.group].evidence,
            ...t ? {
                zone: t
            } : {}
        })
    }
    if (e) {
        let t = new Set([...n].filter(e => e === `liquidity` || e === `pd` || e === `spikes`));
        t.size && v.push(...S(e, t, i, a, s).map((e, t) => ({
            ...e,
            group: 100 + t
        })))
    }
    return v
}

function k(e, t, n, r, i = []) {
    let a = [],
        o = e.filter(e => e.tag && c(e.evidence));
    o.forEach((e, o) => {
        let s = 200 + o,
            c = (e.top + e.bottom) / 2;
        e.kind === `sr` ? (a.push({
            type: `horizontalLine`,
            anchors: [{
                time: t,
                price: c
            }],
            color: r.muted,
            dashed: !0,
            showPrice: !0,
            role: `line`,
            group: s,
            evidence: e.evidence
        }), e.top > e.bottom && a.push({
            type: `rectangle`,
            anchors: [{
                time: e.time,
                price: e.bottom
            }, {
                time: t,
                price: e.top
            }],
            color: r.muted,
            fill: .08,
            role: `band`,
            group: s,
            evidence: e.evidence
        })) : e.line ? a.push({
            type: `trendLine`,
            anchors: [{
                time: e.time,
                price: c
            }, {
                time: t,
                price: c
            }],
            color: r.primary,
            dashed: e.name.startsWith(`BOS`),
            role: `line`,
            group: s,
            evidence: e.evidence
        }) : a.push({
            type: `rectangle`,
            anchors: [{
                time: e.time,
                price: e.top
            }, {
                time: C(i, e.time, e.top, e.bottom, n, 2),
                price: e.bottom
            }],
            color: r.primary,
            fill: e.kind === `ob` ? .12 : .07,
            dashed: e.kind === `fvg`,
            role: `zone`,
            extend: !1,
            group: s,
            evidence: e.evidence
        })
    });
    let s = o.map(e => (e.top + e.bottom) / 2),
        l = s.length && (Math.max(...s) - Math.min(...s) || Math.abs(s[0]) * .01) || 1;
    for (let e of D(o.map((e, t) => ({
            price: (e.top + e.bottom) / 2,
            i: t
        })), l * .06)) {
        let s = o[e.i],
            c = !s.line && (s.kind === `fvg` || s.kind === `ob`) ? {
                from: s.time,
                to: C(i, s.time, s.top, s.bottom, n, 2),
                top: s.top,
                bottom: s.bottom,
                align: s.kind === `fvg` ? `top` : `bottom`
            } : void 0;
        a.push({
            type: `text`,
            anchors: [{
                time: t + n * 2,
                price: e.y
            }],
            color: r.primary,
            text: s.name,
            tag: s.tag,
            role: `label`,
            group: 200 + e.i,
            evidence: s.evidence,
            ...c ? {
                zone: c
            } : {}
        })
    }
    return e.filter(e => e.kind === `spikes` && c(e.evidence)).forEach((e, t) => a.push({
        type: `dot`,
        anchors: [{
            time: e.time,
            price: e.top
        }],
        color: r.primary,
        group: 400 + t,
        evidence: e.evidence
    })), a
}
export {
    r as a, c, i, _ as l, O as n, b as o, k as r, g as s, E as t
};