import {
    $t as e,
    Cn as t,
    Dn as n,
    Dt as r,
    E as i,
    H as a,
    Jt as o,
    Ln as s,
    On as c,
    Pt as l,
    Rn as u,
    Rt as d,
    Tn as f,
    Vt as p,
    X as m,
    Z as h,
    _ as g,
    _n as _,
    bn as v,
    bt as y,
    d as ee,
    f as b,
    ft as te,
    g as x,
    i as S,
    it as ne,
    jn as re,
    ln as ie,
    mt as C,
    ot as ae,
    pn as w,
    qt as oe,
    rt as se,
    t as ce,
    tn as T,
    v as le,
    vn as ue,
    xt as de,
    zt as E
} from "./dist-CkmDLZ_z.js";
import {
    M as D,
    N as fe,
    O as pe,
    o as me,
    p as he,
    v as ge,
    w as _e,
    y as O
} from "./gpuContexts-vx7rTajy-DV63blRW.js";
import {
    $r as ve,
    $t as ye,
    Ar as be,
    At as xe,
    B as Se,
    Bi as Ce,
    C as we,
    Cn as Te,
    Ct as Ee,
    Dn as De,
    Dr as Oe,
    En as ke,
    Fr as Ae,
    Ft as je,
    Gn as k,
    Gt as Me,
    H as Ne,
    Hn as Pe,
    I as Fe,
    Ii as Ie,
    It as Le,
    Jn as Re,
    Jt as ze,
    Kn as Be,
    Li as Ve,
    Lr as He,
    Lt as A,
    M as Ue,
    Mr as We,
    Ni as Ge,
    Nn as j,
    On as Ke,
    Or as qe,
    P as M,
    Pn as Je,
    Pr as Ye,
    Pt as Xe,
    Q as Ze,
    Qn as Qe,
    Qr as $e,
    R as et,
    S as tt,
    Si as nt,
    Sn as rt,
    Sr as it,
    Tn as at,
    Tr as ot,
    Tt as st,
    U as ct,
    Un as lt,
    Vn as ut,
    Vr as dt,
    Vt as ft,
    W as pt,
    Wi as mt,
    Wr as ht,
    Wt as gt,
    X as _t,
    Xt as vt,
    Yn as yt,
    Yr as bt,
    Z as xt,
    Zr as St,
    _n as Ct,
    _r as wt,
    _t as Tt,
    ai as Et,
    b as Dt,
    bi as Ot,
    c as kt,
    ci as At,
    cr as jt,
    ct as N,
    di as Mt,
    dr as Nt,
    dt as Pt,
    en as Ft,
    et as It,
    f as Lt,
    ft as P,
    g as Rt,
    gi as zt,
    gn as Bt,
    gt as Vt,
    hr as Ht,
    ht as Ut,
    i as Wt,
    ii as Gt,
    in as Kt,
    ir as qt,
    it as Jt,
    j as Yt,
    jn as Xt,
    k as Zt,
    kt as F,
    ln as Qt,
    lr as $t,
    mr as en,
    pn as tn,
    pr as nn,
    qr as rn,
    ri as an,
    rn as on,
    rr as sn,
    s as cn,
    sn as ln,
    sr as un,
    st as dn,
    t as fn,
    tn as pn,
    u as mn,
    ui as hn,
    un as gn,
    ut as _n,
    v as vn,
    vt as yn,
    w as bn,
    wt as xn,
    xi as Sn,
    xn as Cn,
    xr as wn,
    yi as Tn,
    yt as En,
    z as Dn,
    zi as On,
    zr as kn,
    zt as An
} from "./dist-CAYyRfQ1.js";
import {
    n as jn
} from "./indicatorLabel-DBpOplOo-Bq98CWz9.js";
var Mn = 864e5,
    Nn = 10;

function Pn(n, i) {
    let a = e(n);
    if (!a || !r(a) || i.length < 2) return null;
    let o = (n?.sessions ?? []).flatMap(e => {
        let n = t(e.start),
            r = t(e.end);
        return n === null || r === null ? [] : [{
            startMinute: n,
            endMinute: r
        }]
    });
    if (o.length === 0) return null;
    let s = S(i),
        c = 1 / 0;
    for (let e = Math.max(1, i.length - Nn); e < i.length; e++) {
        let t = (i[e].time - i[e - 1].time) * s;
        t > 0 && t < c && (c = t)
    }
    if (!(c < Mn)) return null;
    let l = {
        timeZone: a,
        windows: o,
        startMinute: o[0].startMinute,
        endMinute: o[o.length - 1].endMinute
    };
    return e => et(e * s, l)
}
var Fn = {
        role: `chart`,
        summary: `{what}. Last price {close}.`,
        empty: `Chart, no data.`,
        view: `Showing {count} bars, {from} to {to}. High {high}, low {low}.`,
        bar: `{time}: open {open}, high {high}, low {low}, close {close}, volume {volume}.`,
        keys: `Arrow keys scroll and zoom, Home and End go to the start and the end. Comma and period read the bars one at a time.`
    },
    In = (e, t) => e.replace(/\{(\w+)\}/g, (e, n) => n in t ? String(t[n]) : e),
    Ln = [`role`, `aria-roledescription`, `aria-label`, `aria-describedby`],
    Rn = 400,
    zn = 1e3,
    Bn = class {
        live;
        help;
        labels;
        cursor = null;
        viewTimer = null;
        before = new Map;
        summaryAt = 0;
        summaryTimer = null;
        onBlur = () => {
            this.cursor = null, this.source.showBar(null)
        };
        constructor(e, t, n = {}) {
            this.container = e, this.source = t, this.labels = {
                ...Fn,
                ...n
            };
            for (let t of Ln) this.before.set(t, e.getAttribute(t));
            e.setAttribute(`role`, `application`), this.help = Vn(`div`, `tc-sr-only`), this.help.id = `tc-chart-keys-${Math.random().toString(36).slice(2,10)}`, e.setAttribute(`aria-describedby`, this.help.id), this.live = Vn(`div`, `tc-sr-only tc-sr-live`), this.live.setAttribute(`aria-live`, `polite`), this.live.setAttribute(`aria-atomic`, `true`), e.append(this.help, this.live), e.addEventListener(`blur`, this.onBlur), this.applyLabels()
        }
        setLabels(e) {
            this.labels = {
                ...Fn,
                ...e
            }, this.applyLabels()
        }
        refresh(e = !1) {
            let t = zn - (Date.now() - this.summaryAt);
            if (e || t <= 0 || this.container.getAttribute(`aria-label`) === this.labels.empty) {
                this.summaryTimer && clearTimeout(this.summaryTimer), this.summaryTimer = null, this.summaryAt = Date.now(), this.container.setAttribute(`aria-label`, this.summary());
                return
            }
            this.summaryTimer ??= setTimeout(() => {
                this.summaryTimer = null, this.refresh(!0)
            }, t)
        }
        viewMoved() {
            this.cursor = null, this.viewTimer && clearTimeout(this.viewTimer), this.viewTimer = setTimeout(() => {
                this.viewTimer = null, this.say(this.viewText())
            }, Rn)
        }
        readBar(e) {
            let t = this.source.bars();
            if (t.length === 0) {
                this.say(this.labels.empty);
                return
            }
            let {
                to: n
            } = this.source.visibleRange(), r = Math.max(0, Math.min(t.length - 1, Math.floor(n)));
            this.cursor = this.cursor === null ? r : Math.max(0, Math.min(t.length - 1, this.cursor + e));
            let i = t[this.cursor];
            this.source.showBar(i.time);
            let a = this.source.formatPrice;
            this.say(In(this.labels.bar, {
                time: this.source.formatTime(i.time),
                open: a(i.open),
                high: a(i.high),
                low: a(i.low),
                close: a(i.close),
                volume: Hn(i.volume ?? 0)
            }))
        }
        destroy() {
            this.viewTimer && clearTimeout(this.viewTimer), this.summaryTimer && clearTimeout(this.summaryTimer), this.container.removeEventListener(`blur`, this.onBlur);
            for (let [e, t] of this.before) t === null ? this.container.removeAttribute(e) : this.container.setAttribute(e, t);
            this.help.remove(), this.live.remove()
        }
        applyLabels() {
            this.container.setAttribute(`aria-roledescription`, this.labels.role), this.help.textContent = this.labels.keys, this.refresh(!0)
        }
        summary() {
            let e = this.source.bars();
            if (e.length === 0) return this.labels.empty;
            let t = this.source.chartType(),
                n = [this.source.symbol(), this.labels.typeName ? this.labels.typeName(t) : t, this.source.timeframe()].filter(Boolean).join(`, `);
            return In(this.labels.summary, {
                what: n,
                close: this.source.formatPrice(e[e.length - 1].close)
            })
        }
        viewText() {
            let e = this.source.bars();
            if (e.length === 0) return this.labels.empty;
            let t = this.source.visibleRange(),
                n = Math.max(0, Math.min(e.length - 1, Math.ceil(t.from))),
                r = Math.max(n, Math.min(e.length - 1, Math.floor(t.to))),
                i = -1 / 0,
                a = 1 / 0;
            for (let t = n; t <= r; t++) i = Math.max(i, e[t].high), a = Math.min(a, e[t].low);
            return In(this.labels.view, {
                count: r - n + 1,
                from: this.source.formatTime(e[n].time),
                to: this.source.formatTime(e[r].time),
                high: this.source.formatPrice(i),
                low: this.source.formatPrice(a)
            })
        }
        say(e) {
            this.live.textContent = e
        }
    };

function Vn(e, t) {
    let n = document.createElement(e);
    return n.className = t, Object.assign(n.style, {
        position: `absolute`,
        width: `1px`,
        height: `1px`,
        margin: `-1px`,
        padding: `0`,
        overflow: `hidden`,
        clip: `rect(0 0 0 0)`,
        whiteSpace: `nowrap`,
        border: `0`
    }), n
}

function Hn(e) {
    return Number.isInteger(e) ? String(e) : e.toFixed(2)
}

function Un(e) {
    switch (e) {
        case `candlestick`:
        case `heikinAshi`:
        case `smoothedHeikinAshi`:
        case `lineBreak`:
        case `rangeBars`:
            return new Bt;
        case `line`:
            return new kt;
        case `area`:
            return new pn;
        case `bar`:
            return new Fe;
        case `hollowCandle`:
            return new ze;
        case `baseline`:
            return new Zt;
        case `renko`:
            return new xt;
        case `kagi`:
            return new $e;
        case `pointAndFigure`:
            return new Qt;
        case `volumeCandles`:
            return new Cn;
        case `equivolume`:
            return new xe;
        case `hlcArea`:
            return new Re;
        case `stepLine`:
            return new At;
        case `lineWithMarkers`:
            return new dt;
        case `hiLo`:
            return new Xt;
        case `footprint`:
            return new F;
        case `columns`:
            return new He;
        case `hlcBars`:
            return new Nt;
        case `dots`:
            return new sn;
        case `stepArea`:
            return new Ce;
        case `spline`:
            return new Ge;
        default:
            return new Bt
    }
}

function Wn(e, t, n = {}, r, i) {
    if (t.length === 0) return t;
    switch (e) {
        case `heikinAshi`:
            return tn(t);
        case `smoothedHeikinAshi`:
            return pt(t, n.smoothedHeikinAshi?.period);
        case `renko`: {
            let e = n.renko?.boxSize;
            return typeof e == `number` ? Qe(t, {
                brickSize: e
            }, i) : Qe(t, {
                brickSize: 0,
                useATR: !0,
                atrPeriod: n.renko?.atrPeriod ?? 14
            }, i)
        }
        case `lineBreak`:
            return De(t, n.lineBreak?.lines ?? 3);
        case `kagi`:
            return Tn(t, n.kagi?.reversal ?? 4, n.kagi?.reversalType ?? `percent`, i);
        case `pointAndFigure`:
            return Kn(t, n, i).columns;
        case `rangeBars`:
            return on(t, {
                rangeSize: tr(t, n, r),
                includeForming: !0
            }, i);
        default:
            return t
    }
}

function Gn(e) {
    switch (e) {
        case `heikinAshi`:
        case `smoothedHeikinAshi`:
        case `renko`:
        case `lineBreak`:
        case `kagi`:
        case `pointAndFigure`:
        case `rangeBars`:
            return !0;
        default:
            return !1
    }
}

function I(e) {
    return e !== `heikinAshi` && e !== `smoothedHeikinAshi` && Gn(e)
}

function Kn(e, t = {}, n) {
    return ft(e, Yn(e, t), t.pointAndFigure?.reversal ?? 3, n)
}
var qn = 50,
    Jn = .01;

function Yn(e, t = {}) {
    let n = t.pointAndFigure?.boxSize;
    if (typeof n == `number`) return n;
    let r = Xn(e, e.length > 1 ? e.length - 1 : e.length);
    return r > 0 ? L(le(r / qn, !0)) : Math.abs(e[e.length - 1]?.close ?? 0) * Jn || 1
}

function Xn(e, t) {
    let n = -1 / 0,
        r = 1 / 0;
    for (let i = 0; i < t; i++) e[i].high > n && (n = e[i].high), e[i].low < r && (r = e[i].low);
    let i = n - r;
    return Number.isFinite(i) ? i : 0
}
var Zn = 100,
    Qn = 3,
    $n = .01,
    er = 15,
    L = e => Number(e.toPrecision(er));

function tr(e, t = {}, n) {
    let r = t.rangeBars?.range;
    if (typeof r == `number`) return r;
    let i = e.length >= Qn ? rr(e) : 0,
        a = Math.abs(e[e.length - 1]?.close ?? 0);
    return or(L(le(i > 0 ? i : a * $n || 1, !0)), n)
}

function nr(e) {
    let t = e.length - 1;
    return {
        from: Math.max(0, t - Zn),
        end: t
    }
}

function rr(e) {
    let {
        from: t,
        end: n
    } = nr(e), r = 0;
    for (let i = t; i < n; i++) {
        let {
            high: t,
            low: n
        } = e[i], a = i > 0 ? e[i - 1].close : n;
        r += Math.max(t - n, Math.abs(t - a), Math.abs(n - a))
    }
    return n > t ? r / (n - t) : 0
}

function ir(e, t) {
    let {
        from: n,
        end: r
    } = nr(e);
    if (r <= n) return t(e[e.length - 1]?.close ?? 0);
    let i = -1 / 0,
        a = 1 / 0;
    for (let t = n; t < r; t++) i = Math.max(i, e[t].high), a = Math.min(a, e[t].low);
    return ar(t(i), t(a))
}

function ar(e, t) {
    return e === void 0 ? t : t === void 0 ? e : Math.max(e, t)
}

function or(e, t) {
    return t === void 0 || !(t > 0) ? e : L(Math.max(1, Math.round(e / t)) * t)
}

function sr(e, t) {
    let n = t?.(e);
    return n ? n.createRenderer() : Un(e)
}

function cr(e, t, n, r, i, a) {
    if (t.length === 0) return t;
    let o = n?.(e);
    return o?.transform ? o.transform(t) : Wn(e, t, r, i, a)
}
var lr = class {
    timer = null;
    delayMs = 0;
    key = null;
    constructor(e) {
        this.save = e
    }
    enable(e, t) {
        this.key = e, this.delayMs = t
    }
    disable() {
        this.key = null, this.delayMs = 0, this.cancel()
    }
    schedule() {
        this.delayMs <= 0 || !this.key || (this.timer && clearTimeout(this.timer), this.timer = setTimeout(() => {
            this.timer = null, this.key && this.save(this.key)
        }, this.delayMs))
    }
    cancel() {
        this.timer &&= (clearTimeout(this.timer), null)
    }
    isEnabled() {
        return this.delayMs > 0 && this.key !== null
    }
    hasPending() {
        return this.timer !== null
    }
};

function R(e) {
    if (!e || typeof e.time != `number` || !Number.isFinite(e.time)) return !1;
    let {
        open: t,
        high: n,
        low: r,
        close: i
    } = e;
    return !(!isFinite(t) || !isFinite(n) || !isFinite(r) || !isFinite(i) || t < 0 || n < 0 || r < 0 || i < 0 || n < r || e.volume !== void 0 && (!isFinite(e.volume) || e.volume < 0))
}

function ur(e) {
    return e.volume !== void 0 && e.high >= e.open && e.high >= e.close && e.low <= e.open && e.low <= e.close && (e.buyVolume === void 0 || a(e) === e.buyVolume)
}

function z(e) {
    let {
        buyVolume: t,
        ...n
    } = e, r = {
        ...n,
        high: Math.max(e.open, e.high, e.low, e.close),
        low: Math.min(e.open, e.high, e.low, e.close),
        volume: e.volume === void 0 ? 0 : Math.max(0, e.volume)
    }, i = a({
        volume: r.volume,
        buyVolume: e.buyVolume
    });
    return i !== null && (r.buyVolume = i), r
}

function dr(e, t) {
    return e === t || e.time === t.time && e.open === t.open && e.high === t.high && e.low === t.low && e.close === t.close && e.volume === t.volume && e.buyVolume === t.buyVolume
}

function fr(e, t) {
    for (let n = e.length - 1; n >= 0; n--) {
        if (e[n].time === t) return n;
        if (e[n].time < t) return -1
    }
    return -1
}
var pr = {
    index: -1,
    changed: !1
};

function mr(e, t) {
    if (e.length === 0) return t;
    let n = T(t);
    return S(e) === 1 ? n : n / 1e3
}

function hr(e, t) {
    let n = mr(e, t.time);
    return n === t.time ? t : {
        ...t,
        time: n
    }
}
var gr = class {
        data = [];
        changes = 0;
        withSeriesTime(e) {
            return hr(this.data, e)
        }
        getData() {
            return this.data
        }
        version() {
            return this.changes
        }
        setData(e) {
            let t = [];
            for (let n = 0; n < e.length; n++) {
                let r = e[n];
                R(r) && t.push(ur(r) ? r : z(r))
            }
            this.data = t, this.changes++
        }
        prependBars(e) {
            let t = this.data.length > 0 ? this.data[0].time : 1 / 0,
                n = [];
            for (let r = 0; r < e.length; r++) {
                if (!R(e[r])) continue;
                let i = this.withSeriesTime(e[r]);
                i.time >= t || n.push(ur(i) ? i : z(i))
            }
            if (n.length === 0) return 0;
            n.sort((e, t) => e.time - t.time);
            let r = 0;
            for (let e = 0; e < n.length; e++) r > 0 && n[r - 1].time === n[e].time || (n[r++] = n[e]);
            return n.length = r, this.data = n.concat(this.data), this.changes++, r
        }
        appendBar(e) {
            R(e) && (this.data.push(z(this.withSeriesTime(e))), this.changes++)
        }
        updateLastBar(e) {
            if (!R(e)) return;
            let t = z(this.withSeriesTime(e));
            if (this.changes++, this.data.length === 0) {
                this.data.push(t);
                return
            }
            this.data[this.data.length - 1] = t
        }
        replaceBar(e) {
            if (!R(e)) return pr;
            let t = this.withSeriesTime(e),
                n = fr(this.data, t.time);
            if (n < 0) return pr;
            let r = z(t);
            return dr(this.data[n], r) ? {
                index: n,
                changed: !1
            } : (this.data[n] = r, this.changes++, {
                index: n,
                changed: !0
            })
        }
        updateLastBarFromTick(e) {
            this.data.length !== 0 && (!isFinite(e.price) || e.price < 0 || e.volume !== void 0 && (!isFinite(e.volume) || e.volume < 0) || (this.data[this.data.length - 1] = i(this.data[this.data.length - 1], this.withSeriesTime(e)), this.changes++))
        }
        getLength() {
            return this.data.length
        }
        clear() {
            this.data = [], this.changes++
        }
    },
    B = {
        to: `none`,
        index: -1,
        changed: !1
    };

function _r(e, t) {
    let n = e[e.length - 1];
    if (!n) return `append`;
    let r = T(t.time),
        i = T(n.time);
    return r > i ? `append` : r === i ? `update` : `stale`
}

function vr(e) {
    return [e.time, e.open, e.high, e.low, e.close].every(Number.isFinite)
}
var yr = class {
    shown = new gr;
    whole = null;
    aside = null;
    shownRevision = 0;
    constructor(e, t = () => {}) {
        this.hoursFilter = e, this.onLiveChange = t
    }
    bars() {
        return this.shown.getData()
    }
    length() {
        return this.shown.getLength()
    }
    revision() {
        return this.shownRevision
    }
    version() {
        return this.shown.version()
    }
    liveBars() {
        return this.aside?.getData() ?? this.whole ?? this.shown.getData()
    }
    load(e) {
        if (this.aside) {
            this.aside.setData(e), this.onLiveChange({
                kind: `series`
            });
            return
        }
        this.shown.setData(this.regularOnly(e))
    }
    prepend(e) {
        if (this.aside) {
            let t = this.aside.prependBars(e);
            return t > 0 && this.onLiveChange({
                kind: `older`,
                taken: t
            }), {
                added: 0,
                taken: t
            }
        }
        let t = null,
            n = e;
        if (this.whole) {
            let r = this.whole[0]?.time,
                i = new Set,
                a = e.filter(vr).map(e => this.inSeriesUnit(e)).filter(e => (r === void 0 || e.time < r) && !i.has(e.time) && i.add(e.time)).sort((e, t) => e.time - t.time);
            this.whole = [...a, ...this.whole];
            let o = this.hoursFilter(this.whole);
            t = a.length, n = o ? a.filter(e => o(e.time)) : a
        }
        let r = this.shown.prependBars(n);
        return {
            added: r,
            taken: t ?? r
        }
    }
    mergeSnapshot(e) {
        if (this.aside) return this.aside.setData(br(this.aside.getData(), e) ?? e), this.onLiveChange({
            kind: `series`
        }), !0;
        let t = br(this.whole ?? this.shown.getData(), e);
        return t ? (this.shown.setData(this.regularOnly(t)), !0) : !1
    }
    refilter() {
        if (this.aside) return this.onLiveChange({
            kind: `hours`
        }), !1;
        let e = this.whole ?? this.shown.getData().slice();
        return !this.whole && !this.hoursFilter(e) ? !1 : (this.shown.setData(this.regularOnly(e)), !0)
    }
    append(e) {
        if (this.aside) return this.aside.appendBar(e), this.wrote(`aside`, !1);
        let t = this.inSeriesUnit(e),
            n = this.startWholeSeries(t, `append`);
        if (!this.take(t, `append`)) return this.wrote(`hidden`, n);
        let r = this.shown.getLength();
        return this.shown.appendBar(t), {
            to: `shown`,
            before: r,
            refiltered: n
        }
    }
    appendMany(e) {
        if (this.aside) {
            for (let t of e) this.aside.appendBar(t);
            return {
                shown: 0,
                before: this.shown.getLength(),
                refiltered: !1,
                aside: !0
            }
        }
        let t = !1,
            n = [];
        for (let r of e) {
            let e = this.inSeriesUnit(r);
            t = this.startWholeSeries(e, `append`) || t, this.take(e, `append`) && n.push(e)
        }
        let r = this.shown.getLength();
        for (let e of n) this.shown.appendBar(e);
        return {
            shown: n.length,
            before: r,
            refiltered: t,
            aside: !1
        }
    }
    updateLast(e) {
        if (this.aside) return this.aside.updateLastBar(e), this.wrote(`aside`, !1);
        let t = this.inSeriesUnit(e),
            n = this.startWholeSeries(t, `update`);
        if (!this.take(t, `update`)) return this.wrote(`hidden`, n);
        let r = this.shown.getLength();
        return this.shown.updateLastBar(t), {
            to: `shown`,
            before: r,
            refiltered: n
        }
    }
    mergeTick(e) {
        if (this.aside) return this.aside.updateLastBarFromTick(e), this.wrote(`aside`, !1);
        let t = this.whole ? this.hoursFilter(this.whole) : null;
        if (t && this.whole && !t(mr(this.whole, e.time))) return this.wrote(`hidden`, !1);
        let n = this.shown.getLength();
        this.shown.updateLastBarFromTick(e);
        let r = this.whole,
            i = this.shown.getData()[this.shown.getLength() - 1];
        return r && i && r.length > 0 && r[r.length - 1].time === i.time && (r[r.length - 1] = i), {
            to: `shown`,
            before: n,
            refiltered: !1
        }
    }
    placeStreamBar(e) {
        if (this.aside) {
            let t = _r(this.aside.getData(), e);
            return t === `append` ? this.aside.appendBar(e) : t === `update` && this.aside.updateLastBar(e), this.wrote(t === `stale` ? `none` : `aside`, !1)
        }
        let t = this.inSeriesUnit(e),
            n = _r(this.whole ?? this.shown.getData(), t);
        if (n === `stale`) return this.wrote(`none`, !1);
        let r = this.startWholeSeries(t, n);
        if (!this.take(t, n)) return this.wrote(`hidden`, r);
        let i = this.shown.getLength(),
            a = _r(this.shown.getData(), t);
        return a === `stale` ? {
            to: `none`,
            before: i,
            refiltered: r
        } : (a === `append` ? this.shown.appendBar(t) : this.shown.updateLastBar(t), {
            to: `shown`,
            before: i,
            refiltered: r
        })
    }
    replace(e) {
        if (this.aside) {
            let {
                index: t,
                changed: n
            } = this.aside.replaceBar(e);
            return t < 0 ? B : (n && this.onLiveChange({
                kind: `bar`,
                time: this.aside.getData()[t].time
            }), {
                to: `aside`,
                index: -1,
                changed: n
            })
        }
        if (!R(e)) return B;
        let t = this.inSeriesUnit(e),
            n = this.whole,
            r = n ? fr(n, t.time) : -1;
        if (n) {
            if (r < 0 || !R(n[r])) return B;
            let e = this.hoursFilter(n);
            if (e && !e(t.time)) return this.replaceHidden(n, r, t)
        }
        let {
            index: i,
            changed: a
        } = this.shown.replaceBar(t);
        return i < 0 ? B : (a && (n && (n[r] = this.shown.getData()[i]), this.shownRevision++), {
            to: `shown`,
            index: i,
            changed: a
        })
    }
    beginReplay() {
        this.aside || (this.aside = new gr, this.aside.setData(this.whole ?? this.shown.getData()))
    }
    endReplay() {
        let e = this.aside;
        return this.aside = null, e ? e.getData() : null
    }
    inHoursShown(e) {
        let t = this.hoursFilter(e);
        return t ? e.filter(e => t(e.time)) : e.slice()
    }
    showReplayed(e) {
        this.shown.setData(e)
    }
    appendReplayed(e) {
        this.shown.appendBar(e)
    }
    updateReplayed(e) {
        this.shown.updateLastBar(e)
    }
    inSeriesUnit(e) {
        return hr(this.whole ?? this.shown.getData(), e)
    }
    replaceHidden(e, t, n) {
        let r = z(n),
            i = !dr(e[t], r);
        return i && (e[t] = r), {
            to: `hidden`,
            index: -1,
            changed: i
        }
    }
    wrote(e, t) {
        return {
            to: e,
            before: this.shown.getLength(),
            refiltered: t
        }
    }
    regularOnly(e) {
        let t = this.hoursFilter(e);
        return this.whole = t ? e.slice() : null, t ? e.filter(e => t(e.time)) : e
    }
    startWholeSeries(e, t) {
        if (this.whole) return !1;
        let n = this.shown.getData(),
            r = n.slice(-12),
            i = t === `append` || r.length === 0 ? [...r, e] : [...r.slice(0, -1), e];
        if (!this.hoursFilter(i)) return !1;
        this.whole = n.slice();
        let a = this.hoursFilter(this.whole.length > 1 ? this.whole : i);
        return !a || !n.some(e => !a(e.time)) ? !1 : (this.shown.setData(n.filter(e => a(e.time))), !0)
    }
    take(e, t) {
        let n = this.whole;
        if (!n) return !0;
        t === `append` || n.length === 0 ? n.push(e) : n[n.length - 1] = e;
        let r = this.hoursFilter(n);
        return !r || r(e.time)
    }
};

function br(e, t) {
    let n = t[0]?.time,
        r = 0;
    for (; n !== void 0 && r < e.length && e[r].time < n;) r++;
    return r === 0 || r === e.length ? null : e.slice(0, r).concat(t)
}
var xr = 1 / 3,
    Sr = class {
        auto;
        preferred;
        pending = !0;
        arriving = !0;
        spacing = s[_];
        constructor(e) {
            this.auto = e, this.preferred = e
        }
        snapshot() {
            return {
                auto: this.auto,
                pending: this.pending,
                arriving: this.arriving
            }
        }
        restore(e) {
            this.auto = e.auto, this.pending = e.pending, this.arriving = e.arriving
        }
        setSpacing(e) {
            this.spacing = e
        }
        isAuto() {
            return this.auto
        }
        shouldFit() {
            return this.auto || this.pending
        }
        setAuto(e, t) {
            this.auto = e, this.preferred = e, !e && t && (this.arriving = !1)
        }
        hold() {
            this.auto = !1, this.pending = !1
        }
        resume() {
            this.auto = !0
        }
        newSeries(e) {
            this.auto = this.preferred, this.pending = !0, this.arriving = e
        }
        settle(e, t) {
            if (!this.pending || t === 0 || e.chartRect.width <= 0) return;
            let n = e.offset <= 0 && t * (e.barWidth + e.barSpacing) - e.offset <= e.chartRect.width;
            this.arriving && n || (this.pending = !1)
        }
        fit(e, t, n, r) {
            if (t.length === 0) return;
            let i = Math.max(0, n.visibleRange.from),
                a = Math.min(n.visibleRange.to, t.length - 1),
                o = Tr(Tr(ne(t, i, a, 0), r.overlayRange(i, a)), r.compareRange(t, n)),
                s = r.volumeRatio(t, i, a),
                {
                    priceMargin: c,
                    volumeGap: l
                } = this.spacing,
                u = (s === null ? c : s + l) + Cr(r.footRoom?.(t, n) ?? 0, n.chartRect.height);
            e.setScaleMargins(e.isInvertScale() ? {
                top: u,
                bottom: c
            } : {
                top: c,
                bottom: u
            }), e.fitToPrices(o.min, o.max)
        }
    };

function Cr(e, t) {
    return !(e > 0) || !(t > 0) ? 0 : Math.min(xr, e / t)
}

function wr(e, t, n) {
    for (let r = t; r <= n; r++)
        if (e[r].volume > 0) return !0;
    return !1
}

function Tr(e, t) {
    return e ? t ? {
        min: Math.min(e.min, t.min),
        max: Math.max(e.max, t.max)
    } : e : t
}
var Er = 2e4,
    Dr = 864e5,
    Or = {
        s: 1e3,
        m: 6e4,
        h: 36e5,
        d: Dr,
        w: 7 * Dr
    };

function kr(e, t) {
    if (e !== null) {
        if (o(e) !== null) return 1 / 0;
        let t = h(e),
            n = t ? Or[t.unit] : void 0;
        if (t && n !== void 0) return t.count * n;
        if (t) return 1 / 0
    }
    if (t.length < 2) return 1 / 0;
    let n = (t[t.length - 1].time - t[t.length - 2].time) * S(t);
    return n > 0 && n < Dr ? n : 1 / 0
}

function Ar(e, t, n, r) {
    if (typeof e == `number`) return e;
    let i = t ? Mr(t) : null;
    if (i) return i;
    let a = Ye(n);
    if (!(a > 0)) return 0;
    let o = r !== void 0 && r > 0 ? Math.max(1, Math.round(a / r)) * r : a;
    return Number(o.toPrecision(12))
}

function jr(e, t, n) {
    let r = e.length;
    if (r === 0) return `later`;
    let i = S(e),
        a = e[r - 1].time * i;
    if (t >= a) return t < a + n ? a : `later`;
    let o = 0,
        s = r - 1;
    for (; o < s;) {
        let n = o + s + 1 >> 1;
        e[n].time * i <= t ? o = n : s = n - 1
    }
    let c = e[o].time * i;
    return c <= t && t < c + n ? c : null
}

function Mr(e) {
    let t = 1 / 0;
    for (let n of e) {
        let e = n.levels.map(e => e.price).filter(e => Number.isFinite(e)).sort((e, t) => e - t);
        for (let n = 1; n < e.length; n++) {
            let r = e[n] - e[n - 1];
            r > 0 && r < t && (t = r)
        }
    }
    return Number.isFinite(t) ? Number(t.toPrecision(12)) : null
}
var Nr = class {
        later = [];
        cut = null;
        constructor(e, t) {
            this.store = e, this.barOf = t
        }
        recent(e, t, n) {
            if (t !== null) {
                let e = this.barOf(t);
                typeof e == `number` && (this.cut = e);
                let r = n === null ? null : this.barOf(n);
                typeof r == `number` && this.store.set({
                    time: r,
                    levels: []
                })
            }
            return this.live(e)
        }
        live(e) {
            let t = this.settle();
            for (let n of e) t = this.count(n) || t;
            return t
        }
        settle() {
            if (this.later.length === 0) return !1;
            let e = this.later;
            this.later = [];
            let t = !1;
            for (let n of e) t = this.count(n) || t;
            return t
        }
        count(e) {
            let t = this.barOf(e.time);
            return t === null || t === this.cut ? !1 : t === `later` || this.store.getRowSize() <= 0 ? (this.later.push(e), this.later.length > Er && this.later.splice(0, this.later.length - Er), !1) : this.store.add(t, e)
        }
    },
    Pr = 2e3,
    Fr = 2e4,
    Ir = e => Number.isFinite(e.time) && Number.isFinite(e.price) && e.price > 0 && Number.isFinite(e.volume) && e.volume > 0,
    V = e => `${e.time}|${e.price}|${e.volume}|${e.side??``}`,
    H = class {
        waiting = [];
        told = [];
        head = 0;
        seen = new Map;
        keep;
        holdLimit;
        constructor(e = Pr, t = Fr) {
            this.keep = Math.max(1, Math.floor(e)), this.holdLimit = Math.max(1, Math.floor(t))
        }
        hold() {
            this.waiting ??= []
        }
        recent(e, t) {
            let n = (Array.isArray(e) ? e : []).filter(Ir).sort((e, t) => e.time - t.time),
                r = this.unseen(n),
                i = n.length > 0 && n.length >= t && r[0] === n[0] ? n[0].time : null,
                a = i === null ? null : this.latestBefore(i);
            for (let e of r) this.note(e);
            return {
                fresh: r,
                held: this.release(),
                begins: i,
                before: a
            }
        }
        noRecent() {
            return this.release()
        }
        live(e) {
            let t = e.filter(Ir);
            if (this.waiting) {
                for (let e of t) this.waiting.push(e);
                return this.waiting.length > this.holdLimit && (this.waiting = this.waiting.slice(this.waiting.length - this.holdLimit)), []
            }
            for (let e of t) this.note(e);
            return t
        }
        byHand(e) {
            let t = e.filter(Ir);
            for (let e of t) this.note(e);
            return t
        }
        trades() {
            return this.told.slice(this.head).sort((e, t) => e.time - t.time)
        }
        release() {
            let e = this.waiting;
            if (!e) return [];
            this.waiting = null;
            let t = this.unseen(e);
            for (let e of t) this.note(e);
            return t
        }
        unseen(e) {
            let t = new Map,
                n = [];
            for (let r of e) {
                let e = V(r),
                    i = (t.get(e) ?? 0) + 1;
                t.set(e, i), i > (this.seen.get(e) ?? 0) && n.push(r)
            }
            return n
        }
        latestBefore(e) {
            let t = null;
            for (let n = this.head; n < this.told.length; n++) {
                let r = this.told[n].time;
                r < e && (t === null || r > t) && (t = r)
            }
            return t
        }
        note(e) {
            this.told.push(e);
            let t = V(e);
            this.seen.set(t, (this.seen.get(t) ?? 0) + 1), this.told.length - this.head > this.keep && this.forget(this.told[this.head++]), this.head > this.keep && (this.told = this.told.slice(this.head), this.head = 0)
        }
        forget(e) {
            let t = V(e),
                n = (this.seen.get(t) ?? 0) - 1;
            n > 0 ? this.seen.set(t, n) : this.seen.delete(t)
        }
    },
    Lr = 1e3;

function U(e, t) {
    return e.filter(e => t === `` || e.symbol === void 0 || p(e.symbol, t))
}
var Rr = class {
        orders = [];
        positions = [];
        fills = [];
        realised = 0;
        setOrders(e) {
            this.orders = [...e]
        }
        setPositions(e) {
            this.positions = [...e]
        }
        addFill(e, t) {
            let n = this.named(e, t);
            return this.fills = [...this.fills.slice(-(Lr - 1)), n], this.realised += e.pnl ?? 0, n
        }
        setFills(e, t) {
            this.fills = e.slice(-Lr).map(e => this.named(e, t)), this.realised = e.reduce((e, t) => e + (t.pnl ?? 0), 0)
        }
        getOrders() {
            return [...this.orders]
        }
        getPositions() {
            return [...this.positions]
        }
        getFills() {
            return [...this.fills]
        }
        realisedPnl() {
            return this.realised
        }
        named(e, t) {
            if (e.symbol !== void 0) return e;
            let n = this.positions.find(t => t.id === e.positionId)?.symbol ?? this.orders.find(t => t.id === e.orderId)?.symbol ?? t;
            return n === `` ? e : {
                ...e,
                symbol: n
            }
        }
    },
    zr = class {
        series = null;
        madeAt = null;
        epoch = 0;
        memo = new hn;
        constructor(e) {
            this.sources = e
        }
        get() {
            let e = this.sources.bars();
            if (e.length === 0) return e;
            let t = this.sources.chartType(),
                n = this.sources.chartTypeOptions(),
                r = t === `rangeBars` ? ir(e, e => this.sources.stepAt(e)) : void 0,
                i = this.sources.version(),
                a = this.madeAt;
            return this.series && a && a.version === i && a.type === t && a.options === n && a.step === r && a.epoch === this.epoch ? this.series : (this.series = this.make(t, e, n, r), this.madeAt = {
                version: i,
                type: t,
                options: n,
                step: r,
                epoch: this.epoch
            }, this.series)
        }
        invalidate() {
            this.epoch++
        }
        reset() {
            this.invalidate(), this.memo.clear()
        }
        make(e, t, n, r) {
            let {
                lookup: i
            } = this.sources;
            if (e !== `pointAndFigure` || i(e)) return cr(e, t, i, n, r, this.memo);
            let {
                columns: a,
                boxSize: o
            } = Kn(t, n, this.memo);
            return this.sources.onBoxSize(o), a
        }
    },
    Br = 200,
    Vr = 1e-9,
    Hr = 8,
    W = (e, t, n) => ({
        time: n,
        kind: e,
        orderId: t.id,
        side: t.side,
        type: t.type,
        quantity: t.quantity,
        price: t.price
    }),
    Ur = class {
        list = [];
        known = null;
        filled = new Map;
        constructor(e = Br) {
            this.limit = e
        }
        orders(e, t) {
            let n = new Map(e.map(e => [e.id, {
                    ...e
                }])),
                r = this.known;
            if (this.known = n, r) {
                for (let n of e) {
                    let e = r.get(n.id);
                    e ? (e.price !== n.price || Wr(e, n)) && this.add(W(`moved`, n, t)) : this.add(W(`placed`, n, t))
                }
                for (let [e, i] of r) {
                    if (n.has(e)) continue;
                    let r = this.filled.get(e) ?? 0,
                        a = r >= i.quantity * (1 - Vr);
                    this.filled.delete(e), a || this.add(W(`cancelled`, r > 0 ? {
                        ...i,
                        quantity: Number((i.quantity - r).toPrecision(12))
                    } : i, t))
                }
            }
        }
        rebase() {
            this.known = null, this.filled.clear()
        }
        fill(e) {
            let t = Math.max(0, this.list.length - Hr),
                n = this.list.findIndex((n, r) => r >= t && n.kind === `cancelled` && n.orderId === e.orderId);
            n >= 0 ? this.list.splice(n, 1) : this.known?.has(e.orderId) && this.filled.set(e.orderId, (this.filled.get(e.orderId) ?? 0) + e.quantity);
            let r = {
                time: e.time,
                kind: `filled`,
                orderId: e.orderId,
                side: e.side,
                quantity: e.quantity,
                price: e.price
            };
            e.reason !== void 0 && (r.reason = e.reason), e.pnl !== void 0 && (r.pnl = e.pnl), this.add(r), e.dropped !== void 0 && e.dropped > 0 && this.add({
                time: e.time,
                kind: `cancelled`,
                orderId: e.orderId,
                side: e.side,
                quantity: e.dropped
            })
        }
        error(e, t) {
            this.add({
                time: t,
                kind: `rejected`,
                message: Gr(e)
            })
        }
        entries() {
            return this.list.map(e => ({
                ...e
            }))
        }
        clear() {
            this.list = []
        }
        add(e) {
            this.list.push(e), this.list.length > this.limit && this.list.splice(0, this.list.length - this.limit)
        }
    };

function Wr(e, t) {
    return e.type === t.type && e.stopPrice !== void 0 && t.stopPrice !== void 0 && e.stopPrice !== t.stopPrice
}

function Gr(e) {
    let {
        cause: t
    } = e;
    return t instanceof Error && t.message ? t.message : typeof t == `string` && t ? `${e.message}: ${t}` : e.message
}
var Kr = {
        min: 0,
        max: 100
    },
    qr = class {
        layout = null;
        infos = null;
        styles = new Map;
        constructor(e, t, n) {
            this.manager = e, this.sources = t, this.onLayout = n
        }
        resolved() {
            return this.layout || (this.layout = this.manager.resolve(), this.onLayout(Jr(this.layout))), this.layout
        }
        invalidate() {
            this.layout = null, this.infos = null
        }
        invalidateScales() {
            this.infos = null
        }
        panels(e) {
            if (this.infos) return this.infos;
            let t = e(),
                {
                    from: n,
                    to: r
                } = t.visibleRange;
            return this.infos = this.resolved().panels.map(e => {
                let i = e.config.id,
                    a = e.config.logScale ? this.sources.getPaneValueRange(i, n, r, !0) : null,
                    o = a ?? this.sources.getPaneValueRange(i, n, r) ?? {
                        ...Kr
                    },
                    s = this.styles.get(i);
                return {
                    instanceId: i,
                    members: this.sources.getPaneMembers(i),
                    ...s ? {
                        style: s
                    } : {},
                    rect: e.rect,
                    viewport: {
                        ...t,
                        chartRect: {
                            x: e.rect.x,
                            y: e.rect.y + 20,
                            width: e.rect.width,
                            height: Math.max(0, e.rect.height - 20)
                        },
                        priceRange: o,
                        logScale: a !== null,
                        scaleMode: e.config.percentScale ? `percentage` : `regular`,
                        scaleBaseline: e.config.percentScale ? this.baseline(i, n, r) : void 0,
                        formatPrice: void 0,
                        pricePrecision: void 0,
                        priceUnit: void 0,
                        invertScale: !!e.config.invertScale
                    }
                }
            }), this.infos
        }
        timeAxisTop() {
            let {
                mainChartRect: e,
                panels: t
            } = this.resolved(), n = t.filter(e => e.config.position === `bottom`).reduce((e, t) => e + t.rect.height, 0);
            return e.y + e.height + n
        }
        offChartType() {
            let e = this.sources.getActiveIndicators(),
                t = new Set(e.filter(e => e.offChartType).map(e => e.instanceId)),
                n = new Set;
            for (let r of this.manager.getPanels()) {
                let i = e.filter(e => e.instanceId === r.id || e.pane === r.id);
                i.length > 0 && i.every(e => t.has(e.instanceId)) && n.add(r.id)
            }
            return n
        }
        style(e) {
            return this.styles.get(e)
        }
        setStyle(e, t) {
            return JSON.stringify(t) !== JSON.stringify(this.styles.get(e) ?? null) && (t ? this.styles.set(e, t) : this.styles.delete(e), this.infos = null, !0)
        }
        passStyle(e, t) {
            let n = this.styles.get(e);
            this.styles.delete(e), t && n && this.styles.set(t, n), this.infos = null
        }
        baseline(e, t, n) {
            let r = this.sources.peekOutput(e)?.series,
                i = this.sources.getIndicatorDescriptor(e);
            if (!r || !i) return;
            let a = i.plots ? qt(i.plots)[0]?.key : void 0;
            for (let e = Math.max(0, t); e <= n && e < r.length; e++) {
                let t = r[e];
                if (!t) continue;
                let n = a === void 0 ? Object.values(t).find(e => typeof e == `number` && Number.isFinite(e)) : t[a];
                if (typeof n == `number` && Number.isFinite(n) && n !== 0) return n
            }
        }
    };

function Jr(e) {
    let t = e.mainChartRect,
        n = t.y,
        r = t.y + t.height;
    for (let t of e.panels) t.config.position !== `top` && t.config.position !== `bottom` || (n = Math.min(n, t.rect.y), r = Math.max(r, t.rect.y + t.rect.height));
    return {
        top: n,
        bottom: r
    }
}

function Yr(e) {
    return e.length > 0 ? {
        renames: e
    } : {}
}
var G = (e, t) => JSON.stringify(e) === JSON.stringify(t),
    Xr = class {
        steps;
        snapshot;
        enabled;
        now;
        depth = 0;
        edit = null;
        renames = null;
        constructor(e) {
            this.steps = e.steps, this.snapshot = e.snapshot, this.enabled = e.enabled, this.now = e.now ?? (() => performance.now())
        }
        record(e, t) {
            if (this.depth > 0 || !this.enabled()) return t();
            let n = this.snapshot(),
                r = [],
                i = this.renames;
            this.renames = r;
            let a;
            try {
                a = this.quietly(t)
            } finally {
                this.renames = i
            }
            let o = this.snapshot();
            return G(n, o) || this.push(e, n, o, r), a
        }
        push(e, t, n, r) {
            let i = this.now(),
                a = this.steps.last(),
                o = a?.type === `indicators` ? a.indicators : void 0,
                s = e !== void 0 && o?.subject === e && i - (o.at ?? 0) < 800 && G(o.after, t),
                c = {
                    type: `indicators`,
                    before: null,
                    after: null
                };
            s && o ? G(o.before, n) ? this.steps.dropLast() : this.steps.replaceLast({
                ...c,
                indicators: {
                    ...o,
                    after: n,
                    at: i,
                    ...Yr([...o.renames ?? [], ...r])
                }
            }) : this.steps.push({
                ...c,
                indicators: {
                    before: t,
                    after: n,
                    subject: e,
                    at: i,
                    ...Yr(r)
                }
            })
        }
        quietly(e) {
            this.depth++;
            try {
                return e()
            } finally {
                this.depth--
            }
        }
        renamed(e, t) {
            this.renames?.push([e, t])
        }
        begin(e) {
            this.end(), this.enabled() && (this.edit = {
                subject: e,
                before: this.snapshot()
            }, this.depth++)
        }
        end() {
            let e = this.edit;
            if (!e) return;
            this.edit = null, this.depth--;
            let t = this.snapshot();
            G(t, e.before) || this.steps.push({
                type: `indicators`,
                before: null,
                after: null,
                indicators: {
                    before: e.before,
                    after: t,
                    subject: e.subject,
                    at: this.now()
                }
            })
        }
    },
    Zr = class {
        constructor(e, t, n) {
            this.members = e, this.slots = t, this.handover = n
        }
        ownsPane(e) {
            return this.slots.getPanels().some(t => t.id === e)
        }
        paneOf(e) {
            return this.members.getIndicatorConfig(e)?.pane ?? e
        }
        hostOf(e, t) {
            if (e === t) return null;
            if (this.ownsPane(e)) return e;
            let n = this.members.getIndicatorConfig(e)?.pane;
            return n && n !== t ? n : null
        }
        paneFor(e, t, n, r) {
            if (n) return this.hostOf(n, r);
            if (e.placement !== `overlay`) return null;
            let i = P(e),
                a = i ? w(t[i]) : null;
            return a ? this.hostOf(a.instanceId, r) : null
        }
        sourceOf(e) {
            let t = this.members.getIndicatorDescriptor(e),
                n = t ? P(t) : null;
            return n ? this.members.getIndicatorConfig(e)?.params[n] : void 0
        }
        followSource(e, t) {
            let n = this.members.getIndicatorDescriptor(e),
                r = this.members.getIndicatorConfig(e),
                i = n ? P(n) : null;
            if (n?.placement !== `overlay` || !r || !i || r.params[i] === t) return !1;
            let a = w(r.params[i]),
                o = a ? this.hostOf(a.instanceId, e) : w(t) ? null : r.pane ?? null;
            return (o ?? void 0) !== r.pane && (this.members.setPane(e, o), !0)
        }
        moveHost(e, t) {
            let n = this.members.getIndicatorConfig(e),
                r = this.members.getIndicatorDescriptor(e);
            if (!n || !r) return;
            let i = P(r);
            if (r.placement === `overlay` && i && w(n.params[i])) return;
            if (t === `price`) return r.placement === `overlay` && n.pane ? null : void 0;
            if (t === `new`) return r.placement === `panel` && !this.ownsPane(e) ? null : void 0;
            let a = this.hostOf(t, e);
            return a && a !== n.pane && a !== e ? a : void 0
        }
        isPanel(e) {
            return this.members.getIndicatorDescriptor(e)?.placement === `panel`
        }
        detach(e, t = () => void 0) {
            if (!this.members.getIndicatorConfig(e)) return null;
            let n = this.members.getPaneMembers(e),
                r = this.ownsPane(e) ? n.find(e => this.isPanel(e)) ?? null : null;
            this.members.removeIndicator(e), this.handover.passStyle(e, r), r ? (this.members.setPane(r, null), this.handover.renamePane(e, r)) : this.slots.removePanel(e);
            for (let e of n) e !== r && this.members.setPane(e, r), t(e);
            return n
        }
        move(e, t) {
            let n = this.moveHost(e, t),
                r = this.members.getIndicatorConfig(e);
            if (n === void 0 || !r) return null;
            let i = r.pane,
                a = new Set([e]);
            if (this.ownsPane(e))
                for (let t of this.leavePane(e, n)) a.add(t);
            if (this.members.setPane(e, n), t === `new`) {
                this.slots.addPanel(e, `bottom`);
                for (let t of this.members.getDependents(e)) this.members.getIndicatorConfig(t)?.pane === i && (this.members.setPane(t, e), a.add(t))
            }
            return [...a]
        }
        leavePane(e, t) {
            let n = this.members.getPaneMembers(e),
                r = new Set(this.members.getDependents(e)),
                i = n.filter(e => !r.has(e)),
                a = i.find(e => this.isPanel(e)) ?? null;
            if (this.handover.passStyle(e, a), a) {
                this.members.setPane(a, null), this.handover.renamePane(e, a);
                for (let e of i) e !== a && this.members.setPane(e, a)
            } else {
                this.slots.removePanel(e);
                for (let e of i) this.members.setPane(e, null)
            }
            this.handover.invalidateScales();
            for (let i of n) r.has(i) && this.members.setPane(i, t ?? e);
            return n
        }
    };

function Qr(e, t, n) {
    let r = t.getPanels(),
        i = t.getMaximizedPanel();
    return e.getActiveIndicators().map(t => {
        let a = r.find(e => e.id === t.instanceId),
            o = e.getIndicatorConfig(t.instanceId),
            s = a ? n(t.instanceId) : null;
        return {
            id: t.id,
            instanceId: t.instanceId,
            params: {
                ...t.params
            },
            position: a?.position,
            style: e.getOwnIndicatorStyle(t.instanceId) ?? void 0,
            visible: t.visible,
            levels: o?.levels?.slice(),
            pane: t.pane,
            scale: o?.scale,
            ...o?.intervals ? {
                intervals: e.getIntervals(t.instanceId) ?? void 0
            } : {},
            ...s ? {
                paneStyle: {
                    ...s
                }
            } : {},
            ...a ? {
                paneSize: a.size,
                paneOrder: r.indexOf(a),
                ...a.collapsed ? {
                    paneCollapsed: !0
                } : {},
                ...i === t.instanceId ? {
                    paneMaximized: !0
                } : {},
                ...a.logScale ? {
                    paneLog: !0
                } : {},
                ...a.invertScale ? {
                    paneInvert: !0
                } : {},
                ...a.percentScale ? {
                    panePercent: !0
                } : {}
            } : {}
        }
    })
}

function $r(e, t) {
    for (let [n, r] of t) n.paneSize !== void 0 && e.setPanelSize(r, n.paneSize), (n.paneSize !== void 0 || n.paneCollapsed) && e.setPanelCollapsed(r, !!n.paneCollapsed), n.paneSize !== void 0 && e.setPanelScale(r, {
        log: !!n.paneLog,
        invert: !!n.paneInvert,
        percent: !!n.panePercent
    });
    let n = t.filter(([e]) => e.paneOrder !== void 0).sort(([e], [t]) => (e.paneOrder ?? 0) - (t.paneOrder ?? 0)).map(([, e]) => e);
    n.length > 1 && e.orderPanels(n);
    let r = t.find(([e]) => e.paneMaximized);
    e.setMaximizedPanel(r ? r[1] : null)
}

function ei(e) {
    let t = new Map(e.map(e => [e.instanceId, e])),
        n = [],
        r = new Set,
        i = new Set,
        a = e => {
            if (r.has(e.instanceId) || i.has(e.instanceId)) return;
            i.add(e.instanceId);
            let o = [e.pane, ...Object.values(e.params).map(e => w(e)?.instanceId)];
            for (let e of o) {
                let n = e ? t.get(e) : void 0;
                n && a(n)
            }
            i.delete(e.instanceId), r.add(e.instanceId), n.push(e)
        };
    for (let t of e) a(t);
    return n
}

function ti(e, t) {
    return e.id === t.id && (e.pane ?? null) === (t.pane ?? null) && (e.scale ?? null) === (t.scale ?? null) && e.position === void 0 == (t.position === void 0)
}

function ni(e, t) {
    let n = new Map(t.map(e => [e.instanceId, e])),
        r = new Set;
    for (let t of e) {
        let e = n.get(t.instanceId);
        e && ti(t, e) && ri(t, e) && r.add(t.instanceId)
    }
    for (let t of e) t.pane && !r.has(t.pane) && r.delete(t.instanceId);
    return r
}

function ri(e, t) {
    let n = Object.keys(e.params);
    return n.length === Object.keys(t.params).length && n.every(e => e in t.params)
}

function ii(e, t) {
    let n = {
        ...e
    };
    for (let [e, r] of Object.entries(n)) {
        let i = w(r),
            a = i && t.get(i.instanceId);
        a && (n[e] = f(a, i.key))
    }
    return n
}

function ai(e, t) {
    let n = t.symbol;
    return _n.has(e) && typeof n == `string` ? n.trim() : ``
}
var oi = class {
        asked = new Set;
        constructor(e, t) {
            this.readers = e, this.held = t
        }
        required() {
            let e = new Set;
            for (let t of this.readers.getActiveIndicators()) {
                let n = ai(t.id, t.params);
                n && e.add(n)
            }
            return [...e]
        }
        readersOf(e) {
            let t = e.trim();
            return this.readers.getActiveIndicators().filter(e => _n.has(e.id) && String(e.params.symbol ?? ``).trim() === t).map(e => e.instanceId)
        }
        given(e) {
            this.asked.delete(e.trim())
        }
        forgetUnread() {
            let e = new Set(this.required());
            for (let t of this.asked) e.has(t) || this.asked.delete(t)
        }
        toAsk(e) {
            this.forgetUnread();
            let t = this.readers.getIndicatorConfig(e),
                n = t ? ai(t.id, t.params) : ``;
            return !n || this.held.has(n) || this.asked.has(n) ? null : (this.asked.add(n), n)
        }
    },
    si = (e, t) => e.x >= t.x && e.x <= t.x + t.width && e.y >= t.y && e.y <= t.y + t.height;

function ci(e, t, n, r) {
    if (!si(e, t)) {
        for (let t of n) {
            let n = r(t.id);
            if (n && si(e, n.chartRect)) return t.id
        }
        return null
    }
}

function li(e, t, n, r) {
    if (!e || e.position !== `top` && e.position !== `bottom` || t) return null;
    let i = n();
    return !i || i.chartRect.height < 24 ? null : {
        ...i,
        data: r()
    }
}

function ui(e, t, n) {
    return !n && e.some(e => e.id === t)
}
var di = 5e3,
    fi = 6e4,
    pi = 500,
    mi = class {
        loader = null;
        pageSize = 500;
        loading = !1;
        exhausted = !1;
        failures = 0;
        retryAt = 0;
        seq = 0;
        inFlight = null;
        constructor(e) {
            this.host = e
        }
        setLoader(e, t = 500) {
            this.loader = e, this.pageSize = Math.max(1, Math.floor(t)), this.reset()
        }
        hasLoader() {
            return this.loader !== null
        }
        reset() {
            this.seq++;
            let e = this.loading;
            this.loading = !1, this.exhausted = !1, this.failures = 0, this.retryAt = 0, e && this.emit({
                state: `loaded`,
                count: 0
            })
        }
        isLoading() {
            return this.loading
        }
        hasMore() {
            return !this.exhausted
        }
        maybeLoad(e, t) {
            e >= t || !this.canLoad() || this.failures >= 5 || this.now() < this.retryAt || this.loadMore()
        }
        loadMore() {
            if (this.loading && this.inFlight) return this.inFlight;
            let e = this.loadPage();
            return this.inFlight = e, e
        }
        async loadPage() {
            let e = this.loader,
                t = this.host.oldestTime();
            if (!e || !this.canLoad() || t === null) return 0;
            let n = this.seq;
            this.loading = !0, this.emit({
                state: `loading`,
                count: 0
            });
            let r;
            try {
                r = await e(t, this.pageSize)
            } catch (e) {
                return n === this.seq ? (this.loading = !1, e instanceof Error && e.name === `AbortError` ? (this.emit({
                    state: `loaded`,
                    count: 0
                }), 0) : (this.failures++, this.retryAt = this.now() + Math.min(fi, di * 2 ** (this.failures - 1)), this.emit({
                    state: `error`,
                    count: 0,
                    error: e instanceof Error ? e.message : String(e)
                }), 0)) : 0
            }
            if (n !== this.seq) return 0;
            this.loading = !1, this.failures = 0, this.retryAt = 0;
            let i = this.host.prepend(r);
            return i === 0 ? (this.exhausted = !0, this.emit({
                state: `end`,
                count: 0
            })) : this.emit({
                state: `loaded`,
                count: i
            }), i
        }
        canLoad() {
            return this.loader !== null && !this.loading && !this.exhausted
        }
        emit(e) {
            try {
                this.host.emit(e)
            } catch (e) {
                console.error(`[TradeCanvas] A historyLoad listener threw:`, e)
            }
        }
        now() {
            return this.host.now ? this.host.now() : Date.now()
        }
    };

function hi(e, t) {
    return e.family === t.family && e.sizeSmall === t.sizeSmall && e.sizeMedium === t.sizeMedium && e.sizeLarge === t.sizeLarge
}
var gi = class e {
    base;
    shape = null;
    font = null;
    themeFont;
    chartType = `candlestick`;
    host = {};
    user = new Map;
    effective = null;
    constructor(t) {
        this.base = e.read(t), this.themeFont = this.base.font
    }
    static read(e) {
        if (!e || e === `dark`) return {
            ...l
        };
        if (e === `light`) return {
            ...ie
        };
        let {
            style: t,
            ...n
        } = e;
        return n
    }
    getTheme() {
        return this.effective ??= c(this.base, this.chartType, this.merged()), this.effective
    }
    getBaseTheme() {
        return this.base
    }
    setTheme(t) {
        let n = e.read(t),
            r = this.font !== null && hi(n.font, this.base.font);
        this.base = n, r || (this.themeFont = n.font), this.shape && (this.base = {
            ...this.base,
            shape: {
                ...this.base.shape,
                ...this.shape
            }
        }), this.font && (this.base = {
            ...this.base,
            font: {
                ...this.themeFont,
                ...this.font
            }
        }), this.effective = null
    }
    withTheme(e, t) {
        let n = {
            base: this.base,
            themeFont: this.themeFont,
            effective: this.effective
        };
        this.setTheme(e);
        try {
            return t()
        } finally {
            this.base = n.base, this.themeFont = n.themeFont, this.effective = n.effective
        }
    }
    setFont(e) {
        this.font = e ? {
            ...this.font,
            ...e
        } : null, this.base = {
            ...this.base,
            font: this.font ? {
                ...this.themeFont,
                ...this.font
            } : this.themeFont
        }, this.effective = null
    }
    setShape(e) {
        this.shape = e ? {
            ...e
        } : null, this.base = {
            ...this.base,
            shape: e ? {
                ...this.base.shape,
                ...e
            } : this.base.shape
        }, this.effective = null
    }
    setChartType(e) {
        e !== this.chartType && (this.chartType = e, this.effective = null)
    }
    applyOverrides(e, t) {
        let n = {
            ...this.layer(t)
        };
        for (let [t, r] of Object.entries(e)) r == null ? delete n[t] : n[t] = r;
        return this.setLayer(t, n)
    }
    setOverrides(e, t) {
        return this.setLayer(t, {
            ...e
        })
    }
    resetOverrides(e, t) {
        if (!t) return this.setLayer(e, {});
        let n = {
            ...this.layer(e)
        };
        for (let e of t) delete n[e];
        return this.setLayer(e, n)
    }
    getOverrides(e) {
        return {
            ...this.layer(e)
        }
    }
    getUserOverrides() {
        let e = {};
        for (let [t, n] of this.user) Object.keys(n).length > 0 && (e[t] = {
            ...n
        });
        return e
    }
    setUserOverrides(e) {
        return JSON.stringify(e) !== JSON.stringify(this.getUserOverrides()) && (this.user = new Map(Object.entries(e).map(([e, t]) => [e, {
            ...t
        }])), this.effective = null, !0)
    }
    getStyleValue(e) {
        return de(this.base, this.merged(), e, this.chartType)
    }
    layer(e) {
        return e === `host` ? this.host : this.user.get(this.base.name) ?? {}
    }
    setLayer(e, t) {
        return JSON.stringify(t) !== JSON.stringify(this.layer(e)) && (e === `host` ? this.host = t : Object.keys(t).length > 0 ? this.user.set(this.base.name, t) : this.user.delete(this.base.name), this.effective = null, !0)
    }
    merged() {
        return {
            ...this.host,
            ...this.user.get(this.base.name)
        }
    }
};

function _i(e, t) {
    return t ? {
        ...t.visible === void 0 ? {} : {
            [`crosshair.${e}.visible`]: t.visible
        },
        ...t.color === void 0 ? {} : {
            [`crosshair.${e}.color`]: t.color
        },
        ...t.style === void 0 ? {} : {
            [`crosshair.${e}.style`]: t.style
        },
        ...t.width === void 0 ? {} : {
            [`crosshair.${e}.width`]: t.width
        }
    } : {}
}

function vi(e) {
    let {
        grid: t,
        crosshair: n
    } = e, r = n?.vLine?.labelBackground ?? n?.hLine?.labelBackground;
    return {
        ...t?.hLineColor === void 0 ? {} : {
            "grid.horizontal.color": t.hLineColor
        },
        ...t?.hLineStyle === void 0 ? {} : {
            "grid.horizontal.style": t.hLineStyle
        },
        ...t?.vLineColor === void 0 ? {} : {
            "grid.vertical.color": t.vLineColor
        },
        ...t?.vLineStyle === void 0 ? {} : {
            "grid.vertical.style": t.vLineStyle
        },
        ..._i(`horizontal`, n?.hLine),
        ..._i(`vertical`, n?.vLine),
        ...r === void 0 ? {} : {
            "crosshair.labelBackground": r
        },
        ...e.overrides
    }
}
var yi = 300;

function K(e) {
    let t = {},
        n = e => typeof e == `string` && e.trim() !== `` && e.length <= yi && !/[;{}<>\\]|\/\*/.test(e);
    n(e.family) && (t.family = e.family), n(e.textFamily) && (t.textFamily = e.textFamily);
    for (let n of [`sizeSmall`, `sizeMedium`, `sizeLarge`]) {
        let r = e[n];
        typeof r == `number` && Number.isFinite(r) && r > 0 && (t[n] = r)
    }
    return t
}

function q(e) {
    let t = e.tagRadius;
    return typeof t == `number` && Number.isFinite(t) && t >= 0 ? {
        tagRadius: Math.min(t, 999)
    } : {}
}
var bi = 200,
    xi = 80,
    Si = .382,
    J = e => e.position === `top` || e.position === `bottom`,
    Ci = class {
        panels = [];
        containerWidth = 0;
        containerHeight = 0;
        priceAxisWidth = 70;
        leftAxisWidth = 0;
        maximized = null;
        aside = new Set;
        resize(e, t) {
            this.containerWidth = e, this.containerHeight = t
        }
        addPanel(e, t = `bottom`, n) {
            this.maximized = null;
            let r = t === `left` || t === `right`;
            this.panels.push({
                id: e,
                position: t,
                size: n ?? (r ? bi : 120),
                minSize: r ? xi : 60,
                content: {
                    type: `indicator`,
                    indicatorInstanceId: e
                }
            })
        }
        renamePanel(e, t) {
            let n = this.panels.find(t => t.id === e);
            n && (n.id = t, n.content = {
                ...n.content,
                indicatorInstanceId: t
            }, this.maximized === e && (this.maximized = t))
        }
        removePanel(e) {
            this.panels = this.panels.filter(t => t.id !== e), this.maximized === e && (this.maximized = null)
        }
        setPanelCollapsed(e, t) {
            let n = this.panels.find(t => t.id === e);
            return !n || !J(n) || this.maximized === null && !!n.collapsed === t ? !1 : (this.maximized = null, n.collapsed = t || void 0, !0)
        }
        isPanelCollapsed(e) {
            return !!this.panels.find(t => t.id === e)?.collapsed
        }
        isPanelShownCollapsed(e) {
            let t = this.panels.find(t => t.id === e);
            return !t || !J(t) ? !1 : this.maximized === null ? !!t.collapsed : this.maximized !== e
        }
        setPanelScale(e, t) {
            let n = this.panels.find(t => t.id === e);
            if (!n) return !1;
            let r = !1;
            return t.log !== void 0 && !!n.logScale !== t.log && (n.logScale = t.log || void 0, r = !0), t.invert !== void 0 && !!n.invertScale !== t.invert && (n.invertScale = t.invert || void 0, r = !0), t.percent !== void 0 && !!n.percentScale !== t.percent && (n.percentScale = t.percent || void 0, r = !0), r
        }
        canMovePanel(e, t) {
            let n = this.panels.find(t => t.id === e);
            if (!n) return !1;
            let r = this.panels.filter(e => e.position === n.position);
            return r[r.indexOf(n) + t] !== void 0
        }
        setMaximizedPanel(e) {
            let t = e === null ? null : this.panels.find(t => t.id === e);
            return e !== null && (!t || !J(t)) || this.maximized === e ? !1 : (this.maximized = e, t && (t.collapsed = void 0), !0)
        }
        getMaximizedPanel() {
            return this.maximized
        }
        movePanel(e, t) {
            let n = this.panels.find(t => t.id === e);
            if (!n) return !1;
            let r = this.panels.filter(e => e.position === n.position),
                i = r[r.indexOf(n) + t];
            if (!i) return !1;
            let a = this.panels.indexOf(n),
                o = this.panels.indexOf(i),
                s = [...this.panels];
            return s[a] = i, s[o] = n, this.panels = s, !0
        }
        orderPanels(e) {
            let t = t => {
                let n = e.indexOf(t.id);
                return n < 0 ? e.length + this.panels.indexOf(t) : n
            };
            this.panels = [...this.panels].sort((e, n) => t(e) - t(n))
        }
        shownSize(e, t) {
            return J(e) ? this.maximized ? e.id === this.maximized ? t : 20 : e.collapsed ? 20 : e.size : e.size
        }
        squeezed(e) {
            let t = new Map;
            if (this.maximized) return t;
            let n = e.filter(e => !e.collapsed),
                r = n.reduce((e, t) => e + t.size, 0),
                i = this.roomForOpen(e.length - n.length);
            if (n.length === 0 || r <= i) return t;
            let a = Math.max(i, n.length * 20),
                o = 0;
            for (let e of n) {
                let n = Math.max(20, Math.floor(e.size * a / r));
                t.set(e.id, n), o += n
            }
            let s = n[n.length - 1];
            return o < a && t.set(s.id, t.get(s.id) + a - o), t
        }
        setPanelPosition(e, t) {
            let n = this.panels.find(t => t.id === e);
            if (n) {
                let r = n.position === `left` || n.position === `right`,
                    i = t === `left` || t === `right`;
                n.position = t, r !== i && (n.size = i ? bi : 120, n.minSize = i ? xi : 60), i && (n.collapsed = void 0, this.maximized === e && (this.maximized = null))
            }
        }
        setPanelSize(e, t) {
            let n = this.panels.find(t => t.id === e);
            if (n) {
                let e = J(n) ? this.containerHeight - 30 - 48 : this.containerWidth / 2,
                    r = e > n.minSize ? Math.min(t, e) : t;
                n.size = Math.max(n.minSize, r), n.collapsed = void 0, this.maximized = null
            }
        }
        roomForOpen(e) {
            let t = this.containerHeight - 30;
            return t - Math.max(48, Math.ceil(t * Si)) - e * 20
        }
        setPanelHeightOnScreen(e, t) {
            let n = this.panels.find(t => t.id === e);
            if (!n || !J(n) || this.maximized) return this.setPanelSize(e, t);
            let r = this.panels.filter(e => J(e) && !this.aside.has(e.id) && e !== n),
                i = r.filter(e => !e.collapsed),
                a = i.reduce((e, t) => e + t.size, 0),
                o = this.roomForOpen(r.length - i.length);
            if (i.length === 0 || t + a <= o) return this.setPanelSize(e, t);
            let s = o - i.length * 20,
                c = Math.min(Math.max(t, 20), s);
            if (c >= o) return this.setPanelSize(e, t);
            n.size = Math.max(n.minSize, Math.round(c * a / (o - c))), n.collapsed = void 0
        }
        setPriceAxisWidth(e) {
            this.priceAxisWidth = e
        }
        setLeftAxisWidth(e) {
            this.leftAxisWidth = Math.max(0, e)
        }
        getPanels() {
            return this.panels
        }
        setPanelsAside(e) {
            let t = e.size !== this.aside.size || [...e].some(e => !this.aside.has(e));
            return this.aside = new Set(e), t
        }
        resolve() {
            let e = this.panels.filter(e => !this.aside.has(e.id)),
                t = e.filter(e => e.position === `left`),
                n = e.filter(e => e.position === `right`),
                r = e.filter(e => e.position === `top`),
                i = e.filter(e => e.position === `bottom`),
                a = (r.length + i.length - 1) * 20,
                o = this.maximized ? e.find(e => e.id === this.maximized) : void 0,
                s = Math.max(o?.minSize ?? 0, this.containerHeight - 30 - 48 - a),
                c = this.squeezed([...r, ...i]),
                l = e => c.get(e.id) ?? this.shownSize(e, s),
                u = t.reduce((e, t) => e + t.size, 0),
                d = n.reduce((e, t) => e + t.size, 0),
                f = r.reduce((e, t) => e + l(t), 0),
                p = i.reduce((e, t) => e + l(t), 0),
                m = u + this.leftAxisWidth,
                h = {
                    x: m,
                    y: f,
                    width: Math.max(0, this.containerWidth - m - d - this.priceAxisWidth),
                    height: Math.max(0, this.containerHeight - f - p - 30)
                },
                g = [],
                _ = [],
                v = 0;
            for (let e of t) g.push({
                config: e,
                rect: {
                    x: v,
                    y: 0,
                    width: e.size,
                    height: this.containerHeight - 30
                }
            }), _.push({
                panelId: e.id,
                rect: {
                    x: v + e.size - 2,
                    y: 0,
                    width: 4,
                    height: this.containerHeight
                },
                orientation: `vertical`
            }), v += e.size;
            let y = 0;
            for (let e of r) {
                let t = l(e);
                g.push({
                    config: e,
                    rect: {
                        x: m,
                        y,
                        width: h.width,
                        height: t
                    }
                }), _.push({
                    panelId: e.id,
                    rect: {
                        x: m,
                        y: y + t - 2,
                        width: h.width,
                        height: 4
                    },
                    orientation: `horizontal`
                }), y += t
            }
            y = h.y + h.height;
            for (let e of i) {
                let t = l(e);
                g.push({
                    config: e,
                    rect: {
                        x: m,
                        y,
                        width: h.width,
                        height: t
                    }
                }), _.push({
                    panelId: e.id,
                    rect: {
                        x: m,
                        y: y - 2,
                        width: h.width,
                        height: 4
                    },
                    orientation: `horizontal`
                }), y += t
            }
            v = m + h.width + this.priceAxisWidth;
            for (let e of n) g.push({
                config: e,
                rect: {
                    x: v,
                    y: 0,
                    width: e.size,
                    height: this.containerHeight - 30
                }
            }), _.push({
                panelId: e.id,
                rect: {
                    x: v - 2,
                    y: 0,
                    width: 4,
                    height: this.containerHeight
                },
                orientation: `vertical`
            }), v += e.size;
            return {
                mainChartRect: h,
                panels: g,
                dividers: _
            }
        }
        getMainChartRect() {
            return this.resolve().mainChartRect
        }
    },
    wi = 14,
    Ti = 14,
    Ei = 22,
    Di = `+00.00%`,
    Oi = 4;

function ki(e) {
    let {
        min: t,
        max: n,
        lastPrice: r,
        locale: i,
        fontFamily: a,
        fontSizeSmall: o,
        measure: s
    } = e, c = e.tagPrecision ?? C(t, n), l = c, u = r === null ? [t, n] : [t, n, r], d = 70;
    for (let t of u) {
        if (!Number.isFinite(t)) continue;
        let n = e.scaleLabel ? e.scaleLabel(t) : e.format ? e.format(t) : g(t, c, i),
            r = e.format ? n : g(t, l, i);
        d = Math.max(d, s(n, `500 ${o}px ${a}`) + wi, s(r, `bold ${Math.max(o,11)}px ${a}`) + Ti, s(r, `600 ${o}px ${a}`) + Ei)
    }
    let f = `500 ${o}px ${a}`;
    e.crosshairChange && (d = Math.max(d, s(Di, f) + Ti));
    for (let t of e.paneLabels ?? []) d = Math.max(d, s(t, f) + wi);
    for (let t of e.paneTags ?? []) d = Math.max(d, s(t, `bold ${Math.max(o,11)}px ${a}`) + Ti);
    return d <= 70 ? 70 : Math.ceil(d / Oi) * Oi
}

function Ai(e, t) {
    return t > e || t <= e - 12 ? t : e
}
var ji = 512,
    Mi = class {
        widths = new Map;
        fonts;
        forget = () => this.widths.clear();
        constructor() {
            this.fonts = typeof document < `u` ? document.fonts ?? null : null, this.fonts?.addEventListener(`loadingdone`, this.forget)
        }
        get(e, t, n) {
            let r = `${t}\n${e}`,
                i = this.widths.get(r);
            if (i !== void 0) return i;
            let a = n();
            return this.widths.size >= ji && this.widths.clear(), this.widths.set(r, a), a
        }
        destroy() {
            this.fonts?.removeEventListener(`loadingdone`, this.forget), this.widths.clear()
        }
    },
    Ni = class {
        netY = 0;
        travelX = 0;
        engaged = !1;
        reset() {
            this.netY = 0, this.travelX = 0, this.engaged = !1
        }
        step(e, t, n) {
            if (this.engaged) return !0;
            if (this.netY += t, this.travelX += Math.abs(e), !n) this.engaged = !0;
            else {
                let e = Math.abs(this.netY);
                this.engaged = e > 24 && e >= this.travelX * .5
            }
            return this.engaged
        }
    },
    Pi = 1;

function Fi(e, t) {
    return e.filter(e => e.enabled !== !1 && (e.descriptor.layer ?? `overlay`) === t)
}

function Ii(e) {
    switch (e.kind) {
        case `indicator`:
            return `indicator:${e.plugin.descriptor.id}`;
        case `drawing`:
            return `drawing:${e.plugin.descriptor.type}`;
        case `chartType`:
            return `chartType:${e.plugin.descriptor.type}`;
        case `overlay`:
            return `overlay:${e.plugin.descriptor.id}`
    }
}
var Y = new Map;

function Li(e) {
    Y.set(Ii(e), e)
}

function Ri(e) {
    return Y.delete(e)
}

function zi() {
    return [...Y.values()]
}

function Bi() {
    Y.clear()
}
var Vi = class {
    plugins = new Map;
    constructor(e, t = {}) {
        if (this.indicatorEngine = e, t.inheritGlobal !== !1)
            for (let e of zi()) this.add(e);
        for (let e of t.plugins ?? []) this.add(e)
    }
    register(e) {
        this.add(e)
    }
    unregister(e) {
        return this.plugins.delete(e)
    }
    list() {
        return [...this.plugins.values()]
    }
    registerIndicator(e) {
        this.add({
            kind: `indicator`,
            plugin: e
        })
    }
    getChartType(e) {
        let t = this.plugins.get(`chartType:${e}`);
        return t?.kind === `chartType` ? t.plugin : void 0
    }
    getOverlays() {
        let e = [];
        for (let t of this.plugins.values()) t.kind === `overlay` && e.push(t.plugin);
        return e
    }
    add(e) {
        this.plugins.set(Ii(e), e), e.kind === `indicator` && this.indicatorEngine.register(e.plugin)
    }
};

function Hi(e) {
    let t = e.multiplier?.();
    return t === void 0 ? void 0 : {
        multiplier: t
    }
}
var Ui = {
    orderModify: (e, t) => e.modifyOrder(t),
    orderCancel: (e, t) => e.cancelOrder(t),
    positionModify: (e, t) => e.modifyPosition(t),
    positionClose: (e, t) => e.closePosition(t),
    positionReverse: (e, t, n) => Wi(e, t, n)
};
async function Wi(e, t, n) {
    let {
        reversing: r
    } = n;
    if (!r.has(t.positionId)) {
        r.add(t.positionId);
        try {
            if (e.reversePosition) {
                await e.reversePosition(t);
                return
            }
            let r = n.positions().find(e => e.id === t.positionId);
            if (!r) throw Error(`No position ${t.positionId} to reverse`);
            let i = r.quantity - (r.closedQuantity ?? 0);
            if (!(i > 0)) throw Error(`Position ${t.positionId} has nothing open to reverse`);
            await e.closePosition({
                positionId: r.id
            });
            try {
                await e.placeOrder({
                    side: r.side === `buy` ? `sell` : `buy`,
                    type: `market`,
                    price: r.entryPrice,
                    quantity: i,
                    ...n.orderId(),
                    ...r.symbol === void 0 ? {} : {
                        symbol: r.symbol
                    }
                })
            } catch (e) {
                throw Error(`Position ${t.positionId} was closed, but the order the other way failed`, {
                    cause: e
                })
            }
        } finally {
            r.delete(t.positionId)
        }
    }
}

function Gi(e, t) {
    return {
        side: e.side,
        type: rn(e.side, e.entry, t),
        price: e.entry,
        quantity: e.quantity,
        stopLoss: e.stopLoss,
        takeProfit: e.takeProfit
    }
}

function Ki(e, t) {
    let n = e.quantity;
    return n === void 0 || !Number.isFinite(n) || n <= 0 ? {
        message: `A bracket with no quantity is not sent to the adapter`,
        command: `bracketPlace`,
        reason: `noQuantity`
    } : t === null || !Number.isFinite(t) ? {
        message: `A bracket is not sent with no price to tell a limit entry from a stop`,
        command: `bracketPlace`,
        reason: `noPrice`
    } : null
}

function qi(e, t, n = {}) {
    let r = [],
        i = null,
        a = {
            positions: () => i ?? t.getPositions?.() ?? [],
            reversing: new Set,
            orderId: () => {
                let e = t.newClientOrderId?.();
                return e === void 0 ? {} : {
                    clientOrderId: e
                }
            }
        },
        o = e => t.setOrders(e.data ?? []),
        s = e => {
            i = e.data ?? [], t.setPositions([...i])
        },
        c = e => t.onError(e.data ?? {
            message: `Execution error`
        }),
        l = e => {
            e.data && t.onFill?.(e.data)
        };
    e.on(`orders`, o), e.on(`positions`, s), e.on(`error`, c), e.on(`fill`, l);
    let u = e => {
        e.data && t.setAccount?.(e.data)
    };
    e.on(`account`, u);
    let d = e.getAccount?.();
    d && t.setAccount?.(d);
    let f = e => {
        e.data && t.onMarginCall?.(e.data)
    };
    e.on(`marginCall`, f), r.push(() => e.off(`account`, u), () => e.off(`marginCall`, f)), r.push(() => e.off(`orders`, o), () => e.off(`positions`, s), () => e.off(`error`, c), () => e.off(`fill`, l));
    let p = !0;
    r.push(() => {
        p = !1
    });
    for (let n of Object.keys(Ui)) {
        let i = Ui[n],
            o = t.onIntent(n, r => {
                Promise.resolve(i(e, r, a)).catch(e => t.onError({
                    message: `Execution command failed: ${n}`,
                    cause: e,
                    command: n
                }))
            });
        r.push(o)
    }
    return r.push(t.onIntent(`orderPlace`, n => {
        let r = n,
            i = Hi(t);
        Promise.resolve().then(() => e.placeOrder(r, i)).then(e => t.onOrderPlaced?.(r, e)).catch(e => {
            let n = r.clientOrderId === void 0 ? {} : {
                clientOrderId: r.clientOrderId
            };
            t.onError({
                message: `Execution command failed: orderPlace`,
                cause: e,
                command: `orderPlace`,
                ...n
            })
        })
    })), n.brackets !== `event` && r.push(t.onIntent(`bracketPlace`, n => {
        let r = n,
            i = t.marketPrice?.() ?? null,
            o = Ki(r, i);
        if (o) {
            t.onError(o);
            return
        }
        let s = t.symbol?.(),
            c = {
                ...Gi(r, i),
                ...a.orderId(),
                ...s === void 0 ? {} : {
                    symbol: s
                }
            },
            l = Hi(t);
        Promise.resolve().then(() => e.placeOrder(c, l)).then(e => {
            p && t.onBracketOrder?.(e, r)
        }).catch(e => {
            p && t.onError({
                message: `Execution command failed: bracketPlace`,
                cause: e,
                command: `bracketPlace`
            })
        })
    })), () => {
        for (let e of r) e()
    }
}
var Ji = 1e3,
    Yi = class {
        pieces = new Map;
        asked = new Set;
        inFlight = !1;
        lastAsk = -1 / 0;
        done = !1;
        now;
        constructor(e) {
            this.options = e, this.now = e.now ?? (() => Date.now())
        }
        piecesOf(e) {
            return this.pieces.get(e)
        }
        ensure(e, t, n) {
            if (this.done || this.inFlight) return;
            if (!this.options.source) {
                this.finish(`end`, 0);
                return
            }
            let r = Math.min(e.length, t + Math.max(1, n)),
                i = t;
            for (; i < r && this.asked.has(e[i].time);) i++;
            if (i >= r) return;
            let a = this.now();
            a - this.lastAsk < 500 || (this.lastAsk = a, this.ask(e, i))
        }
        evictBefore(e) {
            for (let t of this.pieces.keys()) t < e && this.pieces.delete(t);
            for (let t of this.asked) t < e && this.asked.delete(t)
        }
        dispose() {
            this.done = !0
        }
        ask(e, t) {
            let {
                ratio: n,
                barMs: r,
                step: i,
                report: a
            } = this.options, o = Math.max(1, Math.floor(Ji / n)), s = Math.min(e.length, t + o), c = s < e.length ? e[s].time : e[e.length - 1].time + r, l = e.slice(t, s);
            for (let e of l) this.asked.add(e.time);
            this.inFlight = !0, a({
                state: `loading`,
                step: i,
                count: 0
            }), this.options.source(c, l.length * n).then(e => this.take(l, c, e), e => {
                this.done || (this.inFlight = !1, this.finish(`error`, 0, e instanceof Error ? e.message : String(e)))
            })
        }
        take(e, t, n) {
            if (this.done) return;
            if (this.inFlight = !1, n.length === 0) {
                this.options.report({
                    state: `end`,
                    step: this.options.step,
                    count: 0
                });
                return
            }
            let r = n.reduce((e, t) => Math.min(e, t.time), 1 / 0),
                i = this.options.keep([...n].sort((e, t) => e.time - t.time)),
                a = 0,
                o = 0;
            e.forEach((n, s) => {
                let c = s + 1 < e.length ? e[s + 1].time : t;
                for (; o < i.length && i[o].time < n.time;) o++;
                let l = o;
                for (; o < i.length && i[o].time < c;) o++;
                o > l && r <= n.time && (this.pieces.set(n.time, i.slice(l, o)), a += o - l)
            }), this.options.report({
                state: `loaded`,
                step: this.options.step,
                count: a
            })
        }
        finish(e, t, n) {
            this.done = !0, this.options.report({
                state: e,
                step: this.options.step,
                count: t,
                ...n === void 0 ? {} : {
                    error: n
                }
            })
        }
    },
    Xi = 1 / 3,
    Zi = .25,
    Qi = .5;

function $i(e, t) {
    let n = (e.high - e.low) * Zi;
    return t.filter(t => t.close > e.high + n || t.close < e.low - n).length <= t.length * Qi
}

function ea(e) {
    return e.close >= e.open ? [e.open, e.low, e.high, e.close] : [e.open, e.high, e.low, e.close]
}

function ta(e, t, n) {
    let r = ea(e),
        i = [1, 2, 3].map(e => Math.abs(r[e] - r[e - 1])),
        a = i[0] + i[1] + i[2],
        o = [],
        s = 0;
    return r.forEach((r, c) => {
        c > 0 && (s += a > 0 ? i[c - 1] / a : Xi), !(c === 0 && t > 0) && o.push({
            price: r,
            time: e.time,
            at: (t + s) / n
        })
    }), o
}

function na(e, t = []) {
    let n = t.length > 0 && $i(e, t) ? t : [e],
        r = n.length,
        i = ra(n.flatMap((e, t) => ta(e, t, r)), e),
        a = n.reduce((e, t) => e + (t.volume ?? 0), 0),
        o = 0;
    return {
        bar: e,
        points: i,
        volumeAt: n.map((t, n) => (o += a > 0 ? (t.volume ?? 0) / a * (e.volume ?? 0) : (e.volume ?? 0) / r, {
            at: (n + 1) / r,
            volume: o
        }))
    }
}

function ra(e, t) {
    let n = e.length - 1,
        r = e.map((e, r) => ({
            ...e,
            price: r === 0 ? t.open : r === n ? t.close : Math.min(t.high, Math.max(t.low, e.price))
        })),
        i = (e, t) => {
            if (r[0].price === e || r[n].price === e || n < 2) return;
            let i = 1;
            for (let e = 2; e < n; e++) t(r[e].price, r[i].price) && (i = e);
            r[i] = {
                ...r[i],
                price: e
            }
        };
    return i(t.high, (e, t) => e > t), i(t.low, (e, t) => e < t), r
}

function ia(e, t) {
    let n = e.points;
    if (t <= n[0].at) return n[0].price;
    for (let e = 1; e < n.length; e++)
        if (t <= n[e].at) {
            let r = n[e].at - n[e - 1].at;
            return r > 0 ? n[e - 1].price + (n[e].price - n[e - 1].price) * (t - n[e - 1].at) / r : n[e].price
        } return n[n.length - 1].price
}
var aa = e => Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 0;

function oa(e, t) {
    let n = 0,
        r = 0;
    for (let i of e.volumeAt) {
        if (t >= i.at) {
            n = i.volume, r = i.at;
            continue
        }
        return n + (i.volume - n) * (t - r) / (i.at - r)
    }
    return n
}

function sa(e, t) {
    let n = aa(t);
    if (n >= 1) return {
        ...e.bar
    };
    let r = ia(e, n),
        i = Math.max(e.points[0].price, r),
        a = Math.min(e.points[0].price, r);
    for (let t of e.points) {
        if (t.at > n) break;
        i = Math.max(i, t.price), a = Math.min(a, t.price)
    }
    let o = oa(e, n),
        s = {
            time: e.bar.time,
            open: e.points[0].price,
            high: i,
            low: a,
            close: r,
            volume: o
        },
        c = e.bar.buyVolume;
    return c !== void 0 && (s.buyVolume = e.bar.volume > 0 ? c * o / e.bar.volume : 0), s
}

function ca(e, t) {
    let n = aa(t),
        r = 0;
    for (let t of e.points) {
        if (t.at > n) break;
        r = t.at
    }
    return r
}

function la(e, t, n) {
    let r = [],
        i = e.bar.time;
    for (let a of e.points) {
        if (a.at > n) break;
        i = a.time, a.at > t && r.push([a.price, a.time])
    }
    let a = ia(e, n);
    return (r.length === 0 || r[r.length - 1][0] !== a) && r.push([a, i]), r
}
var ua = [`1m`, `3m`, `5m`, `15m`, `30m`, `1h`, `2h`, `4h`, `1d`];

function da(e, t) {
    let n = b(e);
    return n > 0 ? ua.filter(e => {
        let r = b(e);
        return r < n && n % r === 0 && t(e)
    }) : []
}

function fa(e, t, n) {
    let r = da(t, n);
    if (e !== `auto`) return r.includes(e) ? e : null;
    let i = b(t);
    return r.find(e => i / b(e) <= 60) ?? null
}

function pa(e, t) {
    e.setBarTime(t.barTime);
    let n = new Map([
        [`price`, t.price]
    ]);
    t.lines && ma(e.getAlerts(), t.lines, n), e.checkChannels(n, {
        together: !0
    }), e.checkDrawings(t.price)
}

function ma(e, t, n) {
    let r = e.flatMap(e => e.target ? [e.channel, e.target] : [e.channel]);
    for (let e of r) {
        if (n.has(e)) continue;
        let r = e.indexOf(`:`);
        if (r < 0) continue;
        let i = t(e.slice(0, r)),
            a = i?.[i.length - 1]?.[e.slice(r + 1)];
        typeof a == `number` && Number.isFinite(a) && n.set(e, a)
    }
}

function ha(e, t, n, r) {
    let i = e => {
        let i = e.indexOf(`:`);
        if (i <= 0) return null;
        let a = e.slice(0, i),
            o = t.get(a);
        if (!o || r(a) !== void 0) return null;
        let s = n.filter(e => r(e) === o);
        return s.length === 1 ? s[0] + e.slice(i) : null
    };
    for (let t of e.getAlerts()) {
        let n = i(t.channel),
            r = t.target ? i(t.target) : null;
        if (!n && !r) continue;
        let {
            percent: a,
            bars: o,
            onBarClose: s,
            expiresAt: c
        } = t;
        e.removeAlert(t.id), e.addAlert(t.price, t.condition, t.message, t.repeating, n ?? t.channel, t.label, {
            ...t.target ? {
                target: r ?? t.target
            } : {},
            ...a === void 0 ? {} : {
                percent: a
            },
            ...o === void 0 ? {} : {
                bars: o
            },
            ...s ? {
                onBarClose: s
            } : {},
            ...c === void 0 ? {} : {
                expiresAt: c
            }
        })
    }
}

function ga(e, t) {
    let n = e.indexOf(`:`),
        r = n > 0 ? t.get(e.slice(0, n)) : void 0;
    return r ? r + e.slice(n) : e
}
var _a = [`crossing`, `crossingUp`, `crossingDown`];

function va(e, t, n, r, i) {
    e.clearAlerts();
    for (let a of t) {
        if (a.triggered && !a.repeating || a.expired) continue;
        if (a.drawingId) {
            r(a.drawingId) && _a.includes(a.condition) && e.addDrawingAlert(a.drawingId, a.condition, a.message, a.repeating, a.label);
            continue
        }
        let t = {
            ...kn(a),
            ...a.target ? {
                target: ga(a.target, n)
            } : {}
        };
        try {
            e.addAlert(a.price, a.condition, a.message, a.repeating, ga(a.channel, n), a.label, t)
        } catch (e) {
            i(e)
        }
    }
}
var ya = class {
    kept = new Map;
    constructor(e) {
        this.alerts = e
    }
    removed(e) {
        let t = this.alerts.takeDrawingAlerts(e);
        t.length > 0 && this.kept.set(e, t)
    }
    created(e) {
        let t = this.kept.get(e);
        t && (this.kept.delete(e), this.alerts.restoreAlerts(t))
    }
    prune(e) {
        return this.kept.clear(), this.alerts.pruneDrawingAlerts(e)
    }
};

function ba(e, t) {
    let n = 0,
        r = e.length;
    for (; n < r;) {
        let i = n + r >> 1;
        e[i].time < t ? n = i + 1 : r = i
    }
    return n
}

function xa(e, t) {
    let n = 0,
        r = e.length;
    for (; n < r;) {
        let i = n + r >> 1;
        e[i].time <= t ? n = i + 1 : r = i
    }
    return n
}

function Sa(e) {
    let t = 0,
        n = 0;
    for (let r = 1; r < e.length; r++) e[r].low < e[t].low && (t = r), e[r].high > e[n].high && (n = r);
    let r = [e[t].low, e[t].time],
        i = [e[n].high, e[n].time],
        a = t === n ? e[t].close >= e[t].open : t < n,
        o = e[e.length - 1];
    return [...a ? [r, i] : [i, r],
        [o.close, o.time]
    ]
}

function Ca(e) {
    let t = [],
        n = Math.ceil(e.length / 500);
    for (let r = 0; r < e.length; r += n) t.push(...Sa(e.slice(r, r + n)));
    return t
}

function wa(e, t, n) {
    let r = e[t];
    return r ? n.time === null ? {
        marks: [
            [r.close, r.time]
        ],
        fed: {
            time: r.time,
            fraction: n.fraction
        }
    } : r.time <= n.time ? null : {
        marks: Ca(e.slice(xa(e, n.time), t + 1)),
        fed: {
            time: r.time,
            fraction: n.fraction
        }
    } : null
}

function Ta(e, t, n, r, i, a) {
    let o = e[t];
    if (!o) return null;
    let s = {
        time: o.time,
        fraction: r
    };
    if (i.time === null) return {
        marks: [
            [sa(n, r).close, o.time]
        ],
        fed: s
    };
    if (o.time < i.time || o.time === i.time && r <= i.fraction) return null;
    if (o.time === i.time) return {
        marks: la(n, i.fraction, r),
        fed: s
    };
    let c = [],
        l = ba(e, i.time);
    return e[l]?.time === i.time && i.fraction < 1 && c.push(...la(a(e, l), i.fraction, 1)), c.push(...Ca(e.slice(xa(e, i.time), t))), c.push(...la(n, -1, r)), {
        marks: c,
        fed: s
    }
}
var Ea = `exchange`;

function Da(e) {
    if (typeof e == `string` && e !== `exchange` && !r(e)) throw RangeError(`Unknown time zone: ${e}`);
    if (typeof e == `number` && !Number.isFinite(e)) throw RangeError(`Invalid UTC offset: ${e}`)
}
var Oa = .08,
    ka = 1e3,
    Aa = 88,
    ja = 1e4,
    Ma = 3,
    Na = 36,
    Pa = 6,
    Fa = 20,
    Ia = 8,
    La = `light`,
    Ra = 2,
    za = 10,
    Ba = {
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
        ArrowUp: [0, -1],
        ArrowDown: [0, 1]
    },
    Va = new Set([`horizontalLine`, `crossLine`]),
    Ha = new Set([`verticalLine`, `crossLine`]);

function Ua(e) {
    let {
        ceiling: t,
        floor: n,
        reference: r
    } = e;
    return [t, n, r].every(Number.isFinite) && n > 0 && n <= r && r <= t
}
var Wa = class {
    static version = `3.0.0`;
    engine;
    viewport;
    series = new yr(e => this.sessionKeep(e), e => this.followLiveChange(e));
    themeManager;
    layoutManager;
    pluginManager;
    indicatorEngine;
    indicatorWorker = null;
    indicatorsLanding = !1;
    drawingManager;
    drawingRenderer;
    tradingManager;
    depthLayer = new Yt;
    tradingRenderer;
    eventBus;
    streamManager = null;
    executionAdapter = null;
    markedAt;
    executionBrackets = `place`;
    activity = new Ur;
    account = null;
    execTeardown = null;
    book = new Rr;
    tradedSymbol = ``;
    clientOrderMark = Math.random().toString(Na).slice(2, 2 + Pa).padEnd(Pa, `0`);
    clientOrderSeq = 0;
    autoScrollOnNewBar = !0;
    indicatorsOnDrawn = null;
    display;
    indicatorUpdateFrom = null;
    panes;
    indicatorPanes;
    indicatorHistory;
    lastBackground = null;
    renderScheduled = !1;
    renderDeferred = !1;
    priceAxisWidth = 70;
    measureCtx;
    labelWidths = new Mi;
    containerSizeCache = null;
    containerSizeCacheTime = 0;
    lastEmittedRange = null;
    lastEmittedPriceRange = null;
    lastEmittedBarWidth = null;
    chartLegend;
    legendStack = null;
    watermark;
    barCountdown;
    unrestoredIndicators = [];
    drawingAlerts = null;
    zoomAreaMode = !1;
    priceAxisAddButton = new vn;
    displayTz = null;
    timeZoneSetting = null;
    symbolInfo = null;
    symbolInfoSeq = 0;
    studyZoneHeld = !1;
    studyZone = null;
    studyZoneTimer = null;
    studyZoneReleaseQueued = !1;
    sessionBreaks;
    sessionShading;
    hostSessionHours = {
        ...Jt
    };
    compareRenderer;
    countdownInterval = null;
    pausedFor = {
        host: !1,
        page: !1,
        offscreen: !1
    };
    stopWatchingVisibility = null;
    volumeRenderer;
    volumeProfile;
    marketProfile;
    depthHeatmap;
    periodLevels;
    pivotMarkers;
    alertManager;
    signalMarkerManager;
    signalMarkerHovered = !1;
    lastHoverPos = {
        x: 0,
        y: 0
    };
    chartMarkManager;
    hoveredBadge = null;
    tradeZoneManager;
    measureOverlay;
    selectionBoxOverlay = new wn;
    replayManager;
    replayBarUnsub = null;
    replaySeeking = !1;
    replaySession = null;
    replayCause = null;
    replayStepsSeries = null;
    replayCoarse = null;
    replayRevealMarks = !0;
    replayOffset = 0;
    replayPieces = null;
    replayLoader = null;
    replayForming = null;
    replayPhaseUnsub = null;
    undoRedoManager;
    autoSaveScheduler = new lr(e => this.saveState(e));
    animator;
    crosshairTooltip;
    pinnedTooltip;
    crosshairAt = null;
    tooltipHeld = !1;
    interactionManager;
    crosshairHandler;
    chartRenderer;
    rendererToken = 0;
    stopWaitingForGpu = null;
    disposed = !1;
    chartTypeOptions = {};
    footprint = new at;
    footprintByHand = new Nr(this.footprint, e => this.footprintBarOf(e));
    tradesLive = null;
    tradeFollowers = 0;
    tradesTold = new H;
    footprintCounted = new H;
    footprintRowSet = `auto`;
    footprintZoomPending = !1;
    footprintShownUntil = null;
    mainSeriesVisible = !0;
    priceLines = new ye;
    symbolSeries = new Mt;
    extendedHours = !0;
    replayRestarting = !1;
    symbolRequests;
    gridRenderer;
    priceAxis;
    leftPriceAxis = new nt;
    leftScaleRequested = !1;
    leftAxisWidth = 70;
    picturing = !1;
    leftViewport = null;
    timeAxis;
    options;
    features;
    marketConfig = null;
    container;
    currentPriceLine;
    numberLocale;
    marketPricePrecision = null;
    priceFormatter = null;
    priceUnit = null;
    paneTitles = !0;
    priceFit;
    density;
    keyboardHandler = null;
    a11y = null;
    onWindowKeyDown = null;
    currentSymbol = ``;
    streamTimeframe = null;
    tickStream = !1;
    announcedSymbol = null;
    announcedTimeframe = null;
    streamAdapter = null;
    feedToldAt = null;
    positionGuard = null;
    orderGate = null;
    history;
    historyFromStream = !1;
    hostHistoryLoader = !1;
    snapshotKey = null;
    historyCheckQueued = !1;
    constructor(e, t) {
        t.timeZone != null && Da(t.timeZone), this.container = e, this.options = {
            ...t,
            chartType: t.chartType ?? `candlestick`
        }, this.numberLocale = t.numberLocale ?? `en-US`, this.priceFit = new Sr(t.autoScale !== !1), this.density = t.density === `compact` ? `compact` : `comfortable`;
        let r = s[this.density];
        this.priceFit.setSpacing(r), this.display = new zr({
            bars: () => this.series.bars(),
            version: () => this.series.version(),
            chartType: () => this.options.chartType,
            chartTypeOptions: () => this.chartTypeOptions,
            lookup: e => this.pluginManager.getChartType(e),
            stepAt: e => this.stepAt(e),
            onBoxSize: e => {
                this.chartRenderer instanceof Qt && this.chartRenderer.setBoxSize(e)
            }
        });
        let i = t.features ?? {};
        this.features = {
            drawings: i.drawings ?? !0,
            drawingTools: i.drawingTools ?? [],
            drawingMagnet: i.drawingMagnet ?? !0,
            drawingUndoRedo: i.drawingUndoRedo ?? !0,
            trading: i.trading ?? !0,
            tradingContextMenu: i.tradingContextMenu ?? !1,
            depth: i.depth ?? !1,
            priceAxisAddButton: i.priceAxisAddButton ?? !1,
            indicators: i.indicators ?? !0,
            indicatorIds: i.indicatorIds ?? [],
            panning: i.panning ?? !0,
            zooming: i.zooming ?? !0,
            crosshair: i.crosshair ?? !0,
            crosshairTooltip: i.crosshairTooltip ?? !0,
            keyboard: i.keyboard ?? !0,
            priceAxis: i.priceAxis ?? !0,
            timeAxis: i.timeAxis ?? !0,
            grid: i.grid ?? t.grid?.visible ?? !0,
            legend: i.legend ?? !0,
            indicatorValueLabels: i.indicatorValueLabels ?? !1,
            alignAxisLabels: i.alignAxisLabels ?? !0,
            drawingAxisSpans: i.drawingAxisSpans ?? !0,
            volume: i.volume ?? !0,
            watermark: i.watermark ?? !0,
            saveLoad: i.saveLoad ?? !0,
            screenshot: i.screenshot ?? !0,
            alerts: i.alerts ?? !0,
            replay: i.replay ?? !0,
            sessionBreaks: i.sessionBreaks ?? !0,
            marks: i.marks ?? !0,
            barCountdown: i.barCountdown ?? !0,
            compareSymbols: i.compareSymbols ?? !0,
            dataExport: i.dataExport ?? !0,
            logScale: i.logScale ?? !0,
            timeframes: i.timeframes ?? [],
            defaultTimeframeFavorites: i.defaultTimeframeFavorites ?? []
        }, e.style.position = `relative`, e.style.overflow = `hidden`, e.tabIndex = 0, e.style.outline = `none`, e.style.userSelect = `none`, e.style.webkitUserSelect = `none`, this.history = new mi({
            oldestTime: () => (this.replaySession ? this.series.liveBars() : this.series.bars())[0]?.time ?? null,
            prepend: e => this.prependBars(e),
            emit: e => this.eventBus.emit(`historyLoad`, e)
        }), this.themeManager = new gi(t.theme), this.themeManager.setChartType(this.options.chartType ?? `candlestick`), this.applyStyle(vi(t), `host`, !1), this.container.style.backgroundColor || (this.container.style.backgroundColor = this.themeManager.getTheme().background, this.lastBackground = this.themeManager.getTheme().background), this.layoutManager = new Ci, this.indicatorEngine = new Ae, this.indicatorEngine.setTheme(this.themeManager.getTheme()), this.panes = new qr(this.layoutManager, this.indicatorEngine, e => this.crosshairHandler.setReportBounds(e)), this.indicatorPanes = new Zr(this.indicatorEngine, this.layoutManager, {
            passStyle: (e, t) => this.panes.passStyle(e, t),
            renamePane: (e, t) => this.renamePane(e, t),
            invalidateScales: () => this.panes.invalidateScales()
        }), this.symbolRequests = new oi(this.indicatorEngine, this.symbolSeries), this.pluginManager = new Vi(this.indicatorEngine, {
            plugins: t.plugins
        }), this.eventBus = new Et, $t(this.indicatorEngine), this.indicatorEngine.register(new st(this.symbolSeries)), this.indicatorEngine.register(new we(this.symbolSeries)), this.indicatorEngine.register(new Dn(this.symbolSeries)), this.indicatorEngine.register(new cn(this.symbolSeries)), this.indicatorEngine.register(new Ft(this.symbolSeries)), t.indicatorWorker === `auto` && this.useIndicatorWorker(), this.drawingManager = new ot, It(this.drawingManager), this.drawingRenderer = new dn(this.drawingManager), this.drawingRenderer.setKeepOut(() => this.legendKeepOut()), this.drawingRenderer.setTimeFormat(e => this.crosshairHandler.formatTime(e, this.getDisplayData())), this.drawingManager.setRequestRender(() => {
            this.syncRenderContext(), this.engine.requestRender(E.Overlay), this.scheduleAutoSave()
        }), this.drawingManager.setEventCallback((e, t) => {
            this.followDrawingAlerts(e, t?.id), this.eventBus.emit(e, t), (e === `drawingCreate` || e === `drawingUpdate` || e === `drawingRemove`) && this.announceStateChange()
        }), this.drawingManager.setToolFilter(e => this.features.drawings && (this.features.drawingTools.length === 0 || this.features.drawingTools.includes(e))), this.undoRedoManager = new Ut, this.indicatorHistory = new Xr({
            steps: this.undoRedoManager,
            snapshot: () => this.getIndicatorSetup(),
            enabled: () => this.features.drawingUndoRedo
        });
        let a = ``;
        this.undoRedoManager.setOnChange(() => {
            let {
                canUndo: e,
                canRedo: t
            } = this.undoRedoManager.getState(), n = `${e}|${t}`;
            n !== a && (a = n, this.eventBus.emit(`historyChange`, {
                canUndo: e,
                canRedo: t
            }))
        }), this.drawingManager.setUndoRedoManager(this.undoRedoManager), this.drawingManager.setSelectionListener(e => this.eventBus.emit(`drawingSelect`, {
            ids: e,
            primary: e[0] ?? null
        })), this.drawingManager.setForeignHistory((e, t) => {
            e.type === `custom` ? e.custom?.[t]() : this.applyIndicatorStep(e, t)
        }), this.drawingManager.setDataGetter(() => this.series.bars(), () => this.series.revision()), this.drawingManager.setDisplayDataGetter(() => this.getDisplayData()), t.crosshair?.mode === `magnet` && this.features.drawingMagnet && this.drawingManager.setMagnetMode(`magnet`), this.tradingManager = new Pt({
            enabled: this.features.trading,
            contextMenu: {
                enabled: this.features.tradingContextMenu
            }
        }), this.tradingRenderer = new yn(this.tradingManager), this.depthLayer.setConfig({
            enabled: this.features.depth,
            ...t.depthOverlay
        }), this.tradingManager.setContainer(e), this.tradingManager.setRequestRender(() => this.engine.requestRender(E.Overlay)), this.tradingManager.setPriceRounding(e => this.roundPrice(e)), this.tradingManager.setOrderPriceBounds(() => this.getPriceLimits()), this.tradingManager.setEventCallback((e, t) => {
            let n = e === `orderPlace` ? this.withClientOrderId(t) : t,
                r = () => this.eventBus.emit(e, n);
            if (this.positionGuard && (e === `positionClose` || e === `positionReverse`)) {
                this.positionGuard(e, t.positionId, r);
                return
            }
            r()
        }), this.eventBus.on(`legendResize`, () => this.clearProfileOfLegend()), this.eventBus.on(`ordersChange`, e => this.activity.orders(e.payload.orders, this.activityTime())), this.eventBus.on(`executionFill`, e => this.activity.fill(e.payload)), this.eventBus.on(`executionError`, e => this.activity.error(e.payload, this.activityTime())), this.eventBus.on(`symbolChange`, () => {
            this.executionAdapter || this.activity.rebase()
        }), this.engine = new ke(e, t.maxPixelRatio);
        let o = this.engine.dprManager.getContainerSize();
        if (this.viewport = new it(o.width, o.height, t.minBarSpacing ?? 2, t.maxBarSpacing ?? 30, t.rightMargin ?? r.rightMargin), this.viewport.setBarLayout(t.barLayout ?? r.barLayout), this.viewport.setScaleMargins({
                top: r.priceMargin,
                bottom: r.priceMargin
            }), this.viewport.setPanLimits({
                freePan: t.freePan ?? !0,
                minVisibleBars: t.panLimits?.minVisibleBars ?? 3
            }), t.minBarUnit !== void 0 && this.viewport.setMinBarUnit(t.minBarUnit), this.layoutManager.resize(o.width, o.height), this.engine.onContainerResize = e => {
                if (e.width <= 0 || e.height <= 0) return;
                let t = this.viewport.isAtEnd();
                this.takeSize(e), this.updateViewportAndRender(t), this.eventBus.emit(`resize`, e)
            }, this.chartRenderer = this.createChartRenderer(this.options.chartType), this.useFootprintWidths(`candlestick`, this.options.chartType), this.gridRenderer = new fe, t.grid?.visible === !1 && this.gridRenderer.setVisible(!1), this.priceAxis = new nt, this.priceAxis.setLocale(this.numberLocale), this.leftPriceAxis.setLocale(this.numberLocale), this.viewport.setNumberLocale(this.numberLocale), this.timeAxis = new nn, this.timeAxis.setLocale(this.numberLocale), this.crosshairHandler = new Ke, this.crosshairHandler.setLocale(this.numberLocale), this.applyTimeSpacing(), t.crosshair?.mode && this.crosshairHandler.setMode(t.crosshair.mode), En(t.crosshair?.cursor) && this.crosshairHandler.setCursor(t.crosshair.cursor), this.crosshairHandler.setPriceHeld(() => this.tradingManager.isDraggingLine()), this.crosshairHandler.setPriceRounding(e => this.roundPrice(e)), this.crosshairHandler.setChangeBase(() => this.currentPriceLine.isVisible() ? this.currentPriceLine.getPrice() : null), this.crosshairHandler.setDataSource(() => this.crosshairSeries()), this.crosshairHandler.setCallback((e, t) => {
                if (this.crosshairAt = e !== null && t ? {
                        barIndex: e,
                        point: t
                    } : null, e !== null && t) {
                    let n = this.crosshairSeries(),
                        r = e >= 0 && e < n.length ? n[e] : void 0,
                        i = e > 0 ? n[e - 1]?.close : void 0,
                        a = k(n),
                        o = r ? a[e]?.time ?? r.time : void 0;
                    this.chartLegend.setHoverBar(r ?? null, e > 0 ? n[e - 1] ?? null : null), this.features.legend && this.engine.requestRender(E.Hover), this.placeCrosshairTooltip(e, t, a), this.pinnedTooltip.isPinned() && this.pinnedTooltip.reposition(this.viewport.getState(), r ?? null, e, this.themeManager.getTheme()), this.eventBus.emit(`crosshairMove`, {
                        point: t,
                        bar: r,
                        barIndex: e,
                        ...o === void 0 ? {} : {
                            time: o
                        },
                        ...i === void 0 ? {} : {
                            prevClose: i
                        }
                    })
                } else {
                    this.crosshairTooltip.hide(), this.chartLegend.setHoverBar(null), this.features.legend && this.engine.requestRender(E.Hover), this.eventBus.emit(`crosshairLeave`, {});
                    let e = this.crosshairHandler.getSyncedSlot();
                    e !== null && this.showSyncedBar(e)
                }
            }), this.chartLegend = new Pe, this.chartLegend.setChartType(this.options.chartType), this.chartLegend.setLocale(this.numberLocale), this.chartLegend.setSpacing(lo(r)), this.chartLegend.setResizeListener(() => {
                this.eventBus.emit(`legendResize`, {
                    bottom: this.getLegendBottom()
                }), this.engine.requestRender()
            }), this.watermark = new Sn, t.watermark && this.watermark.setConfig(t.watermark), this.volumeRenderer = new Lt, this.volumeProfile = new Dt, this.marketProfile = new bn, this.depthHeatmap = new fn, this.periodLevels = new Kt, this.pivotMarkers = new ve, this.barCountdown = new rt, this.barCountdown.setVisible(this.features.barCountdown), this.sessionBreaks = new Wt, this.sessionShading = new Xe, this.compareRenderer = new _t, t.sessionBreaks ? this.sessionBreaks.setConfig({
                visible: t.sessionBreaks.visible ?? !0,
                color: t.sessionBreaks.color,
                lineStyle: t.sessionBreaks.lineStyle,
                lineWidth: t.sessionBreaks.lineWidth
            }) : t.features?.sessionBreaks !== !1 && this.sessionBreaks.setVisible(!0), t.logScale && this.features.logScale && this.viewport.setLogScale(!0), this.animator = new wt, this.crosshairTooltip = new gn, this.crosshairTooltip.create(e), this.crosshairTooltip.setLocale(this.numberLocale), this.pinnedTooltip = new an, this.pinnedTooltip.create(e), this.pinnedTooltip.setLocale(this.numberLocale), t.priceFormat && this.applyPriceFormat(t.priceFormat), t.chartTypeOptions && (this.chartTypeOptions = n(t.chartTypeOptions)), this.applyFootprintOptions(), t.highLowLines && this.priceLines.setHighLow(!0), t.shapes && this.themeManager.setShape(q(t.shapes)), t.font && this.themeManager.setFont(K(t.font)), this.priceLines.setPriceText(e => this.formatPrice(e)), t.extendedHours === !1 && (this.extendedHours = !1), t.timeFormatter && this.applyTimeFormatter(t.timeFormatter), this.keyboardHandler = new mt({
                scrollBars: e => {
                    let t = this.viewport.getState().barWidth + this.viewport.getState().barSpacing;
                    this.viewport.scrollBy(e * t), this.updateViewportAndRender()
                },
                zoom: e => {
                    let t = this.viewport.getState().chartRect.width;
                    this.viewport.zoom(e, t / 2), this.updateViewportAndRender()
                },
                goToStart: () => {
                    this.viewport.scrollBy(-1 / 0), this.updateViewportAndRender()
                },
                goToEnd: () => {
                    this.viewport.scrollToEnd(), this.updateViewportAndRender()
                },
                fitContent: () => this.fitContent()
            }), this.keyboardHandler.setEnabled(this.features.keyboard), t.a11y !== !1) {
            this.a11y = new Bn(e, {
                symbol: () => this.currentSymbol || this.symbolInfo?.symbol || ``,
                timeframe: () => this.streamTimeframe ?? ``,
                chartType: () => this.options.chartType ?? `candlestick`,
                bars: () => this.getDisplayData(),
                visibleRange: () => this.viewport.getState().visibleRange,
                formatPrice: e => this.formatPrice(e),
                formatTime: e => this.spokenBarTime(e),
                showBar: e => this.setCrosshairTime(e)
            }, t.a11y?.labels);
            for (let e of [`dataUpdate`, `chartTypeChange`, `symbolChange`, `timeframeChange`]) this.eventBus.on(e, () => this.a11y?.refresh(e !== `dataUpdate`))
        }
        if (this.onWindowKeyDown = e => {
                if (!this.keyboardHandler) return;
                let t = document.activeElement;
                if (!(t && t !== this.container && !this.container.contains(t)) && !(t && (t.tagName === `INPUT` || t.tagName === `TEXTAREA` || t.isContentEditable)) && !(t && t !== this.container && t.matches(`button, a[href], select, [role="button"], [role="menuitem"]`))) {
                    if (this.a11y && this.features.keyboard && (e.key === `,` || e.key === `.`) && !e.ctrlKey && !e.metaKey && !e.altKey) {
                        e.preventDefault(), this.a11y.readBar(e.key === `.` ? 1 : -1);
                        return
                    }
                    if (this.nudgeSelectedDrawings(e)) {
                        e.preventDefault();
                        return
                    }
                    this.keyboardHandler.handleKey(e) && (e.preventDefault(), this.a11y?.viewMoved())
                }
            }, window.addEventListener(`keydown`, this.onWindowKeyDown), this.currentPriceLine = new Ct, this.currentPriceLine.setLocale(this.numberLocale), this.priceAxis.setReservedPriceProvider(() => this.currentPriceLine.isVisible() ? this.currentPriceLine.getPrice() : null), this.alertManager = new Be, this.alertManager.setDrawingLevels(e => this.drawingLevelsNow(e)), this.alertManager.setRequestRender(() => this.engine.requestRender(E.Overlay)), this.drawingAlerts = new ya(this.alertManager), this.compareRenderer.setReservedLevels(() => this.alertManager.getAlerts().filter(Ne).map(e => e.price)), this.alertManager.on(`triggered`, e => {
                this.eventBus.emit(`alertTriggered`, X(e)), this.eventBus.emit(`dataUpdate`, {
                    kind: `alert`,
                    alert: `triggered`,
                    alertId: e.id,
                    price: e.price,
                    message: e.message
                })
            }), this.alertManager.on(`added`, e => {
                this.eventBus.emit(`alertAdd`, X(e))
            }), this.alertManager.on(`removed`, e => {
                this.eventBus.emit(`alertRemove`, {
                    id: e
                })
            }), this.alertManager.on(`expired`, e => {
                this.eventBus.emit(`alertExpired`, X(e))
            }), this.alertManager.on(`updated`, e => {
                this.eventBus.emit(`alertUpdate`, X(e))
            }), this.signalMarkerManager = new bt, this.signalMarkerManager.setRequestRender(() => this.engine.requestRender(E.Overlay)), this.signalMarkerManager.setDataGetter(() => this.series.bars()), this.signalMarkerManager.on(`added`, e => {
                this.eventBus.emit(`signalMarkerAdd`, {
                    id: e.id,
                    source: e.source,
                    direction: e.direction
                })
            }), this.signalMarkerManager.on(`removed`, e => {
                this.eventBus.emit(`signalMarkerRemove`, {
                    id: e
                })
            }), this.chartMarkManager = new qe, this.chartMarkManager.setRequestRender(() => this.engine.requestRender(E.Overlay)), this.chartMarkManager.setDataGetter(() => this.isTimeAligned() ? this.getDisplayData() : []), this.tradeZoneManager = new un, this.tradeZoneManager.setRequestRender(() => this.engine.requestRender(E.Overlay)), this.tradeZoneManager.setDataGetter(() => this.series.bars()), this.tradeZoneManager.on(`added`, e => {
                this.eventBus.emit(`tradeZoneAdd`, {
                    id: e.id,
                    direction: e.direction
                })
            }), this.tradeZoneManager.on(`removed`, e => {
                this.eventBus.emit(`tradeZoneRemove`, {
                    id: e
                })
            }), this.replayManager = new Oe, this.replayManager.on(`complete`, () => {
                let e = this.getReplayBarIndex(),
                    t = this.replayCoarse?.[e];
                t && this.eventBus.emit(`replayComplete`, {
                    barIndex: e,
                    time: t.time
                })
            }), this.replayManager.on(`stateChange`, e => {
                this.replayRestarting || this.eventBus.emit(`replayState`, {
                    state: e
                })
            }), this.measureOverlay = new Ie, this.interactionManager = new An(e), this.features.panning) {
            let e = new Ni;
            this.interactionManager.setPanHandler(new Tt((t, n) => {
                t && this.viewport.scrollBy(t), e.step(t, n, this.priceFit.isAuto()) && n && (this.holdPriceScale(), this.viewport.panPriceRange(n)), this.updateViewportAndRender()
            }, () => e.reset()))
        }
        if (this.interactionManager.setAxisStrips(() => ({
                plot: this.viewport.getState().chartRect,
                timeAxisTop: this.panes.timeAxisTop(),
                left: {
                    width: this.isLeftPriceScaleShown() ? this.leftAxisWidth : 0,
                    scales: !this.indicatorEngine.hasLeftScaleOverlays()
                }
            })), this.features.zooming) {
            this.interactionManager.setZoomHandler(new Ee((e, t) => {
                this.viewport.zoom(e, t - this.viewport.getState().chartRect.x), this.updateViewportAndRender()
            }));
            let e = new tt(e => {
                this.holdPriceScale(), this.viewport.scalePriceRange(e), this.syncRenderContext(), this.engine.requestRender(), this.emitViewportEvents()
            }, e => {
                let t = this.viewport.getState().chartRect.width;
                this.viewport.zoom(1 / e - 1, t / 2), this.updateViewportAndRender()
            });
            this.interactionManager.setAxisDragHandler(e, () => this.viewport.getState(), e => {
                e === `price` ? (this.priceFit.resume(), this.updateViewportAndRender()) : this.fitContent()
            })
        }
        if (this.features.crosshair && (this.interactionManager.setCrosshairHandler(this.crosshairHandler), this.applyIdleCursor()), this.features.drawings && (this.interactionManager.setDrawingManager(this.drawingManager, () => ({
                ...this.viewport.getState(),
                data: this.getDisplayData()
            })), this.drawingManager.setPanes({
                paneAt: e => this.drawingPaneAt(e),
                viewportOf: e => this.drawingPaneViewport(e),
                hasPane: e => this.layoutManager.getPanels().some(t => t.id === e),
                valuesAt: (e, t) => this.indicatorEngine.getPaneValuesAt(e, t)
            }), this.interactionManager.setDrawingDoubleClick((e, t) => this.eventBus.emit(`drawingDoubleClick`, {
                id: e,
                x: t.x,
                y: t.y
            })), this.interactionManager.setDrawingContextMenu((e, t) => {
                this.drawingManager.select(e) && this.eventBus.emit(`drawingContextMenu`, {
                    id: e,
                    x: t.x,
                    y: t.y
                })
            })), this.interactionManager.setChartContextMenu((e, t) => this.eventBus.hasListeners(`chartContextMenu`) ? (this.eventBus.emit(`chartContextMenu`, this.contextAt(e, t)), !0) : !1), this.applyPriceAxisAdd(), this.interactionManager.setPriceAxisAddButton(this.priceAxisAddButton, e => {
                let t = this.roundPrice(ge(e.y, this.viewport.getState()));
                Number.isFinite(t) && this.eventBus.emit(`priceAxisAdd`, {
                    price: t,
                    x: e.x,
                    y: e.y
                })
            }), this.features.trading && this.interactionManager.setTradingManager(this.tradingManager, () => ({
                ...this.viewport.getState(),
                data: this.getDisplayData()
            })), this.features.alerts) {
            let e = new St(this.alertManager, () => this.viewport.getState());
            e.setPriceRounding(e => this.roundPrice(e)), this.interactionManager.setAlertDragHandler(e)
        }
        let c = new ct;
        c.configure(() => this.getResolvedLayout(), (e, t) => this.dragPanelTo(e, t)), this.interactionManager.setPaneResizeHandler(c), this.interactionManager.setAltClickHandler(e => {
            let t = this.getDisplayData();
            if (t.length === 0) return;
            let n = this.viewport.getState(),
                r = n.barWidth + n.barSpacing,
                i = Math.round((n.offset + e.x) / r);
            i < 0 || i >= t.length || (this.pinnedTooltip.isPinned() && this.pinnedTooltip.getPinnedIndex() === i ? this.pinnedTooltip.unpin() : this.pinnedTooltip.pin(t[i], i, this.themeManager.getTheme(), S(t), x(t) === !0), this.pinnedTooltip.reposition(this.viewport.getState(), this.series.bars()[i] ?? null, i, this.themeManager.getTheme()), this.engine.requestRender(E.Overlay))
        }), this.applyTooltipHold(), this.interactionManager.setSignalMarkerHitTest(e => this.markBadgeAt(e) ?? (this.eventBus.hasListeners(`signalMarkerHover`) || this.eventBus.hasListeners(`signalMarkerClick`) ? this.signalMarkerManager.markerAt(e, this.viewport.getState()) : null), (e, t) => {
            let n = e !== null && e === this.hoveredBadge ? this.hoveredBadge : null;
            if (!n && this.chartMarkManager.setHovered(null) && this.eventBus.emit(`markHover`, {
                    marks: null,
                    x: t.x,
                    y: t.y
                }), this.lastHoverPos = t, n) {
                this.signalMarkerHovered && (this.signalMarkerHovered = !1, this.eventBus.emit(`signalMarkerHover`, {
                    marker: null,
                    x: t.x,
                    y: t.y
                })), this.chartMarkManager.setHovered(n), this.eventBus.emit(`markHover`, {
                    marks: n.marks.map(e => ({
                        ...e
                    })),
                    x: t.x,
                    y: t.y
                });
                return
            }
            e === null && !this.signalMarkerHovered || (this.signalMarkerHovered = e !== null, this.eventBus.emit(`signalMarkerHover`, {
                marker: e,
                x: t.x,
                y: t.y
            }))
        }, () => this.chartMarkManager.isHovering() || this.eventBus.hasListeners(`signalMarkerClick`)), this.interactionManager.setClickHandler(e => {
            let t = this.getDisplayData(),
                n = this.features.marks ? this.chartMarkManager.badgeAt(e, this.viewport.getState()) : null;
            if (n) {
                this.eventBus.emit(`markClick`, {
                    marks: n.marks.map(e => ({
                        ...e
                    })),
                    x: e.x,
                    y: e.y
                });
                return
            }
            let r = this.eventBus.hasListeners(`signalMarkerClick`) ? this.signalMarkerManager.markerAt(e, this.viewport.getState()) : null;
            if (r) {
                this.eventBus.emit(`signalMarkerClick`, {
                    marker: r,
                    x: e.x,
                    y: e.y
                });
                return
            }
            if (this.eventBus.emit(`click`, {
                    x: e.x,
                    y: e.y
                }), t.length === 0) return;
            let i = pe(e.x, this.viewport.getState());
            i < 0 || i >= t.length || this.eventBus.emit(`barClick`, {
                bar: t[i],
                barIndex: i,
                point: e
            })
        }), this.interactionManager.setEscapeHandler(() => {
            if (this.zoomAreaMode) {
                this.setZoomAreaMode(!1);
                return
            }
            if (this.features.trading && this.tradingManager.isBracketActive()) {
                this.tradingManager.cancelBracket(), this.eventBus.emit(`dataUpdate`, {
                    kind: `bracket`,
                    bracket: `cancelled`
                });
                return
            }
            this.pinnedTooltip.isPinned() && (this.pinnedTooltip.unpin(), this.engine.requestRender(E.Overlay))
        }), this.interactionManager.setConfirmHandler(() => this.features.trading && this.tradingManager.isBracketActive() ? (this.confirmBracket(), !0) : !1), this.interactionManager.setMeasureHandlers({
            begin: e => {
                this.measureOverlay.begin(e, this.viewport.getState(), this.getDisplayData())
            },
            move: e => {
                this.measureOverlay.update(e, this.viewport.getState(), this.getDisplayData())
            },
            end: () => {
                this.measureOverlay.end()
            }
        });
        let l, u = e => {
            let t = l ? this.drawingPaneViewport(l) : null,
                n = t ? t.chartRect : this.viewport.getState().chartRect;
            return {
                x: Math.max(n.x, Math.min(n.x + n.width, e.x)),
                y: Math.max(n.y, Math.min(n.y + n.height, e.y))
            }
        };
        this.interactionManager.setBoxSelectHandlers({
            begin: e => {
                l = this.zoomAreaMode ? void 0 : this.drawingPaneAt(e), this.selectionBoxOverlay.begin(u(e))
            },
            move: e => this.selectionBoxOverlay.update(u(e)),
            end: () => {
                let e = this.selectionBoxOverlay.end();
                if (e && this.zoomAreaMode) {
                    if (e.x1 - e.x0 < Ia) return;
                    this.zoomToBox(e), this.setZoomAreaMode(!1);
                    return
                }
                if (!e || !this.features.drawings) return;
                let t = {
                    ...this.viewport.getState(),
                    data: this.getDisplayData()
                };
                l !== null && (e.isClick ? this.drawingManager.toggleSelectionAt({
                    x: e.x1,
                    y: e.y1
                }, t) : this.drawingManager.selectInRect(e, t, l), this.engine.requestRender(E.Overlay))
            },
            cancel: () => {
                this.selectionBoxOverlay.cancel(), this.setZoomAreaMode(!1)
            }
        }), this.interactionManager.setOverlayDirtyCallback(e => {
            this.engine.requestRender(e ? E.Hover : E.Overlay)
        }), this.interactionManager.setPageScroll(t.pageScroll ?? !1), this.interactionManager.attach(), t.timeZone !== void 0 && t.timeZone !== null && this.setTimeZone(t.timeZone), t.leftPriceScale && (this.leftScaleRequested = !0), this.syncRenderContext(), this.engine.start(), this.watchVisibility(e, t.pauseWhenHidden !== !1), this.engine.onGpuLost = () => this.eventBus.emit(`rendererChange`, {
            renderer: `canvas`,
            reason: `contextLost`
        }), this.engine.onGpuRestored = () => this.eventBus.emit(`rendererChange`, {
            renderer: `webgl`,
            reason: `contextRestored`
        }), this.options.renderer && this.options.renderer !== `canvas` && this.setRenderer(this.options.renderer)
    }
    setData(e) {
        this.loadSeries(e, !1)
    }
    loadSeries(e, t) {
        if (this.replaySession && !t && e.length > 0 && !this.replayEndsFor(this.currentSymbol)) {
            this.loadDuringReplay(e);
            return
        }
        this.snapshotKey = null, this.endReplaySession(), this.history.reset(), this.series.load(e), this.crosshairHandler.setData(this.series.bars()), this.display.reset(), this.sessionBreaks.invalidateCache(), this.priceFit.newSeries(this.series.length() === 0);
        let n = this.series.bars(),
            r = n[n.length - 1];
        t || (this.alertManager.clearLastValues(), r && this.alertManager.seedLastValue(`price`, r.close)), this.recalcIndicators(n), r && this.currentPriceLine.setPrice(r.close), this.updateViewportAndRender(!0), this.fitFewColumns(), this.emitBars(n.length)
    }
    loadDuringReplay(e) {
        this.snapshotKey = null, this.history.reset(), this.alertManager.clearLastValues();
        let t = e[e.length - 1];
        t && R(t) && this.alertManager.seedLastValue(`price`, t.close), this.replaySession && (this.replaySession.price = null), this.series.load(e)
    }
    prependBars(e) {
        if (this.replaySession) return this.series.prepend(e).taken;
        let t = this.getDisplayData(),
            n = Math.max(0, Math.min(t.length - 1, Math.floor(this.viewport.getState().visibleRange.from))),
            r = t[n]?.time,
            {
                added: i,
                taken: a
            } = this.series.prepend(e);
        if (i === 0) return a;
        let o = this.series.bars();
        if (this.crosshairHandler.setData(o), this.display.reset(), this.sessionBreaks.invalidateCache(), this.pinnedTooltip.isPinned() && this.pinnedTooltip.unpin(), this.measureOverlay.end(), this.recalcIndicators(o), r !== void 0) {
            let e = Math.round(O(r, this.getDisplayData()));
            this.viewport.prependBars(e - n)
        }
        return this.updateViewportAndRender(), a
    }
    mergeSnapshot(e) {
        let t = this.viewport.isAtEnd();
        if (!this.series.mergeSnapshot(e)) {
            this.setData(e);
            return
        }
        let n = this.series.bars();
        this.crosshairHandler.setData(n), this.display.reset(), this.sessionBreaks.invalidateCache(), this.recalcIndicators(n), n.length > 0 && this.currentPriceLine.setPrice(n[n.length - 1].close), this.updateViewportAndRender(t), this.emitBars(n.length)
    }
    setHistoryLoader(e, t) {
        this.historyFromStream = !1, this.hostHistoryLoader = e !== null, this.history.setLoader(e, t?.pageSize), this.checkHistory()
    }
    loadMoreHistory() {
        return this.replayPages() ? this.history.loadMore() : Promise.resolve(0)
    }
    hasMoreHistory() {
        return this.history.hasLoader() && this.history.hasMore()
    }
    isLoadingHistory() {
        return this.history.isLoading()
    }
    checkHistory() {
        this.historyCheckQueued || !this.history.hasLoader() || (this.historyCheckQueued = !0, queueMicrotask(() => {
            if (this.historyCheckQueued = !1, !this.replayPages() || !this.history.hasLoader() || I(this.options.chartType)) return;
            let {
                visibleRange: e,
                chartRect: t
            } = this.viewport.getState();
            if (t.width <= 0) return;
            let {
                from: n,
                to: r
            } = e;
            this.history.maybeLoad(Math.max(0, Math.floor(n)), Math.max(Fa, r - n))
        }))
    }
    useStreamHistory(e, t, n = !0) {
        if (this.hostHistoryLoader) return;
        let r = j(e),
            i = r.fetchHistoryBefore,
            a = this.streamTimeframe;
        if (!i || a === null || o(a) !== null) {
            this.historyFromStream && this.history.setLoader(null), this.historyFromStream = !1;
            return
        }
        let s = this.currentSymbol;
        this.history.setLoader((e, t) => i.call(r, s, a, e, t), t), this.historyFromStream = !0, n && this.checkHistory()
    }
    appendBar(e) {
        if (!R(e)) return;
        let t = this.series.append(e);
        if (t.to !== `shown`) {
            this.takeLivePrice(e.close), t.to === `hidden` && this.scheduleRender();
            return
        }
        let n = this.autoScrollOnNewBar && this.viewport.isAtEnd(),
            r = t.before,
            i = this.series.bars();
        this.crosshairHandler.setData(i), this.recalcIndicatorsFrom(i, i.length - 2), this.currentPriceLine.setPrice(e.close, i[i.length - 2]?.close), this.updateViewportAndRender(n), i.length === r ? this.lastBarMoved() : this.emitBars(i.length), this.followLivePrice(e.close)
    }
    appendBars(e) {
        if (e = e.filter(R), e.length === 0) return;
        let t = e[e.length - 1].close,
            n = this.series.appendMany(e);
        if (n.shown === 0) {
            this.takeLivePrice(t), n.aside || this.scheduleRender();
            return
        }
        let r = this.autoScrollOnNewBar && this.viewport.isAtEnd(),
            i = n.before,
            a = this.series.bars();
        this.recalcIndicatorsFrom(a, i - 1), this.crosshairHandler.setData(a), this.currentPriceLine.setPrice(t, a[a.length - 2]?.close), this.updateViewportAndRender(r), a.length === i ? this.lastBarMoved() : this.emitBars(a.length), this.followLivePrice(t)
    }
    updateLastBar(e) {
        if (!R(e)) return;
        let t = this.series.updateLast(e);
        if (t.to !== `shown`) {
            this.takeLivePrice(e.close), t.to === `hidden` && this.scheduleRender();
            return
        }
        this.currentPriceLine.setPrice(e.close);
        let n = this.series.bars();
        this.recalcIndicatorsFrom(n, n.length - 1), this.followLivePrice(e.close), this.lastBarMoved(), this.scheduleRender()
    }
    updateLastBarFromTick(e) {
        if (!Number.isFinite(e.price) || e.price < 0 || e.volume !== void 0 && !(Number.isFinite(e.volume) && e.volume >= 0)) return;
        let t = this.series.mergeTick(e);
        if (t.to !== `shown`) {
            this.takeLivePrice(e.price), t.to === `hidden` && this.scheduleRender();
            return
        }
        this.currentPriceLine.setPrice(e.price);
        let n = this.series.bars();
        this.recalcIndicatorsFrom(n, n.length - 1), this.followLivePrice(e.price), this.lastBarMoved(), this.scheduleRender()
    }
    updateBar(e) {
        if (!R(e)) return !1;
        let t = this.series.replace(e);
        return t.to !== `none` && (t.to === `shown` && t.changed && this.showCorrection(t.index), !0)
    }
    showCorrection(e) {
        let t = this.series.bars(),
            n = t[e];
        this.display.reset(), this.indicatorEngine.deferRecalculateFrom(t, e), this.announceIndicatorUpdate(e), e === t.length - 1 && (this.currentPriceLine.setPrice(n.close, t[e - 1]?.close), this.alertManager.seedLastValue(`price`, n.close)), this.refreshShownBar(e), this.eventBus.emit(`dataUpdate`, {
            kind: `correction`,
            time: n.time,
            index: e
        }), this.scheduleRender()
    }
    refreshShownBar(e) {
        let t = this.pinnedTooltip.isPinned() ? this.pinnedTooltip.getPinnedIndex() : -1,
            n = this.crosshairHandler.getReportedBarIndex();
        if (t < e && n === null) return;
        let r = this.isTimeAligned();
        if (r && t >= e) {
            let e = this.getDisplayData();
            e[t] && this.pinnedTooltip.pin(e[t], t, this.themeManager.getTheme(), S(e), x(e) === !0)
        }
        n !== null && (!r || n === e || n === e + 1) && this.crosshairHandler.refresh()
    }
    getChartType() {
        return this.options.chartType ?? `candlestick`
    }
    setChartType(e) {
        let t = this.options.chartType ?? `candlestick`;
        this.options.chartType = e, this.themeManager.setChartType(e), this.chartRenderer = this.createChartRenderer(e), this.useFootprintWidths(t, e), this.display.invalidate(), this.chartLegend.setChartType(e), this.applyTimeSpacing(), this.updateViewportAndRender(!0), this.fitFewColumns(), this.syncTradeFeed(), this.markStateChanged(), this.isTimeAligned() || this.dropMarkHover(), e !== t && this.eventBus.emit(`chartTypeChange`, {
            type: e,
            previous: t
        })
    }
    fitFewColumns() {
        this.zoomIntoFootprint();
        let e = this.options.chartType;
        if (!I(e) || this.pluginManager.getChartType(e)) return;
        let t = this.getDisplayData().length,
            {
                chartRect: n,
                barWidth: r,
                barSpacing: i
            } = this.viewport.getState(),
            a = n.width / (r + i);
        t > 0 && a > t + this.viewport.getRightMargin() && this.fitContent()
    }
    applyTimeSpacing() {
        let e = !this.tickStream && !I(this.options.chartType);
        this.timeAxis.setTimesPastData(e), this.crosshairHandler.setTimesPastData(e)
    }
    setChartTypeOptions(e) {
        this.chartTypeOptions = {
            ...this.chartTypeOptions,
            ...n(e)
        }, this.applyFootprintOptions(), this.syncTradeFeed(), this.updateViewportAndRender(!0), this.fitFewColumns(), this.a11y?.refresh(!0), this.markStateChanged()
    }
    getChartTypeOptions() {
        return n(this.chartTypeOptions)
    }
    setExtendedHours(e) {
        e !== this.extendedHours && (this.extendedHours = e, this.reapplyExtendedHours(), this.markStateChanged())
    }
    isExtendedHoursVisible() {
        return this.extendedHours
    }
    sessionKeep(e) {
        return this.extendedHours ? null : Pn(this.symbolInfo, e)
    }
    reapplyExtendedHours() {
        if (!this.series.refilter()) return;
        let e = this.series.bars();
        this.crosshairHandler.setData(e), this.display.reset(), this.sessionBreaks.invalidateCache(), this.recalcIndicators(e), this.updateViewportAndRender(!0), this.emitBars(e.length)
    }
    quoteLines() {
        return this.priceLines.setQuoteShown(this.replaySession === null), this.priceLines
    }
    setShapes(e) {
        let t = q(e);
        t.tagRadius !== void 0 && (this.themeManager.setShape({
            ...this.themeManager.getTheme().shape,
            ...t
        }), this.syncRenderContext(), this.engine.requestRender())
    }
    getShapes() {
        return {
            ...this.themeManager.getTheme().shape
        }
    }
    setFont(e) {
        if (e === null) this.themeManager.setFont(null);
        else {
            let t = K(e);
            if (Object.keys(t).length === 0) return;
            this.themeManager.setFont(t)
        }
        this.updateViewportAndRender()
    }
    getFont() {
        return {
            ...this.themeManager.getTheme().font
        }
    }
    setBarLayout(e) {
        e !== `golden` && e !== `classic` || (this.options.barLayout = e, e !== this.viewport.getBarLayout() && (this.viewport.setBarLayout(e), this.updateViewportAndRender()))
    }
    getBarLayout() {
        return this.viewport.getBarLayout()
    }
    setDensity(e) {
        if (e !== `comfortable` && e !== `compact` || e === this.density) return;
        this.density = e;
        let t = s[e];
        this.priceFit.setSpacing(t), this.chartLegend.setSpacing(lo(t)), this.options.rightMargin === void 0 && this.viewport.setRightMargin(t.rightMargin), this.options.barLayout || this.viewport.setBarLayout(t.barLayout), this.updateViewportAndRender()
    }
    getDensity() {
        return this.density
    }
    setMainSeriesVisible(e) {
        this.mainSeriesVisible = e, this.syncRenderContext(), this.engine.requestRender()
    }
    isMainSeriesVisible() {
        return this.mainSeriesVisible
    }
    setHighLowLines(e) {
        this.priceLines.setHighLow(e), this.engine.requestRender()
    }
    isHighLowLinesVisible() {
        return this.priceLines.isHighLowVisible()
    }
    setBidAsk(e) {
        this.priceLines.setBidAsk(e), this.engine.requestRender(E.Overlay), this.eventBus.emit(`bidAskChange`, e ? {
            ...e
        } : null)
    }
    getBidAsk() {
        return this.priceLines.getBidAsk()
    }
    addIndicator(e, t, n = `bottom`, r = {}) {
        return this.indicatorHistory.record(void 0, () => this.addIndicatorNow(e, t ?? {}, n, r))
    }
    addIndicatorNow(e, t, n, r) {
        if (!this.isIndicatorAllowed(e)) return null;
        let i = this.indicatorEngine.getAvailableIndicators().find(t => t.id === e),
            a = i ? this.indicatorPanes.paneFor(i, t, r.pane) : null,
            o = this.indicatorEngine.addIndicator(e, t, this.indicatorBars(), {
                ...a ? {
                    pane: a
                } : {},
                ...r.scale === `left` ? {
                    scale: `left`
                } : {},
                ...r.instanceId ? {
                    instanceId: r.instanceId
                } : {}
            });
        return i?.placement === `panel` && !a && this.layoutManager.addPanel(o, n), this.updateViewportAndRender(), this.eventBus.emit(`indicatorAdd`, {
            instanceId: o,
            id: e
        }), this.markStateChanged(), this.requestMissingSymbols(o), o
    }
    setSymbolSeries(e, t) {
        e = e.trim(), this.symbolSeries.set(e, t), this.symbolRequests.given(e);
        let n = this.symbolRequests.readersOf(e);
        if (n.length === 0) return;
        let r = this.indicatorBars();
        for (let e of n) this.indicatorEngine.updateIndicator(e, {}, r);
        this.announceIndicatorUpdate(0), this.updateViewportAndRender()
    }
    getSymbolSeries(e) {
        return this.symbolSeries.get(e) ?? null
    }
    getRequiredSymbols() {
        return this.symbolRequests.required()
    }
    requestMissingSymbols(e) {
        let t = this.symbolRequests.toAsk(e);
        t && this.eventBus.emit(`symbolSeriesRequest`, {
            symbol: t
        })
    }
    updateIndicator(e, t) {
        this.indicatorHistory.record(e, () => this.updateIndicatorNow(e, t))
    }
    updateIndicatorNow(e, t) {
        let n = this.indicatorPanes.sourceOf(e);
        this.indicatorEngine.updateIndicator(e, t, this.indicatorBars()), this.announceIndicatorUpdate(0), this.markStateChanged(), this.eventBus.emit(`indicatorChange`, {
            instanceId: e,
            change: `params`
        }), this.requestMissingSymbols(e), this.indicatorPanes.followSource(e, n) && this.eventBus.emit(`indicatorChange`, {
            instanceId: e,
            change: `pane`
        }), this.updateViewportAndRender()
    }
    getIndicatorLevels(e) {
        return this.indicatorEngine.getLevels(e)
    }
    setIndicatorScale(e, t) {
        return this.indicatorHistory.record(e, () => this.setIndicatorScaleNow(e, t))
    }
    setIndicatorScaleNow(e, t) {
        return this.indicatorEngine.setScale(e, t) ? (this.updateViewportAndRender(), this.markStateChanged(), this.eventBus.emit(`indicatorChange`, {
            instanceId: e,
            change: `scale`
        }), !0) : !1
    }
    getIndicatorScale(e) {
        return this.indicatorEngine.getIndicatorConfig(e)?.scale === `left` ? `left` : `right`
    }
    setLeftPriceScaleVisible(e) {
        this.leftScaleRequested = e, this.updateViewportAndRender()
    }
    isLeftPriceScaleVisible() {
        return this.leftScaleRequested
    }
    isLeftPriceScaleShown() {
        return this.features.priceAxis !== !1 && (this.leftScaleRequested || this.indicatorEngine.hasLeftScaleOverlays())
    }
    getLeftPriceRange() {
        return this.leftViewport ? {
            ...this.leftViewport.priceRange
        } : null
    }
    computeLeftViewport() {
        if (!this.isLeftPriceScaleShown()) return null;
        let e = this.viewport.getState();
        if (!this.indicatorEngine.hasLeftScaleOverlays()) return e;
        let t = this.indicatorEngine.getOverlayPriceRange(e.visibleRange.from, e.visibleRange.to, `left`);
        if (!t) return e;
        let n = t.max - t.min || Math.abs(t.max) || 1;
        return {
            ...e,
            priceRange: {
                min: t.min - n * Oa,
                max: t.max + n * Oa
            },
            logScale: !1,
            scaleMode: `regular`,
            invertScale: !1,
            formatPrice: void 0,
            pricePrecision: void 0,
            priceUnit: void 0
        }
    }
    setIndicatorLevels(e, t) {
        this.indicatorHistory.record(e, () => this.setIndicatorLevelsNow(e, t))
    }
    setIndicatorLevelsNow(e, t) {
        this.indicatorEngine.setLevels(e, t) && (this.updateViewportAndRender(), this.markStateChanged(), this.eventBus.emit(`indicatorChange`, {
            instanceId: e,
            change: `levels`
        }))
    }
    removeIndicator(e) {
        this.indicatorHistory.record(void 0, () => this.removeIndicatorNow(e))
    }
    removeIndicators(e) {
        this.indicatorHistory.record(void 0, () => {
            for (let t of e) this.removeIndicatorNow(t)
        })
    }
    removeIndicatorNow(e) {
        if (!this.indicatorEngine.getIndicatorConfig(e)) return;
        let t = [e, ...this.indicatorEngine.getDependents(e)];
        for (let e of t.reverse()) this.detachIndicator(e);
        this.markStateChanged(), this.updateViewportAndRender()
    }
    detachIndicator(e) {
        this.indicatorPanes.detach(e, e => this.eventBus.emit(`indicatorChange`, {
            instanceId: e,
            change: `pane`
        })) && (this.eventBus.emit(`indicatorRemove`, {
            instanceId: e
        }), this.symbolRequests.forgetUnread())
    }
    getIndicatorStyle(e) {
        return this.indicatorEngine.getIndicatorStyle(e)
    }
    setIndicatorDefaults(e, t) {
        if (!t) {
            this.indicatorEngine.setStyleDefaults(e, null);
            return
        }
        let {
            plots: n,
            ...r
        } = t, i = n === void 0 ? void 0 : se(n);
        this.indicatorEngine.setStyleDefaults(e, {
            ...r,
            ...i ? {
                plots: i
            } : {}
        })
    }
    setPaneStyle(e, t) {
        let n = this.indicatorPanes.paneOf(e);
        this.layoutManager.getPanels().some(e => e.id === n) && this.indicatorHistory.record(n, () => this.setPaneStyleNow(n, t ? ae(t) : null))
    }
    setPaneStyleNow(e, t) {
        this.panes.setStyle(e, t) && (this.syncRenderContext(), this.engine.requestRender(), this.markStateChanged())
    }
    getPaneStyle(e) {
        let t = this.panes.style(this.indicatorPanes.paneOf(e));
        return t ? {
            ...t
        } : null
    }
    getIndicatorOutput(e, t = {}) {
        return t.drawn ? this.indicatorEngine.peekOutput(e) : this.indicatorEngine.getOutput(e)
    }
    useIndicatorWorker() {
        this.indicatorWorker = xn.acquire(), this.indicatorEngine.useWorker(this.indicatorWorker.client, {
            minBars: en,
            onLand: () => this.indicatorsLandedSoon()
        })
    }
    indicatorsLandedSoon() {
        this.indicatorsLanding || (this.indicatorsLanding = !0, queueMicrotask(() => {
            this.indicatorsLanding = !1, this.indicatorsLanded()
        }))
    }
    indicatorsLanded() {
        if (this.disposed) return;
        this.announceIndicatorUpdate(0), this.updateViewportAndRender();
        let e = this.series.bars().at(-1),
            t = this.alertManager.getAlerts().some(e => e.channel !== `price` || e.target !== void 0);
        this.features.alerts && t && e && !this.replaySession && this.checkAlerts(e.close)
    }
    registerIndicator(e) {
        this.pluginManager.registerIndicator(e)
    }
    get plugins() {
        return this.pluginManager
    }
    static indicators() {
        let e = new Ae;
        return $t(e), e.getAvailableIndicators()
    }
    setPanelPosition(e, t) {
        this.layoutManager.setPanelPosition(e, t), this.updateViewportAndRender(), this.eventBus.emit(`indicatorChange`, {
            instanceId: e,
            change: `pane`
        })
    }
    setPanelSize(e, t) {
        this.layoutManager.setPanelSize(e, t), this.updateViewportAndRender(), this.eventBus.emit(`paneResize`, {
            instanceId: e,
            size: t
        }), this.markStateChanged()
    }
    dragPanelTo(e, t) {
        this.layoutManager.setPanelHeightOnScreen(e, t), this.updateViewportAndRender(), this.eventBus.emit(`paneResize`, {
            instanceId: e,
            size: t
        }), this.markStateChanged()
    }
    moveIndicatorToPane(e, t) {
        return this.indicatorHistory.record(e, () => this.moveIndicatorToPaneNow(e, t))
    }
    canMoveIndicatorToPane(e, t) {
        return this.indicatorPanes.moveHost(e, t) !== void 0
    }
    moveIndicatorToPaneNow(e, t) {
        let n = this.indicatorPanes.move(e, t);
        if (!n) return !1;
        for (let e of n) this.eventBus.emit(`indicatorChange`, {
            instanceId: e,
            change: `pane`
        });
        return this.updateViewportAndRender(), this.markStateChanged(), !0
    }
    setPaneCollapsed(e, t) {
        let n = this.indicatorPanes.paneOf(e);
        return this.indicatorHistory.record(n, () => this.paneChange(n, `collapsed`, () => this.layoutManager.setPanelCollapsed(n, t)))
    }
    isPaneCollapsed(e) {
        return this.layoutManager.isPanelShownCollapsed(this.indicatorPanes.paneOf(e))
    }
    setMaximizedPane(e) {
        let t = e === null ? null : this.indicatorPanes.paneOf(e),
            n = t ?? this.layoutManager.getMaximizedPanel() ?? ``;
        return this.indicatorHistory.record(n, () => this.paneChange(n, `maximized`, () => this.layoutManager.setMaximizedPanel(t)))
    }
    getMaximizedPane() {
        return this.layoutManager.getMaximizedPanel()
    }
    setPaneScale(e, t) {
        let n = this.indicatorPanes.paneOf(e);
        return this.indicatorHistory.record(n, () => this.paneChange(n, `scale`, () => this.layoutManager.setPanelScale(n, t)))
    }
    getPaneScale(e) {
        let t = this.layoutManager.getPanels().find(t => t.id === this.indicatorPanes.paneOf(e));
        return {
            log: !!t?.logScale,
            invert: !!t?.invertScale,
            percent: !!t?.percentScale
        }
    }
    movePane(e, t) {
        let n = this.indicatorPanes.paneOf(e);
        return this.indicatorHistory.record(n, () => this.paneChange(n, `order`, () => this.layoutManager.movePanel(n, t)))
    }
    canMovePane(e, t) {
        return this.layoutManager.canMovePanel(this.indicatorPanes.paneOf(e), t)
    }
    paneChange(e, t, n) {
        return n() ? (this.updateViewportAndRender(), this.eventBus.emit(`paneChange`, {
            instanceId: e,
            change: t
        }), this.markStateChanged(), !0) : !1
    }
    getIndicatorPanes() {
        return this.buildPanelRenderInfos().map(e => ({
            instanceId: e.instanceId,
            instanceIds: [e.instanceId, ...e.members ?? []],
            rect: {
                ...e.rect
            }
        }))
    }
    setIndicatorValueLabelsVisible(e) {
        this.features.indicatorValueLabels = e, this.updateViewportAndRender()
    }
    isIndicatorValueLabelsVisible() {
        return this.features.indicatorValueLabels
    }
    setAxisLabelsAligned(e) {
        this.features.alignAxisLabels = e, this.syncRenderContext(), this.engine.requestRender()
    }
    isAxisLabelsAligned() {
        return this.features.alignAxisLabels
    }
    setDrawingAxisSpansVisible(e) {
        this.features.drawingAxisSpans = e, this.syncRenderContext(), this.engine.requestRender()
    }
    isDrawingAxisSpansVisible() {
        return this.features.drawingAxisSpans
    }
    setPaneTitlesVisible(e) {
        this.paneTitles = e, this.engine.requestRender()
    }
    getLegendBottom() {
        let e = this.viewport.getState().chartRect.y;
        return this.features.legend ? e + this.chartLegend.getHeight() : e
    }
    setLegendStack(e) {
        let t = e && e.width > 0 && e.height > 0 ? {
            width: e.width,
            height: e.height
        } : null;
        t === this.legendStack || t !== null && this.legendStack !== null && t.width === this.legendStack.width && t.height === this.legendStack.height || (this.legendStack = t, this.clearProfileOfLegend(), this.engine.requestRender())
    }
    legendKeepOut() {
        let e = this.viewport.getState().chartRect,
            t = this.getLegendBottom(),
            n = [],
            r = this.features.legend ? this.chartLegend.getWidth() : 0;
        return r > 0 && t > e.y && n.push({
            x: e.x,
            y: e.y,
            width: r,
            height: t - e.y
        }), this.legendStack && n.push({
            x: e.x,
            y: t,
            ...this.legendStack
        }), n
    }
    isTimeAligned() {
        return !I(this.options.chartType) && this.getDisplayData().length === this.series.length()
    }
    roundPrice(e) {
        if (!Number.isFinite(e)) return e;
        let t = this.stepAt(e);
        if (t !== void 0) return Number((Math.round(e / t) * t).toFixed(re(t)));
        let {
            min: n,
            max: r
        } = this.viewport.getState().priceRange;
        return Number(e.toFixed(this.marketPricePrecision ?? C(n, r)))
    }
    lastClose() {
        let e = this.series.bars();
        return e[e.length - 1]?.close ?? 0
    }
    stepAt(e) {
        let t = this.symbolInfo?.minTick ?? this.priceUnit ?? void 0;
        return t !== void 0 && t > 0 ? t : this.marketConfig ? y(e, this.marketConfig) : void 0
    }
    getPriceStep(e) {
        let t = this.stepAt(e ?? this.lastClose());
        if (t !== void 0) return t;
        let {
            min: n,
            max: r
        } = this.viewport.getState().priceRange, i = this.marketPricePrecision ?? C(n, r);
        return Number((10 ** -i).toFixed(i))
    }
    setPriceFormat(e) {
        this.applyPriceFormat(e), this.updateViewportAndRender()
    }
    getPriceFormatter() {
        return this.priceFormatter
    }
    applyPriceFormat(e) {
        this.priceFormatter = ue(e), this.priceUnit = e && typeof e != `function` ? u(e) : null, this.viewport.setPriceFormat(this.priceFormatter, this.priceUnit), this.crosshairTooltip.setPriceFormatter(this.priceFormatter), this.pinnedTooltip.setPriceFormatter(this.priceFormatter)
    }
    setTimeFormatter(e) {
        this.applyTimeFormatter(e), this.engine.requestRender()
    }
    applyTimeFormatter(e) {
        this.timeAxis.setTimeFormatter(e), this.crosshairHandler.setTimeFormatter(e), this.crosshairTooltip.setTimeFormatter(e)
    }
    formatPrice(e) {
        if (this.priceFormatter) return this.priceFormatter(e);
        let {
            min: t,
            max: n
        } = this.viewport.getState().priceRange;
        return g(e, this.marketPricePrecision ?? C(t, n), this.numberLocale)
    }
    setDrawingTool(e) {
        this.features.drawings && (e && this.features.drawingTools.length > 0 && !this.features.drawingTools.includes(e) || (e && this.setZoomAreaMode(!1), this.drawingManager.setActiveTool(e)))
    }
    getDrawingTool() {
        return this.drawingManager.getActiveTool()
    }
    setStayInDrawingMode(e) {
        this.drawingManager.setStayInDrawingMode(e)
    }
    isStayInDrawingMode() {
        return this.drawingManager.isStayInDrawingMode()
    }
    copyDrawings() {
        return this.drawingManager.copySelection()
    }
    pasteDrawings() {
        return this.features.drawings ? this.drawingManager.paste() : []
    }
    canPasteDrawings() {
        return this.features.drawings !== !1 && this.drawingManager.canPaste()
    }
    setDrawingStyle(e) {
        this.drawingManager.setStyle(e)
    }
    getDrawingStyle() {
        return this.drawingManager.getActiveStyle()
    }
    getSelectedDrawingId() {
        return this.drawingManager.getSelectedDrawingId()
    }
    setSelectedDrawingStyle(e, t) {
        return this.drawingManager.setSelectedDrawingStyle(e, t)
    }
    getDrawings() {
        return this.drawingManager.getDrawings()
    }
    setDrawings(e) {
        this.drawingManager.setDrawings(e), this.dropOrphanDrawingAlerts(), this.announceStateChange()
    }
    addDrawing(e) {
        if (!this.features.drawings || e.paneId !== void 0 && !this.takesDrawing(e.paneId, e.type)) return null;
        let t = this.drawingManager.addDrawing(e);
        return this.markStateChanged(), t
    }
    autoFib() {
        if (!this.features.drawings) return null;
        let e = this.getDisplayData(),
            t = this.viewport.getState(),
            n = je(e, t.visibleRange.from, t.visibleRange.to);
        return n ? this.addDrawing({
            type: `fibRetracement`,
            anchors: [n[0], n[1]]
        }) : null
    }
    removeDrawing(e) {
        this.drawingManager.removeDrawing(e)
    }
    removeDrawings(e) {
        return this.drawingManager.removeDrawings(e)
    }
    nudgeSelectedDrawings(e) {
        let t = Ba[e.key];
        if (!t || !this.features.drawings || e.ctrlKey || e.metaKey || e.altKey) return !1;
        let n = e.shiftKey ? za : 1,
            r = {
                ...this.viewport.getState(),
                data: this.getDisplayData()
            };
        return this.drawingManager.nudge(t[0] * n, t[1] * n, r)
    }
    getDrawingTextSize(e) {
        return this.drawingManager.textSizeOf(e)
    }
    getDrawingTextRect(e) {
        return this.drawingManager.isShown(e) ? this.drawingManager.textBoxOf(e, {
            ...this.viewport.getState(),
            data: this.getDisplayData()
        }) : null
    }
    amendNewDrawing(e, t) {
        let n = this.drawingManager.amendNew(e, t);
        return n && this.markStateChanged(), n
    }
    takeBackDrawing(e) {
        this.features.drawings && (this.drawingManager.takeBack(e), this.markStateChanged())
    }
    removeAll(e = `all`) {
        return this.undoRedoManager.group(() => {
            let t = e === `indicators` ? 0 : this.removeDrawings(this.getDrawings().map(e => e.id)),
                n = e === `drawings` ? [] : this.getActiveIndicators().map(e => e.instanceId);
            return n.length > 0 && this.removeIndicators(n), {
                drawings: t,
                indicators: n.length
            }
        })
    }
    getDrawingToolDescriptor(e) {
        let t = this.drawingManager.getDescriptor(e);
        return t ? structuredClone(t) : null
    }
    getDrawingOptionDefs(e) {
        return this.drawingManager.getOptionDefs(e)
    }
    getDrawingOptions(e) {
        return this.drawingManager.getDrawingOptions(e)
    }
    setDrawingOptions(e, t) {
        return this.updateDrawing(e, {
            options: t
        })
    }
    updateDrawing(e, t) {
        let n = this.drawingManager.updateDrawing(e, t);
        return n && this.markStateChanged(), n
    }
    isDrawingShown(e) {
        return this.drawingManager.isShown(e)
    }
    beginDrawingEdit(e) {
        return this.drawingManager.beginEdit(e)
    }
    endDrawingEdit(e, t = {}) {
        this.drawingManager.endEdit(e, t), this.markStateChanged()
    }
    setDrawingToolDefaults(e, t) {
        this.drawingManager.setToolDefaults(e, t)
    }
    getDrawingToolDefaults(e) {
        return this.drawingManager.getToolDefaults(e)
    }
    setDrawingVisible(e, t) {
        this.drawingManager.setDrawingVisible(e, t)
    }
    setDrawingLocked(e, t) {
        this.drawingManager.setDrawingLocked(e, t)
    }
    setDrawingsVisible(e, t) {
        this.drawingManager.setDrawingsVisible(e, t)
    }
    setDrawingsLocked(e, t) {
        this.drawingManager.setDrawingsLocked(e, t)
    }
    clearDrawings() {
        this.drawingManager.clearDrawings(), this.dropOrphanDrawingAlerts()
    }
    registerDrawingTool(e) {
        this.drawingManager.register(e)
    }
    undo() {
        return this.features.drawingUndoRedo ? this.drawingManager.undo() : !1
    }
    redo() {
        return this.features.drawingUndoRedo ? this.drawingManager.redo() : !1
    }
    selectDrawing(e) {
        let t = this.drawingManager.select(e);
        return t && this.engine.requestRender(), t
    }
    getUndoRedoState() {
        return this.undoRedoManager.getState()
    }
    recordUndo(e) {
        if (!this.features.drawingUndoRedo || typeof e?.undo != `function` || typeof e.redo != `function`) return;
        let t = performance.now(),
            n = this.undoRedoManager.last();
        if (e.subject !== void 0 && n?.type === `custom` && n.custom?.subject === e.subject && t - n.custom.at < 800) {
            this.undoRedoManager.replaceLast({
                ...n,
                custom: {
                    undo: n.custom.undo,
                    redo: e.redo,
                    subject: e.subject,
                    at: t
                }
            });
            return
        }
        this.undoRedoManager.push({
            type: `custom`,
            before: null,
            after: null,
            custom: {
                undo: e.undo,
                redo: e.redo,
                subject: e.subject,
                at: t
            }
        })
    }
    setDrawingMagnet(e) {
        this.setDrawingMagnetMode(e ? `weak` : `off`)
    }
    getDrawingMagnet() {
        return this.drawingManager.getMagnetMode() !== `none`
    }
    setDrawingMagnetMode(e) {
        let t = this.features.drawingMagnet && e !== `off`;
        this.drawingManager.setMagnetMode(t ? e === `strong` ? `strong` : `magnet` : `none`)
    }
    getDrawingMagnetMode() {
        let e = this.drawingManager.getMagnetMode();
        return e === `none` ? `off` : e === `strong` ? `strong` : `weak`
    }
    contextAt(e, t) {
        let n = {
                ...this.viewport.getState(),
                data: this.getDisplayData()
            },
            r = {
                area: e,
                x: t.x,
                y: t.y
            };
        if ((e === `plot` || e === `priceAxis`) && (r.price = this.roundPrice(ge(t.y, n))), (e === `plot` || e === `timeAxis`) && n.data.length > 0 && (r.time = D(t.x, n)), e === `pane`) {
            let e = this.getIndicatorPanes().find(e => t.y >= e.rect.y && t.y <= e.rect.y + e.rect.height);
            e && (r.pane = e.instanceId)
        }
        return r
    }
    applyPriceAxisAdd() {
        let e = this.features.priceAxisAddButton && this.features.crosshair;
        this.priceAxisAddButton.setEnabled(e), this.tradingManager.setTagInset(e ? gt : 0)
    }
    setPriceAxisAddButton(e) {
        this.features.priceAxisAddButton = e, this.applyPriceAxisAdd(), this.engine.requestRender(E.Overlay)
    }
    setEraserMode(e) {
        e && this.setZoomAreaMode(!1), this.drawingManager.setEraser(e && this.features.drawings)
    }
    isEraserMode() {
        return this.drawingManager.isEraser()
    }
    setZoomAreaMode(e) {
        e !== this.zoomAreaMode && (this.zoomAreaMode = e, e && (this.drawingManager.setEraser(!1), this.drawingManager.setActiveTool(null)), this.interactionManager?.setZoomAreaMode(e), this.eventBus.emit(`toolModeChange`, {
            zoomArea: e
        }))
    }
    isZoomAreaMode() {
        return this.zoomAreaMode
    }
    zoomToBox(e) {
        let t = {
            ...this.viewport.getState(),
            data: this.getDisplayData()
        };
        this.setVisibleRange(D(e.x0, t), D(e.x1, t))
    }
    lockAllDrawings() {
        this.drawingManager.lockAllDrawings()
    }
    unlockAllDrawings() {
        this.drawingManager.unlockAllDrawings()
    }
    hideAllDrawings() {
        this.drawingManager.hideAllDrawings()
    }
    showAllDrawings() {
        this.drawingManager.showAllDrawings()
    }
    duplicateDrawing(e) {
        let t = e ?? this.drawingManager.getSelectedDrawingId();
        return t ? this.drawingManager.duplicateDrawing(t) : null
    }
    exportVisibleData(e = `csv`, t, n = {}) {
        this.features.dataExport && this.download(e, t, {
            ...n,
            range: `visible`
        })
    }
    exportAllData(e = `csv`, t, n = {}) {
        this.features.dataExport && this.download(e, t, {
            ...n,
            range: `all`
        })
    }
    getExportData(e = {}) {
        let t = this.exportBars(),
            n = 0,
            r = t.length - 1;
        if (e.range === `visible`) {
            let {
                visibleRange: e
            } = this.viewport.getState();
            n = Math.max(0, e.from), r = Math.min(t.length - 1, e.to)
        }
        let i = t.slice(n, r + 1);
        if (e.indicators === !1) return {
            bars: i,
            columns: []
        };
        let a = [];
        for (let e of this.indicatorEngine.getActiveIndicators()) {
            let t = this.indicatorEngine.getOutput(e.instanceId)?.series;
            if (!t) continue;
            let r = jn(e.id, e.params, e.descriptor.defaultConfig, e.descriptor.shortName, e.descriptor.inputs),
                o = e.descriptor.plots ? qt(e.descriptor.plots) : Object.keys(t.find(e => e) ?? {}).map(e => ({
                    key: e,
                    title: e
                }));
            for (let e of o) {
                let s = o.length > 1 ? ` ${e.title??e.key}` : ``;
                a.push({
                    name: `${r}${s}`,
                    values: i.map((r, i) => t[n + i]?.[e.key] ?? null)
                })
            }
        }
        let o = new Map;
        for (let e of a) {
            let t = (o.get(e.name) ?? 0) + 1;
            o.set(e.name, t), t > 1 && (e.name = `${e.name} (${t})`)
        }
        return {
            bars: i,
            columns: a
        }
    }
    getExportText(e = `csv`, t = {}) {
        let {
            bars: n,
            columns: r
        } = this.getExportData(t);
        return e === `json` ? M.toJSON(n, r) : M.toCSV(n, r)
    }
    download(e, t, n) {
        let r = this.getExportText(e, n);
        e === `json` ? M.download(r, t ?? `chart-data.json`, `application/json`) : M.download(r, t ?? `chart-data.csv`, `text/csv`)
    }
    setAutoSave(e, t = 5e3) {
        this.autoSaveScheduler.enable(e, t)
    }
    disableAutoSave() {
        this.autoSaveScheduler.disable()
    }
    scheduleAutoSave() {
        this.autoSaveScheduler.schedule()
    }
    markStateChanged() {
        this.scheduleAutoSave(), this.announceStateChange()
    }
    announceStateChange() {
        this.eventBus.hasListeners(`stateChange`) && this.eventBus.emit(`stateChange`, {})
    }
    getAvailableIndicators() {
        return this.indicatorEngine.getAvailableIndicators()
    }
    getIndicatorInputs(e) {
        let t = this.indicatorEngine.getAvailableIndicators().find(t => t.id === e);
        return t ? {
            id: t.id,
            params: t.defaultConfig
        } : null
    }
    getActiveIndicators() {
        return this.indicatorEngine.getActiveIndicators()
    }
    setIndicatorVisible(e, t) {
        this.indicatorHistory.record(e, () => this.setIndicatorVisibleNow(e, t))
    }
    setIndicatorsVisible(e, t) {
        e.length !== 0 && this.undoRedoManager.group(() => {
            for (let n of e) this.setIndicatorVisible(n, t)
        })
    }
    setIndicatorVisibleNow(e, t) {
        this.indicatorEngine.setVisible(e, t) !== null && (this.updateViewportAndRender(), this.markStateChanged(), this.eventBus.emit(`indicatorChange`, {
            instanceId: e,
            change: `visible`
        }))
    }
    setIndicatorIntervals(e, t) {
        this.indicatorHistory.record(e, () => this.setIndicatorIntervalsNow(e, t))
    }
    setIndicatorIntervalsNow(e, t) {
        this.indicatorEngine.setIntervals(e, t) && (this.updateViewportAndRender(), this.markStateChanged(), this.eventBus.emit(`indicatorChange`, {
            instanceId: e,
            change: `intervals`
        }))
    }
    getIndicatorIntervals(e) {
        return this.indicatorEngine.getIntervals(e)
    }
    getIndicatorConfig(e) {
        let t = this.indicatorEngine.getIndicatorConfig(e);
        return t ? {
            id: t.id,
            params: {
                ...t.params
            }
        } : null
    }
    updateIndicatorStyle(e, t) {
        this.indicatorHistory.record(e, () => this.updateIndicatorStyleNow(e, t))
    }
    updateIndicatorStyleNow(e, t) {
        let {
            plots: n,
            ...r
        } = t, i = n === void 0 ? void 0 : se(n);
        this.indicatorEngine.updateIndicatorStyle(e, {
            ...r,
            ...i ? {
                plots: i
            } : {}
        }), this.engine.requestRender(), this.markStateChanged(), this.eventBus.emit(`indicatorChange`, {
            instanceId: e,
            change: `style`
        })
    }
    setOrders(e) {
        this.features.trading && (this.book.setOrders(e), this.tradingManager.setOrders(U(e, this.tradedSymbol)), this.eventBus.emit(`ordersChange`, {
            orders: e
        }))
    }
    getSymbol() {
        return this.tradedSymbol
    }
    setSymbol(e) {
        this.showTradingOf(e)
    }
    showTradingOf(e) {
        e !== this.tradedSymbol && (this.tradedSymbol = e, this.executionAdapter?.setMultiplier?.(this.marketConfig?.contractMultiplier, e), this.features.trading && (this.tradingManager.setOrders(U(this.book.getOrders(), e)), this.tradingManager.setPositions(U(this.book.getPositions(), e)), this.tradingManager.setFills(U(this.book.getFills(), e)), this.engine.requestRender()))
    }
    startBracket(e, t, n) {
        if (!this.features.trading) return !1;
        let r = this.series.bars(),
            i = t ?? (r.length > 0 ? r[r.length - 1].close : null);
        if (i === null) return !1;
        let a = this.marketConfig?.contractMultiplier,
            o = n && n.risk !== void 0 && n.multiplier === void 0 && a !== void 0 ? {
                ...n,
                multiplier: a
            } : n;
        return this.tradingManager.startBracket(e, i, o), !0
    }
    setBracketSize(e) {
        this.features.trading && this.tradingManager.setBracketSize(e)
    }
    getBracket() {
        return this.features.trading ? this.tradingManager.getBracket() : null
    }
    cancelBracket() {
        this.features.trading && this.tradingManager.cancelBracket()
    }
    confirmBracket() {
        if (!this.features.trading) return !1;
        let e = this.tradingManager.getBracket();
        return e && e.quantity === void 0 && this.placesBrackets() ? (this.eventBus.emit(`executionError`, {
            message: `A bracket with no quantity is not sent to the adapter`,
            command: `bracketPlace`,
            reason: `noQuantity`
        }), !1) : this.orderGate && !this.orderGate() ? !1 : this.tradingManager.confirmBracket()
    }
    setOrderGate(e) {
        this.orderGate = e
    }
    setPositionGuard(e) {
        this.positionGuard = e
    }
    isBracketActive() {
        return this.features.trading && this.tradingManager.isBracketActive()
    }
    startOrderDraft(e, t) {
        if (!this.features.trading) return !1;
        let n = this.series.bars(),
            r = t ?? (n.length > 0 ? n[n.length - 1].close : null);
        return r !== null && (this.tradingManager.startOrderDraft(e, r), !0)
    }
    cancelOrderDraft() {
        this.features.trading && this.tradingManager.cancelOrderDraft()
    }
    confirmOrderDraft() {
        return !this.features.trading || this.orderGate && !this.orderGate() ? !1 : this.tradingManager.confirmOrderDraft()
    }
    isOrderDraftActive() {
        return this.features.trading && this.tradingManager.isOrderDraftActive()
    }
    placeOrderIntent(e) {
        if (!this.features.trading) return null;
        let t = this.withClientOrderId(e);
        return this.eventBus.emit(`orderPlace`, t), t
    }
    withClientOrderId(e) {
        let t = e.symbol !== void 0 || this.tradedSymbol === `` ? e : {
            ...e,
            symbol: this.tradedSymbol
        };
        return t.clientOrderId ? t : {
            ...t,
            clientOrderId: this.nextClientOrderId()
        }
    }
    nextClientOrderId() {
        return this.clientOrderSeq += 1, `tc-${this.clientOrderMark}-${Date.now().toString(Na)}-${this.clientOrderSeq.toString(Na)}`
    }
    setPositions(e) {
        this.features.trading && (this.book.setPositions(e), this.tradingManager.setPositions(U(e, this.tradedSymbol)), this.eventBus.emit(`positionsChange`, {
            positions: e
        }))
    }
    getOrders() {
        return this.book.getOrders()
    }
    getPositions() {
        return this.book.getPositions()
    }
    getActivityLog() {
        return this.activity.entries()
    }
    clearActivityLog() {
        this.activity.clear()
    }
    getTradingTime() {
        return this.executionAdapter?.setMarkPrice !== void 0 && this.markedAt !== void 0 ? this.markedAt : Date.now()
    }
    activityTime() {
        return this.replaySession === null ? Date.now() : this.series.bars().at(-1)?.time ?? Date.now()
    }
    getFills() {
        return this.book.getFills()
    }
    getRealisedPnl() {
        return this.book.realisedPnl()
    }
    addFill(e) {
        this.features.trading && this.tellFill(e)
    }
    tellFill(e) {
        let t = this.book.addFill(e, this.tradedSymbol);
        U([t], this.tradedSymbol).length > 0 && this.tradingManager.addFill(t), this.eventBus.emit(`executionFill`, t)
    }
    clearFills() {
        this.book.setFills([], this.tradedSymbol), this.tradingManager.setFills([])
    }
    cancelOrderIntent(e) {
        this.features.trading && this.eventBus.emit(`orderCancel`, {
            orderId: e
        })
    }
    closePositionIntent(e) {
        this.features.trading && this.eventBus.emit(`positionClose`, {
            positionId: e
        })
    }
    reversePositionIntent(e) {
        this.features.trading && this.eventBus.emit(`positionReverse`, {
            positionId: e
        })
    }
    modifyPositionIntent(e) {
        this.features.trading && this.eventBus.emit(`positionModify`, e)
    }
    setDepthData(e) {
        !this.features.trading && !this.features.depth || (this.depthLayer.setData(e), this.engine.requestRender(E.Overlay))
    }
    setDepthOverlay(e) {
        this.depthLayer.setConfig(e), this.engine.requestRender(E.Overlay)
    }
    getDepthOverlay() {
        return this.depthLayer.getConfig()
    }
    setCurrentPrice(e, t) {
        this.followLivePrice(e), this.replaySession ? this.replaySession.price = {
            price: e
        } : (this.currentPriceLine.setPrice(e), this.scheduleRender())
    }
    replayTrades() {
        return this.replaySession !== null && this.executionAdapter?.setMarkPrice !== void 0
    }
    takeLivePrice(e) {
        this.followLivePrice(e), this.replaySession ? this.replaySession.price = {
            price: e
        } : this.currentPriceLine.setPrice(e)
    }
    emitBars(e) {
        this.settleFootprint(), this.eventBus.emit(`dataUpdate`, {
            kind: `bars`,
            length: e
        });
        let t = this.crosshairHandler.getSyncedSlot();
        t !== null && this.showSyncedBar(t)
    }
    lastBarMoved() {
        this.a11y?.refresh()
    }
    followLivePrice(e) {
        this.replayTrades() || this.tradingManager.setCurrentPrice(e), this.features.alerts && this.checkAlerts(e)
    }
    checkAlerts(e) {
        let t = this.replaySession ? this.series.liveBars() : this.series.bars(),
            n = this.indicatorEngine,
            r = this.replaySession || this.series.length() === 0 ? null : e => n.isComputingInWorker(e) ? void 0 : n.peekOutput(e)?.series;
        pa(this.alertManager, {
            price: e,
            barTime: t.length > 0 ? t[t.length - 1].time : null,
            lines: r
        })
    }
    setTradingConfig(e) {
        this.features.trading && (this.tradingManager.setConfig(e), e.depthOverlay && this.setDepthOverlay(e.depthOverlay))
    }
    async connect(e) {
        let t = {
            ...e,
            adapter: vt(e),
            feed: void 0
        };
        if (!A(t.adapter, t.timeframe)) throw RangeError(`${t.adapter.name} cannot serve the ${t.timeframe} timeframe`);
        this.snapshotKey = null, this.holdReplayFor(t.symbol), this.disconnectStream(), this.streamManager = new Ht, this.streamManager.setTimeZone(this.studyZoneHeld ? this.studyZone : this.getExchangeTimeZone()), this.streamManager.on(`snapshot`, e => {
            this.feedToldAt = Date.now();
            let n = this.streamSeriesKey(t.adapter),
                r = n === this.snapshotKey;
            n === this.snapshotKey && this.replaySession ? this.series.mergeSnapshot(e) : n === this.snapshotKey && this.series.length() > 0 ? this.mergeSnapshot(e) : (this.replaySession && this.useStreamHistory(t.adapter, t.historyPageSize, !1), this.setData(e)), this.snapshotKey = n, this.useStreamHistory(t.adapter, t.historyPageSize), this.syncTradeFeed(r)
        }), this.streamManager.on(`tick`, () => {
            this.feedToldAt = Date.now()
        }), this.streamManager.on(`barClose`, e => {
            if (this.feedToldAt = Date.now(), !R(e)) return;
            let t = this.series.placeStreamBar(e);
            if (t.to === `none`) {
                this.updateBar(e);
                return
            }
            if (t.to === `aside` && this.followLivePrice(e.close), t.to !== `shown`) return;
            let n = this.autoScrollOnNewBar && this.viewport.isAtEnd(),
                r = t.before,
                i = this.series.bars();
            this.crosshairHandler.setData(i), this.recalcIndicatorsFrom(i, i.length - 2), this.updateViewportAndRender(n), i.length === r ? this.lastBarMoved() : this.emitBars(i.length), this.followLivePrice(e.close)
        }), this.streamManager.on(`barCorrection`, e => {
            this.feedToldAt = Date.now(), this.updateBar(e)
        }), this.streamManager.on(`barUpdate`, e => {
            if (this.feedToldAt = Date.now(), !R(e)) return;
            let t = this.series.placeStreamBar(e);
            if (t.to === `none` || (this.replaySession || this.currentPriceLine.setPrice(e.close), this.replaySession)) return;
            let n = t.before;
            if (t.to !== `shown`) {
                this.scheduleRender();
                return
            }
            let r = this.series.bars();
            this.indicatorEngine.deferRecalculateFrom(r, r.length - 1), this.announceIndicatorUpdate(r.length - 1), r.length === n ? this.lastBarMoved() : this.emitBars(r.length), this.scheduleRender()
        }), this.setBidAsk(null), this.streamManager.on(`quote`, e => {
            this.feedToldAt = Date.now();
            let t = this.priceLines.getBidAsk();
            this.setBidAsk({
                bid: e.bid ?? t?.bid,
                ask: e.ask ?? t?.ask
            })
        }), this.streamManager.on(`priceChange`, ({
            price: e,
            previousClose: t
        }) => {
            if (this.feedToldAt = Date.now(), !(!Number.isFinite(e) || e < 0)) {
                if (this.followLivePrice(e), this.replaySession) {
                    this.replaySession.price = {
                        price: e,
                        previousClose: t ?? void 0
                    };
                    return
                }
                this.currentPriceLine.setPrice(e, t ?? void 0), this.engine.requestRender(E.Overlay)
            }
        }), this.streamManager.on(`connectionChange`, e => {
            e.state === `connected` && (this.feedToldAt = Date.now()), this.eventBus.emit(`dataUpdate`, {
                kind: `connection`,
                connection: e
            })
        }), this.streamManager.on(`error`, e => {
            this.eventBus.emit(`dataUpdate`, {
                kind: `error`,
                error: e.message
            })
        }), this.streamManager.on(`symbolInfo`, e => this.applyFeedSymbolInfo(e)), this.autoScrollOnNewBar = t.autoScroll !== !1, this.setStreamTarget(t.symbol, t.timeframe), this.streamAdapter = t.adapter;
        let n = this.streamManager;
        if (this.resolveStreamSymbol(t.adapter, t.symbol), await n.connect(t), this.streamManager !== n) return;
        let r = b(t.timeframe);
        this.barCountdown.setTimeframeMs(r), this.countdownInterval && clearInterval(this.countdownInterval), this.countdownInterval = setInterval(() => {
            this.barCountdown.isVisible() && this.engine.requestRender(E.Hover)
        }, 1e3)
    }
    streamSeriesKey(e) {
        let t = j(e),
            n = this.streamTimeframe,
            r = t instanceof Rt && n !== null ? t.bucketFor(this.currentSymbol, n) : null;
        return `${this.currentSymbol}|${n}|${r?.timeZone??``}`
    }
    setStreamTarget(e, t) {
        let n = this.announcedSymbol;
        (e !== this.currentSymbol || t !== this.streamTimeframe) && this.forgetFootprint(), e !== this.currentSymbol && (this.tradesTold = new H), this.currentSymbol = e, this.showTradingOf(e), this.streamTimeframe = t, this.tickStream = o(t) !== null, this.applyTimeSpacing(), e !== n && this.chartLegend.setSymbol(e), e !== n && (this.announcedSymbol = e, this.eventBus.emit(`symbolChange`, {
            symbol: e,
            previous: n
        })), this.useTimeframe(t)
    }
    setDataTimeframe(e) {
        this.streamManager || (this.useTimeframe(e), this.engine.requestRender(E.Hover))
    }
    useTimeframe(e) {
        let t = this.announcedTimeframe;
        this.chartLegend.setTimeframe(e ?? ``), this.indicatorEngine.setTimeframe(e) && this.updateViewportAndRender(), this.drawingManager.setTimeframe(e), e !== t && (this.announcedTimeframe = e, e && this.eventBus.emit(`timeframeChange`, {
            timeframe: e,
            previous: t
        }))
    }
    getFeedTime() {
        return this.feedToldAt
    }
    async switchStream(e, t) {
        if (!this.streamManager) return;
        let n = this.streamAdapter;
        if (n && !A(n, t)) throw RangeError(`${n.name} cannot serve the ${t} timeframe`);
        this.holdReplayFor(e), this.setStreamTarget(e, t), this.historyFromStream && this.history.setLoader(null), this.barCountdown.setTimeframeMs(b(t)), n && this.resolveStreamSymbol(n, e), await this.streamManager.switchTo(e, t)
    }
    isIndicatorAllowed(e) {
        let t = this.features.indicatorIds;
        return this.features.indicators && (t.length === 0 || t.includes(e))
    }
    isTimeframeAllowed(e) {
        let t = this.features.timeframes;
        return t.length === 0 || t.includes(e)
    }
    async setTimeframe(e) {
        if (!this.streamManager) throw Error(`No active stream. Call connect() first.`);
        this.isTimeframeAllowed(e) && await this.switchStream(this.currentSymbol, e)
    }
    disconnectStream() {
        this.symbolInfoSeq++, this.feedToldAt = null, this.releaseStudyZoneAfterCaller(), this.priceLines.setBidAsk(null), this.streamManager &&= (this.streamManager.dispose(), null), this.historyFromStream &&= (this.history.setLoader(null), !1), this.replayLoader?.loader.dispose(), this.replayLoader = null, this.stopTradeFeed(), this.streamAdapter = null, this.tickStream = !1, this.applyTimeSpacing()
    }
    connectExecution(e, t = {}) {
        if (!this.features.trading) throw Error(`connectExecution requires features.trading to be enabled`);
        this.disconnectExecution(), this.activity.rebase(), this.executionAdapter = e, e.setMultiplier?.(this.marketConfig?.contractMultiplier, this.tradedSymbol ?? void 0), this.executionBrackets = t.brackets ?? `place`, this.execTeardown = qi(e, {
            onIntent: (e, t) => {
                let n = e => t(e.payload);
                return this.eventBus.on(e, n), () => this.eventBus.off(e, n)
            },
            setOrders: e => this.setOrders(e),
            setPositions: e => this.setPositions(e),
            onError: e => this.eventBus.emit(`executionError`, e),
            onOrderPlaced: (e, t) => this.eventBus.emit(`orderPlaced`, {
                intent: e,
                order: t
            }),
            newClientOrderId: () => this.nextClientOrderId(),
            onFill: e => this.tellFill(e),
            getPositions: () => this.book.getPositions(),
            symbol: () => this.tradedSymbol || void 0,
            multiplier: () => this.marketConfig?.contractMultiplier ?? 1,
            marketPrice: () => {
                let e = this.series.bars().at(-1)?.close;
                return e === void 0 ? null : this.roundPrice(e)
            },
            onBracketOrder: (e, t) => this.eventBus.emit(`bracketOrder`, {
                order: e,
                bracket: t
            }),
            setAccount: e => {
                this.account && JSON.stringify(this.account) === JSON.stringify(e) || (this.account = {
                    ...e
                }, this.eventBus.emit(`accountChange`, {
                    account: {
                        ...e
                    }
                }))
            },
            onMarginCall: e => this.eventBus.emit(`marginCall`, {
                ...e
            })
        }, {
            brackets: this.executionBrackets
        }), this.eventBus.emit(`executionChange`, {
            connected: !0
        }), Promise.resolve(e.connect(t)).catch(e => this.eventBus.emit(`executionError`, {
            message: `Execution connect failed`,
            cause: e
        }))
    }
    placesBrackets() {
        return this.executionAdapter !== null && this.executionBrackets === `place`
    }
    disconnectExecution() {
        this.returnMarkToLive(), this.markedAt = void 0, this.executionBrackets = `place`, this.execTeardown &&= (this.execTeardown(), null), this.executionAdapter && (this.executionAdapter.disconnect(), this.executionAdapter = null, this.activity.rebase(), this.eventBus.emit(`executionChange`, {
            connected: !1
        })), this.account && (this.account = null, this.eventBus.emit(`accountChange`, {
            account: null
        }))
    }
    getAccount() {
        return this.account ? {
            ...this.account
        } : null
    }
    setTradingVisible(e) {
        this.tradingManager.setHidden(!e)
    }
    isTradingVisible() {
        return !this.tradingManager.isHidden()
    }
    setTradingLocked(e) {
        this.tradingManager.setLocked(e)
    }
    isTradingLocked() {
        return this.tradingManager.isLocked()
    }
    getExecutionAdapter() {
        return this.executionAdapter
    }
    setBarCountdownVisible(e) {
        this.barCountdown.setVisible(e && this.features.barCountdown), this.engine.requestRender(E.Hover)
    }
    isBarCountdownVisible() {
        return this.barCountdown.isVisible()
    }
    setSessionBreaksVisible(e) {
        this.sessionBreaks.setVisible(e), this.engine.requestRender(E.Background)
    }
    addCompareSymbol(e, t, n, r) {
        this.features.compareSymbols && (this.compareRenderer.addSymbol({
            id: e,
            label: t,
            data: n,
            color: r,
            visible: !0
        }), this.updateViewportAndRender(), this.eventBus.emit(`compareChange`, {
            id: e,
            change: `add`
        }))
    }
    removeCompareSymbol(e) {
        this.compareRenderer.removeSymbol(e), this.updateViewportAndRender(), this.eventBus.emit(`compareChange`, {
            id: e,
            change: `remove`
        })
    }
    updateCompareData(e, t) {
        this.compareRenderer.setSymbolData(e, t), this.updateViewportAndRender(), this.eventBus.emit(`compareChange`, {
            id: e,
            change: `data`
        })
    }
    setCompareMode(e) {
        this.compareRenderer.setMode(e), this.updateViewportAndRender()
    }
    setCompareVisible(e, t) {
        this.compareRenderer.setSymbolVisible(e, t), this.updateViewportAndRender(), this.eventBus.emit(`compareChange`, {
            id: e,
            change: `visible`
        })
    }
    getCompareValues(e) {
        if (!this.comparesDrawn()) {
            let e = this.series.bars();
            return this.compareRenderer.valuesAt(e, null, e.length - 1)
        }
        let t = this.getDisplayData();
        return this.compareRenderer.valuesAt(t, this.viewport.getState(), e ?? t.length - 1)
    }
    comparesDrawn() {
        return this.isTimeAligned()
    }
    clearCompareSymbols() {
        let e = this.compareRenderer.getSymbols().map(e => e.id);
        this.compareRenderer.clear(), this.updateViewportAndRender();
        for (let t of e) this.eventBus.emit(`compareChange`, {
            id: t,
            change: `remove`
        })
    }
    setLogScale(e) {
        e && !this.features.logScale || (this.viewport.setLogScale(e), this.updateViewportAndRender())
    }
    isLogScale() {
        return this.viewport.isLogScale()
    }
    setInvertScale(e) {
        this.viewport.setInvertScale(e), this.updateViewportAndRender()
    }
    isInvertScale() {
        return this.viewport.isInvertScale()
    }
    setScaleMode(e) {
        e === `logarithmic` && !this.features.logScale || (this.viewport.setScaleMode(e), this.updateViewportAndRender())
    }
    getScaleMode() {
        return this.viewport.getScaleMode()
    }
    setSessionBreaksConfig(e) {
        this.sessionBreaks.setConfig(e), this.engine.requestRender(E.Background)
    }
    getConnectionState() {
        return this.streamManager?.getConnectionState() ?? `disconnected`
    }
    getConnectionInfo() {
        return this.streamManager?.getConnectionInfo() ?? {
            state: `disconnected`
        }
    }
    setAutoScroll(e) {
        this.autoScrollOnNewBar = e
    }
    scrollTo(e) {
        let t = this.series.bars();
        for (let n = 0; n < t.length; n++)
            if (t[n].time >= e) {
                let e = this.viewport.getState().barWidth + this.viewport.getState().barSpacing;
                this.viewport.scrollBy(n * e - this.viewport.getState().offset), this.updateViewportAndRender();
                return
            }
    }
    goToTime(e) {
        let t = this.getDisplayData();
        if (t.length === 0 || !Number.isFinite(e)) return -1;
        let n = Math.max(0, Math.min(t.length - 1, Math.floor(O(e, t)))),
            r = this.viewport.getState(),
            i = n * (r.barWidth + r.barSpacing) + r.barWidth / 2 - r.chartRect.width / 2;
        return this.viewport.scrollBy(i - r.offset), this.updateViewportAndRender(), n
    }
    setVisibleRangePreset(e) {
        let t = this.getDisplayData();
        if (t.length === 0) return;
        let n = t.length - 1,
            r = S(t),
            i = Se(e, t[n].time * r, this.displayTz),
            a = i === null ? null : i / r;
        if (a === null || a < t[0].time) {
            this.fitContent();
            return
        }
        let o = O(a, t),
            s = Math.min(n, e === `YTD` ? Math.ceil(o) : Math.floor(o) + 1);
        this.viewport.zoomToBarRange(s, n + this.viewport.getRightMargin()), this.viewport.scrollToEnd(), this.updateViewportAndRender()
    }
    scrollToEnd() {
        this.viewport.scrollToEnd(), this.updateViewportAndRender()
    }
    scrollBars(e) {
        if (!Number.isFinite(e) || e === 0) return;
        let {
            barWidth: t,
            barSpacing: n
        } = this.viewport.getState();
        this.viewport.scrollBy(e * (t + n)), this.updateViewportAndRender()
    }
    getVisibleTimeRange() {
        let e = this.getDisplayData();
        if (e.length === 0) return null;
        let {
            offset: t,
            barWidth: n,
            barSpacing: r,
            chartRect: i
        } = this.viewport.getState(), a = n + r;
        if (a <= 0) return null;
        let o = Math.ceil((t - n / 2) / a),
            s = Math.floor((t + i.width - n / 2) / a),
            c = t => e[Math.max(0, Math.min(e.length - 1, t))].time;
        return {
            from: c(o),
            to: c(Math.max(o, s))
        }
    }
    setVisibleRange(e, t) {
        let n = this.getDisplayData();
        if (n.length === 0) return;
        let r = O(Math.min(e, t), n),
            i = O(Math.max(e, t), n);
        this.viewport.zoomToBarRange(r, i), this.updateViewportAndRender()
    }
    suspend() {
        this.setPaused(`host`, !0)
    }
    resume() {
        this.setPaused(`host`, !1)
    }
    isSuspended() {
        return this.pausedFor.host || this.pausedFor.page || this.pausedFor.offscreen
    }
    setPaused(e, t) {
        let n = this.isSuspended();
        this.pausedFor = {
            ...this.pausedFor,
            [e]: t
        };
        let r = this.isSuspended();
        if (!(n === r || this.disposed)) {
            if (r) {
                this.engine.renderLoop.pause();
                return
            }
            this.renderDeferred && (this.renderDeferred = !1, this.scheduleRender()), this.engine.renderLoop.resume()
        }
    }
    watchVisibility(e, t) {
        let n = [];
        if (t && typeof IntersectionObserver < `u`) {
            let t = new IntersectionObserver(e => {
                let t = e[e.length - 1];
                t && this.setPaused(`offscreen`, !t.isIntersecting)
            });
            t.observe(e), n.push(() => t.disconnect())
        }
        if (typeof document < `u`) {
            let e = () => {
                t && this.setPaused(`page`, document.hidden), document.hidden || this.streamManager?.wake(`visible`)
            };
            document.addEventListener(`visibilitychange`, e), n.push(() => document.removeEventListener(`visibilitychange`, e)), t && document.hidden && this.setPaused(`page`, !0)
        }
        if (typeof window < `u`) {
            let e = () => this.streamManager?.wake(`online`);
            window.addEventListener(`online`, e), n.push(() => window.removeEventListener(`online`, e))
        }
        this.stopWatchingVisibility = () => n.forEach(e => e())
    }
    setPageScroll(e) {
        this.options.pageScroll = e, this.interactionManager.setPageScroll(e)
    }
    getPageScroll() {
        return this.options.pageScroll ?? !1
    }
    setMaxPixelRatio(e) {
        this.engine.dprManager.setMaxPixelRatio(e)
    }
    getMaxPixelRatio() {
        return this.engine.dprManager.getMaxPixelRatio()
    }
    setMinBarUnit(e) {
        this.viewport.setMinBarUnit(e), this.updateViewportAndRender()
    }
    getMinBarUnit() {
        return this.viewport.getMinBarUnit()
    }
    setPanLimits(e) {
        this.viewport.setPanLimits(e), this.updateViewportAndRender()
    }
    zoomIn() {
        let e = this.viewport.getState().chartRect.width;
        this.viewport.zoom(.2, e / 2), this.updateViewportAndRender()
    }
    zoomOut() {
        let e = this.viewport.getState().chartRect.width;
        this.viewport.zoom(-.2, e / 2), this.updateViewportAndRender()
    }
    fitContent() {
        let e = this.getDisplayData().length;
        e !== 0 && (this.viewport.zoomToBarRange(0, e - 1 + this.viewport.getRightMargin()), this.viewport.scrollToEnd(), this.updateViewportAndRender())
    }
    on(e, t) {
        this.eventBus.on(e, t)
    }
    off(e, t) {
        this.eventBus.off(e, t)
    }
    enableTauriBridge(e) {
        this.eventBus.enableTauriBridge({
            enabled: !0,
            ...e
        })
    }
    disableTauriBridge() {
        this.eventBus.disableTauriBridge()
    }
    setTheme(e) {
        this.themeManager.setTheme(e), this.syncRenderContext(), this.applyIdleCursor(), this.container.style.backgroundColor = this.themeManager.getTheme().background, this.lastBackground = this.themeManager.getTheme().background, this.engine.requestRender(), this.eventBus.emit(`themeChange`, {
            theme: e
        }), this.markStateChanged()
    }
    getTheme() {
        return this.themeManager.getBaseTheme()
    }
    applyOverrides(e, t = {}) {
        this.applyStyle(e, t.layer ?? `host`, !0)
    }
    setOverrides(e, t = {}) {
        let n = t.layer ?? `host`,
            {
                overrides: r,
                rejected: i
            } = ee(e);
        i.length > 0 && console.warn(`Style overrides left out (unknown key or value): ${i.join(`, `)}`);
        let a = Object.fromEntries(Object.entries(r).filter(([, e]) => e !== null));
        this.themeManager.setOverrides(a, n) && this.styleChanged(n)
    }
    resetOverrides(e, t = {}) {
        let n = t.layer ?? `host`;
        this.themeManager.resetOverrides(n, e) && this.styleChanged(n)
    }
    getOverrides(e = {}) {
        return this.themeManager.getOverrides(e.layer ?? `host`)
    }
    getStyle() {
        return this.themeManager.getTheme().style
    }
    getStyleValue(e) {
        return this.themeManager.getStyleValue(e)
    }
    applyStyle(e, t, n) {
        let {
            overrides: r,
            rejected: i
        } = ee(e);
        i.length > 0 && console.warn(`Style overrides left out (unknown key or value): ${i.join(`, `)}`), this.themeManager.applyOverrides(r, t) && n && this.styleChanged(t)
    }
    styleChanged(e) {
        this.syncRenderContext(), this.applyIdleCursor();
        let t = this.themeManager.getTheme().background;
        t !== this.lastBackground && (this.container.style.backgroundColor = t, this.lastBackground = t), this.engine.requestRender(), this.eventBus.emit(`styleChange`, {
            layer: e
        }), e === `user` && this.markStateChanged()
    }
    setWatermark(e, t) {
        this.watermark.setConfig({
            text: e,
            ...t
        }), this.engine.requestRender(E.Background)
    }
    setAutoScale(e) {
        this.priceFit.setAuto(e, this.series.length() > 0), this.updateViewportAndRender()
    }
    holdPriceScale() {
        this.priceFit.hold()
    }
    isAutoScale() {
        return this.priceFit.isAuto()
    }
    setCrosshairMode(e) {
        this.crosshairHandler.setMode(e), this.engine.requestRender(E.Hover)
    }
    getCrosshairMode() {
        return this.crosshairHandler.getMode()
    }
    setCrosshairCursor(e) {
        !En(e) || e === this.crosshairHandler.getCursor() || (this.crosshairHandler.setCursor(e), this.applyIdleCursor(), this.engine.requestRender(E.Hover), this.eventBus.emit(`crosshairCursorChange`, {
            cursor: e
        }))
    }
    getCrosshairCursor() {
        return this.crosshairHandler.getCursor()
    }
    applyIdleCursor() {
        let e = this.themeManager.getTheme(),
            t = e.style?.crosshair.vertical.color ?? e.crosshair;
        this.interactionManager.setIdleCursor(Le(this.crosshairHandler.getCursor(), t, e.background))
    }
    setCrosshairPosition(e) {
        e ? this.crosshairHandler.onPointerMove(e) : this.crosshairHandler.onPointerLeave(), this.engine.requestRender(E.Hover)
    }
    setCrosshairTime(e) {
        let t = this.getDisplayData(),
            n = e === null || t.length === 0 ? null : Math.floor(O(e, t));
        n !== this.crosshairHandler.getSyncedSlot() && (this.crosshairHandler.setSyncedSlot(n), this.showSyncedBar(n), this.engine.requestRender(E.Hover))
    }
    showSyncedBar(e) {
        if (e === null) {
            this.crosshairHandler.getPosition() || this.chartLegend.setHoverBar(null), this.eventBus.emit(`crosshairSync`, {
                barIndex: null
            });
            return
        }
        let t = this.crosshairSeries(),
            n = e >= 0 && e < t.length ? t[e] : void 0,
            r = n && e > 0 ? t[e - 1] : void 0;
        this.crosshairHandler.getPosition() || this.chartLegend.setHoverBar(n ?? null, r ?? null);
        let i = n ? k(t)[e]?.time ?? n.time : void 0;
        this.eventBus.emit(`crosshairSync`, {
            barIndex: e,
            ...n ? {
                bar: n
            } : {},
            ...i === void 0 ? {} : {
                time: i
            },
            ...r ? {
                prevClose: r.close
            } : {}
        })
    }
    getData() {
        return this.series.bars()
    }
    setGridVisible(e) {
        this.gridRenderer.setVisible(e), this.engine.requestRender(E.Background)
    }
    isGridVisible() {
        return this.gridRenderer.isVisible()
    }
    setVolumeVisible(e) {
        this.volumeRenderer.setVisible(e), this.updateViewportAndRender()
    }
    isVolumeVisible() {
        return this.features.volume && this.volumeRenderer.isVisible()
    }
    setVolumeProfileVisible(e) {
        this.volumeProfile.setVisible(e), this.engine.requestRender(E.Main)
    }
    isVolumeProfileVisible() {
        return this.volumeProfile.isVisible()
    }
    setVolumeProfileConfig(e) {
        e.buckets !== void 0 && this.volumeProfile.setBuckets(e.buckets), e.widthRatio !== void 0 && this.volumeProfile.setWidthRatio(e.widthRatio), e.opacity !== void 0 && this.volumeProfile.setOpacity(e.opacity), e.highlightPoC !== void 0 && this.volumeProfile.setHighlightPoC(e.highlightPoC), this.engine.requestRender(E.Main)
    }
    setMarketProfileVisible(e) {
        this.marketProfile.setVisible(e), this.clearProfileOfLegend(), this.engine.requestRender(E.Main)
    }
    isMarketProfileVisible() {
        return this.marketProfile.isVisible()
    }
    setMarketProfileConfig(e) {
        e.buckets !== void 0 && this.marketProfile.setBuckets(e.buckets), e.widthRatio !== void 0 && this.marketProfile.setWidthRatio(e.widthRatio), e.opacity !== void 0 && this.marketProfile.setOpacity(e.opacity), e.valueAreaPct !== void 0 && this.marketProfile.setValueAreaPct(e.valueAreaPct), e.highlightPoC !== void 0 && this.marketProfile.setHighlightPoC(e.highlightPoC), e.showStats !== void 0 && this.marketProfile.setShowStats(e.showStats), e.splitBySession !== void 0 && this.marketProfile.setSplitBySession(e.splitBySession), e.letters !== void 0 && this.marketProfile.setLetters(e.letters), this.marketProfile.setColors({
            color: e.color,
            valueAreaColor: e.valueAreaColor
        }), this.engine.requestRender(E.Main)
    }
    clearProfileOfLegend() {
        let e = this.viewport.getState().chartRect.y,
            t = this.isLegendVisible() ? Math.max(0, this.getLegendBottom() - e) : 0;
        this.marketProfile.setClearTop(t + (this.legendStack?.height ?? 0))
    }
    getMarketProfileConfig() {
        return this.marketProfile.getConfig()
    }
    getMarketProfileStats() {
        return this.marketProfile.getStats()
    }
    setDepthHeatmapVisible(e) {
        this.depthHeatmap.setVisible(e), this.engine.requestRender(E.Main)
    }
    isDepthHeatmapVisible() {
        return this.depthHeatmap.isVisible()
    }
    setDepthHeatmapConfig(e) {
        e.opacity !== void 0 && this.depthHeatmap.setOpacity(e.opacity), e.capacity !== void 0 && this.depthHeatmap.setCapacity(e.capacity), this.depthHeatmap.setColors({
            bidColor: e.bidColor,
            askColor: e.askColor
        }), this.engine.requestRender(E.Main)
    }
    getDepthHeatmapConfig() {
        return this.depthHeatmap.getConfig()
    }
    pushDepthSnapshot(e, t) {
        let n = this.replaySession ? this.series.liveBars() : this.series.bars(),
            r = t ?? n[n.length - 1]?.time;
        r === void 0 || !Number.isFinite(r) || (this.depthHeatmap.push(r, e), this.depthHeatmap.isVisible() && this.engine.requestRender(E.Main))
    }
    clearDepthHeatmap() {
        this.depthHeatmap.clear(), this.engine.requestRender(E.Main)
    }
    addTrades(e) {
        this.resolveFootprintRow(), this.footprintByHand.live(e) && this.footprintChanged(), this.tellTrades(this.tradesTold.byHand(e), !1)
    }
    getTrades() {
        return this.tradesTold.trades()
    }
    followTrades() {
        this.tradeFollowers++, this.syncTradeFeed();
        let e = !0;
        return () => {
            e && (e = !1, this.tradeFollowers--, this.syncTradeFeed())
        }
    }
    setFootprint(e) {
        this.resolveFootprintRow(e);
        for (let t of e) this.footprint.set(t);
        this.footprintChanged()
    }
    getFootprint(e) {
        let t = e => ({
            time: e.time,
            levels: e.levels.map(e => ({
                ...e
            }))
        });
        if (e === void 0) return this.footprint.bars().map(t);
        let n = this.footprint.get(e);
        return n ? t(n) : null
    }
    clearFootprint() {
        this.forgetFootprint(), this.syncTradeFeed(), this.footprintChanged()
    }
    forgetFootprint() {
        this.stopTradeFeed(), this.footprint.reset(), this.footprintCounted = new H, this.footprintByHand = new Nr(this.footprint, e => this.footprintBarOf(e))
    }
    footprintBarOf(e) {
        let t = this.series.liveBars();
        return jr(t, e, kr(this.streamTimeframe ?? this.announcedTimeframe, t))
    }
    resolveFootprintRow(e) {
        if (this.footprint.getRowSize() > 0) return;
        let t = this.series.liveBars(),
            n = t[t.length - 1]?.close ?? 0,
            r = Ar(this.footprintRowSet, e, n, this.stepAt(n));
        r > 0 && this.footprint.setRowSize(r)
    }
    applyFootprintOptions() {
        let e = this.chartTypeOptions.footprint ?? {};
        this.chartRenderer instanceof F && (this.chartRenderer.setCells(e.cells ?? `bidAsk`), this.chartRenderer.setImbalance(e.imbalance ?? 3), this.chartRenderer.setTotals(e.totals !== !1));
        let t = typeof e.rowSize == `number` ? e.rowSize : `auto`;
        t !== this.footprintRowSet && (this.footprintRowSet = t, this.forgetFootprint())
    }
    collectsFootprint() {
        return this.chartTypeOptions.footprint?.collect !== !1
    }
    syncTradeFeed(e = !1) {
        let t = this.streamAdapter,
            n = this.currentSymbol,
            r = this.collectsFootprint(),
            i = (this.options.chartType === `footprint` && r || this.tradeFollowers > 0) && t?.fetchTrades && t.subscribeTrades && this.snapshotKey !== null && this.snapshotKey === this.streamSeriesKey(t) ? `${this.snapshotKey}|${r?`counted`:`told`}` : null;
        if (i === (this.tradesLive?.key ?? null)) {
            e && this.tradesLive && this.fetchRecentTrades(this.tradesLive, t, n, r);
            return
        }
        if (this.stopTradeFeed(), i === null || !t?.subscribeTrades) return;
        let a = {
            key: i,
            feed: new Nr(this.footprint, e => this.footprintBarOf(e)),
            stop: () => {},
            wait: null
        };
        this.tradesLive = a, this.tradesTold.hold(), r && this.footprintCounted.hold(), a.stop = t.subscribeTrades(n, e => {
            this.tradesLive === a && (r && this.countTrades(a, this.footprintCounted.live(e)), this.tellTrades(this.tradesTold.live(e), !1))
        }), this.fetchRecentTrades(a, t, n, r)
    }
    countTrades(e, t) {
        t.length !== 0 && (this.resolveFootprintRow(), e.feed.live(t) && this.footprintChanged())
    }
    releaseHeldTrades(e, t) {
        t && this.countTrades(e, this.footprintCounted.noRecent()), this.tellTrades(this.tradesTold.noRecent(), !1)
    }
    tellTrades(e, t) {
        e.length > 0 && this.eventBus.emit(`trades`, {
            trades: e,
            recent: t
        })
    }
    fetchRecentTrades(e, t, n, r) {
        if (!t?.fetchTrades) return;
        let i = () => this.tradesLive === e,
            a = () => {
                e.wait !== null && clearTimeout(e.wait), e.wait = null
            };
        a(), e.wait = setTimeout(() => {
            e.wait = null, i() && this.releaseHeldTrades(e, r)
        }, ja), t.fetchTrades(n, ka).then(t => {
            if (!i()) return;
            if (a(), r) {
                let n = this.footprintCounted.recent(t, ka);
                this.resolveFootprintRow();
                let r = e.feed.recent(n.fresh, n.begins, n.before),
                    i = e.feed.live(n.held);
                (r || i) && this.footprintChanged()
            }
            let n = this.tradesTold.recent(t, ka);
            this.tellTrades(n.fresh, !0), this.tellTrades(n.held, !1)
        }, t => {
            if (!i()) return;
            a(), this.releaseHeldTrades(e, r);
            let n = t instanceof Error ? t.message : String(t);
            this.eventBus.emit(`dataUpdate`, {
                kind: `error`,
                error: n
            })
        })
    }
    stopTradeFeed() {
        let e = this.tradesLive;
        e && (e.wait !== null && clearTimeout(e.wait), e.wait = null, e.stop(), this.tradesLive = null)
    }
    settleFootprint() {
        this.resolveFootprintRow();
        let e = this.footprintByHand.settle(),
            t = this.tradesLive?.feed.settle() ?? !1;
        (e || t) && this.footprintChanged()
    }
    footprintChanged() {
        this.options.chartType === `footprint` && this.engine.requestRender(E.Main)
    }
    setFootprintShownUntil(e) {
        this.footprintShownUntil = e, this.chartRenderer instanceof F && this.chartRenderer.setShownUntil(e)
    }
    useFootprintWidths(e, t) {
        let n = t === `footprint`;
        this.viewport.setMaxBarSlot(n ? 164 : null), this.footprintZoomPending = n && (e !== `footprint` || this.footprintZoomPending)
    }
    zoomIntoFootprint() {
        !this.footprintZoomPending || this.series.bars().length === 0 || (this.footprintZoomPending = !1, this.viewport.setBarSlot(Aa), this.updateViewportAndRender(!0))
    }
    setPeriodLevelsVisible(e) {
        this.periodLevels.setVisible(e), this.engine.requestRender(E.Main)
    }
    isPeriodLevelsVisible() {
        return this.periodLevels.isVisible()
    }
    setPeriodLevelsPeriod(e) {
        this.periodLevels.setPeriod(e), this.engine.requestRender(E.Main)
    }
    getPeriodLevelsPeriod() {
        return this.periodLevels.getPeriod()
    }
    setTimeZone(e) {
        Da(e), this.timeZoneSetting = e, this.applyTimeZone()
    }
    getTimeZone() {
        return this.timeZoneSetting
    }
    getEffectiveTimeZone() {
        return this.displayTz
    }
    getExchangeTimeZone() {
        return [e(this.symbolInfo), this.marketConfig?.timeZone].find(e => e && r(e)) ?? null
    }
    applyExchangeZone() {
        let e = this.getExchangeTimeZone();
        this.timeAxis.setExchangeTimeZone(e), this.crosshairHandler.setExchangeTimeZone(e), this.crosshairTooltip.setExchangeTimeZone(e), this.pinnedTooltip.setExchangeTimeZone(e), this.applyDayBreaks(), this.studyZoneHeld || this.applyStudyZone(e)
    }
    applyStudyZone(e) {
        this.studyZone = e, this.streamManager?.setTimeZone(e);
        let t = v(this.symbolInfo?.sessions);
        this.periodLevels.setExchangeTimeZone(e), this.periodLevels.setDayStart(t), this.marketProfile.setExchangeTimeZone(e), this.marketProfile.setDayStart(t), this.applyDayBreaks();
        let n = this.series.bars(),
            r = this.indicatorEngine.setExchangeTimeZone(e, n.length > 0 ? n : void 0),
            i = this.indicatorEngine.setSessionStart(t, n.length > 0 ? n : void 0);
        (r || i) && n.length > 0 && this.announceIndicatorUpdate(0)
    }
    holdStudyZone() {
        this.endStudyZoneWait(), this.studyZoneHeld = !0, this.studyZoneTimer = setTimeout(() => this.releaseStudyZone(), We)
    }
    endStudyZoneWait() {
        this.studyZoneReleaseQueued = !1, this.studyZoneTimer !== null && (clearTimeout(this.studyZoneTimer), this.studyZoneTimer = null)
    }
    releaseStudyZone() {
        this.endStudyZoneWait(), this.studyZoneHeld && (this.studyZoneHeld = !1, this.applyStudyZone(this.getExchangeTimeZone()), this.disposed || this.updateViewportAndRender())
    }
    releaseStudyZoneAfterCaller() {
        this.studyZoneHeld && (this.endStudyZoneWait(), this.studyZoneReleaseQueued = !0, queueMicrotask(() => {
            !this.studyZoneReleaseQueued || this.disposed || this.releaseStudyZone()
        }))
    }
    spokenBarTime(e) {
        let t = this.getDisplayData(),
            n = e * S(t),
            r = this.numberLocale || `en-US`;
        return x(t) === !0 ? d(r, {
            dateStyle: `medium`
        }, m(n, this.displayTz, this.getExchangeTimeZone()))(n) : d(r, {
            dateStyle: `medium`,
            timeStyle: `short`
        }, this.displayTz)(n)
    }
    applyTimeZone() {
        let e = this.timeZoneSetting === `exchange` ? this.getExchangeTimeZone() ?? `UTC` : this.timeZoneSetting;
        this.displayTz = e, this.timeAxis.setTimezoneOffset(e), this.crosshairHandler.setTimezoneOffset(e), this.crosshairTooltip.setTimezoneOffset(e), this.pinnedTooltip.setTimezone(e), this.sessionBreaks.setTimezone(e), this.applyDayBreaks(), this.engine.requestRender()
    }
    applyDayBreaks() {
        let e = this.getExchangeTimeZone(),
            t = e !== null && this.displayTz === e;
        this.sessionBreaks.setDayStart(t ? v(this.symbolInfo?.sessions) : null)
    }
    setSymbolInfo(e) {
        this.studyZoneHeld = !1, this.endStudyZoneWait(), this.useSymbolInfo(e)
    }
    useSymbolInfo(n) {
        this.symbolInfo = n ? {
            ...n,
            sessions: n.sessions?.map(e => ({
                ...e
            }))
        } : null, this.chartLegend.setExchange(this.symbolInfo?.exchange ?? ``), this.engine.requestRender(E.Hover), this.priceAxis.setPriceTick(this.symbolInfo?.minTick ?? null), this.marketConfig?.pricePrecision === void 0 && this.applyPricePrecision(this.symbolInfo?.pricePrecision ?? null);
        let i = (this.symbolInfo?.sessions ?? []).flatMap(e => {
                let n = t(e.start),
                    r = t(e.end);
                return n === null || r === null ? [] : [{
                    startMinute: n,
                    endMinute: r
                }]
            }),
            a = e(this.symbolInfo);
        this.sessionShading.replaceConfig(i.length > 0 && a && r(a) ? {
            timeZone: a,
            windows: i,
            startMinute: i[0].startMinute,
            endMinute: i[i.length - 1].endMinute
        } : this.hostSessionHours), this.timeZoneSetting === `exchange` && this.applyTimeZone(), this.applyExchangeZone(), this.reapplyExtendedHours(), this.updateViewportAndRender(), this.eventBus.emit(`symbolInfoChange`, {
            info: this.symbolInfo
        })
    }
    getSymbolInfo() {
        return this.symbolInfo
    }
    applyFeedSymbolInfo(e) {
        if (!e || typeof e != `object`) return;
        let t = this.currentSymbol,
            n = e => !e || e.toUpperCase() === t.toUpperCase();
        if (!n(e.symbol)) return;
        let r = this.symbolInfo && n(this.symbolInfo.symbol) ? this.symbolInfo : null,
            i = {
                ...r,
                ...e,
                symbol: e.symbol || r?.symbol || t
            };
        r && JSON.stringify(i) === JSON.stringify(r) || (this.symbolInfoSeq++, this.setSymbolInfo(i))
    }
    resolveStreamSymbol(e, t) {
        let n = j(e),
            r = n.resolveSymbol?.bind(n);
        if (this.symbolInfo && this.symbolInfo.symbol !== t ? (r ? this.holdStudyZone() : this.studyZoneHeld = !1, this.useSymbolInfo(null)) : r && this.studyZoneHeld && this.holdStudyZone(), !r) {
            this.releaseStudyZone();
            return
        }
        let i = ++this.symbolInfoSeq;
        Promise.resolve().then(() => r(t)).then(e => {
            i === this.symbolInfoSeq && (e && this.currentSymbol === t ? this.setSymbolInfo(e) : this.releaseStudyZone())
        }, e => {
            i === this.symbolInfoSeq && (this.releaseStudyZone(), console.warn(`No symbol info for "${t}":`, e))
        })
    }
    setPivotMarkersVisible(e) {
        this.pivotMarkers.setVisible(e), this.engine.requestRender(E.Overlay)
    }
    isPivotMarkersVisible() {
        return this.pivotMarkers.isVisible()
    }
    setPivotMarkersConfig(e) {
        (e.left !== void 0 || e.right !== void 0) && this.pivotMarkers.setStrength(e.left ?? 5, e.right ?? e.left ?? 5), e.showLabels !== void 0 && this.pivotMarkers.setShowLabels(e.showLabels), e.structureLabels !== void 0 && this.pivotMarkers.setStructureLabels(e.structureLabels), this.engine.requestRender(E.Overlay)
    }
    getPivotMarkersConfig() {
        return this.pivotMarkers.getConfig()
    }
    setSessionShadingVisible(e) {
        this.sessionShading.setVisible(e), this.engine.requestRender(E.Background)
    }
    isSessionShadingVisible() {
        return this.sessionShading.isVisible()
    }
    setSessionShadingConfig(e) {
        this.hostSessionHours = Vt(this.hostSessionHours, e), this.sessionShading.replaceConfig(this.hostSessionHours), this.engine.requestRender(E.Background)
    }
    placeCrosshairTooltip(e, t, n = k(this.crosshairSeries())) {
        let r = this.crosshairSeries(),
            i = e >= 0 && e < r.length ? r[e] : void 0,
            a = this.viewport.getState(),
            o = t.y >= a.chartRect.y && t.y <= a.chartRect.y + a.chartRect.height,
            s = this.features.crosshairTooltip === `hold` ? this.tooltipHeld : this.features.crosshairTooltip;
        if (!i || !o || !s) {
            this.crosshairTooltip.hide();
            return
        }
        let c = n[e]?.time ?? i.time;
        this.crosshairTooltip.show(t, c === i.time ? i : {
            ...i,
            time: c
        }, this.themeManager.getTheme(), this.cachedContainerSize(), {
            prevClose: e > 0 ? r[e - 1]?.close : void 0,
            priceRange: a.priceRange,
            plot: a.chartRect,
            barStepMs: _e(n),
            timeUnit: S(n)
        })
    }
    applyTooltipHold() {
        let e = this.features.crosshair && this.features.crosshairTooltip === `hold`;
        this.interactionManager.setHoldHandler(e ? (e, t) => this.holdTooltip(e, t) : null), e || (this.tooltipHeld = !1)
    }
    holdTooltip(e, t) {
        this.tooltipHeld = e;
        let n = this.crosshairAt;
        e && n ? this.placeCrosshairTooltip(n.barIndex, t) : this.crosshairTooltip.hide()
    }
    setTooltipVisible(e) {
        e || this.crosshairTooltip.hide()
    }
    setLegend(e) {
        this.chartLegend.setConfig(e), this.engine.requestRender(E.Hover)
    }
    isLegendVisible() {
        return this.features.legend && this.chartLegend.getConfig().visible
    }
    setSymbolName(e) {
        this.chartLegend.setSymbol(e), this.engine.requestRender(E.Hover)
    }
    setStatusText(e) {
        this.chartLegend.setStatusText(e), this.engine.requestRender(E.Hover)
    }
    async setRenderer(e) {
        let t = ++this.rendererToken;
        return this.waitForGpu(null), e === `canvas` ? (this.applyRenderer(null), `canvas`) : this.engine.getGpu() ? `webgl` : this.takeGpu(e, t, !0)
    }
    async takeGpu(e, t, n) {
        let {
            gpu: r,
            reason: i
        } = await On(e);
        return t !== this.rendererToken || this.disposed ? (r?.destroy(), this.getRenderer()) : i === `limit` ? me() > 0 ? this.takeGpu(e, t, n) : (this.waitForGpu(() => void this.takeGpu(e, t, !1)), n && this.applyRenderer(null, `limit`), this.getRenderer()) : ((r || n) && this.applyRenderer(r, i), this.getRenderer())
    }
    waitForGpu(e) {
        this.stopWaitingForGpu?.(), this.stopWaitingForGpu = e ? he(e) : null
    }
    getRenderer() {
        return this.engine.getGpu() ? `webgl` : `canvas`
    }
    applyRenderer(e, t) {
        let n = this.getRenderer();
        e ? this.engine.attachGpu(e) : this.engine.detachGpu();
        let r = this.getRenderer();
        (r !== n || t) && this.eventBus.emit(`rendererChange`, t ? {
            renderer: r,
            reason: t
        } : {
            renderer: r
        })
    }
    freshFrame() {
        if (this.isSuspended()) {
            this.renderDeferred && (this.renderDeferred = !1, this.refitForTick()), this.engine.renderNow();
            return
        }
        this.engine.getGpu() && this.engine.renderNow()
    }
    toCanvas(e = {}) {
        if (!this.features.screenshot) return null;
        let t = this.engine.dprManager.readContainerSize(),
            n = ut(t, e),
            r = n.width !== t.width || n.height !== t.height;
        if (e.pixelRatio === void 0 && e.theme === void 0 && !r) {
            this.freshFrame();
            let e = Ot.compose(this.container, this.themeManager.getTheme().background);
            return e && e.width > 0 && e.height > 0 ? e : null
        }
        if (!(t.width > 0) || !(t.height > 0) || this.picturing) return null;
        let i = Gt(n.width, n.height, e.pixelRatio, this.engine.dprManager.getDpr()),
            a = document.createElement(`canvas`),
            o = be(n, i);
        a.width = o.width, a.height = o.height;
        let s = a.getContext(`2d`);
        if (!s) return null;
        this.isSuspended() && this.renderDeferred && (this.panes.invalidateScales(), this.fitDataAndAxes(), this.syncRenderContext());
        let c = () => {
                s.setTransform(a.width / n.width, 0, 0, a.height / n.height, 0, 0), s.fillStyle = this.themeManager.getTheme().background, s.fillRect(0, 0, n.width, n.height), this.engine.renderTo(s)
            },
            l = () => {
                this.features.legend && this.chartLegend.measure(s, this.viewport.getState(), this.themeManager.getTheme(), this.getDisplayData()), c()
            },
            u = r ? () => this.atSize(n, l) : () => (l(), !0);
        if (e.theme === void 0 && !r) c();
        else {
            let t = !1;
            try {
                this.chartLegend.keepSize(() => {
                    e.theme === void 0 ? t = u() : this.themeManager.withTheme(e.theme, () => {
                        this.syncRenderContext(), t = u()
                    })
                })
            } finally {
                this.syncRenderContext(), this.isSuspended() ? this.engine.requestRender() : this.engine.renderNow()
            }
            if (!t) return null
        }
        return r || this.drawGuestCanvases(s), a
    }
    atSize(e, t) {
        let n = this.engine.dprManager.readContainerSize(),
            r = {
                viewport: this.viewport.snapshot(),
                fit: this.priceFit.snapshot(),
                priceAxisWidth: this.priceAxisWidth,
                leftAxisWidth: this.leftAxisWidth
            },
            {
                offset: i,
                barWidth: a,
                barSpacing: o,
                chartRect: s
            } = this.viewport.getState(),
            c = a + o,
            l = c > 0 ? i / c : 0,
            u = c > 0 ? l + s.width / c - 1 : 0,
            d = () => {
                this.panes.invalidate(), this.viewport.setChartRect(this.getResolvedLayout().mainChartRect), this.viewport.zoomToBarRange(l, u)
            };
        this.picturing = !0;
        try {
            this.chartLegend.setHoverBar(null), this.layoutManager.resize(e.width, e.height);
            for (let e = 1; e <= Ma && (d(), this.fitDataAndAxes()); e++) e === Ma && (d(), this.applyDataToViewport());
            let n = this.viewport.getState().chartRect;
            return !(n.width > 0) || !(n.height > 0) ? !1 : (this.syncRenderContext(), t(), !0)
        } finally {
            this.picturing = !1, this.layoutManager.resize(n.width, n.height), this.priceAxisWidth = r.priceAxisWidth, this.leftAxisWidth = r.leftAxisWidth, this.layoutManager.setPriceAxisWidth(r.priceAxisWidth), this.layoutManager.setLeftAxisWidth(this.isLeftPriceScaleShown() ? r.leftAxisWidth : 0), this.viewport.restore(r.viewport), this.priceFit.restore(r.fit), this.panes.invalidate(), this.leftViewport = this.computeLeftViewport()
        }
    }
    drawGuestCanvases(e) {
        let t = new Set(this.engine.layerManager.ownCanvases()),
            n = [...this.container.querySelectorAll(`canvas`)].filter(e => !t.has(e));
        if (n.length === 0) return;
        let r = this.container.getBoundingClientRect();
        for (let t of n) {
            let n = t.getBoundingClientRect();
            !(n.width > 0) || !(n.height > 0) || getComputedStyle(t).visibility === `hidden` || !Je(t) || e.drawImage(t, n.left - r.left, n.top - r.top, n.width, n.height)
        }
    }
    screenshot(e, t = {}) {
        let n = this.screenshotDataURL(t);
        n && jt(n, ht(e, t.type ?? `png`))
    }
    async copyScreenshot(e = {}) {
        if (!this.features.screenshot || !Te()) return !1;
        let t = this.toCanvas(e);
        return zt(t ? yt(t) : Promise.resolve(null))
    }
    screenshotDataURL(e = {}) {
        let t = this.toCanvas(e);
        return t ? lt(t, e) : null
    }
    async screenshotBlob(e = {}) {
        let t = this.toCanvas(e);
        return t ? yt(t, e) : null
    }
    print(e = {}) {
        let t = this.toCanvas({
            ...e,
            theme: e.theme ?? La,
            pixelRatio: e.pixelRatio ?? Ra
        });
        return t !== null && Ve(t, {
            title: e.title
        })
    }
    async toPdf(e = {}) {
        let t = this.toCanvas({
            ...e,
            theme: e.theme ?? La,
            pixelRatio: e.pixelRatio ?? Ra
        });
        return t ? mn([t], e) : null
    }
    addAlert(e, t = `crossing`, n, r = `price`, i, a = {}) {
        if (!this.features.alerts) return null;
        let o = this.alertManager.addAlert(e, t, n, !1, r, i, a);
        return this.markStateChanged(), o
    }
    removeAlert(e) {
        this.alertManager.removeAlert(e), this.markStateChanged()
    }
    getSelectedDrawingIds() {
        return this.drawingManager.getSelectedDrawingIds()
    }
    moveDrawing(e, t) {
        let n = this.drawingManager.moveDrawing(e, t);
        return n && this.markStateChanged(), n
    }
    groupDrawings(e, t) {
        let n = this.drawingManager.groupDrawings(e, t);
        return n && this.markStateChanged(), n
    }
    ungroupDrawings(e) {
        return this.afterDrawingChange(this.drawingManager.ungroup(e))
    }
    renameDrawingGroup(e, t) {
        return this.afterDrawingChange(this.drawingManager.renameGroup(e, t))
    }
    setDrawingGroupVisible(e, t) {
        return this.afterDrawingChange(this.drawingManager.setGroupVisible(e, t))
    }
    setDrawingGroupLocked(e, t) {
        return this.afterDrawingChange(this.drawingManager.setGroupLocked(e, t))
    }
    getDrawingGroups() {
        return this.drawingManager.getGroups()
    }
    afterDrawingChange(e) {
        return e && this.markStateChanged(), e
    }
    canAddDrawingAlert(e) {
        return this.features.alerts && this.drawingLevelsNow(e) !== null
    }
    drawingLevelsNow(e) {
        if (this.drawingManager.getDrawings().find(t => t.id === e)?.paneId !== void 0) return null;
        let t = this.replaySession ? this.series.liveBars() : this.getDisplayData();
        if (t.length === 0) return null;
        let n = {
            ...this.viewport.getState(),
            data: t
        };
        return this.drawingManager.priceAt(e, t[t.length - 1].time, n)
    }
    followDrawingAlerts(e, t) {
        !t || !this.drawingAlerts || (e === `drawingRemove` ? this.drawingAlerts.removed(t) : e === `drawingCreate` && this.drawingAlerts.created(t))
    }
    dropOrphanDrawingAlerts() {
        this.drawingAlerts && this.drawingAlerts.prune(new Set(this.drawingManager.getDrawings().map(e => e.id))) > 0 && this.markStateChanged()
    }
    addDrawingAlert(e, t = {}) {
        if (!this.canAddDrawingAlert(e)) return null;
        let n = this.alertManager.addDrawingAlert(e, t.condition ?? `crossing`, t.message, t.repeating ?? !1, t.label);
        return this.markStateChanged(), n
    }
    getAlerts() {
        return this.alertManager.getAlerts()
    }
    clearAlerts() {
        this.alertManager.clearAlerts(), this.markStateChanged()
    }
    saveAlerts(e) {
        this.alertManager.saveToStorage(e)
    }
    loadAlerts(e) {
        this.alertManager.loadFromStorage(e), this.alertManager.pruneDrawingAlerts(new Set(this.drawingManager.getDrawings().map(e => e.id))), this.engine.requestRender(E.Overlay)
    }
    addSignalMarker(e) {
        return this.signalMarkerManager.addMarker(e)
    }
    removeSignalMarker(e) {
        this.signalMarkerManager.removeMarker(e)
    }
    getSignalMarkers() {
        return this.signalMarkerManager.getMarkers()
    }
    setSignalMarkers(e) {
        this.signalMarkerManager.setMarkers(e)
    }
    clearSignalMarkers() {
        this.signalMarkerManager.clearMarkers()
    }
    setSignalMarkerStyle(e) {
        this.signalMarkerManager.setStyle(e)
    }
    setMarks(e) {
        this.marksChanged(() => this.chartMarkManager.setMarks(e), !0)
    }
    addMark(e) {
        return this.marksChanged(() => this.chartMarkManager.addMark(e), e => e !== null)
    }
    removeMark(e) {
        this.marksChanged(() => this.chartMarkManager.removeMark(e), !1)
    }
    marksChanged(e, t) {
        let n = this.chartMarkManager.count(),
            r = e(),
            i = this.chartMarkManager.count();
        return ((typeof t == `function` ? t(r) : t) || i !== n) && (this.dropMarkHover(), this.eventBus.emit(`marksChange`, {
            count: i
        })), r
    }
    dropMarkHover() {
        this.hoveredBadge = null, this.chartMarkManager.setHovered(null) && this.eventBus.emit(`markHover`, {
            marks: null,
            x: this.lastHoverPos.x,
            y: this.lastHoverPos.y
        })
    }
    getMarks() {
        return this.chartMarkManager.getMarks()
    }
    clearMarks() {
        this.marksChanged(() => this.chartMarkManager.clearMarks(), !1)
    }
    markBadgeAt(e) {
        let t = this.features.marks ? this.chartMarkManager.badgeAt(e, this.viewport.getState()) : null;
        return t !== null && this.hoveredBadge !== null && t.marks[0].id === this.hoveredBadge.marks[0].id && t.marks.length === this.hoveredBadge.marks.length || (this.hoveredBadge = t), this.hoveredBadge
    }
    addTradeZone(e) {
        return this.tradeZoneManager.addZone(e)
    }
    updateTradeZone(e, t) {
        this.tradeZoneManager.updateZone(e, t)
    }
    removeTradeZone(e) {
        this.tradeZoneManager.removeZone(e)
    }
    getTradeZones() {
        return this.tradeZoneManager.getZones()
    }
    setTradeZones(e) {
        this.tradeZoneManager.setZones(e)
    }
    clearTradeZones() {
        this.tradeZoneManager.clearZones()
    }
    setTradeZoneStyle(e) {
        this.tradeZoneManager.setStyle(e)
    }
    replayStart(e) {
        if (!this.features.replay) return;
        let t = this.replaySession ? this.replayOffset : 0;
        if (!this.replaySession) {
            if (this.series.length() === 0) return;
            this.series.beginReplay(), this.replaySession = Xa(this.currentSymbol)
        }
        let n = this.replaySession,
            {
                steps: r,
                startTime: i,
                hideHistory: a,
                revealMarks: o,
                step: s,
                ...c
            } = e ?? {};
        c.animate = c.animate === !0;
        let l = this.series.inHoursShown(this.series.liveBars()),
            u = t > 0 && i === void 0 && a !== !1,
            d = c.startIndex;
        i !== void 0 && d === void 0 ? d = ba(l, i) : u && d !== void 0 && (d += t);
        let f = u ? t : a && d !== void 0 && d > 0 ? Math.min(Math.floor(d), l.length - 1) : 0,
            p = f > 0 ? l.slice(f) : l;
        d !== void 0 && (c.startIndex = d - f), n.windowTime = f > 0 ? p[0]?.time ?? null : null, n.steps = r ?? null, n.stepsSymbol = this.currentSymbol, n.until = null, n.animate = c.animate, n.step = c.animate ? s ?? null : null, this.replayRevealMarks = o !== !1, this.useReplayLoader(n, !0);
        let m = r ? this.replayStepsOver(n, p, !0) : null;
        this.priceFit.resume(), this.buildReplay(p, m, f);
        let h = this.replayStepsSeries;
        h && c.startIndex !== void 0 && (c.startIndex = io(h, p, c.startIndex));
        let g = h ?? p,
            _ = g[Math.max(0, Math.min(Math.floor(Number(c.startIndex ?? 0)) || 0, g.length - 1))];
        this.revealReplayMarks(this.replayRevealMarks ? _?.time ?? null : null), n.held && (n.held.state = c.paused ? `paused` : `playing`, c.paused = !0), !c.paused && c.startIndex !== void 0 && c.startIndex >= 1 && this.replaySeek(c.startIndex - 1), this.replayManager.play(c)
    }
    buildReplay(e, t, n) {
        let r = this.replaySession?.animate === !0,
            i = r ? null : t;
        this.replayPieces = r && t ? so(t, e) : null, this.replayForming = null, this.replayOffset = n, this.replayStepsSeries = i, this.replayCoarse = e;
        let a = this.replayRestarting;
        this.replayRestarting = !0;
        try {
            this.replayManager.load(i ?? e)
        } finally {
            this.replayRestarting = a
        }
        this.replayBarUnsub?.(), this.replayPhaseUnsub?.();
        let o = -1,
            s = -1,
            c = null,
            l = i ?? e;
        this.replayBarUnsub = this.replayManager.on(`bar`, ({
            index: t
        }) => {
            let n = t,
                a = e[t];
            if (i) {
                let r = i[t];
                n = Z(e, r.time), c = c !== null && s === t - 1 && n === o - 1 && c ? uo(c, r) : ao(e[n], i, t), a = oo(i, e, t, n) ? e[n] : c
            }
            let u = this.replayForming;
            this.replayForming = null, s = t;
            let d = n + 1,
                f = o > 0 && d >= o && this.series.length() === o,
                p = f && !this.replaySeeking,
                m = !p || this.autoScrollOnNewBar && this.viewport.isAtEnd(),
                h = this.series.length();
            if (f) {
                d > o && this.series.updateReplayed(e[o - 1]);
                for (let t = o; t < d - 1; t++) this.series.appendReplayed(e[t]);
                d > o ? this.series.appendReplayed(a) : this.series.updateReplayed(a), this.recalcIndicatorsFrom(this.series.bars(), Math.max(0, o - 1))
            } else this.series.showReplayed([...e.slice(0, n), a]), this.recalcIndicators(this.series.bars());
            o = d, this.replayCause === `older` && (this.viewport.prependBars(d - h), m = !1), this.currentPriceLine.setPrice(a.close, n > 0 ? e[n - 1].close : void 0), this.crosshairHandler.setData(this.series.bars());
            let g = l[t + 1]?.time ?? l[t].time + (t > 0 ? l[t].time - l[t - 1].time : 1);
            this.replaySession && (this.replaySession.until = g), this.depthHeatmap.setShownUntil(g);
            let _ = !i || oo(i, e, t, n);
            this.setFootprintShownUntil(_ ? g * S(l) : e[n].time * S(e)), this.replayRevealMarks && this.revealReplayMarks(g), this.display.reset(), this.updateViewportAndRender(m), r ? this.feedReplayForming(e, t, u?.index === t ? u.path : this.replayPathOf(e, t), 1) : this.feedReplaySteps(l, t);
            let v = this.replayCause === null ? p ? `play` : `seek` : `series`;
            this.eventBus.emit(`replayStep`, {
                barIndex: n,
                time: e[n].time,
                stepTime: l[t].time,
                until: g,
                total: e.length,
                cause: v
            }), this.lastBarMoved()
        }), r && (this.replayPhaseUnsub = this.replayManager.on(`phase`, ({
            index: t,
            fraction: n
        }) => {
            if (!e[t] || this.series.length() !== o || o !== t && o !== t + 1) return;
            let r = this.replayForming?.index === t ? this.replayForming.path : this.replayPathOf(e, t),
                i = co() ? ca(r, n) : n,
                a = o === t,
                s = a && this.autoScrollOnNewBar && this.viewport.isAtEnd(),
                c = sa(r, i);
            a ? this.series.appendReplayed(c) : this.series.updateReplayed(c), o = t + 1, this.replayForming = {
                index: t,
                path: r
            }, this.drawFormingBar(c, t > 0 ? e[t - 1].close : void 0, a, s), this.feedReplayForming(e, t, r, i), this.loadReplaySteps(e, t)
        }))
    }
    drawFormingBar(e, t, n, r) {
        this.currentPriceLine.setPrice(e.close, t), this.lastBarMoved();
        let i = this.series.bars();
        if (this.recalcIndicatorsFrom(i, i.length - 1), !n) {
            this.scheduleRender();
            return
        }
        this.crosshairHandler.setData(i), this.display.reset(), this.updateViewportAndRender(r)
    }
    replayPathOf(e, t) {
        let n = e[t];
        return na(n, this.replayPieces?.get(n.time) ?? this.replayLoader?.loader.piecesOf(n.time) ?? [])
    }
    loadReplaySteps(e, t) {
        let n = this.replayLoader?.loader;
        if (!n) return;
        n.evictBefore(e[t].time);
        let r = this.replayManager.getStepMs();
        n.ensure(e, t, Number.isFinite(r) && r > 0 ? Math.ceil(Ka / r) : 1)
    }
    useReplayLoader(e, t) {
        let n = this.streamAdapter,
            r = this.streamTimeframe,
            i = e.step && n && r !== null ? fa(e.step, r, e => A(n, e)) : null,
            a = `${this.currentSymbol}|${r}|${i}`;
        if (!t && this.replayLoader?.key === a || (this.replayLoader?.loader.dispose(), this.replayLoader = null, !i || !n || r === null)) return;
        let o = j(n),
            s = o.fetchHistoryBefore,
            c = this.currentSymbol,
            l = b(r),
            u = new Yi({
                source: s ? (e, t) => s.call(o, c, i, e, t) : null,
                step: i,
                ratio: Math.max(1, Math.round(l / b(i))),
                barMs: l,
                keep: e => this.series.inHoursShown(e),
                report: e => this.eventBus.emit(`replayStepsLoad`, e)
            });
        this.replayLoader = {
            key: a,
            loader: u
        }
    }
    feedReplayForming(e, t, n, r) {
        let i = this.replaySession;
        if (!i || !this.executionAdapter?.setMarkPrice) return;
        let a = Ta(e, t, n, r, {
            time: i.fedTime,
            fraction: i.fedFraction
        }, (e, t) => this.replayPathOf(e, t));
        a && (i.fedTime = a.fed.time, i.fedFraction = a.fed.fraction, this.feedReplayMarks(a.marks))
    }
    feedReplayMarks(e) {
        let t = this.executionAdapter;
        if (!t?.setMarkPrice) return;
        for (let [n, r] of e) t.setMarkPrice(n, r, this.tradedSymbol || void 0);
        let n = e[e.length - 1];
        n !== void 0 && (this.markedAt = this.markTimeOf(n[1]), this.tradingManager.setCurrentPrice(n[0]))
    }
    followLiveChange(e) {
        let t = this.replaySession;
        t && (e.kind === `bar` && !(t.until !== null && e.time < t.until) || this.rebaseReplay(e.kind))
    }
    rebaseReplay(e) {
        let t = this.replaySession;
        if (!t) return;
        let n = this.series.inHoursShown(this.series.liveBars());
        if (n.length === 0) return;
        let r = t.windowTime === null ? 0 : Math.min(ba(n, t.windowTime), n.length - 1),
            i = r > 0 ? n.slice(r) : n;
        this.useReplayLoader(t, !1);
        let a = this.replayStepsOver(t, i),
            o = t.animate ? null : a,
            s = t.until === null ? 0 : $a(o ?? i, t.until);
        if (s < 0 && this.canPageBackForReplay(t)) {
            this.holdReplay(), t.held && t.held.pagesBack++, queueMicrotask(() => void this.pageBackForReplay(t));
            return
        }
        let c = this.getReplayState(),
            l = t.held !== null && (e === `hours` || e === `bar`),
            u = t.held?.state ?? c;
        l || (t.held = null), t.symbol = this.currentSymbol;
        let d = this.replayManager.remainingMs();
        this.clearBarHolders(), t.animate && Qa(t, this.replayCoarse, i);
        let f = this.replayRestarting;
        this.replayRestarting = !0, this.replayCause = e === `older` ? `older` : `series`;
        try {
            this.buildReplay(i, a, r), this.restartReplayAt(Math.max(0, s), d, !l && u === `playing`)
        } finally {
            this.replayRestarting = f, this.replayCause = null
        }
        let p = this.getReplayState();
        p !== c && !f && this.eventBus.emit(`replayState`, {
            state: p
        }), this.emitBars(this.series.length())
    }
    restartReplayAt(e, t, n) {
        this.replayManager.play({
            paused: !0,
            startIndex: e,
            ...t === null ? {} : {
                duration: t
            }
        }), n && this.replayManager.resume()
    }
    clearBarHolders() {
        this.pinnedTooltip.isPinned() && this.pinnedTooltip.unpin(), this.measureOverlay.end(), this.sessionBreaks.invalidateCache()
    }
    replayStepsOver(e, t, n = !1) {
        if (!e.steps || e.stepsSymbol !== this.currentSymbol) return null;
        let r = ro(this.series.inHoursShown(e.steps), t);
        return r && (n || to(r, t)) ? r : null
    }
    canPageBackForReplay(e) {
        return this.history.hasLoader() && this.history.hasMore() && (e.held?.pagesBack ?? 0) < qa
    }
    async pageBackForReplay(e) {
        this.replaySession !== e || !e.held || await this.history.loadMore() > 0 || this.replaySession !== e || !e.held || (e.held.pagesBack = qa, this.rebaseReplay(`older`))
    }
    holdReplay() {
        let e = this.replaySession;
        if (!e || e.held) return;
        let t = this.replayManager.getState() === `playing` ? `playing` : `paused`,
            n = this.replayRestarting;
        this.replayRestarting = !0;
        try {
            this.replayManager.pause()
        } finally {
            this.replayRestarting = n
        }
        e.held = {
            state: t,
            pagesBack: 0
        }
    }
    holdReplayFor(e) {
        this.replaySession && (this.replayEndsFor(e) ? this.replayStop() : this.holdReplay())
    }
    replayEndsFor(e) {
        let t = this.replaySession;
        return t !== null && this.replayTrades() && e !== t.symbol
    }
    replayPages() {
        let e = this.replaySession;
        return e === null || e.windowTime === null && e.held === null
    }
    revealReplayMarks(e) {
        let t = e !== null && this.replayOffset > 0 ? this.replayCoarse?.[0]?.time ?? -1 / 0 : -1 / 0;
        this.signalMarkerManager.setRevealUntil(e, t), this.chartMarkManager.setRevealUntil(e, t), this.tradeZoneManager.setRevealUntil(e, t)
    }
    replaySeekToTime(e) {
        !this.replaySession || !this.replayCoarse || this.replaySeek(Math.max(0, $a(this.replayStepsSeries ?? this.replayCoarse, e)))
    }
    markTimeOf(e) {
        return e !== void 0 && Number.isFinite(e) ? e : void 0
    }
    feedReplayPrice(e, t) {
        let n = this.executionAdapter;
        n?.setMarkPrice && (n.setMarkPrice(e, t, this.tradedSymbol || void 0), this.markedAt = this.markTimeOf(t), this.tradingManager.setCurrentPrice(e))
    }
    returnMarkToLive() {
        let e = this.replaySession;
        if (!e || !this.replayTrades()) return;
        let t = this.series.liveBars(),
            n = e.price?.price ?? t[t.length - 1]?.close;
        n !== void 0 && this.feedReplayPrice(n)
    }
    feedReplaySteps(e, t) {
        let n = this.replaySession;
        if (!n || !this.executionAdapter?.setMarkPrice) return;
        let r = wa(e, t, {
            time: n.fedTime,
            fraction: n.fedFraction
        });
        r && (n.fedTime = r.fed.time, this.feedReplayMarks(r.marks))
    }
    getReplayBarIndex() {
        if (!this.replaySession) return -1;
        if (this.replayForming) return this.replayForming.index;
        let {
            current: e
        } = this.replayManager.getProgress(), t = this.replayStepsSeries;
        return t && this.replayCoarse ? Z(this.replayCoarse, t[e]?.time ?? -1 / 0) : e
    }
    replaySeekToBar(e) {
        let t = this.replayStepsSeries;
        this.replaySeek(t && this.replayCoarse ? io(t, this.replayCoarse, e) : e)
    }
    replayPause() {
        this.setHeldState(`paused`) || this.replayManager.pause()
    }
    replayResume() {
        this.setHeldState(`playing`) || this.replayManager.resume()
    }
    setHeldState(e) {
        let t = this.replaySession?.held;
        return t ? (t.state !== e && (t.state = e, this.eventBus.emit(`replayState`, {
            state: e
        })), !0) : !1
    }
    replayStop() {
        let e = this.replaySession,
            t = this.endReplaySession();
        !e || !t || (this.loadSeries(t, !0), e.price && this.currentPriceLine.setPrice(e.price.price, e.price.previousClose))
    }
    isReplayActive() {
        return this.replaySession !== null
    }
    getPlotRect() {
        let {
            x: e,
            y: t,
            width: n,
            height: r
        } = this.viewport.getState().chartRect;
        return {
            x: e,
            y: t,
            width: n,
            height: r
        }
    }
    getDrawingRect(e) {
        let t = this.drawingManager.getDrawings().find(t => t.id === e);
        if (!t || !this.drawingManager.isShown(e) || t.anchors.length === 0) return null;
        let n = t.paneId === void 0 ? {
            ...this.viewport.getState(),
            data: this.getDisplayData()
        } : this.drawingPaneViewport(t.paneId);
        if (!n) return null;
        let r = n.chartRect,
            i = 1 / 0,
            a = -1 / 0,
            o = 1 / 0,
            s = -1 / 0;
        for (let e of t.anchors) {
            let {
                x: r,
                y: c
            } = this.drawingManager.anchorPoint(t.type, e, n);
            i = Math.min(i, r), a = Math.max(a, r), o = Math.min(o, c), s = Math.max(s, c)
        }
        if (Va.has(t.type) ? [i, a] = [r.x, r.x + r.width] : t.type === `horizontalRay` && (a = r.x + r.width), Ha.has(t.type) && ([o, s] = [r.y, r.y + r.height]), a < r.x || i > r.x + r.width || s < r.y || o > r.y + r.height) return null;
        let c = this.drawingManager.drawnExtent(e);
        return c && (i = Math.min(i, c.x), a = Math.max(a, c.x + c.width), o = Math.min(o, c.y), s = Math.max(s, c.y + c.height)), i = Math.max(i, r.x), a = Math.min(a, r.x + r.width), o = Math.max(o, r.y), s = Math.min(s, r.y + r.height), i <= a && o <= s ? {
            x: i,
            y: o,
            width: a - i,
            height: s - o
        } : null
    }
    endReplaySession() {
        if (!this.replaySession) return null;
        this.returnMarkToLive();
        let e = this.series.endReplay();
        return this.replaySession = null, this.depthHeatmap.setShownUntil(null), this.setFootprintShownUntil(null), this.replayStepsSeries = null, this.replayCoarse = null, this.replayBarUnsub?.(), this.replayBarUnsub = null, this.replayPhaseUnsub?.(), this.replayPhaseUnsub = null, this.replayLoader?.loader.dispose(), this.replayLoader = null, this.replayPieces = null, this.replayForming = null, this.replayManager.stop(), this.replayOffset = 0, this.revealReplayMarks(null), e
    }
    replaySeek(e) {
        this.replaySeeking = !0;
        try {
            this.replayManager.seekTo(e)
        } finally {
            this.replaySeeking = !1
        }
    }
    setReplaySpeed(e) {
        this.replayManager.setSpeed(e)
    }
    getReplayState() {
        return this.replaySession?.held?.state ?? this.replayManager.getState()
    }
    getReplayProgress() {
        let e = this.replaySession,
            t = e ? this.replayCoarse?.[this.getReplayBarIndex()] : void 0;
        return {
            ...this.replayManager.getProgress(),
            time: e?.until != null && t ? t.time : null,
            until: e?.until ?? null
        }
    }
    captureSnapshot() {
        return N.capture({
            getDrawings: () => [...this.getDrawings().filter(e => e.paneId === void 0 || this.layoutManager.getPanels().some(t => t.id === e.paneId)), ...this.keptPaneDrawings],
            getTheme: () => this.themeManager.getBaseTheme(),
            getAlerts: () => this.getAlerts(),
            getIndicators: () => this.getIndicatorSetup(),
            getOverrides: () => this.themeManager.getUserOverrides()
        }, {
            chartType: this.options.chartType,
            chartTypeOptions: this.getChartTypeOptions(),
            symbol: this.currentSymbol || void 0
        })
    }
    restoreIndicators(e, t) {
        let n = ei(e),
            r = new Map;
        this.unrestoredIndicators = [];
        let i = new Set(this.indicatorEngine.getAvailableIndicators().map(e => e.id)),
            a = [],
            o = new Set;
        if (t) {
            let e = this.getIndicatorSetup();
            for (let t of ni(e, n)) o.add(t);
            for (let t of e) o.has(t.instanceId) || this.removeIndicator(t.instanceId);
            let t = new Map(e.map(e => [e.instanceId, e.pane]));
            for (let e = !0; e;) {
                e = !1;
                for (let n of [...o]) {
                    let r = t.get(n);
                    this.indicatorEngine.getIndicatorConfig(n) && !(r && !o.has(r)) || (this.indicatorEngine.getIndicatorConfig(n) && this.removeIndicator(n), o.delete(n), e = !0)
                }
            }
        } else
            for (let e of this.indicatorEngine.getActiveIndicators()) this.removeIndicator(e.instanceId);
        let s = e => ii(e, r);
        for (let e of n) {
            let n = null;
            if (o.has(e.instanceId)) {
                n = e.instanceId;
                let t = this.indicatorEngine.getIndicatorConfig(n)?.params ?? {},
                    r = {};
                for (let [n, i] of Object.entries(s(e.params))) t[n] !== i && (r[n] = i);
                Object.keys(r).length > 0 && this.updateIndicator(n, r)
            } else {
                let a = [`top`, `bottom`, `left`, `right`].find(t => t === e.position) ?? `bottom`;
                try {
                    if (!i.has(e.id)) throw Error(`no such indicator is registered`);
                    let o = e.pane ? r.get(e.pane) : void 0;
                    n = this.addIndicatorNow(e.id, s(e.params), a, {
                        ...o ? {
                            pane: o
                        } : {},
                        ...e.scale === `left` ? {
                            scale: `left`
                        } : {},
                        ...t ? {
                            instanceId: e.instanceId
                        } : {}
                    })
                } catch (t) {
                    console.warn(`Layout indicator "${e.id}" kept but not shown:`, t)
                }
            }
            if (!n) {
                this.unrestoredIndicators.push(e);
                continue
            }
            r.set(e.instanceId, n), a.push([e, n]), this.restoreLooks(n, e)
        }
        return this.indicatorEngine.orderIndicators(e.flatMap(e => r.get(e.instanceId) ?? [])), $r(this.layoutManager, a), this.updateViewportAndRender(), r
    }
    restoreLooks(e, t) {
        let {
            plots: n,
            ...r
        } = this.indicatorEngine.getIndicatorStyle(e) ?? {
            colors: [],
            lineWidths: [],
            opacity: 1
        }, {
            plots: i,
            ...a
        } = t.style ?? {};
        t.style && JSON.stringify({
            ...r,
            ...a
        }) !== JSON.stringify(r) && this.updateIndicatorStyle(e, a), t.style && this.indicatorEngine.followThemeLook(e, Me.filter(e => t.style[e] === void 0)) && this.engine.requestRender(), JSON.stringify(i ?? {}) !== JSON.stringify(n ?? {}) && (this.indicatorEngine.setPlotStyles(e, i ?? null), this.engine.requestRender());
        let o = this.indicatorEngine.getIndicatorConfig(e);
        (t.visible ?? !0) !== (o?.visible ?? !0) && this.setIndicatorVisible(e, t.visible ?? !0);
        let s = t.levels ?? null;
        JSON.stringify(s) !== JSON.stringify(o?.levels ?? null) && this.setIndicatorLevels(e, s);
        let c = t.intervals ?? null;
        JSON.stringify(c) !== JSON.stringify(o?.intervals ?? null) && this.setIndicatorIntervalsNow(e, c), this.setPaneStyleNow(e, t.paneStyle ? ae(t.paneStyle) : null)
    }
    getIndicatorSetup() {
        return [...Qr(this.indicatorEngine, this.layoutManager, e => this.panes.style(e) ?? null), ...this.unrestoredIndicators]
    }
    applyIndicatorSetup(e) {
        this.features.indicators && this.indicatorHistory.record(void 0, () => {
            let t = new Map(this.indicatorEngine.getActiveIndicators().map(e => [e.instanceId, e.id])),
                n = this.indicatorHistory.quietly(() => this.restoreIndicators(e, !1));
            this.followIndicatorAlerts(t, [...n.values()]), this.markStateChanged()
        })
    }
    followIndicatorAlerts(e, t) {
        this.features.alerts && ha(this.alertManager, e, t, e => this.indicatorEngine.getIndicatorConfig(e)?.id)
    }
    beginIndicatorEdit(e) {
        this.indicatorHistory.begin(e)
    }
    endIndicatorEdit() {
        this.indicatorHistory.end()
    }
    applyIndicatorStep(e, t) {
        let n = e.indicators;
        if (!n) return;
        this.replayingIndicatorStep = !0;
        try {
            this.indicatorHistory.quietly(() => this.restoreIndicators(t === `undo` ? n.before : n.after, !0))
        } finally {
            this.replayingIndicatorStep = !1
        }
        let r = n.renames ?? [],
            i = t === `undo` ? [...r].reverse().map(([e, t]) => [t, e]) : r;
        for (let [e, t] of i) this.drawingManager.renamePanes(new Map([
            [e, t]
        ]));
        this.markStateChanged()
    }
    keptPaneDrawings = [];
    replayingIndicatorStep = !1;
    takesDrawing(e, t) {
        return ui(this.layoutManager.getPanels(), e, !!this.drawingManager.getDescriptor(t)?.priceOnly)
    }
    renamePane(e, t) {
        this.layoutManager.renamePanel(e, t), this.replayingIndicatorStep || this.drawingManager.renamePanes(new Map([
            [e, t]
        ])), this.indicatorHistory.renamed(e, t)
    }
    drawingPaneAt(e) {
        return ci(e, this.viewport.getState().chartRect, this.layoutManager.getPanels(), e => this.drawingPaneViewport(e))
    }
    drawingPaneViewport(e) {
        let t = this.layoutManager.getPanels().find(t => t.id === e);
        return li(t, !!t && this.layoutManager.isPanelShownCollapsed(e), () => this.buildPanelRenderInfos().find(t => t.instanceId === e)?.viewport, () => this.getDisplayData())
    }
    saveState(e) {
        if (!this.features.saveLoad) return null;
        let t = this.captureSnapshot(),
            n = N.serialize(t);
        return e && N.saveToStorage(e, t), n
    }
    loadState(e) {
        if (!this.features.saveLoad) return;
        let t = N.deserialize(e);
        this.chartTypeOptions = t.chartTypeOptions ?? {}, this.display.reset(), t.chartType && this.setChartType(t.chartType), t.drawings && this.setDrawings(t.drawings), (t.theme === `dark` || t.theme === `light`) && this.setTheme(t.theme), t.version >= 3 && this.themeManager.setUserOverrides(t.overrides ?? {}) && this.styleChanged(`user`);
        let n = t.version >= 2 && this.features.indicators ? this.indicatorHistory.quietly(() => this.restoreIndicators(t.indicators, !1)) : new Map;
        this.drawingManager.renamePanes(n);
        let r = new Set(this.unrestoredIndicators.map(e => e.instanceId)),
            i = this.drawingManager.getDrawings(),
            a = i.filter(e => e.paneId === void 0 || this.takesDrawing(e.paneId, e.type));
        this.keptPaneDrawings = i.filter(e => e.paneId !== void 0 && r.has(e.paneId)), a.length !== i.length && this.drawingManager.setDrawings(a), this.undoRedoManager.clear(), t.alerts && this.features.alerts && va(this.alertManager, t.alerts, n, e => this.drawingManager.hasPriceLevels(e), e => {
            console.warn(`Layout alert left out:`, e)
        }), this.markStateChanged()
    }
    loadStateFromStorage(e) {
        if (!this.features.saveLoad) return !1;
        let t = N.loadFromStorage(e);
        return t ? (this.loadState(N.serialize(t)), !0) : !1
    }
    downloadState(e) {
        this.features.saveLoad && N.downloadFile(this.captureSnapshot(), e)
    }
    async loadStateFromFile() {
        if (!this.features.saveLoad) return;
        let e = await N.loadFromFile();
        this.loadState(N.serialize(e))
    }
    setLocale(e) {
        oe(e), this.engine.requestRender()
    }
    setNumberLocale(e) {
        this.numberLocale = e, this.viewport.setNumberLocale(e), this.priceAxis.setLocale(e), this.leftPriceAxis.setLocale(e), this.crosshairHandler.setLocale(e), this.timeAxis.setLocale(e), this.chartLegend.setLocale(e), this.crosshairTooltip.setLocale(e), this.pinnedTooltip.setLocale(e), this.currentPriceLine.setLocale(e), this.updateViewportAndRender()
    }
    getNumberLocale() {
        return this.numberLocale
    }
    setMarket(e) {
        this.marketConfig = e, this.studyZoneHeld = !1, this.endStudyZoneWait(), this.timeZoneSetting === `exchange` && this.applyTimeZone(), this.applyExchangeZone(), e.colorScheme && this.themeManager.setTheme(te(this.themeManager.getBaseTheme(), e.colorScheme)), e.pricePrecision !== void 0 && this.applyPricePrecision(e.pricePrecision), this.tradingManager.setConfig({
            amountMultiplier: e.contractMultiplier
        }), this.drawingManager.setAmountMultiplier(e.contractMultiplier), this.executionAdapter?.setMultiplier?.(e.contractMultiplier, this.tradedSymbol ?? void 0), this.updateViewportAndRender(), this.eventBus.emit(`marketChange`, {
            market: e
        })
    }
    applyPricePrecision(e) {
        this.marketPricePrecision = e, this.viewport.setPricePrecision(e), this.pinnedTooltip.setPricePrecision(e), this.priceAxis.setPricePrecision(e), this.tradingManager.setConfig({
            pricePrecision: e ?? void 0
        }), this.alertManager.setPricePrecision(e), this.tradeZoneManager.setPricePrecision(e), this.streamManager?.priceLine.setPricePrecision(e), this.currentPriceLine.setPricePrecision(e), this.crosshairHandler.setPricePrecision(e), this.chartLegend.setPricePrecision(e), this.crosshairTooltip.setPricePrecision(e)
    }
    getMarket() {
        return this.marketConfig
    }
    getPriceLimits() {
        let e = this.marketConfig;
        if (!e?.priceLimits?.enabled || !e.priceLimits.referencePrice) return null;
        let {
            referencePrice: t,
            ceiling: n,
            floor: r
        } = e.priceLimits;
        return n !== void 0 && r !== void 0 ? {
            ceiling: n,
            floor: r,
            reference: t
        } : ce(t, e)
    }
    setPriceLimits(e) {
        if (!this.marketConfig) return;
        let t = typeof e == `number` ? null : e;
        if (!t && !this.marketConfig.priceLimits || t && !Ua(t)) return;
        let {
            ceiling: n,
            floor: r,
            ...i
        } = this.marketConfig.priceLimits ?? {
            enabled: !0
        };
        this.marketConfig = {
            ...this.marketConfig,
            priceLimits: t ? {
                ...i,
                enabled: !0,
                referencePrice: t.reference,
                ceiling: t.ceiling,
                floor: t.floor
            } : {
                ...i,
                referencePrice: e
            }
        }, this.syncRenderContext(), this.engine.requestRender()
    }
    getFeatures() {
        return this.features
    }
    setFeatures(e) {
        let t = this.getLegendBottom();
        Object.assign(this.features, e), e.depth !== void 0 && this.setDepthOverlay({
            enabled: e.depth
        }), e.legend !== void 0 && this.getLegendBottom() !== t && this.eventBus.emit(`legendResize`, {
            bottom: this.getLegendBottom()
        }), (e.crosshair !== void 0 || e.crosshairTooltip !== void 0) && (this.applyTooltipHold(), (!this.features.crosshair || this.features.crosshairTooltip !== !0) && this.crosshairTooltip.hide()), (e.priceAxisAddButton !== void 0 || e.crosshair !== void 0) && (this.applyPriceAxisAdd(), this.engine.requestRender(E.Overlay)), e.grid !== void 0 && this.engine.requestRender(E.Background), e.marks !== void 0 && (e.marks || this.dropMarkHover(), this.engine.requestRender(E.Overlay)), e.volume !== void 0 && (this.volumeRenderer.setVisible(e.volume), this.updateViewportAndRender()), e.drawings === !1 && this.drawingManager.setActiveTool(null), e.trading === !1 && (this.book.setOrders([]), this.book.setPositions([]), this.tradingManager.setOrders([]), this.tradingManager.setPositions([])), e.keyboard !== void 0 && this.keyboardHandler?.setEnabled(e.keyboard), this.engine.requestRender()
    }
    resize() {
        let e = this.engine.dprManager.readContainerSize();
        if (e.width <= 0 || e.height <= 0) return;
        this.containerSizeCache = e, this.containerSizeCacheTime = Date.now();
        let t = this.engine.dprManager.getDpr();
        this.engine.layerManager.resize(e, t, this.engine.dprManager.getDeviceSize());
        let n = this.viewport.isAtEnd();
        this.takeSize(e), this.updateViewportAndRender(n), this.eventBus.emit(`resize`, e)
    }
    takeSize(e) {
        this.layoutManager.resize(e.width, e.height), this.panes.invalidate(), this.viewport.setChartRect(this.getResolvedLayout().mainChartRect)
    }
    destroy() {
        this.disposed = !0, this.indicatorEngine.stopWorker(), this.indicatorWorker?.release(), this.indicatorWorker = null, this.stopWatchingVisibility?.(), this.stopWatchingVisibility = null, this.waitForGpu(null), this.countdownInterval && clearInterval(this.countdownInterval), this.history.setLoader(null), this.disableAutoSave(), this.disconnectStream(), this.disconnectExecution(), this.onWindowKeyDown &&= (window.removeEventListener(`keydown`, this.onWindowKeyDown), null), this.keyboardHandler = null, this.a11y?.destroy(), this.a11y = null, this.interactionManager.detach(), this.stopTradeFeed(), this.tradingManager.destroy(), this.animator.dispose(), this.crosshairTooltip.destroy(), this.pinnedTooltip.destroy(), this.replayRestarting = !0, this.replayManager.dispose(), this.alertManager.dispose(), this.undoRedoManager.clear(), this.engine.destroy(), this.eventBus.destroy(), this.labelWidths.destroy(), this.container.innerHTML = ``
    }
    createChartRenderer(e) {
        let t = sr(e, e => this.pluginManager.getChartType(e));
        if (t instanceof Xt && t.setPriceText(e => this.formatPrice(e)), t instanceof F) {
            let e = this.chartTypeOptions.footprint ?? {};
            t.setStore(this.footprint), t.setCells(e.cells ?? `bidAsk`), t.setImbalance(e.imbalance ?? 3), t.setTotals(e.totals !== !1), t.setShownUntil(this.footprintShownUntil)
        }
        return t
    }
    crosshairSeries() {
        return this.isTimeAligned() ? this.series.bars() : this.getDisplayData()
    }
    getDisplayData() {
        return this.display.get()
    }
    recalcIndicatorsFrom(e, t) {
        if (!this.isTimeAligned()) return this.recalcIndicators(e);
        this.indicatorEngine.recalculateFrom(e, t), this.indicatorsOnDrawn = null, this.announceIndicatorUpdate(t)
    }
    recalcIndicators(e) {
        let t = this.indicatorBars(e);
        this.indicatorEngine.recalculateAll(t), this.indicatorsOnDrawn = t === e ? null : t, this.announceIndicatorUpdate(0)
    }
    exportBars() {
        if (this.isTimeAligned()) return this.series.bars();
        let e = this.getDisplayData(),
            t = k(e);
        return e.map((e, n) => ({
            ...e,
            time: t[n]?.time ?? e.time
        }))
    }
    indicatorBars(e = this.series.bars()) {
        return this.isTimeAligned() ? e : this.getDisplayData()
    }
    syncIndicatorBars(e) {
        (this.isTimeAligned() ? this.indicatorsOnDrawn === null : this.indicatorsOnDrawn === e) || this.recalcIndicators(this.series.bars())
    }
    announceIndicatorUpdate(e) {
        if (this.indicatorUpdateFrom !== null) {
            this.indicatorUpdateFrom = Math.min(this.indicatorUpdateFrom, e);
            return
        }
        this.indicatorUpdateFrom = e, queueMicrotask(() => {
            let e = this.indicatorUpdateFrom;
            this.indicatorUpdateFrom = null, e !== null && this.eventBus.emit(`indicatorUpdate`, {
                from: e
            })
        })
    }
    requestRender() {
        this.scheduleRender()
    }
    scheduleRender() {
        if (!(this.renderScheduled || this.disposed)) {
            if (this.isSuspended()) {
                this.renderDeferred = !0;
                return
            }
            this.renderScheduled = !0, requestAnimationFrame(() => {
                if (this.renderScheduled = !1, !this.disposed) {
                    if (this.isSuspended()) {
                        this.renderDeferred = !0;
                        return
                    }
                    this.refitForTick()
                }
            })
        }
    }
    refitForTick() {
        this.panes.invalidateScales(), this.fitDataAndAxes(), this.syncRenderContext(), this.engine.requestRender(), this.emitViewportEvents()
    }
    applyDataToViewport(e = !1) {
        let t = this.getDisplayData();
        this.syncIndicatorBars(t), this.viewport.updateData(t, !1), e && (this.viewport.scrollToEnd(), this.viewport.updateData(t, !1));
        let n = this.viewport.getState();
        if (t.length > 0) {
            let e = Math.max(0, Math.min(n.visibleRange.from, t.length - 1));
            this.viewport.setScaleBaseline(t[e]?.close)
        }
        return this.priceFit.shouldFit() && this.fitPriceScale(t, this.viewport.getState()), t
    }
    fitPriceScale(e, t) {
        this.priceFit.fit(this.viewport, e, t, {
            overlayRange: (e, t) => this.indicatorEngine.getOverlayPriceRange(e, t),
            compareRange: (e, t) => this.features.compareSymbols && this.comparesDrawn() ? this.compareRenderer.getPriceRange(e, t) : null,
            volumeRatio: (e, t, n) => this.features.volume && this.volumeRenderer.isVisible() && wr(e, t, n) ? this.volumeRenderer.getHeightRatio() : null,
            footRoom: (e, t) => this.chartRenderer instanceof F ? this.chartRenderer.totalsRoom(t, this.themeManager.getTheme(), e) : 0
        })
    }
    updateViewportAndRender(e = !1) {
        this.indicatorEngine.setBarsTimed(this.comparesDrawn()), this.layoutManager.setPanelsAside(this.panes.offChartType()), this.panes.invalidate(), this.layoutManager.setLeftAxisWidth(this.isLeftPriceScaleShown() ? this.leftAxisWidth : 0);
        let t = this.getResolvedLayout();
        this.viewport.setChartRect(t.mainChartRect), this.fitDataAndAxes(e), this.syncRenderContext(), this.engine.requestRender(), this.emitViewportEvents()
    }
    fitDataAndAxes(e = !1) {
        let t = this.applyDataToViewport(e),
            n = this.fitPriceAxisWidth();
        this.leftViewport = this.computeLeftViewport();
        let r = this.fitLeftAxisWidth() || n;
        return r && this.applyDataToViewport(e), this.priceFit.settle(this.viewport.getState(), t.length), r
    }
    paneAxisTexts() {
        if (!this.features.indicators) return {
            paneLabels: [],
            paneTags: []
        };
        let e = this.numberLocale,
            t = this.buildPanelRenderInfos().filter(e => e.rect.height > 0 && ln(e.viewport) !== null);
        return {
            paneLabels: t.flatMap(t => Ue(t.viewport, e)),
            paneTags: this.features.indicatorValueLabels ? t.flatMap(t => [t.instanceId, ...t.members ?? []].flatMap(e => this.indicatorEngine.getLatestValues(e)).map(n => Ze(n.value, t.viewport, e))) : []
        }
    }
    fitLeftAxisWidth() {
        let e = this.leftViewport;
        if (!e) return !1;
        let t = this.themeManager.getTheme(),
            n = ki({
                min: e.priceRange.min,
                max: e.priceRange.max,
                lastPrice: null,
                tagPrecision: null,
                locale: this.numberLocale,
                fontFamily: t.font.family,
                fontSizeSmall: t.font.sizeSmall,
                measure: (e, t) => this.measureText(e, t)
            }),
            r = Ai(this.leftAxisWidth, n);
        return r !== this.leftAxisWidth && (this.leftAxisWidth = r, this.layoutManager.setLeftAxisWidth(r), this.panes.invalidate(), this.viewport.setChartRect(this.getResolvedLayout().mainChartRect), !0)
    }
    fitPriceAxisWidth() {
        if (!this.features.priceAxis) return !1;
        let {
            priceRange: e
        } = this.viewport.getState(), t = this.themeManager.getTheme(), n = ki({
            min: e.min,
            max: e.max,
            lastPrice: this.currentPriceLine.getPrice(),
            tagPrecision: this.marketPricePrecision,
            locale: this.numberLocale,
            format: this.priceFormatter,
            scaleLabel: e => this.priceAxis.labelText(e, this.viewport.getState()),
            ...this.paneAxisTexts(),
            crosshairChange: t.style?.crosshair.labelChange ?? !1,
            fontFamily: t.font.family,
            fontSizeSmall: t.font.sizeSmall,
            measure: (e, t) => this.measureText(e, t)
        }), r = Ai(this.priceAxisWidth, n);
        return r !== this.priceAxisWidth && (this.priceAxisWidth = r, this.layoutManager.setPriceAxisWidth(r), this.viewport.setPriceAxisWidth(r), this.panes.invalidate(), this.viewport.setChartRect(this.getResolvedLayout().mainChartRect), !0)
    }
    measureText(e, t) {
        let n = this.engine.layerManager.getLayer(E.Main)?.ctx;
        if (n?.canvas.isConnected) return this.labelWidths.get(e, t, () => Ga(n, e, t));
        let r = n ?? this.detachedMeasureContext();
        return r ? Ga(r, e, t) : e.length * 7
    }
    detachedMeasureContext() {
        return this.measureCtx === void 0 && (this.measureCtx = typeof document < `u` ? document.createElement(`canvas`).getContext(`2d`) : null), this.measureCtx
    }
    emitViewportEvents() {
        let e = this.viewport.getState(),
            t = Math.max(0, Math.floor(e.visibleRange.from)),
            n = Math.max(t, Math.ceil(e.visibleRange.to));
        (!this.lastEmittedRange || this.lastEmittedRange.from !== t || this.lastEmittedRange.to !== n) && (this.lastEmittedRange = {
            from: t,
            to: n
        }, this.eventBus.emit(`visibleRangeChange`, {
            from: t,
            to: n
        }));
        let {
            min: r,
            max: i
        } = e.priceRange;
        (!this.lastEmittedPriceRange || this.lastEmittedPriceRange.min !== r || this.lastEmittedPriceRange.max !== i) && (this.lastEmittedPriceRange = {
            min: r,
            max: i
        }, this.eventBus.emit(`priceRangeChange`, {
            min: r,
            max: i
        })), this.lastEmittedBarWidth !== e.barWidth && (this.lastEmittedBarWidth = e.barWidth, this.eventBus.emit(`zoomChange`, {
            barWidth: e.barWidth
        })), this.checkHistory()
    }
    getResolvedLayout() {
        return this.panes.resolved()
    }
    cachedContainerSize() {
        let e = Date.now();
        return (!this.containerSizeCache || e - this.containerSizeCacheTime > 500) && (this.containerSizeCache = this.engine.dprManager.getContainerSize(), this.containerSizeCacheTime = e), this.containerSizeCache
    }
    buildPanelRenderInfos() {
        return this.panes.panels(() => this.viewport.getState())
    }
    syncRenderContext() {
        this.pinnedTooltip.isPinned() && this.pinnedTooltip.reposition(this.viewport.getState(), null, null, this.themeManager.getTheme()), this.indicatorEngine.setTheme(this.themeManager.getTheme());
        let e = this.features.indicators ? this.buildPanelRenderInfos() : [],
            t = this.panes.timeAxisTop(),
            n = this.getDisplayData();
        this.leftViewport = this.computeLeftViewport(), this.engine.setRenderContext({
            leftViewport: this.leftViewport,
            leftPriceAxis: this.leftPriceAxis,
            leftAxisWidth: this.leftAxisWidth,
            chartRenderer: this.mainSeriesVisible ? this.chartRenderer : null,
            priceLines: this.quoteLines(),
            gridRenderer: this.features.grid ? this.gridRenderer : null,
            priceAxis: this.features.priceAxis ? this.priceAxis : null,
            timeAxis: this.features.timeAxis ? this.timeAxis : null,
            crosshairHandler: this.features.crosshair && !this.picturing ? this.crosshairHandler : null,
            indicatorEngine: this.features.indicators ? this.indicatorEngine : null,
            drawingRenderer: this.features.drawings ? this.drawingRenderer : null,
            tradingRenderer: this.features.trading ? this.tradingRenderer : null,
            depthOverlay: (this.features.trading || this.features.depth) && !this.replaySession ? this.depthLayer : null,
            currentPriceLine: this.currentPriceLine,
            chartLegend: this.features.legend ? this.chartLegend : null,
            volumeRenderer: this.features.volume ? this.volumeRenderer : null,
            volumeProfile: this.volumeProfile,
            marketProfile: this.marketProfile,
            depthHeatmap: this.depthHeatmap,
            periodLevels: this.periodLevels,
            pivotMarkers: this.pivotMarkers,
            watermark: this.features.watermark ? this.watermark : null,
            barCountdown: this.barCountdown,
            sessionBreaks: this.sessionBreaks,
            sessionShading: this.sessionShading,
            compareRenderer: this.comparesDrawn() ? this.compareRenderer : null,
            alertManager: this.features.alerts ? this.alertManager : null,
            measureOverlay: this.picturing ? null : this.measureOverlay,
            selectionBoxOverlay: this.picturing ? null : this.selectionBoxOverlay,
            priceAxisAddButton: this.picturing ? null : this.priceAxisAddButton,
            signalMarkerManager: this.signalMarkerManager,
            chartMarkManager: this.features.marks ? this.chartMarkManager : null,
            tradeZoneManager: this.tradeZoneManager,
            panels: e,
            priceLimits: this.buildPriceLimits(),
            timeAxisY: t,
            viewport: {
                ...this.viewport.getState(),
                data: n
            },
            theme: this.themeManager.getTheme(),
            data: n,
            seriesRevision: this.series.revision(),
            numberLocale: this.numberLocale,
            paneTitles: this.paneTitles,
            indicatorValueLabels: this.features.indicatorValueLabels,
            alignAxisLabels: this.features.alignAxisLabels,
            drawingAxisSpans: this.features.drawingAxisSpans,
            formatPrice: e => this.formatPrice(e),
            renderOverlayPlugins: (e, t) => this.drawOverlayPlugins(e, t)
        })
    }
    drawOverlayPlugins(e, t) {
        let n = Fi(this.pluginManager.getOverlays(), t);
        if (n.length === 0) return;
        let r = {
            viewport: this.viewport.getState(),
            data: this.getDisplayData(),
            theme: this.themeManager.getTheme()
        };
        for (let t of n) t.render(e, r)
    }
    buildPriceLimits() {
        let e = this.getPriceLimits();
        return !e || !this.marketConfig ? null : {
            ...e,
            colors: this.marketConfig.colorScheme ? {
                ceiling: this.marketConfig.colorScheme.ceiling,
                floor: this.marketConfig.colorScheme.floor,
                reference: this.marketConfig.colorScheme.reference
            } : void 0
        }
    }
};

function Ga(e, t, n) {
    let r = e.font;
    e.font = n;
    let i = e.measureText(t).width;
    return e.font = r, i
}

function X(e) {
    return {
        id: e.id,
        price: e.price,
        condition: e.condition,
        message: e.message,
        triggered: e.triggered,
        channel: e.channel,
        label: e.label,
        target: e.target,
        drawingId: e.drawingId,
        percent: e.percent,
        bars: e.bars
    }
}
var Ka = 8e3,
    qa = 10,
    Ja = 50,
    Ya = .001;

function Xa(e) {
    return {
        price: null,
        fedTime: null,
        fedFraction: 1,
        animate: !1,
        step: null,
        until: null,
        windowTime: null,
        steps: null,
        stepsSymbol: e,
        symbol: e,
        held: null
    }
}

function Za(e, t) {
    let n = e[t + 1];
    return n ? n.time - e[t].time : no(e)
}

function Qa(e, t, n) {
    let r = e.fedTime;
    if (r === null || !t || t.length === 0 || n.length === 0) return;
    let i = Za(t, Z(t, r)),
        a = r + (Number.isFinite(i) ? e.fedFraction * i : 0),
        o = Z(n, a),
        s = n[o].time;
    if (s > a) return;
    let c = Za(n, o);
    if (a === s && o > 0) {
        e.fedTime = n[o - 1].time, e.fedFraction = 1;
        return
    }
    e.fedTime = s, e.fedFraction = Number.isFinite(c) && c > 0 ? Math.min(1, (a - s) / c) : 0
}

function $a(e, t) {
    let n = xa(e, t),
        r = e.length - 1;
    return n > r && r >= 0 && e[r].time + no(e) <= t ? r : Math.max(-1, n - 2)
}

function eo(e) {
    let t = 1 / 0;
    for (let n = Math.max(1, e.length - 10); n < e.length; n++) t = Math.min(t, e[n].time - e[n - 1].time);
    return t
}

function to(e, t) {
    if (!(eo(e) < eo(t))) return !1;
    let n = Math.max(0, e.length - Ja);
    for (let r = n; r < e.length; r++) {
        let n = t[Z(t, e[r].time)],
            i = (n.high - n.low) * Ya + 2 ** -52;
        if (e[r].close > n.high + i || e[r].close < n.low - i) return !1
    }
    return !0
}

function no(e) {
    let t = 0;
    for (let n = Math.max(1, e.length - 10); n < e.length; n++) t = Math.max(t, e[n].time - e[n - 1].time);
    return t > 0 ? t : 1 / 0
}

function ro(e, t) {
    if (t.length === 0) return null;
    let n = t[t.length - 1].time + no(t),
        r = e.filter(e => vr(e) && e.time >= t[0].time && e.time < n).sort((e, t) => e.time - t.time),
        i = [];
    for (let e of r)(i.length === 0 || i[i.length - 1].time !== e.time) && i.push(e);
    if (i.length === 0) return null;
    let a = t.findIndex(e => e.time >= i[0].time);
    if (a < 0) return null;
    let o = t.slice(0, a),
        s = i.filter(e => e.time >= t[a].time);
    return [...o, ...s]
}

function Z(e, t) {
    let n = 0,
        r = e.length - 1;
    for (; n < r;) {
        let i = n + r + 1 >> 1;
        e[i].time <= t ? n = i : r = i - 1
    }
    return n
}

function io(e, t, n) {
    let r = Math.max(0, Math.min(Math.floor(Number.isFinite(n) ? n : 0), t.length - 1)),
        i = r + 1 < t.length ? t[r + 1].time : 1 / 0,
        a = -1;
    for (let t = 0; t < e.length && e[t].time < i; t++) a = t;
    return Math.max(0, a)
}

function ao(e, t, n) {
    let r = n;
    for (; r > 0 && t[r - 1].time >= e.time;) r--;
    let i = {
        ...t[r],
        time: e.time
    };
    for (let e = r + 1; e <= n; e++) i = uo(i, t[e]);
    return i
}

function oo(e, t, n, r) {
    let i = e[n + 1],
        a = t[r + 1];
    return i !== void 0 && a !== void 0 && i.time >= a.time
}

function so(e, t) {
    let n = new Map;
    for (let r of e) {
        let e = t[Z(t, r.time)].time,
            i = n.get(e);
        i ? i.push(r) : n.set(e, [r])
    }
    return n
}

function co() {
    return typeof matchMedia == `function` && matchMedia(`(prefers-reduced-motion: reduce)`).matches
}

function lo(e) {
    return {
        inset: e.legendInset,
        top: e.legendTop,
        lineGap: e.legendLineGap
    }
}

function uo(e, t) {
    let n = {
        time: e.time,
        open: e.open,
        high: Math.max(e.high, t.high),
        low: Math.min(e.low, t.low),
        close: t.close,
        volume: (e.volume ?? 0) + (t.volume ?? 0)
    };
    return e.buyVolume !== void 0 && t.buyVolume !== void 0 && (n.buyVolume = e.buyVolume + t.buyVolume), n
}
var fo = [`time`, `timestamp`, `date`, `datetime`, `t`],
    po = [`open`, `o`],
    mo = [`high`, `h`],
    ho = [`low`, `l`],
    go = [`close`, `c`],
    _o = [`volume`, `vol`, `v`],
    vo = [`buyvolume`, `buy volume`, `buy_volume`, `taker_buy_volume`, `taker buy base asset volume`, `bv`];

function yo(e) {
    let t = e.trim();
    return t ? t[0] === `[` || t[0] === `{` ? bo(t) : xo(t) : {
        data: [],
        rowCount: 0,
        skipped: 0
    }
}

function bo(e) {
    let t;
    try {
        t = JSON.parse(e)
    } catch (e) {
        throw Error(`Invalid JSON: ${e.message}`)
    }
    if (!Array.isArray(t)) throw Error(`Expected a JSON array of OHLCV rows`);
    let n = [],
        r = 0;
    for (let e of t) {
        let t = Array.isArray(e) ? Do(e) : Eo(e);
        t ? n.push(t) : r++
    }
    return ko(n, t.length, r)
}

function xo(e) {
    let t = e.split(/\r?\n/).filter(e => e.trim().length > 0);
    if (t.length === 0) return {
        data: [],
        rowCount: 0,
        skipped: 0
    };
    let n = So(t[0]),
        r = Co(t[0], n).map(e => e.trim().toLowerCase()),
        i = r.some(e => isNaN(Number(e)) && e.length > 0),
        a = i ? To(r) : {
            time: 0,
            open: 1,
            high: 2,
            low: 3,
            close: 4,
            volume: 5,
            buyVolume: -1
        };
    if (a.time < 0 || a.open < 0 || a.high < 0 || a.low < 0 || a.close < 0) throw Error(`CSV is missing required column(s): time, open, high, low, close`);
    let o = [],
        s = 0;
    for (let e = +!!i; e < t.length; e++) {
        let r = Co(t[e], n),
            i = Oo(r[a.time]),
            c = Q(r[a.open]),
            l = Q(r[a.high]),
            u = Q(r[a.low]),
            d = Q(r[a.close]),
            f = a.volume >= 0 ? Number(r[a.volume]) : 0;
        if (i === null || ![c, l, u, d].every(Number.isFinite)) {
            s++;
            continue
        }
        let p = {
            time: i,
            open: c,
            high: l,
            low: u,
            close: d,
            volume: Number.isFinite(f) ? f : 0
        };
        o.push(wo(p, a.buyVolume >= 0 ? r[a.buyVolume] : void 0))
    }
    return ko(o, t.length - +!!i, s)
}

function So(e) {
    let t = {
        ",": 0,
        ";": 0,
        "	": 0,
        "|": 0
    };
    for (let n of e) n in t && t[n]++;
    let n = `,`,
        r = 0;
    for (let [e, i] of Object.entries(t)) i > r && (n = e, r = i);
    return n
}

function Co(e, t) {
    let n = [],
        r = ``,
        i = !1;
    for (let a = 0; a < e.length; a++) {
        let o = e[a];
        o === `"` ? i && e[a + 1] === `"` ? (r += `"`, a++) : i = !i : o === t && !i ? (n.push(r), r = ``) : r += o
    }
    return n.push(r), n
}

function wo(e, t) {
    if (t == null || String(t).trim() === ``) return e;
    let n = a({
        volume: e.volume,
        buyVolume: Number(t)
    });
    return n === null ? e : {
        ...e,
        buyVolume: n
    }
}

function To(e) {
    let t = t => e.findIndex(e => t.includes(e));
    return {
        time: t(fo),
        open: t(po),
        high: t(mo),
        low: t(ho),
        close: t(go),
        volume: t(_o),
        buyVolume: t(vo)
    }
}

function Eo(e) {
    let t = t => {
            for (let n of t) {
                if (e[n] !== void 0) return e[n];
                let t = n.toUpperCase();
                if (e[t] !== void 0) return e[t]
            }
        },
        n = Oo(String(t(fo) ?? ``)),
        r = Number(t(po)),
        i = Number(t(mo)),
        a = Number(t(ho)),
        o = Number(t(go)),
        s = Number(t(_o) ?? 0);
    return n === null || ![r, i, a, o].every(Number.isFinite) ? null : wo({
        time: n,
        open: r,
        high: i,
        low: a,
        close: o,
        volume: Number.isFinite(s) ? s : 0
    }, e.buyVolume ?? t(vo))
}

function Do(e) {
    if (e.length < 5) return null;
    let t = Oo(String(e[0])),
        n = Number(e[1]),
        r = Number(e[2]),
        i = Number(e[3]),
        a = Number(e[4]),
        o = e.length >= 6 ? Number(e[5]) : 0;
    return t === null || ![n, r, i, a].every(Number.isFinite) ? null : {
        time: t,
        open: n,
        high: r,
        low: i,
        close: a,
        volume: Number.isFinite(o) ? o : 0
    }
}

function Q(e) {
    return e === void 0 || e.trim() === `` ? NaN : Number(e)
}

function Oo(e) {
    let t = e.trim();
    if (!t) return null;
    let n = Number(t);
    if (Number.isFinite(n) && n > 0) return T(n);
    let r = Date.parse(t);
    return Number.isFinite(r) ? r : null
}

function ko(e, t, n) {
    e.sort((e, t) => e.time - t.time);
    let r = [];
    for (let t of e) r.length > 0 && r[r.length - 1].time === t.time ? r[r.length - 1] = t : r.push(t);
    return {
        data: r,
        rowCount: t,
        skipped: n
    }
}
var Ao = class {
    host;
    overlay = null;
    callbacks;
    bound;
    depth = 0;
    constructor(e, t) {
        this.host = e, this.callbacks = t, this.bound = {
            dragenter: e => this.onDragEnter(e),
            dragover: e => this.onDragOver(e),
            dragleave: e => this.onDragLeave(e),
            drop: e => this.onDrop(e)
        }
    }
    attach() {
        this.host.addEventListener(`dragenter`, this.bound.dragenter), this.host.addEventListener(`dragover`, this.bound.dragover), this.host.addEventListener(`dragleave`, this.bound.dragleave), this.host.addEventListener(`drop`, this.bound.drop)
    }
    detach() {
        this.host.removeEventListener(`dragenter`, this.bound.dragenter), this.host.removeEventListener(`dragover`, this.bound.dragover), this.host.removeEventListener(`dragleave`, this.bound.dragleave), this.host.removeEventListener(`drop`, this.bound.drop), this.hideOverlay()
    }
    onDragEnter(e) {
        $(e) && (e.preventDefault(), this.depth++, this.showOverlay())
    }
    onDragOver(e) {
        $(e) && (e.preventDefault(), e.dataTransfer && (e.dataTransfer.dropEffect = `copy`))
    }
    onDragLeave(e) {
        $(e) && (this.depth = Math.max(0, this.depth - 1), this.depth === 0 && this.hideOverlay())
    }
    async onDrop(e) {
        e.preventDefault(), this.depth = 0, this.hideOverlay();
        let t = e.dataTransfer?.files?.[0];
        if (t) try {
            let e = yo(await t.text());
            if (e.data.length === 0) throw Error(`No valid OHLCV rows found in "${t.name}"`);
            this.callbacks.onData(e.data, e, t)
        } catch (e) {
            this.callbacks.onError?.(e, t)
        }
    }
    showOverlay() {
        this.overlay || (this.overlay = document.createElement(`div`), Object.assign(this.overlay.style, {
            position: `absolute`,
            inset: `8px`,
            zIndex: `90`,
            pointerEvents: `none`,
            borderRadius: `10px`,
            border: `2px dashed var(--tcw-accent, #f2a93b)`,
            background: `rgba(79, 136, 255, 0.06)`,
            display: `flex`,
            alignItems: `center`,
            justifyContent: `center`,
            color: `var(--tcw-accent, #f2a93b)`,
            fontSize: `14px`,
            fontWeight: `600`,
            letterSpacing: `-0.005em`,
            fontFamily: `inherit`,
            backdropFilter: `blur(2px)`
        }), this.overlay.textContent = `Drop CSV or JSON to load chart data`, getComputedStyle(this.host).position === `static` && (this.host.style.position = `relative`), this.host.appendChild(this.overlay))
    }
    hideOverlay() {
        this.overlay?.remove(), this.overlay = null
    }
};

function $(e) {
    return e.dataTransfer?.types?.includes(`Files`) ?? !1
}
var jo = {
        "1x1": {
            cols: 1,
            rows: 1
        },
        "1x2": {
            cols: 2,
            rows: 1
        },
        "2x1": {
            cols: 1,
            rows: 2
        },
        "1x3": {
            cols: 3,
            rows: 1
        },
        "3x1": {
            cols: 1,
            rows: 3
        },
        "1+2": {
            cols: 2,
            rows: 2,
            areas: [
                [0, 0, 1, 2],
                [1, 0, 1, 1],
                [1, 1, 1, 1]
            ]
        },
        "2+1": {
            cols: 2,
            rows: 2,
            areas: [
                [0, 0, 1, 1],
                [0, 1, 1, 1],
                [1, 0, 1, 2]
            ]
        },
        "1/2": {
            cols: 2,
            rows: 2,
            areas: [
                [0, 0, 2, 1],
                [0, 1, 1, 1],
                [1, 1, 1, 1]
            ]
        },
        "2/1": {
            cols: 2,
            rows: 2,
            areas: [
                [0, 0, 1, 1],
                [1, 0, 1, 1],
                [0, 1, 2, 1]
            ]
        },
        "2x2": {
            cols: 2,
            rows: 2
        },
        "1x4": {
            cols: 4,
            rows: 1
        },
        "4x1": {
            cols: 1,
            rows: 4
        },
        "1+3": {
            cols: 2,
            rows: 3,
            areas: [
                [0, 0, 1, 3],
                [1, 0, 1, 1],
                [1, 1, 1, 1],
                [1, 2, 1, 1]
            ]
        },
        "1/3": {
            cols: 3,
            rows: 2,
            areas: [
                [0, 0, 3, 1],
                [0, 1, 1, 1],
                [1, 1, 1, 1],
                [2, 1, 1, 1]
            ]
        },
        "2x3": {
            cols: 3,
            rows: 2
        },
        "3x2": {
            cols: 2,
            rows: 3
        },
        "2x4": {
            cols: 4,
            rows: 2
        },
        "3x3": {
            cols: 3,
            rows: 3
        }
    },
    Mo = Object.keys(jo);

function No(e) {
    return typeof e == `string` && Object.prototype.hasOwnProperty.call(jo, e)
}

function Po(e) {
    if (e.areas) return e.areas;
    let t = [];
    for (let n = 0; n < e.rows; n++)
        for (let r = 0; r < e.cols; r++) t.push([r, n, 1, 1]);
    return t
}

function Fo(e) {
    return e.areas?.length ?? e.cols * e.rows
}

function Io([e, t, n, r]) {
    return `${t+1} / ${e+1} / span ${r} / span ${n}`
}

function Lo(e, t) {
    e.style.gridArea = t ? Io(t) : ``
}

function Ro(e) {
    if (!e.areas) return null;
    let t = e.areas.find(([, , e, t]) => e * t > 1);
    if (!t) return null;
    let [n, r, i, a] = t;
    return a === e.rows && i < e.cols ? n === 0 ? `left` : `right` : r === 0 ? `top` : `bottom`
}

function zo(e) {
    let t = {
        id: e.id,
        name: e.name,
        updatedAt: e.updatedAt
    };
    return e.symbol !== void 0 && (t.symbol = e.symbol), e.timeframe !== void 0 && (t.timeframe = e.timeframe), e.kind !== void 0 && (t.kind = e.kind), t
}
var Bo = (e, t) => t.updatedAt - e.updatedAt;

function Vo(e) {
    if (typeof e != `object` || !e) return null;
    let t = e;
    return typeof t.id != `string` || !t.id || typeof t.name != `string` || typeof t.updatedAt != `number` || !Number.isFinite(t.updatedAt) ? null : zo({
        id: t.id,
        name: t.name,
        updatedAt: t.updatedAt,
        symbol: typeof t.symbol == `string` ? t.symbol : void 0,
        timeframe: typeof t.timeframe == `string` ? t.timeframe : void 0,
        kind: typeof t.kind == `string` ? t.kind : void 0
    })
}

function Ho(e) {
    let t = Vo(e),
        n = t ? e.content : void 0;
    return t && typeof n == `string` ? {
        ...t,
        content: n
    } : null
}

function Uo(e = []) {
    let t = new Map(e.map(e => [e.id, {
        ...e
    }]));
    return {
        list: () => [...t.values()].map(zo).sort(Bo),
        load: e => {
            let n = t.get(e);
            return n ? {
                ...n
            } : null
        },
        save: e => {
            t.set(e.id, {
                ...e
            })
        },
        remove: e => {
            t.delete(e)
        }
    }
}

function Wo(e = `tcw:layouts:`) {
    let t = `${e}index`,
        n = t => `${e}item:${t}`,
        r = () => {
            let e;
            try {
                e = JSON.parse(localStorage.getItem(t) ?? `[]`)
            } catch {
                return []
            }
            return Array.isArray(e) ? e.map(Vo).filter(e => e !== null) : []
        },
        i = e => localStorage.setItem(t, JSON.stringify(e));
    return {
        list: () => r().sort(Bo),
        load: e => {
            let t = r().find(t => t.id === e),
                i = t ? localStorage.getItem(n(e)) : null;
            return t && i !== null ? {
                ...t,
                content: i
            } : null
        },
        save: e => {
            localStorage.setItem(n(e.id), e.content), i([...r().filter(t => t.id !== e.id), zo(e)])
        },
        remove: e => {
            i(r().filter(t => t.id !== e)), localStorage.removeItem(n(e))
        }
    }
}
var Go = 80;

function Ko(e) {
    return e.replace(/\s+/g, ` `).trim().slice(0, 80).trim() || null
}

function qo() {
    return globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`
}

function Jo(e) {
    let {
        id: t,
        name: n,
        symbol: r,
        timeframe: i,
        updatedAt: a,
        kind: o
    } = e;
    return {
        id: t,
        name: n,
        ...r === void 0 ? {} : {
            symbol: r
        },
        ...i === void 0 ? {} : {
            timeframe: i
        },
        updatedAt: a,
        ...o === void 0 ? {} : {
            kind: o
        }
    }
}
var Yo = class {
    currentLayout = null;
    savedContent = null;
    dirty = !1;
    autoSave;
    debounceMs;
    kind;
    timer = null;
    applying = 0;
    busy = 0;
    changedWhileBusy = !1;
    tail = Promise.resolve();
    destroyed = !1;
    now;
    newId;
    constructor(e, t, n = {}) {
        this.storage = e, this.host = t, this.options = n, this.autoSave = n.autoSave ?? !0, this.debounceMs = n.debounceMs ?? 1500, this.kind = n.kind ?? `chart`, this.now = n.now ?? Date.now, this.newId = n.newId ?? qo
    }
    current() {
        return this.currentLayout
    }
    isDirty() {
        return this.dirty
    }
    isAutoSave() {
        return this.autoSave
    }
    setAutoSave(e) {
        this.autoSave !== e && (this.autoSave = e, this.notify(), e && this.dirty && this.changed())
    }
    async list() {
        let e = await this.storage.list();
        return Array.isArray(e) ? e.map(Vo).filter(e => e !== null && (e.kind ?? `chart`) === this.kind).sort((e, t) => t.updatedAt - e.updatedAt) : []
    }
    save() {
        return this.queue(() => {
            let e = this.currentLayout;
            return e ? this.write(e.id, e.name) : null
        })
    }
    saveAs(e) {
        let t = Ko(e);
        return t ? this.queue(() => this.write(this.newId(), t)) : Promise.reject(Error(`A layout needs a name`))
    }
    open(e) {
        return this.queue(async () => {
            let t = Ho(await this.storage.load(e));
            if (!t || t.id !== e || (t.kind ?? `chart`) !== this.kind || this.destroyed) return !1;
            this.cancelTimer(), this.applying++;
            try {
                await this.host.apply(t)
            } catch (e) {
                throw this.forget(), e
            } finally {
                this.applying--
            }
            return this.cancelTimer(), this.currentLayout = Jo(t), this.savedContent = this.host.capture().content, this.dirty = !1, this.notify(), !0
        })
    }
    rename(e, t) {
        let n = Ko(t);
        return n ? this.queue(async () => {
            let t = Ho(await this.storage.load(e));
            !t || t.id !== e || (await this.storage.save({
                ...t,
                name: n
            }), this.currentLayout?.id === e && (this.currentLayout = {
                ...this.currentLayout,
                name: n
            }), this.notify())
        }) : Promise.reject(Error(`A layout needs a name`))
    }
    remove(e) {
        return this.queue(async () => {
            await this.storage.remove(e), this.currentLayout?.id === e && this.forget()
        })
    }
    changed() {
        if (!(this.destroyed || this.applying > 0)) {
            if (!this.currentLayout) {
                this.busy > 0 && (this.changedWhileBusy = !0);
                return
            }
            this.cancelTimer(), this.timer = setTimeout(() => {
                this.timer = null, this.queue(() => this.settle())
            }, this.debounceMs)
        }
    }
    destroy() {
        if (this.destroyed) return;
        let e = this.timer !== null;
        this.cancelTimer();
        let t = this.currentLayout;
        if (e && t && this.autoSave) {
            let e = null;
            try {
                e = this.host.capture()
            } catch (e) {
                this.options.onError?.(e)
            }
            if (e && e.content !== this.savedContent) {
                let n = e;
                this.queue(() => this.write(t.id, t.name, n)).catch(e => this.options.onError?.(e))
            }
        }
        this.destroyed = !0
    }
    async settle() {
        let e = this.currentLayout;
        if (this.destroyed || !e) return;
        let t;
        try {
            t = this.host.capture()
        } catch (e) {
            this.options.onError?.(e);
            return
        }
        let n = t.content !== this.savedContent;
        if (n && this.autoSave) {
            try {
                await this.write(e.id, e.name, t)
            } catch (e) {
                this.dirty = !0, this.notify(), this.options.onError?.(e)
            }
            return
        }
        n !== this.dirty && (this.dirty = n, this.notify())
    }
    async write(e, t, n = this.host.capture()) {
        this.cancelTimer();
        let r = {
            id: e,
            name: t,
            ...n.symbol === void 0 ? {} : {
                symbol: n.symbol
            },
            ...n.timeframe === void 0 ? {} : {
                timeframe: n.timeframe
            },
            updatedAt: this.now(),
            kind: this.kind,
            content: n.content
        };
        await this.storage.save(r);
        let i = Jo(r);
        return this.currentLayout = i, this.savedContent = n.content, this.dirty = !1, this.notify(), i
    }
    forget() {
        this.cancelTimer(), this.currentLayout = null, this.savedContent = null, this.dirty = !1, this.notify()
    }
    queue(e) {
        this.busy++;
        let t = this.tail.then(e).finally(() => {
            this.busy--, this.busy === 0 && this.changedWhileBusy && (this.changedWhileBusy = !1, this.changed())
        });
        return this.tail = t.catch(() => void 0), t
    }
    cancelTimer() {
        this.timer &&= (clearTimeout(this.timer), null)
    }
    notify() {
        this.destroyed || this.options.onChange?.()
    }
};
export {
    Fo as A, wr as B, I as C, Po as D, Pi as E, ii as F, Yo as G, sr as H, qr as I, yr as J, ei as K, Go as L, Bi as M, da as N, Mo as O, pi as P, Ao as Q, li as R, Uo as S, vi as T, Ri as U, $r as V, Ro as W, gr as X, fa as Y, Ai as Z, Li as _, jo as a, q as b, Sr as c, U as d, Ii as f, zi as g, No as h, R as i, Vi as j, Fi as k, Ea as l, dr as m, Wa as n, gi as o, zr as p, di as q, Wo as r, K as s, Ko as t, Ar as u, Lo as v, ki as w, yo as x, Ci as y, Zr as z
};