var e = function(e) {
        return e[e.Background = 0] = `Background`, e[e.Main = 1] = `Main`, e[e.Panel = 2] = `Panel`, e[e.Overlay = 3] = `Overlay`, e[e.UI = 4] = `UI`, e[e.Hover = 5] = `Hover`, e
    }({}),
    t = {
        "background.color": `color`,
        "panes.background": `color`,
        "panes.separatorColor": `color`,
        "panes.titleColor": `color`,
        "grid.horizontal.visible": `boolean`,
        "grid.horizontal.color": `color`,
        "grid.horizontal.style": `lineStyle`,
        "grid.horizontal.width": `width`,
        "grid.vertical.visible": `boolean`,
        "grid.vertical.color": `color`,
        "grid.vertical.style": `lineStyle`,
        "grid.vertical.width": `width`,
        "grid.vertical.periodsOnly": `boolean`,
        "crosshair.horizontal.visible": `boolean`,
        "crosshair.horizontal.color": `color`,
        "crosshair.horizontal.style": `lineStyle`,
        "crosshair.horizontal.width": `width`,
        "crosshair.vertical.visible": `boolean`,
        "crosshair.vertical.color": `color`,
        "crosshair.vertical.style": `lineStyle`,
        "crosshair.vertical.width": `width`,
        "crosshair.labelBackground": `color`,
        "crosshair.labelTextColor": `color`,
        "crosshair.labelChange": `boolean`,
        "axis.price.lineColor": `color`,
        "axis.price.textColor": `color`,
        "axis.price.valueTagsOutlined": `boolean`,
        "axis.time.lineColor": `color`,
        "axis.time.textColor": `color`,
        "legend.textColor": `color`,
        "legend.labelColor": `color`,
        "legend.upColor": `color`,
        "legend.downColor": `color`,
        "watermark.color": `color`,
        "lastPrice.visible": `boolean`,
        "lastPrice.upColor": `color`,
        "lastPrice.downColor": `color`,
        "lastPrice.style": `lineStyle`,
        "lastPrice.width": `width`,
        "lastPrice.labelBackground": `color`,
        "lastPrice.labelTextColor": `color`,
        "lastPrice.limitColors": `boolean`,
        "volume.upColor": `color`,
        "volume.downColor": `color`,
        "sessionBreaks.color": `color`,
        "sessionBreaks.style": `lineStyle`,
        "sessionBreaks.width": `width`,
        "highLow.color": `color`,
        "trading.buyColor": `color`,
        "trading.sellColor": `color`,
        "trading.profitColor": `color`,
        "trading.lossColor": `color`,
        "trading.entryColor": `color`,
        "markers.longColor": `color`,
        "markers.shortColor": `color`,
        "markers.neutralColor": `color`,
        "tradeZones.profitColor": `color`,
        "tradeZones.lossColor": `color`,
        "tradeZones.activeColor": `color`,
        "drawings.handleColor": `color`,
        "series.candlestick.upColor": `color`,
        "series.candlestick.downColor": `color`,
        "series.candlestick.wickUpColor": `color`,
        "series.candlestick.wickDownColor": `color`,
        "series.heikinAshi.upColor": `color`,
        "series.heikinAshi.downColor": `color`,
        "series.heikinAshi.wickUpColor": `color`,
        "series.heikinAshi.wickDownColor": `color`,
        "series.smoothedHeikinAshi.upColor": `color`,
        "series.smoothedHeikinAshi.downColor": `color`,
        "series.smoothedHeikinAshi.wickUpColor": `color`,
        "series.smoothedHeikinAshi.wickDownColor": `color`,
        "series.hollowCandle.upColor": `color`,
        "series.hollowCandle.downColor": `color`,
        "series.volumeCandles.upColor": `color`,
        "series.volumeCandles.downColor": `color`,
        "series.volumeCandles.wickUpColor": `color`,
        "series.volumeCandles.wickDownColor": `color`,
        "series.equivolume.upColor": `color`,
        "series.equivolume.downColor": `color`,
        "series.equivolume.wickUpColor": `color`,
        "series.equivolume.wickDownColor": `color`,
        "series.footprint.upColor": `color`,
        "series.footprint.downColor": `color`,
        "series.footprint.wickUpColor": `color`,
        "series.footprint.wickDownColor": `color`,
        "series.bar.upColor": `color`,
        "series.bar.downColor": `color`,
        "series.hiLo.upColor": `color`,
        "series.hiLo.downColor": `color`,
        "series.hlcBars.upColor": `color`,
        "series.hlcBars.downColor": `color`,
        "series.columns.upColor": `color`,
        "series.columns.downColor": `color`,
        "series.renko.upColor": `color`,
        "series.renko.downColor": `color`,
        "series.lineBreak.upColor": `color`,
        "series.lineBreak.downColor": `color`,
        "series.rangeBars.upColor": `color`,
        "series.rangeBars.downColor": `color`,
        "series.kagi.upColor": `color`,
        "series.kagi.downColor": `color`,
        "series.pointAndFigure.upColor": `color`,
        "series.pointAndFigure.downColor": `color`,
        "series.baseline.upColor": `color`,
        "series.baseline.downColor": `color`,
        "series.baseline.lineWidth": `width`,
        "series.line.color": `color`,
        "series.line.lineWidth": `width`,
        "series.stepLine.color": `color`,
        "series.stepLine.lineWidth": `width`,
        "series.lineWithMarkers.color": `color`,
        "series.lineWithMarkers.lineWidth": `width`,
        "series.spline.color": `color`,
        "series.spline.lineWidth": `width`,
        "series.dots.color": `color`,
        "series.area.lineColor": `color`,
        "series.area.lineWidth": `width`,
        "series.area.topColor": `color`,
        "series.area.bottomColor": `color`,
        "series.stepArea.lineColor": `color`,
        "series.stepArea.lineWidth": `width`,
        "series.stepArea.topColor": `color`,
        "series.stepArea.bottomColor": `color`,
        "series.hlcArea.lineColor": `color`,
        "series.hlcArea.lineWidth": `width`,
        "series.hlcArea.topColor": `color`,
        "series.hlcArea.bottomColor": `color`
    },
    n = `rgba(76, 141, 255, 0.1)`;

function r(e) {
    let t = e.fillColor;
    return t && t.replace(/\s+/g, ``) !== i ? t : void 0
}
var i = n.replace(/\s+/g, ``),
    a = {
        color: `#4c8dff`,
        lineWidth: 1,
        lineStyle: `solid`,
        fillColor: n,
        fillOpacity: .12
    },
    o = {
        enabled: !0,
        orderColors: {
            buy: `#1fa874`,
            sell: `#e8505b`
        },
        positionColors: {
            profit: `#1fa874`,
            loss: `#e8505b`,
            entry: `#4c8dff`
        },
        depthOverlay: {
            enabled: !1,
            bidColor: `rgba(31, 168, 116,0.15)`,
            askColor: `rgba(232, 80, 91,0.15)`,
            maxWidth: 100
        },
        contextMenu: {
            enabled: !0
        },
        lineButtons: {
            cancel: !0,
            close: !0,
            reverse: !0,
            removeStops: !0,
            trailStop: !0,
            addStops: !0
        },
        fillMarks: !0,
        dragThreshold: 3
    },
    s = {
        longColor: `#1fa874`,
        shortColor: `#e8505b`,
        neutralColor: `#9E9E9E`,
        arrowSize: 12,
        showLabel: !0,
        showConfidence: !0
    },
    c = {
        profitColor: `#1fa874`,
        lossColor: `#e8505b`,
        activeColor: `#4c8dff`,
        fillOpacity: .12,
        borderWidth: 1,
        showLabel: !0,
        showPnl: !0
    },
    l = {
        enabled: !0,
        maxRetries: 1 / 0,
        baseDelay: 1e3,
        maxDelay: 3e4,
        backoffMultiplier: 2
    },
    u = {
        historyLimit: 500,
        autoScroll: !0,
        showCurrentPriceLine: !0,
        aggregateTicks: !1
    };

function d(e) {
    let t = e.lastIndexOf(`:`);
    return t <= 0 || t === e.length - 1 ? e : e.slice(t + 1)
}

function f(e, t) {
    let n = e.toUpperCase(),
        r = t.toUpperCase();
    if (n === r) return !0;
    let i = d(n);
    return i === n != (d(r) === r) && i === d(r)
}

function ee(e, t) {
    if (!e) return 0;
    if (e === t) return 1e3;
    if (e.startsWith(t)) return 600 - Math.min(100, e.length - t.length);
    let n = e.indexOf(t);
    return n >= 0 ? 300 - Math.min(100, n) : 0
}

function te(e, t, n = 50, r) {
    let i = t.trim().toUpperCase();
    if (!i) return e.slice(0, n);
    let a = [];
    for (let t of e) {
        let e = Math.max(ee(t.symbol.toUpperCase(), i), ee((t.description ?? ``).toUpperCase(), i) * .8);
        e > 0 && a.push({
            info: t,
            score: e + (r?.(t) ?? 0)
        })
    }
    return a.sort((e, t) => t.score - e.score || e.info.symbol.localeCompare(t.info.symbol)), a.slice(0, n).map(e => e.info)
}

function ne(e) {
    let t = typeof e == `number` ? e : Number(e);
    if (!Number.isFinite(t) || t <= 0) return 0;
    for (let e = 0; e <= 12; e++) {
        let n = t * 10 ** e;
        if (Math.abs(n - Math.round(n)) < 1e-9 * Math.max(1, n)) return e
    }
    return 12
}

function re(e) {
    return e?.timeZone
}
var ie = 1440;

function p(e) {
    let t = /^(\d{1,2}):(\d{2})$/.exec(e.trim());
    if (!t) return null;
    let n = Number(t[1]),
        r = Number(t[2]);
    return n === 24 && r === 0 ? 1440 : n < 24 && r < 60 ? n * 60 + r : null
}

function ae(e) {
    let t = (e ?? []).flatMap(e => {
            let t = p(e.start),
                n = p(e.end);
            return t === null || n === null ? [] : [{
                start: t,
                end: n
            }]
        }),
        n = t.find(({
            start: e,
            end: t
        }) => e > 0 && t <= e);
    if (n) return n.start;
    let r = t.find(({
        start: e,
        end: t
    }) => e > 0 && t === ie);
    return r && t.some(({
        start: e
    }) => e === 0) ? r.start : null
}
var oe = [`change`, `changePercent`, `open`, `high`, `low`, `prevClose`, `volume`, `bid`, `ask`, `time`];

function se(e) {
    if (!e || typeof e != `object`) return null;
    let t = e,
        n = typeof t.symbol == `string` ? t.symbol.trim() : ``;
    if (!n || n.length > 160 || !ce(t.last)) return null;
    let r = {
        symbol: n,
        last: t.last
    };
    for (let e of oe) {
        let n = t[e];
        ce(n) && (r[e] = n)
    }
    let i = r.prevClose ?? r.open;
    if (r.change === void 0 && i !== void 0 && (r.change = r.last - i), r.changePercent === void 0 && r.change !== void 0) {
        let e = r.last - r.change;
        e !== 0 && (r.changePercent = r.change / e * 100)
    }
    return r
}

function ce(e) {
    return typeof e == `number` && Number.isFinite(e)
}
var le = 300,
    ue = 1e3,
    m = (e, t) => {
        if (typeof e != `string`) return;
        let n = e.trim();
        return n ? n.slice(0, t) : void 0
    },
    de = e => {
        if (typeof e == `string`) try {
            let t = new URL(e);
            return t.protocol === `https:` || t.protocol === `http:` ? t.href : void 0
        } catch {
            return
        }
    };

function fe(e, t = 20) {
    if (!Array.isArray(e)) return [];
    let n = [];
    for (let t of e) {
        if (!t || typeof t != `object`) continue;
        let e = t,
            r = m(e.title, le);
        if (!r || typeof e.time != `number` || !Number.isFinite(e.time)) continue;
        let i = {
                title: r,
                time: e.time
            },
            a = de(e.url);
        a && (i.url = a);
        let o = m(e.source, le);
        o && (i.source = o);
        let s = m(e.summary, ue);
        s && (i.summary = s);
        let c = m(e.id, le);
        c && (i.id = c), n.push(i)
    }
    return n.sort((e, t) => t.time - e.time).slice(0, Math.max(0, t))
}
var pe = [`news`, `earnings`, `dividend`, `split`, `event`],
    me = 300,
    he = 1e3,
    ge = 2,
    _e = 64,
    ve = 2e3,
    h = (e, t) => {
        if (typeof e != `string`) return;
        let n = e.trim();
        return n ? n.slice(0, t) : void 0
    },
    ye = e => {
        if (typeof e == `string`) try {
            let t = new URL(e);
            return t.protocol === `https:` || t.protocol === `http:` ? t.href : void 0
        } catch {
            return
        }
    };

function be(e, t = ve) {
    if (!Array.isArray(e)) return [];
    let n = [],
        r = new Set;
    return e.forEach((e, i) => {
        if (n.length >= t || !e || typeof e != `object`) return;
        let a = e,
            o = h(a.title, me);
        if (!o || typeof a.time != `number` || !Number.isFinite(a.time)) return;
        let s = h(a.id, me),
            c = s !== void 0 && !r.has(s) ? s : `mark-${i}`;
        for (; r.has(c);) c = `${c}'`;
        r.add(c);
        let l = {
            id: c,
            time: a.time,
            title: o
        };
        typeof a.kind == `string` && pe.includes(a.kind) && (l.kind = a.kind);
        let u = h(a.label, me);
        u && (l.label = [...u].slice(0, ge).join(``));
        let d = h(a.text, he);
        d && (l.text = d);
        let f = ye(a.url);
        f && (l.url = f);
        let ee = h(a.color, _e);
        ee && (l.color = ee), n.push(l)
    }), n.sort((e, t) => e.time - t.time)
}

function xe(e, t, n) {
    return Math.max(t, Math.min(n, e))
}

function Se(e, t) {
    let n = Math.floor(Math.log10(e)),
        r = e / 10 ** n,
        i;
    return i = t ? r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10 : r <= 1 ? 1 : r <= 2 ? 2 : r <= 5 ? 5 : 10, i * 10 ** n
}

function Ce(e, t, n) {
    return Se(Se(t - e, !1) / (n - 1), !0)
}
var we = 1e11;

function Te(e) {
    let t = e.length > 0 ? e[e.length - 1].time : NaN;
    return Number.isFinite(t) ? Math.abs(t) >= 1e11 ? 1 : 1e3 : 1
}

function Ee(e, t) {
    return t === void 0 ? Math.abs(e) >= 1e11 ? e : e * 1e3 : e * t
}

function De(e) {
    let t = {
            time: Ee(e.time ?? e.t ?? 0),
            open: e.open ?? e.o ?? 0,
            high: e.high ?? e.h ?? 0,
            low: e.low ?? e.l ?? 0,
            close: e.close ?? e.c ?? 0,
            volume: e.volume ?? e.v ?? 0
        },
        n = Oe({
            volume: t.volume,
            buyVolume: e.buyVolume ?? e.bv
        });
    return n !== null && (t.buyVolume = n), t
}

function Oe(e) {
    let t = e.buyVolume;
    return typeof t != `number` || !Number.isFinite(t) || t < 0 ? null : t <= e.volume * (1 + ke) ? Math.min(t, e.volume) : null
}
var ke = 1e-9;

function Ae(e) {
    let t = Oe(e);
    return t === null ? null : 2 * t - e.volume
}

function je(e, t, n = !1) {
    let r = t.volume ?? 0;
    if (!(r > 0)) return n ? 0 : e;
    if (!(t.side === void 0 || !n && e === void 0)) return (n ? 0 : e) + (t.side === `buy` ? r : 0)
}

function Me(e, t, n, r = !1) {
    let i = r && e > 0 && t > 0 ? Math.log(t / e) : NaN;
    if (Number.isFinite(i)) {
        let r = i || Math.log(1 + 2 * n),
            a = Math.exp(r * n);
        return {
            min: e / a,
            max: t * a
        }
    }
    let a = t - e || 1;
    return {
        min: e - a * n,
        max: t + a * n
    }
}

function Ne(e, t, n, r = !1) {
    let i = Math.max(1 - n.top - n.bottom, 2 ** -52),
        a = r && e > 0 && t > 0 ? Math.log(t / e) : NaN;
    if (Number.isFinite(a)) {
        let r = (a || Math.log(1.01)) / i;
        return {
            min: e / Math.exp(r * n.bottom),
            max: t * Math.exp(r * n.top)
        }
    }
    let o = (t - e || 1) / i;
    return {
        min: e - o * n.bottom,
        max: t + o * n.top
    }
}

function Pe(e, t, n, r = .05, i = !1) {
    if (e.length === 0) return {
        min: 0,
        max: 1
    };
    let a = Math.max(0, t),
        o = Math.min(e.length - 1, n),
        s = 1 / 0,
        c = -1 / 0;
    for (let t = a; t <= o; t++) e[t].low < s && (s = e[t].low), e[t].high > c && (c = e[t].high);
    return s === 1 / 0 ? {
        min: 0,
        max: 1
    } : Me(s, c, r, i)
}

function Fe(e, t) {
    let {
        buyVolume: n,
        ...r
    } = e, i = {
        ...r,
        high: Math.max(e.high, t.price),
        low: Math.min(e.low, t.price),
        close: t.price,
        volume: e.volume + (t.volume ?? 0)
    }, a = je(n, t, n === void 0 && !(e.volume > 0));
    return a !== void 0 && (i.buyVolume = a), i
}

function Ie(e, t = 1) {
    let n = e.slice(1);
    return (n.length === 3 || n.length === 4) && (n = [...n.slice(0, 3)].map(e => e + e).join(``)), `rgba(${parseInt(n.slice(0,2),16)}, ${parseInt(n.slice(2,4),16)}, ${parseInt(n.slice(4,6),16)}, ${t})`
}

function g(e, t) {
    let n = e.trim();
    if (/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(n)) return Ie(n, t);
    let r = n.match(/^rgba?\(\s*(\d+(?:\.\d+)?)[\s,]+(\d+(?:\.\d+)?)[\s,]+(\d+(?:\.\d+)?)/i);
    return r ? `rgba(${r[1]}, ${r[2]}, ${r[3]}, ${t})` : e
}
var Le = 3;

function Re(e) {
    let t = e.trim(),
        n = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(t);
    if (n) {
        let e = n[1];
        e.length <= 4 && (e = [...e].map(e => e + e).join(``));
        let t = t => parseInt(e.slice(t, t + 2), 16);
        return {
            r: t(0),
            g: t(2),
            b: t(4),
            a: e.length === 8 ? t(6) / 255 : 1
        }
    }
    let r = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+)(%)?)?\s*\)$/i.exec(t);
    if (!r) return null;
    let i = r[4] === void 0 ? 1 : Number(r[4]) / (r[5] ? 100 : 1);
    return {
        r: Number(r[1]),
        g: Number(r[2]),
        b: Number(r[3]),
        a: Math.min(1, Math.max(0, i))
    }
}

function ze(e, t, n) {
    let r = Re(e),
        i = Re(t);
    if (!r || !i) return n < .5 ? e : t;
    let a = r.a + (i.a - r.a) * n,
        o = (e, t) => a === 0 ? 0 : Math.round((e * r.a + (t * i.a - e * r.a) * n) / a),
        s = `${o(r.r,i.r)},${o(r.g,i.g)},${o(r.b,i.b)}`;
    return a >= 1 ? `rgb(${s})` : `rgba(${s},${Number(a.toFixed(Le))})`
}

function Be(e) {
    let t = Re(e);
    if (!t) return null;
    let n = e => {
        let t = e / 255;
        return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4
    };
    return .2126 * n(t.r) + .7152 * n(t.g) + .0722 * n(t.b)
}

function _(e, t) {
    let n = Be(e),
        r = Be(t);
    return n === null || r === null ? null : (Math.max(n, r) + .05) / (Math.min(n, r) + .05)
}
var Ve = 20;

function He(e, t, n, r) {
    let i = _(e, t);
    if (i === null || i >= r) return e;
    for (let i = 1; i <= Ve; i++) {
        let a = ze(e, n, i / Ve);
        if ((_(a, t) ?? 0) >= r) return a
    }
    return n
}

function Ue(e, t, n) {
    return (_(e, t) ?? 0) >= (_(e, n) ?? 0) ? t : n
}
var v = 6e4,
    We = 1440 * v,
    y = 15 * v,
    Ge = 8192,
    Ke = 7 * We,
    qe = 4096,
    Je = new Set([`UTC`, `Etc/UTC`, `GMT`, `Etc/GMT`, `UCT`, `Etc/UCT`, `Universal`, `Etc/Universal`, `Zulu`, `Etc/Zulu`]),
    Ye = new Map,
    Xe = new Map,
    Ze = new Map;

function Qe(e) {
    let t = Ye.get(e);
    return t || (t = new Intl.DateTimeFormat(`en-US`, {
        timeZone: e,
        hourCycle: `h23`,
        year: `numeric`,
        month: `numeric`,
        day: `numeric`,
        hour: `numeric`,
        minute: `numeric`,
        second: `numeric`
    }), Ye.set(e, t)), t
}

function $e(e) {
    if (!e) return !1;
    try {
        return Qe(e), !0
    } catch {
        return !1
    }
}

function b(e, t) {
    if (!Number.isFinite(t) || Je.has(e)) return 0;
    let n = Ze.get(e);
    n || (n = new Map, Ze.set(e, n));
    let r = Math.floor(t / Ke),
        i = n.get(r);
    return i || (i = et(e, r * Ke), n.size >= qe && n.clear(), n.set(r, i)), t < i.change ? i.before : i.after
}

function et(e, t) {
    let n = tt(e, t),
        r = t + Ke - y,
        i = tt(e, r);
    if (i === n) return {
        before: n,
        change: 1 / 0,
        after: i
    };
    let a = t;
    for (; r - a > y;) {
        let t = a + Math.floor((r - a) / y / 2) * y;
        tt(e, t) === n ? a = t : r = t
    }
    return {
        before: n,
        change: r,
        after: i
    }
}

function tt(e, t) {
    let n = Math.floor(t / y),
        r = `${e}|${n}`,
        i = Xe.get(r);
    if (i !== void 0) return i;
    let a = n * y,
        o = 1970,
        s = 1,
        c = 1,
        l = 0,
        u = 0,
        d = 0;
    for (let t of Qe(e).formatToParts(new Date(a))) {
        let e = Number(t.value);
        switch (t.type) {
            case `year`:
                o = e;
                break;
            case `month`:
                s = e;
                break;
            case `day`:
                c = e;
                break;
            case `hour`:
                l = e % 24;
                break;
            case `minute`:
                u = e;
                break;
            case `second`:
                d = e
        }
    }
    let f = Math.round((Date.UTC(o, s - 1, c, l, u, d) - a) / v);
    return Xe.size >= Ge && Xe.clear(), Xe.set(r, f), f
}

function x(e) {
    return e === 0 || typeof e == `string` && Je.has(e)
}

function S(e, t) {
    return e === null ? -new Date(t).getTimezoneOffset() : typeof e == `number` ? e : b(e, t)
}

function nt(e, t) {
    let n = e - S(t, e - We) * v;
    if (n + S(t, n) * v === e) return n;
    let r = e - S(t, e + We) * v;
    return r + S(t, r) * v === e ? r : n
}
var rt = new Map;

function it(e, t, n) {
    let r = `${e}|${JSON.stringify(t)}|${n===null?`local`:typeof n==`number`?`fixed:${n}`:n}`,
        i = rt.get(r);
    if (i) return i;
    let a = n === null ? void 0 : typeof n == `number` ? `UTC` : n,
        o;
    try {
        o = new Intl.DateTimeFormat(e, {
            ...t,
            timeZone: a
        })
    } catch {
        o = new Intl.DateTimeFormat(`en-US`, {
            ...t,
            timeZone: a
        })
    }
    let s = typeof n == `number` ? n * v : 0;
    return i = e => o.format(new Date(e + s)), rt.set(r, i), i
}
var at = {
        "1s": 1e3,
        "5s": 5e3,
        "15s": 15e3,
        "30s": 3e4,
        "1m": 6e4,
        "3m": 18e4,
        "5m": 3e5,
        "15m": 9e5,
        "30m": 18e5,
        "45m": 27e5,
        "1h": 36e5,
        "2h": 72e5,
        "3h": 108e5,
        "4h": 144e5,
        "6h": 216e5,
        "8h": 288e5,
        "12h": 432e5,
        "1d": 864e5,
        "2d": 1728e5,
        "3d": 2592e5,
        "1w": 6048e5,
        "2w": 12096e5,
        "1M": 2592e6,
        "3M": 7776e6,
        "6M": 15552e6,
        "12M": 31536e6
    },
    C = {
        s: 1e3,
        m: 6e4,
        h: 36e5,
        d: 864e5,
        w: 6048e5,
        M: 2592e6
    },
    ot = /^([1-9]\d*)([smhdwM])$/;

function w(e) {
    let t = ot.exec(e);
    if (!t) return null;
    let n = Number(t[1]);
    return Number.isSafeInteger(n) ? {
        count: n,
        unit: t[2]
    } : null
}
var st = 1e6;

function ct(e) {
    let t = /^([1-9]\d*)T$/.exec(e);
    if (!t) return null;
    let n = Number(t[1]);
    return Number.isSafeInteger(n) && n <= st ? n : null
}

function lt(e) {
    return w(e) !== null
}

function T(e) {
    let t = at[e];
    if (t !== void 0) return t;
    let n = w(e);
    return n ? n.count * C[n.unit] : NaN
}

function ut(e, t) {
    if (t === null) {
        let t = new Date(e);
        return {
            year: t.getFullYear(),
            month: t.getMonth() + 1,
            day: t.getDate(),
            hours: t.getHours(),
            minutes: t.getMinutes()
        }
    }
    let n = new Date(e + S(t, e) * 6e4);
    return {
        year: n.getUTCFullYear(),
        month: n.getUTCMonth() + 1,
        day: n.getUTCDate(),
        hours: n.getUTCHours(),
        minutes: n.getUTCMinutes()
    }
}

function dt(e) {
    return e.hours === 0 && e.minutes === 0
}
var ft = 72e6;

function pt(e) {
    let t = Math.min(e.length, 64);
    if (t < 2) return;
    let n = Te(e),
        r = 1 / 0;
    for (let i = 1; i < t; i++) {
        let t = Math.abs(e[i].time - e[i - 1].time) * n;
        t > 0 && t < r && (r = t)
    }
    return r === 1 / 0 ? void 0 : r >= ft
}

function mt(e, t = Date.now()) {
    let n = S(e, t),
        r = n >= 0 ? `+` : `-`,
        i = Math.abs(n),
        a = Math.floor(i / 60),
        o = i % 60;
    return o === 0 ? `UTC${r}${a}` : `UTC${r}${a}:${String(o).padStart(2,`0`)}`
}
var ht = Date.UTC(1970, 0, 5),
    gt = C.m,
    E = C.d,
    _t = 24,
    vt = {
        count: 1,
        unit: `m`
    },
    yt = 256,
    D = new Map;

function bt(e) {
    let t = D.get(e);
    return t || (t = w(e) ?? vt, D.size >= yt && D.clear(), D.set(e, t)), t
}

function xt({
    unit: e
}) {
    return e === `d` || e === `w` || e === `M`
}

function St(e) {
    return e.unit === `h` ? e.count > 1 && _t % e.count === 0 : xt(e)
}

function Ct(e) {
    return St(bt(e))
}

function wt(e) {
    return xt(bt(e))
}

function Tt(e) {
    return e !== void 0 && !x(e)
}

function Et(e, t, n = 1) {
    let r = bt(t),
        i = typeof n == `number` ? n : n.weekStartsOn ?? 1,
        a = typeof n == `number` ? void 0 : n.timeZone;
    return !Tt(a) || !St(r) || typeof n == `object` && n.dates && e % E === 0 ? Dt(e, r, i) : nt(Dt(e + S(a, e) * gt, r, i), a)
}

function Dt(e, {
    count: t,
    unit: n
}, r) {
    if (n === `s` || n === `m` || n === `h` || n === `d`) {
        let r = t * C[n];
        return Math.floor(e / r) * r
    }
    let i = new Date(e);
    if (n === `w`) {
        let e = (i.getUTCDay() - r + 7) % 7,
            n = Date.UTC(i.getUTCFullYear(), i.getUTCMonth(), i.getUTCDate() - e);
        if (t <= 1) return n;
        let a = Math.floor((n - ht) / (7 * E));
        return ht + Math.floor(a / t) * t * 7 * E
    }
    let a = i.getUTCFullYear() * 12 + i.getUTCMonth(),
        o = Math.floor(a / t) * t;
    return Date.UTC(Math.floor(o / 12), o % 12, 1)
}

function Ot(e, t, n) {
    return e % E === 0 ? 0 : n && Et(e, `1d`, {
        timeZone: n
    }) === e ? n : t
}

function kt(e, t, n) {
    return ut(e, Ot(e, t, n))
}
var At = /^([1-9]\d*)?([SsTDdWwM])?$/,
    jt = 60;

function Mt(e) {
    let t = At.exec(e.trim());
    if (!t || !t[1] && !t[2]) return null;
    let n = t[1] ? Number(t[1]) : 1;
    if (!Number.isSafeInteger(n)) return null;
    switch (t[2]) {
        case void 0:
            return n % jt === 0 ? `${n/jt}h` : `${n}m`;
        case `S`:
        case `s`:
            return `${n}s`;
        case `T`:
            return `${n}T`;
        case `D`:
        case `d`:
            return `${n}d`;
        case `W`:
        case `w`:
            return `${n}w`;
        default:
            return `${n}M`
    }
}
var Nt = {
    s: e => `${e}S`,
    m: e => `${e}`,
    h: e => `${e*jt}`,
    d: e => `${e}D`,
    w: e => `${e}W`,
    M: e => `${e}M`
};

function Pt(e) {
    let t = ct(e);
    if (t !== null) return `${t}T`;
    let n = w(e);
    return n ? Nt[n.unit](n.count) : null
}
var Ft = 64,
    It = new Map;

function Lt(e, t) {
    let n = `${e}|${t}`,
        r = It.get(n);
    return r || (It.size >= Ft && It.clear(), r = new Intl.NumberFormat(e, {
        minimumFractionDigits: t,
        maximumFractionDigits: t
    }), It.set(n, r)), r
}

function Rt(e, t, n) {
    return t.formatPrice ? t.formatPrice(e) : O(e, n ?? t.pricePrecision ?? Bt(t.priceRange.min, t.priceRange.max), t.numberLocale ?? `en-US`)
}

function zt(e, t = 4) {
    let n = Math.abs(e);
    return !(n > 0) || !Number.isFinite(n) ? t - 1 : Math.min(16, Math.max(0, t - 1 - Math.floor(Math.log10(n))))
}

function O(e, t = 2, n = `en-US`) {
    return Lt(n, t).format(e)
}

function Bt(e, t) {
    if (!(t > e) || !Number.isFinite(e) || !Number.isFinite(t)) return 2;
    let n = Ce(e, t, 8),
        r = n > 0 && n < 1 ? Math.ceil(-Math.log10(n)) + 1 : 2,
        i = Math.max(Math.abs(e), Math.abs(t));
    return i < 1 ? Math.max(r, zt(i, Vt)) : r
}
var Vt = 4,
    Ht = 2;

function Ut(e, t, n, r = 2, i = `en-US`) {
    if ((t === `percentage` || t === `indexedTo100`) && n && n !== 0) {
        if (t === `percentage`) {
            let t = (e / n - 1) * 100,
                r = O(Math.abs(t), Ht, i);
            return `${r===O(0,Ht,i)?``:t>0?`+`:`-`}${r}%`
        }
        return O(e / n * 100, 2, i)
    }
    return O(e, r, i)
}

function Wt(e, t, n = 1) {
    let r = Number.isInteger(n) && n > 1 ? n : 1;
    if (!Number.isFinite(e) || !Number.isInteger(t) || t < 2) return String(e);
    let i = t * r,
        a = Math.round(Math.abs(e) * i),
        o = Math.floor(a / i),
        s = a - o * i,
        c = Math.floor(s / r),
        l = String(t - 1).length,
        u = r > 1 ? String(Math.floor((s - c * r) / r * 10)) : ``;
    return `${e<0&&a>0?`-`:``}${o}'${String(c).padStart(l,`0`)}${u}`
}

function Gt(e) {
    if (!Number.isInteger(e.denominator) || e.denominator < 2) return null;
    let t = Number.isInteger(e.subDenominator) && (e.subDenominator ?? 0) > 1 ? e.subDenominator : 1;
    return 1 / (e.denominator * t)
}

function Kt(e) {
    return e ? typeof e == `function` ? e : Gt(e) === null ? null : t => Wt(t, e.denominator, e.subDenominator) : null
}

function qt(e) {
    return String(Number(e.toFixed(8)))
}

function Jt(e, t = `/`) {
    let n = e.filledQuantity;
    return typeof n == `number` && Number.isFinite(n) && n > 0 ? `${qt(n)}${t}${qt(e.quantity)}` : String(e.quantity)
}

function Yt(e) {
    let t = e.markPrice;
    return t !== void 0 && Number.isFinite(t) && t !== 0 ? t : null
}
var Xt = [`close`, `open`, `high`, `low`, `hl2`, `hlc3`, `ohlc4`, `hlcc4`];

function Zt(e) {
    return typeof e == `string` && Xt.includes(e)
}

function Qt(e, t) {
    switch (t) {
        case `open`:
            return e.open;
        case `high`:
            return e.high;
        case `low`:
            return e.low;
        case `hl2`:
            return (e.high + e.low) / 2;
        case `hlc3`:
            return (e.high + e.low + e.close) / 3;
        case `ohlc4`:
            return (e.open + e.high + e.low + e.close) / 4;
        case `hlcc4`:
            return (e.high + e.low + 2 * e.close) / 4;
        default:
            return e.close
    }
}
var $t = /^ind:([^:]+):(.+)$/;

function en(e, t) {
    return `ind:${e}:${t}`
}

function tn(e) {
    if (typeof e != `string`) return null;
    let t = $t.exec(e);
    return t ? {
        instanceId: t[1],
        key: t[2]
    } : null
}
var nn = 864e5,
    rn = 6e4;

function an(e, t, n = 1) {
    let r = on(e, t, n),
        i = [],
        a = null;
    for (let n of e) {
        let e = Et(n.time, t, r);
        a === null || e !== a.time ? (a = {
            time: e,
            open: n.open,
            high: n.high,
            low: n.low,
            close: n.close,
            volume: n.volume
        }, n.buyVolume !== void 0 && (a.buyVolume = n.buyVolume), i.push(a)) : (n.high > a.high && (a.high = n.high), n.low < a.low && (a.low = n.low), a.close = n.close, a.volume += n.volume, a.buyVolume !== void 0 && n.buyVolume !== void 0 ? a.buyVolume += n.buyVolume : delete a.buyVolume)
    }
    return i
}

function on(e, t, n) {
    return typeof n == `number` || n.timeZone === void 0 || n.dates !== void 0 || x(n.timeZone) || !Ct(t) ? n : {
        ...n,
        dates: pt(e) === !0
    }
}
var sn = e => e === `s` || e === `m` || e === `h` || e === `d`;

function cn(e, t) {
    let n = w(e),
        r = w(t);
    if (!n || !r) return !1;
    let i = T(e);
    return n.unit === `d` && n.count > 1 ? !1 : sn(r.unit) ? sn(n.unit) && T(t) % i === 0 : n.unit === r.unit ? r.count % n.count === 0 : sn(n.unit) && nn % i === 0
}

function ln(e, t) {
    let n = T(e);
    if (!(n < nn)) return !0;
    let r = new Date().getUTCFullYear();
    return [Date.UTC(r, 0, 1), Date.UTC(r, 6, 1)].every(e => S(t, e) * rn % n === 0)
}

function un(e, t, n = {}) {
    let {
        timeZone: r
    } = n, i = r !== void 0 && !x(r) && Ct(e) ? r : void 0, a = null, o = 0;
    for (let n of t) {
        if (!cn(n, e) || i !== void 0 && !ln(n, i)) continue;
        let t = T(n);
        t > o && (a = n, o = t)
    }
    return a
}
var k = 864e5,
    A = 6e4,
    dn = 8;

function fn(e, t) {
    let n = re(e),
        r = (e?.sessions ?? []).flatMap(e => {
            let t = p(e.start),
                n = p(e.end);
            return t === null || n === null || t === n ? [] : [{
                start: t,
                end: n,
                days: Array.isArray(e.days) ? e.days : null
            }]
        });
    if (!n || !$e(n) || r.length === 0 || !Number.isFinite(t)) return {
        state: `always`,
        next: null
    };
    let i = b(n, t) * A,
        a = Math.floor((t + i) / k) * k,
        o = e => e - b(n, e - b(n, e - i) * A) * A,
        s = [];
    for (let e = -1; e <= dn; e++) {
        let t = a + e * k,
            n = (Math.floor(t / k) + 4) % 7;
        for (let e of r) {
            if (e.days && !e.days.includes(n)) continue;
            let r = t + e.start * A,
                i = (e.end > e.start ? t : t + k) + e.end * A;
            s.push([o(r), o(i)])
        }
    }
    s.sort((e, t) => e[0] - t[0]);
    let c = [];
    for (let [e, t] of s) {
        let n = c[c.length - 1];
        n && e <= n[1] ? c[c.length - 1] = [n[0], Math.max(n[1], t)] : c.push([e, t])
    }
    let l = c.find(([e, n]) => e <= t && t < n);
    if (l) return {
        state: `open`,
        next: l[1]
    };
    let u = c.find(([e]) => e > t);
    return {
        state: `closed`,
        next: u ? u[0] : null
    }
}
var pn = 48,
    mn = 2e3,
    hn = 1e4;

function gn(e) {
    if (!Array.isArray(e)) return;
    let t = [];
    for (let n of e) {
        if (t.length >= pn) break;
        if (typeof n != `object` || !n) continue;
        let {
            value: e,
            visible: r,
            color: i
        } = n;
        if (typeof e != `number` || !Number.isFinite(e) || Math.abs(e) > hn || r !== void 0 && typeof r != `boolean`) continue;
        let a = {
            value: e,
            visible: r ?? !0
        };
        typeof i == `string` && i && (a.color = i), t.push(a)
    }
    return t
}

function _n(e, t) {
    switch (e.kind) {
        case `boolean`:
            return typeof t == `boolean` ? t : void 0;
        case `number`:
            return typeof t != `number` || !Number.isFinite(t) ? void 0 : Math.min(e.max ?? 1 / 0, Math.max(e.min ?? -1 / 0, t));
        case `choice`:
            return typeof t == `string` && e.choices.some(e => e.value === t) ? t : void 0;
        case `levels`:
            return gn(t);
        case `text`:
            return typeof t == `string` ? t.slice(0, mn) : void 0
    }
}

function vn(e, t) {
    if (!e || typeof t != `object` || !t) return {};
    let n = {};
    for (let [r, i] of Object.entries(t)) {
        let t = e[r];
        if (!t) continue;
        let a = _n(t, i);
        a !== void 0 && (n[r] = a)
    }
    let r = t;
    for (let [t, i] of Object.entries(e)) {
        let e = i.invertedAlias === void 0 ? void 0 : r[i.invertedAlias];
        typeof e == `boolean` && !(t in n) && (n[t] = !e)
    }
    return n
}

function yn(e, t) {
    let n = vn(e, t);
    for (let [t, r] of Object.entries(e ?? {})) r.savedDefault !== void 0 && !(t in n) && (n[t] = r.savedDefault);
    return n
}

function bn(e, t) {
    let n = {
        ...t
    };
    for (let [t, r] of Object.entries(e ?? {})) r.savedDefault !== void 0 && !(t in n) && (n[t] = xn(r.default));
    return n
}

function xn(e) {
    return Array.isArray(e) ? e.map(e => ({
        ...e
    })) : e
}

function Sn(e, t, n) {
    let r = e?.[n];
    return r ? xn((t && n in t ? _n(r, t[n]) : void 0) ?? r.default) : t?.[n]
}

function Cn(e, t) {
    let n = {};
    for (let r of Object.keys(e ?? {})) n[r] = Sn(e, t, r);
    return n
}
var wn = [`solid`, `dashed`, `dotted`],
    Tn = 64,
    En = 2e3,
    Dn = 20,
    On = 200,
    kn = 4e3,
    An = 20,
    jn = [`left`, `center`, `right`],
    Mn = [`top`, `middle`, `bottom`];

function Nn(e, t, n) {
    return typeof e == `number` && Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : void 0
}

function Pn(e) {
    return typeof e == `string` && e.length > 0 && e.length <= Tn ? e : void 0
}

function Fn(e) {
    if (typeof e != `object` || !e) return {};
    let t = e,
        n = {},
        r = Pn(t.color);
    r !== void 0 && (n.color = r);
    let i = Nn(t.lineWidth, .5, Dn);
    i !== void 0 && (n.lineWidth = i), wn.includes(t.lineStyle) && (n.lineStyle = t.lineStyle);
    let a = Pn(t.fillColor);
    a !== void 0 && (n.fillColor = a);
    let o = Nn(t.fillOpacity, 0, 1);
    o !== void 0 && (n.fillOpacity = o);
    let s = Nn(t.fontSize, 6, On);
    s !== void 0 && (n.fontSize = s), typeof t.text == `string` && (n.text = t.text.slice(0, En));
    for (let e of [`bold`, `italic`, `textBackground`, `textBorder`]) typeof t[e] == `boolean` && (n[e] = t[e]);
    jn.includes(t.textAlign) && (n.textAlign = t.textAlign), Mn.includes(t.textVAlign) && (n.textVAlign = t.textVAlign);
    let c = Pn(t.textColor);
    c !== void 0 && (n.textColor = c);
    let l = Pn(t.borderColor);
    return l !== void 0 && (n.borderColor = l), typeof t.textWrap == `number` && Number.isFinite(t.textWrap) && t.textWrap >= 0 && (n.textWrap = t.textWrap === 0 ? 0 : Math.min(kn, Math.max(An, t.textWrap))), n
}
var j = e => typeof e == `number` && Number.isFinite(e) && e > 0,
    M = (e, t, n) => typeof e == `number` && Number.isInteger(e) && e >= t && e <= n,
    N = e => typeof e == `object` && !!e && !Array.isArray(e);

function In(e) {
    if (!N(e)) return {};
    let t = {};
    if (N(e.renko)) {
        let {
            boxSize: n,
            atrPeriod: r
        } = e.renko;
        t.renko = {
            ...j(n) || n === `atr` ? {
                boxSize: n
            } : {},
            ...M(r, 1, 500) ? {
                atrPeriod: r
            } : {}
        }
    }
    if (N(e.lineBreak)) {
        let {
            lines: n
        } = e.lineBreak;
        t.lineBreak = M(n, 1, 10) ? {
            lines: n
        } : {}
    }
    if (N(e.kagi)) {
        let {
            reversal: n,
            reversalType: r
        } = e.kagi;
        t.kagi = {
            ...j(n) ? {
                reversal: n
            } : {},
            ...r === `percent` || r === `price` ? {
                reversalType: r
            } : {}
        }
    }
    if (N(e.pointAndFigure)) {
        let {
            boxSize: n,
            reversal: r
        } = e.pointAndFigure;
        t.pointAndFigure = {
            ...j(n) || n === `auto` ? {
                boxSize: n
            } : {},
            ...M(r, 1, 10) ? {
                reversal: r
            } : {}
        }
    }
    if (N(e.smoothedHeikinAshi)) {
        let {
            period: n
        } = e.smoothedHeikinAshi;
        t.smoothedHeikinAshi = M(n, 1, 500) ? {
            period: n
        } : {}
    }
    if (N(e.rangeBars)) {
        let {
            range: n
        } = e.rangeBars;
        t.rangeBars = j(n) || n === `auto` ? {
            range: n
        } : {}
    }
    if (N(e.footprint)) {
        let {
            rowSize: n,
            cells: r,
            imbalance: i,
            collect: a,
            totals: o
        } = e.footprint;
        t.footprint = {
            ...j(n) || n === `auto` ? {
                rowSize: n
            } : {},
            ...r === `bidAsk` || r === `delta` || r === `volume` ? {
                cells: r
            } : {},
            ...typeof i == `number` && Number.isFinite(i) && i >= 0 ? {
                imbalance: i
            } : {},
            ...typeof a == `boolean` ? {
                collect: a
            } : {},
            ...typeof o == `boolean` ? {
                totals: o
            } : {}
        }
    }
    return t
}
var Ln = `'Cascadia Mono', 'SF Mono', ui-monospace, Menlo, Consolas, monospace`,
    Rn = `'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`,
    zn = `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`,
    Bn = {
        family: Rn,
        sizeSmall: 12,
        sizeMedium: 13,
        sizeLarge: 15
    },
    P = {
        family: Rn,
        sizeSmall: 11,
        sizeMedium: 13,
        sizeLarge: 15
    },
    F = {
        amber: `#f2a93b`,
        up: `#1c9e6d`,
        down: `#e8505b`,
        ochre: `#c07c12`,
        blue: `#4688fa`,
        violet: `#9c73f8`,
        cyan: `#1398a8`,
        rose: `#e25592`,
        neutral: `#7d8696`,
        ink: `#131416`
    },
    Vn = .22;

function I(e) {
    return g(e, Vn)
}
var Hn = `#fbfaf6`,
    L = `#1b1d21`,
    Un = `#131416`,
    R = `#e6e3dc`,
    Wn = `#1f7a5c`,
    Gn = `#b8423f`,
    Kn = `#4fae8a`,
    qn = `#e2706b`,
    Jn = `#6a6966`,
    Yn = `#8d8a84`,
    z = {
        ceiling: `#FF00FF`,
        floor: `#00FFFF`,
        reference: `#FFD700`
    },
    B = {
        ceiling: `#a21caf`,
        floor: `#0e7490`,
        reference: `#8a6a00`
    },
    Xn = [F.blue, F.ochre, F.violet, F.cyan, F.rose],
    Zn = {
        name: `dark`,
        background: Un,
        text: R,
        textSecondary: `#8d8b86`,
        grid: `#232429`,
        crosshair: Jn,
        candleUp: Kn,
        candleDown: qn,
        candleUpWick: Kn,
        candleDownWick: qn,
        lineColor: R,
        areaTopColor: g(R, .14),
        areaBottomColor: g(R, 0),
        volumeUp: g(R, .14),
        volumeDown: g(R, .08),
        axisLine: `#2a2b2f`,
        axisLabel: `#a9a6a0`,
        axisLabelBackground: `#232427`,
        font: P,
        priceLimits: z
    },
    Qn = {
        name: `light`,
        background: Hn,
        text: L,
        textSecondary: `#6b6f76`,
        grid: `#ece8df`,
        crosshair: Yn,
        candleUp: Wn,
        candleDown: Gn,
        candleUpWick: Wn,
        candleDownWick: Gn,
        lineColor: L,
        areaTopColor: g(L, .12),
        areaBottomColor: g(L, 0),
        volumeUp: g(L, .13),
        volumeDown: g(L, .08),
        axisLine: `#cfcac0`,
        axisLabel: `#4a4e57`,
        axisLabelBackground: `#eeebe3`,
        font: P,
        priceLimits: B
    },
    $n = `#1f1f1f`,
    V = `#cccccc`,
    er = `#ffffff`,
    H = `#3b3b3b`,
    U = `#089981`,
    W = `#f23645`,
    tr = {
        name: `dark`,
        background: $n,
        text: V,
        textSecondary: `#9d9d9d`,
        grid: `#262626`,
        crosshair: `#6e6e6e`,
        candleUp: U,
        candleDown: W,
        candleUpWick: U,
        candleDownWick: W,
        lineColor: V,
        areaTopColor: g(V, .14),
        areaBottomColor: g(V, 0),
        volumeUp: g(V, .14),
        volumeDown: g(V, .08),
        axisLine: `#2b2b2b`,
        axisLabel: `#9d9d9d`,
        axisLabelBackground: `#2b2b2b`,
        font: P,
        priceLimits: z
    },
    nr = {
        name: `light`,
        background: er,
        text: H,
        textSecondary: `#616161`,
        grid: `#f0f0f0`,
        crosshair: `#8a8a8a`,
        candleUp: U,
        candleDown: W,
        candleUpWick: U,
        candleDownWick: W,
        lineColor: H,
        areaTopColor: g(H, .12),
        areaBottomColor: g(H, 0),
        volumeUp: g(H, .13),
        volumeDown: g(H, .08),
        axisLine: `#e5e5e5`,
        axisLabel: `#616161`,
        axisLabelBackground: `#f2f2f2`,
        font: P,
        priceLimits: B
    },
    rr = `#131416`,
    G = `#e8e9eb`,
    ir = `#ffffff`,
    K = `#1a1c20`,
    ar = `#2fc29a`,
    or = `#f2665c`,
    sr = `#0b8f6f`,
    cr = `#d93f45`,
    lr = {
        name: `dark`,
        background: rr,
        text: G,
        textSecondary: `#90939b`,
        grid: `#1d1f22`,
        crosshair: `#6f737b`,
        candleUp: ar,
        candleDown: or,
        candleUpWick: ar,
        candleDownWick: or,
        lineColor: G,
        areaTopColor: g(G, .14),
        areaBottomColor: g(G, 0),
        volumeUp: g(G, .14),
        volumeDown: g(G, .08),
        axisLine: `#2a2c31`,
        axisLabel: `#90939b`,
        axisLabelBackground: `#2b2d33`,
        font: Bn,
        valueTagsOutlined: !0,
        crosshairChange: !0,
        priceLimits: z
    },
    ur = {
        name: `light`,
        background: ir,
        text: K,
        textSecondary: `#5f6570`,
        grid: `#eef0f2`,
        crosshair: `#8a8e96`,
        candleUp: sr,
        candleDown: cr,
        candleUpWick: sr,
        candleDownWick: cr,
        lineColor: K,
        areaTopColor: g(K, .12),
        areaBottomColor: g(K, 0),
        volumeUp: g(K, .13),
        volumeDown: g(K, .08),
        axisLine: `#dfe1e5`,
        axisLabel: `#5f6570`,
        axisLabelBackground: `#eceef1`,
        font: Bn,
        valueTagsOutlined: !0,
        crosshairChange: !0,
        priceLimits: B
    },
    dr = {
        name: `terminal`,
        background: `#0E0E0E`,
        text: `#C0C0C0`,
        textSecondary: `#8A8A8A`,
        grid: `#1A1A1A`,
        crosshair: `#666666`,
        candleUp: `#00FF87`,
        candleDown: `#FF3B4D`,
        candleUpWick: `#00FF87`,
        candleDownWick: `#FF3B4D`,
        lineColor: `#3D8BFD`,
        areaTopColor: `rgba(61, 139, 253, 0.3)`,
        areaBottomColor: `rgba(61, 139, 253, 0.0)`,
        volumeUp: I(`#00FF87`),
        volumeDown: I(`#FF3B4D`),
        axisLine: `#1A1A1A`,
        axisLabel: `#8A8A8A`,
        axisLabelBackground: `#1A1A1A`,
        font: {
            family: `'Roboto Mono', 'JetBrains Mono', 'SF Mono', Consolas, monospace`,
            sizeSmall: 10,
            sizeMedium: 12,
            sizeLarge: 14
        }
    },
    fr = new Set([dr.volumeUp, dr.volumeDown]);

function pr(e) {
    let t = (e, t) => {
        if (!fr.has(e)) return e;
        let n = I(t);
        return n === t ? e : n
    };
    return {
        up: t(e.volumeUp, e.candleUp),
        down: t(e.volumeDown, e.candleDown)
    }
}
var mr = [`solid`, `dashed`, `dotted`],
    hr = 2,
    gr = 40,
    _r = [`triangleUp`, `triangleDown`, `arrowUp`, `arrowDown`, `dot`, `square`, `diamond`],
    vr = .28;

function yr(e, t) {
    let n = {
        background: t,
        text: e
    };
    if (typeof e != `string` || typeof t != `string`) return n;
    let r = ze(e, t, vr);
    return r === e || r === t ? n : {
        background: r,
        text: t
    }
}
var br = 20,
    xr = 64,
    Sr = 2,
    Cr = [/^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i, /^[a-z]{3,30}$/i, /^(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([0-9a-z.,%/\s-]*\)$/i];

function wr(e) {
    return typeof e == `string` && e.length <= xr && Cr.some(t => t.test(e.trim()))
}

function Tr(e, t) {
    switch (e) {
        case `color`:
            return wr(t);
        case `lineStyle`:
            return mr.includes(t);
        case `width`:
            return typeof t == `number` && Number.isFinite(t) && t > 0 && t <= br;
        case `boolean`:
            return typeof t == `boolean`
    }
}

function Er(e) {
    return Object.prototype.hasOwnProperty.call(t, e)
}

function Dr(e) {
    let n = {},
        r = [];
    if (typeof e != `object` || !e || Array.isArray(e)) return {
        overrides: {},
        rejected: r
    };
    for (let [i, a] of Object.entries(e)) Er(i) ? a === null ? n[i] = null : Tr(t[i], a) ? n[i] = a : r.push(i) : r.push(i);
    return {
        overrides: n,
        rejected: r
    }
}

function Or(e) {
    if (typeof e != `object` || !e || Array.isArray(e)) return null;
    let {
        background: t,
        separator: n
    } = e, r = {
        ...wr(t) ? {
            background: t
        } : {},
        ...wr(n) ? {
            separator: n
        } : {}
    };
    return Object.keys(r).length > 0 ? r : null
}
var kr = /^[A-Za-z0-9_]{1,32}$/;

function Ar(e) {
    if (typeof e != `object` || !e || Array.isArray(e)) return;
    let t = {};
    for (let [n, r] of Object.entries(e)) {
        if (!kr.test(n) || typeof r != `object` || !r) continue;
        let {
            lineStyle: e,
            visible: i,
            shape: a,
            size: o
        } = r, s = {
            ...mr.includes(e) ? {
                lineStyle: e
            } : {},
            ...typeof i == `boolean` ? {
                visible: i
            } : {},
            ..._r.includes(a) ? {
                shape: a
            } : {},
            ...o === `auto` ? {
                size: o
            } : typeof o == `number` && Number.isFinite(o) && o > 0 ? {
                size: Math.min(gr, Math.max(hr, o))
            } : {}
        };
        Object.keys(s).length > 0 && (t[n] = s)
    }
    return Object.keys(t).length > 0 ? t : void 0
}

function jr(e, t, n = 1) {
    return e === `solid` ? [] : e === `dotted` ? [n, n * 2] : [...t]
}

function Mr(e, t, n) {
    let r = e => t(`series.${n}.${e}`),
        i = r(`upColor`) ?? t(`series.candlestick.upColor`),
        a = r(`downColor`) ?? t(`series.candlestick.downColor`),
        o = i ?? e.candleUp,
        s = a ?? e.candleDown;
    return {
        up: o,
        down: s,
        wickUp: r(`wickUpColor`) ?? t(`series.candlestick.wickUpColor`) ?? (i === void 0 ? e.candleUpWick : o),
        wickDown: r(`wickDownColor`) ?? t(`series.candlestick.wickDownColor`) ?? (a === void 0 ? e.candleDownWick : s),
        line: r(`color`) ?? r(`lineColor`) ?? t(`series.line.color`) ?? e.lineColor,
        lineWidth: r(`lineWidth`) ?? t(`series.line.lineWidth`) ?? Sr,
        top: r(`topColor`) ?? t(`series.area.topColor`) ?? e.areaTopColor,
        bottom: r(`bottomColor`) ?? t(`series.area.bottomColor`) ?? e.areaBottomColor
    }
}

function Nr(e, t, n) {
    return {
        visible: e(`${t}.visible`) ?? n.visible,
        color: e(`${t}.color`) ?? n.color,
        style: e(`${t}.style`) ?? n.style,
        width: e(`${t}.width`) ?? n.width
    }
}

function Pr(e, t, n) {
    let {
        style: r,
        ...i
    } = e, a = n, o = e => a[e], s = Mr(i, o, t), c = o(`background.color`) ?? i.background, l = (e, t) => o(e) ?? t, u = e => o(e) ?? null, d = {
        panes: {
            background: l(`panes.background`, c),
            separator: l(`panes.separatorColor`, i.axisLine),
            title: l(`panes.titleColor`, i.textSecondary)
        },
        grid: {
            horizontal: Nr(o, `grid.horizontal`, {
                visible: !0,
                color: i.grid,
                style: `solid`,
                width: 1
            }),
            vertical: Nr(o, `grid.vertical`, {
                visible: !0,
                color: i.grid,
                style: `solid`,
                width: 1
            }),
            verticalAtPeriods: o(`grid.vertical.periodsOnly`) ?? !1
        },
        crosshair: {
            horizontal: Nr(o, `crosshair.horizontal`, {
                visible: !0,
                color: i.crosshair,
                style: `solid`,
                width: 1
            }),
            vertical: Nr(o, `crosshair.vertical`, {
                visible: !0,
                color: i.crosshair,
                style: `solid`,
                width: 1
            }),
            labelBackground: l(`crosshair.labelBackground`, yr(c, i.text).background),
            labelText: l(`crosshair.labelTextColor`, yr(c, i.text).text),
            labelChange: o(`crosshair.labelChange`) ?? i.crosshairChange ?? !1
        },
        axis: {
            price: {
                line: l(`axis.price.lineColor`, i.axisLine),
                text: l(`axis.price.textColor`, i.axisLabel),
                valueTagsOutlined: o(`axis.price.valueTagsOutlined`) ?? i.valueTagsOutlined ?? !1
            },
            time: {
                line: l(`axis.time.lineColor`, i.axisLine),
                text: l(`axis.time.textColor`, i.axisLabel)
            }
        },
        legend: {
            text: l(`legend.textColor`, i.text),
            label: l(`legend.labelColor`, i.textSecondary),
            up: l(`legend.upColor`, s.up),
            down: l(`legend.downColor`, s.down)
        },
        watermark: {
            color: o(`watermark.color`) ?? null
        },
        lastPrice: {
            visible: o(`lastPrice.visible`) ?? !0,
            up: l(`lastPrice.upColor`, s.up),
            down: l(`lastPrice.downColor`, s.down),
            style: o(`lastPrice.style`) ?? `dotted`,
            width: o(`lastPrice.width`) ?? 1,
            labelBackground: o(`lastPrice.labelBackground`) ?? null,
            labelText: o(`lastPrice.labelTextColor`) ?? null,
            limitColors: o(`lastPrice.limitColors`) ?? !1
        },
        sessionBreaks: {
            color: o(`sessionBreaks.color`) ?? null,
            style: o(`sessionBreaks.style`) ?? null,
            width: o(`sessionBreaks.width`) ?? null
        },
        highLow: {
            color: o(`highLow.color`) ?? null
        },
        series: {
            lineWidth: s.lineWidth
        },
        trading: {
            buy: u(`trading.buyColor`),
            sell: u(`trading.sellColor`),
            profit: u(`trading.profitColor`),
            loss: u(`trading.lossColor`),
            entry: u(`trading.entryColor`)
        },
        markers: {
            long: u(`markers.longColor`),
            short: u(`markers.shortColor`),
            neutral: u(`markers.neutralColor`)
        },
        tradeZones: {
            profit: u(`tradeZones.profitColor`),
            loss: u(`tradeZones.lossColor`),
            active: u(`tradeZones.activeColor`)
        },
        drawings: {
            handle: u(`drawings.handleColor`)
        }
    };
    return {
        ...i,
        background: c,
        candleUp: s.up,
        candleDown: s.down,
        candleUpWick: s.wickUp,
        candleDownWick: s.wickDown,
        lineColor: s.line,
        areaTopColor: s.top,
        areaBottomColor: s.bottom,
        volumeUp: l(`volume.upColor`, i.volumeUp),
        volumeDown: l(`volume.downColor`, i.volumeDown),
        style: d
    }
}

function Fr(e) {
    return {
        up: e.style?.legend.up ?? e.candleUp,
        down: e.style?.legend.down ?? e.candleDown
    }
}
var Ir = {
        "background.color": e => e.background,
        "panes.background": (e, t) => t.panes.background,
        "panes.separatorColor": (e, t) => t.panes.separator,
        "panes.titleColor": (e, t) => t.panes.title,
        "crosshair.labelBackground": (e, t) => t.crosshair.labelBackground,
        "crosshair.labelTextColor": (e, t) => t.crosshair.labelText,
        "crosshair.labelChange": (e, t) => t.crosshair.labelChange,
        "axis.price.lineColor": (e, t) => t.axis.price.line,
        "axis.price.textColor": (e, t) => t.axis.price.text,
        "axis.time.lineColor": (e, t) => t.axis.time.line,
        "axis.time.textColor": (e, t) => t.axis.time.text,
        "legend.textColor": (e, t) => t.legend.text,
        "legend.labelColor": (e, t) => t.legend.label,
        "legend.upColor": (e, t) => t.legend.up,
        "legend.downColor": (e, t) => t.legend.down,
        "watermark.color": (e, t) => t.watermark.color,
        "lastPrice.visible": (e, t) => t.lastPrice.visible,
        "lastPrice.upColor": (e, t) => t.lastPrice.up,
        "lastPrice.downColor": (e, t) => t.lastPrice.down,
        "lastPrice.style": (e, t) => t.lastPrice.style,
        "lastPrice.width": (e, t) => t.lastPrice.width,
        "lastPrice.labelBackground": (e, t) => t.lastPrice.labelBackground,
        "lastPrice.labelTextColor": (e, t) => t.lastPrice.labelText,
        "lastPrice.limitColors": (e, t) => t.lastPrice.limitColors,
        "axis.price.valueTagsOutlined": (e, t) => t.axis.price.valueTagsOutlined,
        "grid.vertical.periodsOnly": (e, t) => t.grid.verticalAtPeriods,
        "volume.upColor": e => pr(e).up,
        "volume.downColor": e => pr(e).down,
        "sessionBreaks.color": (e, t) => t.sessionBreaks.color,
        "sessionBreaks.style": (e, t) => t.sessionBreaks.style,
        "sessionBreaks.width": (e, t) => t.sessionBreaks.width,
        "highLow.color": (e, t) => t.highLow.color,
        "trading.buyColor": (e, t) => t.trading.buy,
        "trading.sellColor": (e, t) => t.trading.sell,
        "trading.profitColor": (e, t) => t.trading.profit,
        "trading.lossColor": (e, t) => t.trading.loss,
        "trading.entryColor": (e, t) => t.trading.entry,
        "markers.longColor": (e, t) => t.markers.long,
        "markers.shortColor": (e, t) => t.markers.short,
        "markers.neutralColor": (e, t) => t.markers.neutral,
        "tradeZones.profitColor": (e, t) => t.tradeZones.profit,
        "tradeZones.lossColor": (e, t) => t.tradeZones.loss,
        "tradeZones.activeColor": (e, t) => t.tradeZones.active,
        "drawings.handleColor": (e, t) => t.drawings.handle
    },
    Lr = {
        visible: `visible`,
        color: `color`,
        style: `style`,
        width: `width`
    };

function Rr(e, t, n, r = `candlestick`) {
    let i = n.split(`.`);
    if (i[0] === `series`) {
        let n = Mr(e, e => t[e], i[1]);
        switch (i[2]) {
            case `upColor`:
                return n.up;
            case `downColor`:
                return n.down;
            case `wickUpColor`:
                return n.wickUp;
            case `wickDownColor`:
                return n.wickDown;
            case `color`:
            case `lineColor`:
                return n.line;
            case `lineWidth`:
                return n.lineWidth;
            case `topColor`:
                return n.top;
            case `bottomColor`:
                return n.bottom
        }
    }
    let a = Pr(e, r, t),
        o = a.style,
        s = Ir[n];
    return s ? s(a, o) ?? null : i[0] === `grid` || i[0] === `crosshair` && (i[1] === `horizontal` || i[1] === `vertical`) ? (i[0] === `grid` ? o.grid : o.crosshair)[i[1]][Lr[i[2]]] : null
}
var q = (1 + Math.sqrt(5)) / 2;

function zr(e, t, n = 1) {
    return Math.round(e * q ** (t / n))
}

function Br(e) {
    return Math.max(2, 2 * Math.round(e / 2))
}
var Vr = Object.freeze({
        comfortable: Object.freeze({
            barLayout: `golden`,
            rightMargin: 8,
            priceMargin: q ** -4.5,
            volumeGap: q ** -6,
            legendInset: 12,
            legendTop: 8,
            legendLineGap: 4
        }),
        compact: Object.freeze({
            barLayout: `classic`,
            rightMargin: 5,
            priceMargin: q ** -5,
            volumeGap: q ** -7,
            legendInset: 8,
            legendTop: 6,
            legendLineGap: 3
        })
    }),
    Hr = `comfortable`;
Vr[Hr].rightMargin;
var Ur = [`1s`, `1m`, `3m`, `5m`, `15m`, `30m`, `1h`, `2h`, `4h`, `6h`, `8h`, `12h`, `1d`, `3d`, `1w`, `1M`],
    Wr = [`1m`, `5m`, `15m`, `30m`, `1h`, `2h`, `4h`, `1d`, `1w`, `1M`, `3M`, `6M`, `12M`],
    Gr = [`1m`, `5m`, `15m`, `30m`, `1h`, `4h`, `1d`, `1w`, `1M`],
    Kr = [`1m`, `5m`, `15m`, `1h`, `4h`, `1d`, `1w`],
    J = {
        candlestick: `Candlestick`,
        line: `Line`,
        area: `Area`,
        bar: `OHLC Bar`,
        price: `Price`,
        volume: `Volume`,
        time: `Time`,
        open: `Open`,
        high: `High`,
        low: `Low`,
        close: `Close`,
        sma: `SMA`,
        ema: `EMA`,
        bollingerBands: `Bollinger Bands`,
        vwap: `VWAP`,
        ichimoku: `Ichimoku Cloud`,
        parabolicSAR: `Parabolic SAR`,
        supertrend: `Supertrend`,
        keltnerChannel: `Keltner Channel`,
        donchianChannel: `Donchian Channel`,
        rsi: `RSI`,
        macd: `MACD`,
        stochastic: `Stochastic`,
        atr: `ATR`,
        adx: `ADX`,
        obv: `OBV`,
        williamsR: `Williams %R`,
        cci: `CCI`,
        mfi: `MFI`,
        aroon: `Aroon`,
        roc: `ROC`,
        tsi: `TSI`,
        cmf: `CMF`,
        stddev: `Std Dev`,
        volumeProfile: `Volume Profile`,
        accumulationDistribution: `A/D Line`,
        vroc: `VROC`,
        trendLine: `Trend Line`,
        horizontalLine: `Horizontal Line`,
        verticalLine: `Vertical Line`,
        ray: `Ray`,
        extendedLine: `Extended Line`,
        parallelChannel: `Parallel Channel`,
        regressionChannel: `Regression Channel`,
        disjointChannel: `Disjoint Channel`,
        flatTopBottom: `Flat Top/Bottom`,
        rotatedRectangle: `Rotated Rectangle`,
        fibRetracement: `Fibonacci Retracement`,
        fibExtension: `Fibonacci Extension`,
        rectangle: `Rectangle`,
        ellipse: `Ellipse`,
        triangle: `Triangle`,
        pitchfork: `Andrews' Pitchfork`,
        elliottWave: `Elliott Wave`,
        priceRange: `Price Range`,
        dateRange: `Date Range`,
        measure: `Measure`,
        textTool: `Text`,
        arrow: `Arrow`,
        clearAll: `Clear All`,
        buy: `Buy`,
        sell: `Sell`,
        buyLimit: `Buy Limit`,
        sellLimit: `Sell Limit`,
        buyStop: `Buy Stop`,
        sellStop: `Sell Stop`,
        stopLoss: `Stop Loss`,
        takeProfit: `Take Profit`,
        market: `Market`,
        limit: `Limit`,
        stop: `Stop`,
        cancel: `Cancel`,
        modify: `Modify`,
        quantity: `Qty`,
        pnl: `P&L`,
        activeOrders: `Active Orders`,
        positions: `Positions`,
        noOrders: `No active orders`,
        noPositions: `No open positions`,
        placeOrder: `Place Order`,
        rightClickToTrade: `Right-click chart to place orders`,
        ceiling: `Ceiling`,
        floor: `Floor`,
        reference: `Reference`,
        session: `Session`,
        preOpen: `Pre-Open`,
        continuous: `Continuous`,
        preClose: `Pre-Close`,
        closed: `Closed`,
        settings: `Settings`,
        theme: `Theme`,
        darkTheme: `Dark`,
        lightTheme: `Light`,
        tools: `Tools`,
        indicators: `Indicators`,
        overlays: `Overlays`,
        panels: `Panels`,
        orders: `Orders`,
        autoScale: `Auto Scale`,
        crosshair: `Crosshair`,
        grid: `Grid`,
        loading: `Loading...`,
        error: `Error`,
        numberDecimalSeparator: `.`,
        numberGroupSeparator: `,`
    },
    qr = new Map([
        [`en`, J],
        [`vi`, {
            candlestick: `Nến`,
            line: `Đường`,
            area: `Vùng`,
            bar: `Thanh OHLC`,
            price: `Giá`,
            volume: `Khối lượng`,
            time: `Thời gian`,
            open: `Mở`,
            high: `Cao`,
            low: `Thấp`,
            close: `Đóng`,
            sma: `SMA`,
            ema: `EMA`,
            bollingerBands: `Dải Bollinger`,
            vwap: `VWAP`,
            ichimoku: `Mây Ichimoku`,
            parabolicSAR: `Parabolic SAR`,
            supertrend: `Supertrend`,
            keltnerChannel: `Kênh Keltner`,
            donchianChannel: `Kênh Donchian`,
            rsi: `RSI`,
            macd: `MACD`,
            stochastic: `Stochastic`,
            atr: `ATR`,
            adx: `ADX`,
            obv: `OBV`,
            williamsR: `Williams %R`,
            cci: `CCI`,
            mfi: `MFI`,
            aroon: `Aroon`,
            roc: `ROC`,
            tsi: `TSI`,
            cmf: `CMF`,
            stddev: `Độ lệch chuẩn`,
            volumeProfile: `Phân bổ KL`,
            accumulationDistribution: `Tích lũy/Phân phối`,
            vroc: `VROC`,
            trendLine: `Đường xu hướng`,
            horizontalLine: `Đường ngang`,
            verticalLine: `Đường dọc`,
            ray: `Tia`,
            extendedLine: `Đường kéo dài`,
            parallelChannel: `Kênh song song`,
            regressionChannel: `Kênh hồi quy`,
            disjointChannel: `Kênh tách rời`,
            flatTopBottom: `Đỉnh/đáy phẳng`,
            rotatedRectangle: `Hình chữ nhật xoay`,
            fibRetracement: `Fibonacci thoái lui`,
            fibExtension: `Fibonacci mở rộng`,
            rectangle: `Hình chữ nhật`,
            ellipse: `Hình elip`,
            triangle: `Tam giác`,
            pitchfork: `Chĩa ba Andrews`,
            elliottWave: `Sóng Elliott`,
            priceRange: `Khoảng giá`,
            dateRange: `Khoảng thời gian`,
            measure: `Đo lường`,
            textTool: `Chữ`,
            arrow: `Mũi tên`,
            clearAll: `Xóa tất cả`,
            buy: `Mua`,
            sell: `Bán`,
            buyLimit: `Mua giới hạn`,
            sellLimit: `Bán giới hạn`,
            buyStop: `Mua chặn`,
            sellStop: `Bán chặn`,
            stopLoss: `Cắt lỗ`,
            takeProfit: `Chốt lời`,
            market: `Thị trường`,
            limit: `Giới hạn`,
            stop: `Dừng`,
            cancel: `Hủy`,
            modify: `Sửa`,
            quantity: `KL`,
            pnl: `Lãi/Lỗ`,
            activeOrders: `Lệnh chờ`,
            positions: `Vị thế`,
            noOrders: `Không có lệnh chờ`,
            noPositions: `Không có vị thế mở`,
            placeOrder: `Đặt lệnh`,
            rightClickToTrade: `Nhấp chuột phải để đặt lệnh`,
            ceiling: `Trần`,
            floor: `Sàn`,
            reference: `Tham chiếu`,
            session: `Phiên`,
            preOpen: `Trước giờ mở`,
            continuous: `Liên tục`,
            preClose: `Trước giờ đóng`,
            closed: `Đóng cửa`,
            settings: `Cài đặt`,
            theme: `Giao diện`,
            darkTheme: `Tối`,
            lightTheme: `Sáng`,
            tools: `Công cụ`,
            indicators: `Chỉ báo`,
            overlays: `Phủ lên`,
            panels: `Bảng`,
            orders: `Lệnh`,
            autoScale: `Tự co giãn`,
            crosshair: `Chữ thập`,
            grid: `Lưới`,
            loading: `Đang tải...`,
            error: `Lỗi`,
            numberDecimalSeparator: `,`,
            numberGroupSeparator: `.`
        }]
    ]),
    Jr = `en`,
    Yr = J;

function Xr(e) {
    Jr = e, Yr = qr.get(e) ?? J
}

function Zr() {
    return Jr
}

function Qr(e) {
    return Yr[e] ?? J[e] ?? e
}

function $r(e, t) {
    qr.set(e, t)
}

function Y(e, t = 2, n) {
    let r = qr.get(n ?? Jr) ?? J,
        i = r.numberDecimalSeparator,
        a = r.numberGroupSeparator,
        [o, s] = e.toFixed(t).split(`.`),
        c = o.startsWith(`-`),
        l = c ? o.slice(1) : o,
        u = ``;
    for (let e = l.length - 1, t = 0; e >= 0; e--, t++) t > 0 && t % 3 == 0 && (u = a + u), u = l[e] + u;
    return c && (u = `-` + u), s ? u + i + s : u
}

function ei(e) {
    return Y(e, 0, `vi`)
}
var ti = [
    [0xe8d4a51000, `조`],
    [1e8, `억`],
    [1e4, `만`]
];

function ni(e) {
    return /^ko([-_]|$)/i.test(e)
}

function ri(e, t, n) {
    try {
        return O(e, t, n)
    } catch {
        return Y(e, t, `en`)
    }
}

function ii(e, t) {
    let n = t ?? Jr;
    if (!Number.isFinite(e)) return String(e);
    if (ni(n)) {
        for (let [t, r] of ti)
            if (Math.round(e / t * 100) >= 100) return Y(e / t, 2, n) + r;
        return Y(e, 0, n)
    }
    let r = qr.has(n) ? (e, t) => Y(e, t, n) : (e, t) => ri(e, t, n);
    return e >= 1e9 ? r(e / 1e9, 2) + `B` : e >= 1e6 ? r(e / 1e6, 2) + `M` : e >= 1e3 ? r(e / 1e3, 2) + `K` : r(e, 0)
}
var X = {
        up: `#22C55E`,
        down: `#EF4444`,
        unchanged: `#EAB308`,
        ceiling: `#D946EF`,
        floor: `#06B6D4`,
        reference: `#EAB308`
    },
    ai = `Asia/Ho_Chi_Minh`,
    oi = {
        up: `#E8313F`,
        down: `#2F6FEB`,
        unchanged: `#8B8F99`,
        ceiling: `#C2121F`,
        floor: `#1E4FC2`,
        reference: `#8B8F99`
    },
    si = `Asia/Seoul`,
    ci = [{
        name: `ATO`,
        startTime: `09:00`,
        endTime: `09:15`,
        type: `preOpen`
    }, {
        name: `Phiên 1`,
        startTime: `09:15`,
        endTime: `11:30`,
        type: `continuous`
    }, {
        name: `Nghỉ trưa`,
        startTime: `11:30`,
        endTime: `13:00`,
        type: `closed`
    }, {
        name: `Phiên 2`,
        startTime: `13:00`,
        endTime: `14:30`,
        type: `continuous`
    }, {
        name: `ATC`,
        startTime: `14:30`,
        endTime: `14:45`,
        type: `preClose`
    }],
    li = [{
        name: `Phiên 1`,
        startTime: `09:00`,
        endTime: `11:30`,
        type: `continuous`
    }, {
        name: `Nghỉ trưa`,
        startTime: `11:30`,
        endTime: `13:00`,
        type: `closed`
    }, {
        name: `Phiên 2`,
        startTime: `13:00`,
        endTime: `14:30`,
        type: `continuous`
    }, {
        name: `ATC`,
        startTime: `14:30`,
        endTime: `14:45`,
        type: `preClose`
    }, {
        name: `PLO`,
        startTime: `14:45`,
        endTime: `15:00`,
        type: `postClose`
    }],
    ui = [{
        name: `Phiên 1`,
        startTime: `09:00`,
        endTime: `11:30`,
        type: `continuous`
    }, {
        name: `Nghỉ trưa`,
        startTime: `11:30`,
        endTime: `13:00`,
        type: `closed`
    }, {
        name: `Phiên 2`,
        startTime: `13:00`,
        endTime: `15:00`,
        type: `continuous`
    }],
    di = [{
        name: `ATO`,
        startTime: `08:45`,
        endTime: `09:00`,
        type: `preOpen`
    }, {
        name: `Phiên 1`,
        startTime: `09:00`,
        endTime: `11:30`,
        type: `continuous`
    }, {
        name: `Nghỉ trưa`,
        startTime: `11:30`,
        endTime: `13:00`,
        type: `closed`
    }, {
        name: `Phiên 2`,
        startTime: `13:00`,
        endTime: `14:30`,
        type: `continuous`
    }, {
        name: `ATC`,
        startTime: `14:30`,
        endTime: `14:45`,
        type: `preClose`
    }],
    fi = [{
        name: `장전 동시호가`,
        startTime: `08:30`,
        endTime: `09:00`,
        type: `preOpen`
    }, {
        name: `정규장`,
        startTime: `09:00`,
        endTime: `15:20`,
        type: `continuous`
    }, {
        name: `장마감 동시호가`,
        startTime: `15:20`,
        endTime: `15:30`,
        type: `preClose`
    }, {
        name: `장후 시간외`,
        startTime: `15:40`,
        endTime: `16:00`,
        type: `postClose`
    }, {
        name: `애프터마켓`,
        startTime: `16:00`,
        endTime: `20:00`,
        type: `postClose`
    }],
    pi = [{
        name: `프리마켓`,
        startTime: `08:00`,
        endTime: `08:50`,
        type: `preOpen`
    }, {
        name: `메인마켓`,
        startTime: `09:00`,
        endTime: `15:20`,
        type: `continuous`
    }, {
        name: `애프터마켓`,
        startTime: `15:40`,
        endTime: `20:00`,
        type: `postClose`
    }],
    mi = [{
        from: 0,
        step: 1
    }, {
        from: 2e3,
        step: 5
    }, {
        from: 5e3,
        step: 10
    }, {
        from: 2e4,
        step: 50
    }, {
        from: 5e4,
        step: 100
    }, {
        from: 2e5,
        step: 500
    }, {
        from: 5e5,
        step: 1e3
    }],
    hi = [{
        from: 0,
        step: 1e-8
    }, {
        from: 1e-5,
        step: 1e-7
    }, {
        from: 1e-4,
        step: 1e-6
    }, {
        from: .001,
        step: 1e-5
    }, {
        from: .01,
        step: 1e-4
    }, {
        from: .1,
        step: .001
    }, {
        from: 1,
        step: .01
    }, {
        from: 10,
        step: .1
    }, {
        from: 100,
        step: 1
    }, {
        from: 5e3,
        step: 5
    }, {
        from: 1e4,
        step: 10
    }, {
        from: 5e4,
        step: 50
    }, {
        from: 1e5,
        step: 100
    }, {
        from: 5e5,
        step: 500
    }, {
        from: 1e6,
        step: 1e3
    }],
    gi = [{
        from: 0,
        step: .01
    }, {
        from: 10,
        step: .05
    }, {
        from: 50,
        step: .1
    }],
    _i = 1e3,
    vi = {
        type: `stock`,
        exchange: `HOSE`,
        currency: `VND`,
        pricePrecision: 2,
        volumeUnit: 100,
        priceStep: .01,
        contractMultiplier: _i,
        priceSteps: gi,
        timeZone: ai,
        priceLimits: {
            enabled: !0,
            ceilingPercent: 7,
            floorPercent: 7
        },
        sessions: ci,
        colorScheme: X
    },
    yi = {
        ...vi,
        priceSteps: void 0
    },
    bi = {
        type: `stock`,
        exchange: `HNX`,
        currency: `VND`,
        contractMultiplier: _i,
        pricePrecision: 1,
        volumeUnit: 100,
        priceStep: .1,
        timeZone: ai,
        priceLimits: {
            enabled: !0,
            ceilingPercent: 10,
            floorPercent: 10
        },
        sessions: li,
        colorScheme: X
    },
    xi = {
        type: `stock`,
        exchange: `UPCOM`,
        currency: `VND`,
        contractMultiplier: _i,
        pricePrecision: 1,
        volumeUnit: 100,
        priceStep: .1,
        timeZone: ai,
        priceLimits: {
            enabled: !0,
            ceilingPercent: 15,
            floorPercent: 15
        },
        sessions: ui,
        colorScheme: X
    },
    Si = {
        type: `futures`,
        exchange: `HNX`,
        currency: `VND`,
        pricePrecision: 1,
        volumeUnit: 1,
        priceStep: .1,
        contractMultiplier: 1e5,
        timeZone: ai,
        priceLimits: {
            enabled: !0,
            ceilingPercent: 7,
            floorPercent: 7
        },
        sessions: di,
        colorScheme: X
    },
    Ci = {
        type: `stock`,
        exchange: `KRX`,
        currency: `KRW`,
        pricePrecision: 0,
        volumeUnit: 1,
        priceStep: 1,
        priceSteps: mi,
        timeZone: si,
        priceLimits: {
            enabled: !0,
            ceilingPercent: 30,
            floorPercent: 30,
            roundMove: !0
        },
        sessions: fi,
        colorScheme: oi
    },
    wi = {
        ...Ci,
        exchange: `NXT`,
        sessions: pi
    },
    Ti = {
        type: `crypto`,
        exchange: `UPBIT`,
        currency: `KRW`,
        priceStep: 1e-8,
        priceSteps: hi,
        timeZone: si,
        priceLimits: {
            enabled: !1
        },
        colorScheme: oi
    },
    Ei = {
        type: `crypto`,
        currency: `USDT`,
        pricePrecision: 2,
        priceLimits: {
            enabled: !1
        }
    },
    Di = {
        type: `stock`,
        exchange: `NYSE`,
        currency: `USD`,
        pricePrecision: 2,
        priceStep: .01,
        timeZone: `America/New_York`,
        priceLimits: {
            enabled: !1
        },
        sessions: [{
            name: `Pre-Market`,
            startTime: `04:00`,
            endTime: `09:30`,
            type: `preOpen`
        }, {
            name: `Regular`,
            startTime: `09:30`,
            endTime: `16:00`,
            type: `continuous`
        }, {
            name: `After-Hours`,
            startTime: `16:00`,
            endTime: `20:00`,
            type: `postClose`
        }]
    };

function Oi(e) {
    return ki(e, X)
}

function ki(e, t) {
    return {
        ...e,
        candleUp: t.up,
        candleDown: t.down,
        candleUpWick: t.up,
        candleDownWick: t.down
    }
}
var Z = 1e-9;

function Ai(e, t) {
    let n = t.priceStep;
    for (let r of t.priceSteps ?? []) e + Z >= r.from && (n = r.step);
    return n !== void 0 && n > 0 ? n : void 0
}

function ji(e, t) {
    let n = t.priceStep;
    for (let r of t.priceSteps ?? []) e - Z > r.from && (n = r.step);
    return n !== void 0 && n > 0 ? n : void 0
}

function Q(e, t, n = `nearest`) {
    let r = Ai(e, t);
    if (r === void 0 || !Number.isFinite(e)) return e;
    let i = e / r,
        a = n === `down` ? Math.floor(i + Z) : n === `up` ? Math.ceil(i - Z) : Math.round(i);
    return Number((a * r).toFixed(ne(r)))
}

function Mi(e, t) {
    if (!t.priceLimits?.enabled || !t.priceLimits.ceilingPercent) return null;
    let n = t.priceLimits.ceilingPercent / 100,
        r = (t.priceLimits.floorPercent ?? t.priceLimits.ceilingPercent) / 100,
        i = e,
        a = i * (1 + n),
        o = i * (1 - r),
        s = Ai(i, t);
    if (s === void 0) return {
        ceiling: a,
        floor: o,
        reference: i
    };
    let c = Q(i + s, t);
    if (Math.abs(i - s) < Z) return {
        ceiling: c,
        floor: i,
        reference: i
    };
    let l, u;
    if (t.priceLimits.roundMove) {
        let e = {
            ...t,
            priceStep: s,
            priceSteps: void 0
        };
        l = Q(i + Q(i * n, e, `down`), t, `down`), u = Q(i - Q(i * r, e, `down`), t, `down`)
    } else l = Q(a, t, `down`), u = Q(o, t, `up`);
    return l <= i && (l = c), u >= i && (u = Q(i - (ji(i, t) ?? s), t)), u <= 0 && (u = i), {
        ceiling: l,
        floor: u,
        reference: i
    }
}
var $ = (e, t) => Math.round(e * t * 1e9) / 1e9;

function Ni(e, t) {
    let n = Math.round(Math.log10(t));
    return {
        ...e,
        pricePrecision: e.pricePrecision === void 0 ? void 0 : Math.max(0, e.pricePrecision - n),
        priceStep: e.priceStep === void 0 ? void 0 : $(e.priceStep, t),
        ...e.contractMultiplier === void 0 ? {} : {
            contractMultiplier: $(e.contractMultiplier, 1 / t)
        },
        priceSteps: e.priceSteps?.map(e => ({
            from: $(e.from, t),
            step: $(e.step, t)
        })),
        priceLimits: e.priceLimits && {
            ...e.priceLimits,
            referencePrice: e.priceLimits.referencePrice === void 0 ? void 0 : $(e.priceLimits.referencePrice, t),
            ...e.priceLimits.ceiling === void 0 ? {} : {
                ceiling: $(e.priceLimits.ceiling, t)
            },
            ...e.priceLimits.floor === void 0 ? {} : {
                floor: $(e.priceLimits.floor, t)
            }
        }
    }
}
var Pi = 6e4,
    Fi = 864e5;

function Ii(e, t) {
    let n, r;
    if (t) {
        let i = new Date(e + b(t, e) * Pi);
        n = i.getUTCHours(), r = i.getUTCMinutes()
    } else {
        let t = new Date(e);
        n = t.getHours(), r = t.getMinutes()
    }
    return `${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}`
}

function Li(e, t = Date.now(), n) {
    if (n !== void 0 && !$e(n)) return null;
    let r = Ii(t, n);
    for (let t of e)
        if (r >= t.startTime && r < t.endTime) return t;
    return null
}
var Ri = e => String(e).padStart(2, `0`),
    zi = e => {
        let t = new Date(e);
        return `${t.getUTCFullYear()}-${Ri(t.getUTCMonth()+1)}-${Ri(t.getUTCDate())}`
    },
    Bi = 4,
    Vi = 252e5;

function Hi(e, t, n) {
    let r = Date.UTC(e, t - 1, 1),
        i = 1 + (Bi - new Date(r).getUTCDay() + 7) % 7,
        a = Date.UTC(e, t - 1, i + 14),
        o = e => {
            let t = new Date(e).getUTCDay();
            return t === 0 || t === 6 || (n?.(zi(e)) ?? !1)
        };
    for (; o(a);) a -= Fi;
    return zi(a)
}

function Ui(e, t) {
    let n = zi(e + Vi),
        r = (e, n) => ({
            symbol: `VN30F${Ri(e%100)}${Ri(n)}`,
            year: e,
            month: n,
            lastTradingDay: Hi(e, n, t)
        }),
        i = e => e.month === 12 ? r(e.year + 1, 1) : r(e.year, e.month + 1),
        a = new Date(e + Vi),
        o = r(a.getUTCFullYear(), a.getUTCMonth() + 1);
    n > o.lastTradingDay && (o = i(o));
    let s = [o, i(o)],
        c = i(s[1]);
    for (; s.length < 4;) c.month % 3 == 0 && s.push(c), c = i(c);
    return s
}
var Wi = {
        cursor: {
            d: `M6 3.5L18.5 12.5L12.6 13.6L9.7 19.4z`
        },
        crosshairCursor: {
            d: `M12 3.5v6M12 14.5v6M3.5 12h6M14.5 12h6`
        },
        dotCursor: {
            dots: [
                [12, 12, 3]
            ]
        },
        trendingUp: {
            d: `M3 17L9 11L13 14.5L21 6.5M15 6.5H21V12.5`
        },
        trendingDown: {
            d: `M3 7L9 13L13 9.5L21 17.5M15 17.5H21V11.5`
        },
        minus: {
            d: `M5 12H19`
        },
        plus: {
            d: `M12 5V19M5 12H19`
        },
        penLine: {
            d: `M14.5 5.5L18.5 9.5M4 20L5 15.5L15.8 4.7a2 2 0 0 1 2.83 0l.67.67a2 2 0 0 1 0 2.83L8.5 19z`
        },
        zigzag: {
            d: `M3 17L8 9L13 15L21 6`
        },
        hash: {
            d: `M5 9H19M5 15H19M10 4L8.5 20M15.5 4L14 20`
        },
        square: {
            d: `M6.5 4.5h11a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2z`
        },
        gitBranch: {
            d: `M6 3V15M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9a9 9 0 0 1-9 9`
        },
        ruler: {
            d: `M3.5 16.5L16.5 3.5L20.5 7.5L7.5 20.5zM6.5 13.5L8 15M9.5 10.5L11.5 12.5M12.5 7.5L14 9`
        },
        type: {
            d: `M6 6V4.5H18V6M12 4.5V19.5M9.5 19.5H14.5`
        },
        textEdit: {
            d: `M3.5 7.5V6H13.5V7.5M8.5 6V18M6.5 18H10.5M18 5V19M16 5H20M16 19H20`
        },
        magnet: {
            d: `M6 4V11a6 6 0 0 0 12 0V4M6 4h3.5v7a2.5 2.5 0 0 0 5 0V4H18M6 8h3.5M14.5 8H18`
        },
        magnetStrong: {
            d: `M6 4V11a6 6 0 0 0 12 0V4M6 4h3.5v7a2.5 2.5 0 0 0 5 0V4H18`,
            fills: [`M6 4h3.5v4H6z`, `M14.5 4H18v4h-3.5z`]
        },
        eraser: {
            d: `M8.5 19.5L3.9 14.9a1.5 1.5 0 0 1 0-2.1l8.5-8.5a1.5 1.5 0 0 1 2.1 0l5.2 5.2a1.5 1.5 0 0 1 0 2.1L12 19.5zM8 9l7 7M12 19.5H20`
        },
        zoomIn: {
            d: `M16.5 10.5a6 6 0 1 1-12 0 6 6 0 0 1 12 0zM15 15L20.5 20.5M10.5 7.5V13.5M7.5 10.5H13.5`
        },
        undo: {
            d: `M9 14L4 9L9 4M4 9H14.5a5.5 5.5 0 0 1 0 11H11`
        },
        redo: {
            d: `M15 14L20 9L15 4M20 9H9.5a5.5 5.5 0 0 0 0 11H13`
        },
        trash: {
            d: `M4 7H20M9.5 7V4.5h5V7M6.5 7l.8 12.2A1.5 1.5 0 0 0 8.8 20.6h6.4a1.5 1.5 0 0 0 1.5-1.4L17.5 7M10 11v6M14 11v6`
        },
        camera: {
            d: `M4.5 7.5h3L9 5h6l1.5 2.5h3A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5V9a1.5 1.5 0 0 1 1.5-1.5zM15.5 13.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0z`
        },
        settings: {
            d: `M4 7H14M18 7H20M4 17H8M12 17H20M18 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM12 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0z`
        },
        moon: {
            d: `M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z`
        },
        sun: {
            d: `M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4`
        },
        chevronDown: {
            d: `M6 9L12 15L18 9`
        },
        chevronUp: {
            d: `M6 15L12 9L18 15`
        },
        barChart: {
            d: `M5 20V13M12 20V5M19 20V10`
        },
        x: {
            d: `M6 6L18 18M18 6L6 18`
        },
        play: {
            d: `M7 4.5v15L19.5 12z`
        },
        pause: {
            d: `M8 5V19M16 5V19`
        },
        stop: {
            d: `M7.5 6h9A1.5 1.5 0 0 1 18 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 16.5v-9A1.5 1.5 0 0 1 7.5 6z`
        },
        receipt: {
            d: `M6 3.5h12v17l-2-1.25-2 1.25-2-1.25-2 1.25-2-1.25-2 1.25zM9 8h6M9 12h6M9 16h3`
        },
        bell: {
            d: `M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2H4.5zM10 20.5a2.2 2.2 0 0 0 4 0`
        },
        layers: {
            d: `M12 3.5L21 8.5L12 13.5L3 8.5zM3 12.5L12 17.5L21 12.5M3 16.5L12 21.5L21 16.5`
        },
        list: {
            d: `M9 6.5H20M9 12H20M9 17.5H20`,
            dots: [
                [4.75, 6.5, 1.25],
                [4.75, 12, 1.25],
                [4.75, 17.5, 1.25]
            ]
        },
        table: {
            d: `M5.5 4.5h13a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2zM3.5 9.5H20.5M3.5 14.5H20.5M10 9.5V19.5`
        },
        eye: {
            d: `M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z`
        },
        eyeOff: {
            d: `M4 4L20 20M9.9 5.8A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.3 3.1M6.6 7.1C3.9 8.9 2.5 12 2.5 12S6 18.5 12 18.5a9.3 9.3 0 0 0 4.7-1.3M10 10.1a3 3 0 0 0 4 4`
        },
        lock: {
            d: `M7 10.5h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM8 10.5V7.5a4 4 0 0 1 8 0v3`
        },
        unlock: {
            d: `M7 10.5h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM8 10.5V7.5a4 4 0 0 1 7.7-1.5`
        },
        palette: {
            d: `M12 3.5a8.5 8.5 0 0 0 0 17c1.1 0 1.6-.8 1.6-1.6 0-.5-.2-.9-.5-1.2a1.6 1.6 0 0 1 1.2-2.7h1.9a4.3 4.3 0 0 0 4.3-4.3C20.5 6.9 16.7 3.5 12 3.5z`,
            dots: [
                [7.5, 11.5, 1.25],
                [9.5, 7.75, 1.25],
                [14, 7.25, 1.25]
            ]
        },
        check: {
            d: `M5 12.5L10 17.5L19 7`
        },
        maximize: {
            d: `M8 4H5a1 1 0 0 0-1 1v3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3`
        },
        minimize: {
            d: `M4 8h3a1 1 0 0 0 1-1V4M16 4v3a1 1 0 0 0 1 1h3M20 16h-3a1 1 0 0 0-1 1v3M8 20v-3a1 1 0 0 0-1-1H4`
        },
        repeat: {
            d: `M17 3.5L20.5 7L17 10.5M3.5 11.5V10a3 3 0 0 1 3-3h14M7 20.5L3.5 17L7 13.5M20.5 12.5V14a3 3 0 0 1-3 3h-14`
        },
        info: {
            d: `M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM12 11V16.5`,
            dots: [
                [12, 7.75, 1.25]
            ]
        },
        chevronLeft: {
            d: `M15 5L8 12L15 19`
        },
        chevronRight: {
            d: `M9 5L16 12L9 19`
        },
        reset: {
            d: `M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4v4.5H9`
        },
        calendar: {
            d: `M5.5 5h13a2 2 0 0 1 2 2v11.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3.5 10H20.5M8 3V7M16 3V7`
        },
        star: {
            d: `M12 3.5L14.6 9L20.5 9.6L16 13.6L17.3 19.5L12 16.5L6.7 19.5L8 13.6L3.5 9.6L9.4 9z`
        },
        pin: {
            d: `M8 3.5h8M9.5 3.5v5.5L5.5 14h13l-4-5v-5.5M12 14v6.5`
        },
        search: {
            d: `M16.5 10.5a6 6 0 1 1-12 0 6 6 0 0 1 12 0zM15 15L20.5 20.5`
        },
        enter: {
            d: `M19 5v6.5a3 3 0 0 1-3 3H5.5M9.5 10L5 14.5L9.5 19`
        },
        stepBack: {
            d: `M6 5v14M18.5 5.5v13L8.5 12z`
        },
        stepForward: {
            d: `M18 5v14M5.5 5.5v13l10-6.5z`
        },
        replayPick: {
            d: `M7.5 3.5V7M7.5 17V20.5M6 7h3a1.5 1.5 0 0 1 1.5 1.5v7A1.5 1.5 0 0 1 9 17H6a1.5 1.5 0 0 1-1.5-1.5v-7A1.5 1.5 0 0 1 6 7z`,
            dash: `M15 3V21`,
            soft: `M15 4h4.5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H15z`
        },
        ladder: {
            d: `M4 6H11M13 6H17M6 10H11M13 10H20M8 14H11M13 14H15M5 18H11M13 18H19`
        },
        tape: {
            d: `M6 3.5h12v17l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5-2 1.5zM9 8.5h6M9 12.5h6`
        },
        save: {
            d: `M5.5 3.5h10.5l4.5 4.5v10.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2zM8 3.5v5h7v-5M7.5 20.5v-6h9v6`
        },
        folder: {
            d: `M3.5 7a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z`
        },
        link: {
            d: `M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1.2 1.2M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1.2-1.2`
        },
        arrowUp: {
            d: `M12 19V5M6 11L12 5L18 11`
        },
        arrowDown: {
            d: `M12 5V19M6 13L12 19L18 13`
        },
        arrowUpDown: {
            d: `M8.5 19V5M5 8.5L8.5 5L12 8.5M15.5 5V19M12 15.5L15.5 19L19 15.5`
        },
        more: {
            dots: [
                [6, 12, 1.6],
                [12, 12, 1.6],
                [18, 12, 1.6]
            ]
        },
        copy: {
            d: `M9.5 8.5h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zM15.5 8.5v-3a1 1 0 0 0-1-1h-9a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h3`
        },
        download: {
            d: `M12 4v11M7.5 10.5L12 15l4.5-4.5M4.5 19.5h15`
        },
        printer: {
            d: `M7.5 8.5v-5h9v5M7.5 17h-2a2 2 0 0 1-2-2v-4.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2V15a2 2 0 0 1-2 2h-2M7.5 13.5h9v7h-9z`
        },
        file: {
            d: `M13.5 3.5h-6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-10zM13.5 3.5v5h5M9 13h6M9 16.5h6`
        },
        grip: {
            dots: [
                [9, 6, 1.4],
                [15, 6, 1.4],
                [9, 12, 1.4],
                [15, 12, 1.4],
                [9, 18, 1.4],
                [15, 18, 1.4]
            ]
        },
        layoutGrid: {
            d: `M5 4.5h4.5a.5.5 0 0 1 .5.5v4.5a.5.5 0 0 1-.5.5H5a.5.5 0 0 1-.5-.5V5a.5.5 0 0 1 .5-.5zM14.5 4.5H19a.5.5 0 0 1 .5.5v4.5a.5.5 0 0 1-.5.5h-4.5a.5.5 0 0 1-.5-.5V5a.5.5 0 0 1 .5-.5zM5 14h4.5a.5.5 0 0 1 .5.5V19a.5.5 0 0 1-.5.5H5a.5.5 0 0 1-.5-.5v-4.5A.5.5 0 0 1 5 14zM14.5 14H19a.5.5 0 0 1 .5.5V19a.5.5 0 0 1-.5.5h-4.5a.5.5 0 0 1-.5-.5v-4.5a.5.5 0 0 1 .5-.5z`
        }
    },
    Gi = {
        trendLine: {
            d: `M5 18L19 6`,
            dots: [
                [5, 18],
                [19, 6]
            ]
        },
        ray: {
            d: `M5 17L21 5M17.5 4.81L21 5L20.2 8.41`,
            dots: [
                [5, 17],
                [11, 12.5]
            ]
        },
        extendedLine: {
            d: `M3 18.5L21 5M17.5 4.81L21 5L20.2 8.41M6.5 18.69L3 18.5L3.8 15.09`,
            dots: [
                [9, 14],
                [15, 9.5]
            ]
        },
        infoLine: {
            d: `M5 20L19 10M4.5 3.5h9a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1zM6.5 6.5h5`,
            dots: [
                [5, 20],
                [19, 10]
            ]
        },
        trendAngle: {
            d: `M5 18L19 7M5 18H20M11 18A6 6 0 0 0 9.71 14.29`,
            dots: [
                [5, 18],
                [19, 7]
            ]
        },
        horizontalLine: {
            d: `M3 12H21`,
            dots: [
                [12, 12]
            ]
        },
        horizontalRay: {
            d: `M7 12H21M18.5 9.5L21 12L18.5 14.5`,
            dots: [
                [7, 12]
            ]
        },
        verticalLine: {
            d: `M12 3V21`,
            dots: [
                [12, 12]
            ]
        },
        crossLine: {
            d: `M3 12H21M12 3V21`,
            dots: [
                [12, 12]
            ]
        },
        parallelChannel: {
            d: `M3 15L15 5M9 19L21 9`,
            dots: [
                [3, 15],
                [15, 5],
                [9, 19]
            ]
        },
        regressionChannel: {
            d: `M3 12L21 4M3 20L21 12`,
            dash: `M3 16L21 8`,
            dots: [
                [3, 16],
                [21, 8]
            ]
        },
        disjointChannel: {
            d: `M3 17L21 13M3 7L21 11`,
            dots: [
                [3, 17],
                [21, 13],
                [21, 11]
            ]
        },
        flatTopBottom: {
            d: `M3 6H21M3 19L21 11`,
            dots: [
                [3, 19],
                [21, 11],
                [12, 6]
            ]
        },
        rotatedRectangle: {
            d: `M4 13L13 4L20 11L11 20z`,
            dots: [
                [4, 13],
                [13, 4],
                [15.5, 15.5]
            ]
        },
        fibRetracement: {
            d: `M3 4H21M3 9H21M3 13H21M3 20H21`,
            dots: [
                [5, 20],
                [19, 4]
            ]
        },
        fibExtension: {
            d: `M3 20L8 10L12 16M14 4H21M14 8H21M14 12H21`,
            dots: [
                [3, 20],
                [8, 10],
                [12, 16]
            ]
        },
        fibChannel: {
            d: `M3 9L21 3M3 13L21 7M3 16L21 10M3 21L21 15`,
            dots: [
                [3, 21],
                [21, 15],
                [3, 9]
            ]
        },
        fibTimeZones: {
            d: `M3 4V20M6 4V20M9.5 4V20M14 4V20M20.5 4V20`,
            dots: [
                [3, 20],
                [6, 20]
            ]
        },
        fibSpeedResistanceFan: {
            d: `M4 20L20 4M4 20L20 11M4 20L20 16M4 20L11 4`,
            dash: `M4 4H20V20`,
            dots: [
                [4, 20],
                [20, 4]
            ]
        },
        rectangle: {
            d: `M5.5 6h13A1.5 1.5 0 0 1 20 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 16.5v-9A1.5 1.5 0 0 1 5.5 6z`,
            dots: [
                [4, 6],
                [20, 18]
            ]
        },
        circle: {
            d: `M19.5 12a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0z`,
            dots: [
                [12, 12],
                [19.5, 12]
            ]
        },
        ellipse: {
            d: `M20.5 12c0 3-3.8 5.5-8.5 5.5S3.5 15 3.5 12 7.3 6.5 12 6.5s8.5 2.5 8.5 5.5z`,
            dots: [
                [3.5, 12],
                [20.5, 12]
            ]
        },
        triangle: {
            d: `M12 4.5L20 19H4z`,
            dots: [
                [12, 4.5],
                [20, 19],
                [4, 19]
            ]
        },
        pitchfork: {
            d: `M4 20L16.75 3M7 9L11.5 3M13 15L21 4.33M7 9L13 15`,
            dots: [
                [4, 20],
                [7, 9],
                [13, 15]
            ]
        },
        schiffPitchfork: {
            d: `M4 14.5L21 7.42M7 9L21 3.17M13 15L21 11.67M7 9L13 15`,
            dash: `M4 20V14.5`,
            dots: [
                [4, 14.5],
                [7, 9],
                [13, 15]
            ]
        },
        modifiedSchiffPitchfork: {
            d: `M5.5 14.5L21 5.89M7 9L17.8 3M13 15L21 10.56M7 9L13 15`,
            dash: `M4 20L5.5 14.5`,
            dots: [
                [5.5, 14.5],
                [7, 9],
                [13, 15]
            ]
        },
        gannFan: {
            d: `M4 20L20 4M4 20L20 12M4 20L12 4M4 20L20 16.5M4 20L7.5 4`,
            dots: [
                [4, 20],
                [20, 4]
            ]
        },
        gannBox: {
            d: `M4 4H20V20H4zM4 20L20 4M4 4L20 20M12 4V20`,
            dots: [
                [4, 20],
                [20, 4]
            ]
        },
        cyclicLines: {
            d: `M4 4V20M9 4V20M14 4V20M19 4V20`,
            dots: [
                [4, 20],
                [9, 20]
            ]
        },
        xabcdPattern: {
            d: `M3 18L7 6L11 13L15 8L21 19`,
            dash: `M3 18L11 13L21 19`,
            dots: [
                [3, 18],
                [7, 6],
                [11, 13],
                [15, 8],
                [21, 19]
            ]
        },
        abcdPattern: {
            d: `M4 19L9 8L13 14L20 4`,
            dots: [
                [4, 19],
                [9, 8],
                [13, 14],
                [20, 4]
            ]
        },
        headAndShoulders: {
            d: `M3 19L6 11L8.5 15L12 5L15.5 15L18 11L21 19`,
            dash: `M4.5 15H19.5`,
            dots: [
                [6, 11],
                [12, 5],
                [18, 11]
            ]
        },
        elliottWave: {
            d: `M3 19L6 13L8.5 16L14 6L16 10L21 4`,
            dots: [
                [3, 19],
                [21, 4]
            ]
        },
        priceRange: {
            d: `M5 4H19M5 20H19M12 6.5V17.5M9 9.5L12 6.5L15 9.5M9 14.5L12 17.5L15 14.5`
        },
        dateRange: {
            d: `M4 5V19M20 5V19M6.5 12H17.5M9.5 9L6.5 12L9.5 15M14.5 9L17.5 12L14.5 15`
        },
        dateAndPriceRange: {
            d: `M6 18V4M3 7L6 4L9 7M6 18H20M17 15L20 18L17 21`,
            dash: `M6 4H20V18`
        },
        measure: {
            d: `M3.5 16.5L16.5 3.5L20.5 7.5L7.5 20.5zM6.5 13.5L8 15M9.5 10.5L11.5 12.5M12.5 7.5L14 9`
        },
        text: {
            d: `M6 6V4.5H18V6M12 4.5V19.5M9.5 19.5H14.5`
        },
        priceLabel: {
            d: `M9 5H19a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 19 19H9L3.5 12zM11 12H17`
        },
        arrow: {
            d: `M5 19L19 5M10 5H19V14`
        },
        riskReward: {
            d: `M5 12V4H19V12M3 12H21`,
            dash: `M5 12V18H19V12`,
            dots: [
                [5, 12]
            ]
        },
        anchoredVWAP: {
            d: `M4 18C9 17 12 10 20 7M4 20.5V18`,
            dots: [
                [4, 18]
            ]
        },
        volumeProfileRange: {
            d: `M6 7H12M6 10.5H17M6 14H15M6 17.5H10`,
            dash: `M3.5 4V20M20.5 4V20`,
            dots: [
                [3.5, 20],
                [20.5, 20]
            ]
        },
        note: {
            d: `M5.5 4.5h13v9l-5 5h-8zM13.5 18.5v-5h5M8.5 8.5h7M8.5 11.5h4`
        },
        callout: {
            d: `M10.5 4h9a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM12 12L5 19M12.5 8h5`,
            dots: [
                [5, 19]
            ]
        },
        flag: {
            d: `M6 21V4M6 4.5h11l-2.5 3.75L17 12H6`,
            soft: `M6 4.5h11l-2.5 3.75L17 12H6z`,
            dots: [
                [6, 21]
            ]
        },
        arrowMark: {
            d: `M12 4L18 11H14.5V20H9.5V11H6z`
        },
        icon: {
            d: `M12 3.5l2.6 5.3 5.9.85-4.25 4.15 1 5.85L12 16.9l-5.25 2.75 1-5.85L3.5 9.65l5.9-.85z`
        },
        signpost: {
            d: `M12 20.5V11M5.5 4.5h13v6.5h-13zM8.5 7.75h7`,
            dots: [
                [12, 20.5]
            ]
        },
        balloon: {
            d: `M5 4.5h14a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5h-5.5L12 20l-1.5-4.5H5A1.5 1.5 0 0 1 3.5 14V6A1.5 1.5 0 0 1 5 4.5zM8 9h8M8 12h5`
        },
        anchoredText: {
            d: `M8 8.5h8M12 8.5v8M3.5 7.5v-4h4M20.5 16.5v4h-4`
        },
        anchoredNote: {
            d: `M7 7h10v6.5l-3.5 3.5H7zM13.5 17v-3.5H17M3.5 7.5v-4h4M20.5 16.5v4h-4`
        },
        brush: {
            d: `M3.5 17c2.5 0 3-5 6-5s2.5 5 5.5 5 3.5-6 5.5-9`
        },
        highlighter: {
            d: `M14.5 4.5l5 5L11 18H6v-5zM12 7l5 5M4 21h8`
        },
        path: {
            d: `M4 18L9 10L14 14L20 6M16.2 6.6L20 6L19.6 9.8`,
            dots: [
                [4, 18],
                [9, 10],
                [14, 14]
            ]
        },
        polyline: {
            d: `M5 17L8 6L16 4L20 14L12 20z`,
            soft: `M5 17L8 6L16 4L20 14L12 20z`,
            dots: [
                [5, 17],
                [8, 6],
                [16, 4],
                [20, 14],
                [12, 20]
            ]
        },
        curve: {
            d: `M4 18C8 4 16 4 20 18`,
            dots: [
                [4, 18],
                [20, 18],
                [12, 7.5]
            ]
        },
        arc: {
            d: `M4 17a8 8 0 0 1 16 0`,
            dots: [
                [4, 17],
                [20, 17],
                [12, 9]
            ]
        },
        fibCircles: {
            d: `M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0zM20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0z`,
            dots: [
                [12, 12],
                [20, 12]
            ]
        },
        fibSpiral: {
            d: `M12 12a1.5 1.5 0 0 1 1.5 1.5 3 3 0 0 1-3 3A4.5 4.5 0 0 1 6 12a6 6 0 0 1 6-6 8 8 0 0 1 8 8`,
            dots: [
                [12, 12]
            ]
        },
        fibArcs: {
            d: `M10 20a6 6 0 0 0-6-6M14 20a10 10 0 0 0-10-10M18 20a14 14 0 0 0-14-14`,
            dash: `M4 20L18 6`,
            dots: [
                [4, 20],
                [18, 6]
            ]
        },
        fibWedge: {
            d: `M4 19L20 7M4 19L20 16M10.4 14.2A8 8 0 0 1 11.86 17.53M14.4 11.2A13 13 0 0 1 16.78 16.6`,
            dots: [
                [4, 19],
                [20, 7],
                [20, 16]
            ]
        },
        pitchfan: {
            d: `M4 20L14 4M4 20L20 14M4 20L17 9`,
            dash: `M14 4L20 14`,
            dots: [
                [4, 20],
                [14, 4],
                [20, 14]
            ]
        },
        gannSquare: {
            d: `M4 4H20V20H4zM4 20L20 4M4 12H20M12 4V20M4 12a8 8 0 0 1 8 8`,
            dots: [
                [4, 20],
                [20, 4]
            ]
        },
        elliottImpulse: {
            d: `M3 19L7 12L10 15L15 5L17.5 9L21 3`,
            dots: [
                [3, 19],
                [21, 3]
            ]
        },
        elliottCorrection: {
            d: `M4 5L10 17L14 11L20 20`,
            dots: [
                [4, 5],
                [20, 20]
            ]
        },
        elliottTriangle: {
            d: `M3 6L7 17L11 9L15 15L18 11L21 13`,
            dots: [
                [3, 6],
                [21, 13]
            ]
        },
        elliottDoubleCombo: {
            d: `M4 5L9 14L13 9L20 19`,
            dots: [
                [4, 5],
                [9, 14],
                [13, 9],
                [20, 19]
            ]
        },
        elliottTripleCombo: {
            d: `M3 5L7 13L10 9L14 16L17 12L21 20`,
            dots: [
                [3, 5],
                [21, 20]
            ]
        },
        threeDrives: {
            d: `M3 20L7 12L9.5 15L14 7L16.5 10L21 3`,
            dash: `M7 12L14 7L21 3`,
            dots: [
                [7, 12],
                [14, 7],
                [21, 3]
            ]
        },
        cypherPattern: {
            d: `M3 19L7 9L10 14L15 5L20 16`,
            dash: `M3 19L10 14L20 16`,
            dots: [
                [3, 19],
                [7, 9],
                [10, 14],
                [15, 5],
                [20, 16]
            ]
        },
        timeCycles: {
            d: `M3 18a4.5 4.5 0 0 1 9 0a4.5 4.5 0 0 1 9 0`,
            dots: [
                [3, 18],
                [12, 18]
            ]
        },
        sineLine: {
            d: `M3 12C5 5 7.5 5 9 12S13 19 15 12 19.5 5 21 12`,
            dots: [
                [6, 6.75],
                [12, 17.25]
            ]
        },
        forecast: {
            d: `M4 18L15.2 7.8M19.5 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z`,
            dots: [
                [4, 18]
            ]
        },
        projection: {
            d: `M12 19L18 11M15.2 11.3L18 11L17.8 13.8`,
            dash: `M3 17L9 9`,
            dots: [
                [3, 17],
                [9, 9],
                [12, 19]
            ]
        },
        barsPattern: {
            d: `M5 6V14M9 9V18M15 4V12M19 7V16`,
            fills: [`M4 8h2v4H4z`, `M8 11h2v5H8z`, `M14 6h2v4h-2z`, `M18 9h2v5h-2z`],
            dash: `M12 3V21`
        }
    },
    Ki = {
        candlestick: {
            d: `M8 3.5V7M8 16V20.5M16 5V8.5M16 15.5V19`,
            fills: [`M6.5 7h3a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z`, `M14.5 8.5h3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1z`]
        },
        hollowCandle: {
            d: `M8 3.5V7M8 16V20.5M16 5V8.5M16 15.5V19M6.5 7h3a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zM14.5 8.5h3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1z`
        },
        heikinAshi: {
            d: `M5.5 9.5V12M5.5 18V20M12 5.5V8M12 14V16M18.5 3V4.5M18.5 10.5V12.5`,
            fills: [`M4 12h3a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5H4a.5.5 0 0 1-.5-.5v-5A.5.5 0 0 1 4 12z`, `M10.5 8h3a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-5a.5.5 0 0 1 .5-.5z`, `M17 4.5h3a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5V5a.5.5 0 0 1 .5-.5z`]
        },
        bar: {
            d: `M8 4V20M5 8H8M8 16H11M16 6V18M13 15H16M16 9H19`
        },
        volumeCandles: {
            d: `M6.5 5V8M6.5 16V19M15.5 3.5V6M15.5 16V20`,
            fills: [`M5.5 8h2a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-7a.5.5 0 0 1 .5-.5z`, `M11.5 6h8a.5.5 0 0 1 .5.5v9a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5z`]
        },
        equivolume: {
            d: `M4.5 10h2a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1zM10 6h5a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM18.5 4h1a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z`
        },
        footprint: {
            d: `M12 4V20M8 7.5H12M5 12H12M9 16.5H12M12 7.5H18M12 12H15M12 16.5H19`
        },
        line: {
            d: `M3 17L8 11L12 14L21 5`
        },
        area: {
            d: `M3 17L8 11L12 14L21 5`,
            soft: `M3 17L8 11L12 14L21 5V20H3z`
        },
        baseline: {
            d: `M3 16L7 9L11 14L15 7L21 15`,
            dash: `M3 12H21`
        },
        hlcArea: {
            d: `M3 9L8 6L13 9L21 4M3 15L8 13L13 16L21 11`,
            dash: `M3 12L8 9.5L13 12.5L21 7.5`,
            soft: `M3 9L8 6L13 9L21 4V11L13 16L8 13L3 15z`
        },
        stepLine: {
            d: `M3 18H8V12H12V15H16V7H21`
        },
        lineWithMarkers: {
            d: `M4 17L9 10L14 14L20 6`,
            dots: [
                [4, 17],
                [9, 10],
                [14, 14],
                [20, 6]
            ]
        },
        columns: {
            d: `M4 20V11H8V20M10 20V6H14V20M16 20V14H20V20`,
            fills: [`M4 11h4v9H4z`, `M10 6h4v14h-4z`, `M16 14h4v6h-4z`]
        },
        hlcBars: {
            d: `M6 6V18M6 14H9M12 4V15M12 8H15M18 9V20M18 12H21`
        },
        dots: {
            d: `M4 17h.01`,
            dots: [
                [4, 17],
                [8, 11],
                [12, 14],
                [16, 8],
                [20, 6]
            ]
        },
        stepArea: {
            d: `M3 18H8V12H12V15H16V7H21`,
            soft: `M3 18H8V12H12V15H16V7H21V20H3z`
        },
        spline: {
            d: `M3 16C7 16 7 8 11 8S15 14 21 6`
        },
        smoothedHeikinAshi: {
            d: `M5.5 10V12M5.5 18V19.5M12 6.5V8M12 14V15.5M18.5 3.5V5M18.5 11V12.5M3 21C9 20 15 15 21 9`,
            fills: [`M4 12h3v6H4z`, `M10.5 8h3v6h-3z`, `M17 5h3v6h-3z`]
        },
        hiLo: {
            d: `M6 7V17M12 4V14M18 9V20`,
            fills: [`M5 7h2v10H5z`, `M11 4h2v10h-2z`, `M17 9h2v11h-2z`]
        },
        renko: {
            d: `M3.5 15.5h4v4h-4zM7.5 11.5h4v4h-4zM11.5 7.5h4v4h-4zM15.5 11.5h4v4h-4z`
        },
        lineBreak: {
            d: `M4 14h4v5H4zM8 10h4v4H8zM16 9h4v8h-4z`,
            fills: [`M12 5h4v5h-4z`]
        },
        kagi: {
            d: `M4 19V11H9V16H14V5H20V13`
        },
        pointAndFigure: {
            d: `M5.5 5.5l3 3M8.5 5.5l-3 3M5.5 10.5l3 3M8.5 10.5l-3 3M5.5 15.5l3 3M8.5 15.5l-3 3M14.5 9a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M14.5 14a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0`
        },
        rangeBars: {
            d: `M6.5 11V12M6.5 18V19M12 7V8M12 14V15M17.5 3.5V4.5M17.5 10.5V11.5`,
            fills: [`M5 12h3v6H5z`, `M10.5 8h3v6h-3z`, `M16 4.5h3v6h-3z`]
        }
    },
    qi = 1.75,
    Ji = .22,
    Yi = new WeakMap;

function Xi(e) {
    let t = Yi.get(e);
    if (t) return t;
    let n = ``;
    e.soft && (n += `<path d="${e.soft}" fill="currentColor" fill-opacity="0.22" stroke="none"/>`);
    for (let t of e.fills ?? []) n += `<path d="${t}" fill="currentColor" stroke="none"/>`;
    e.d && (n += `<path d="${e.d}"/>`), e.dash && (n += `<path d="${e.dash}" stroke-dasharray="2 2.5"/>`);
    for (let [t, r, i = qi] of e.dots ?? []) n += `<circle cx="${t}" cy="${r}" r="${i}" fill="currentColor" stroke="none"/>`;
    return Yi.set(e, n), n
}

function Zi(e, t) {
    return `<svg xmlns="http://www.w3.org/2000/svg" class="tc-icon" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${Xi(e)}</svg>`
}
export {
    un as $, kt as $n, re as $t, je as A, r as An, ut as At, bn as B, Ui as Bn, Ni as Bt, Cn as C, p as Cn, an as Ct, xi as D, In as Dn, $e as Dt, Fe as E, Ei as En, Wr as Et, ze as F, Xn as Fn, x as Ft, Ce as G, dr as Gn, Gi as Gt, Oe as H, Zi as Hn, Br as Ht, Ti as I, t as In, Wi as It, Q as J, ei as Jn, ct as Jt, pi as K, mt as Kn, _ as Kt, Fn as L, Vr as Ln, Qt as Lt, Di as M, s as Mn, se as Mt, Ln as N, Kr as Nn, Yt as Nt, Mt as O, Pr as On, b as Ot, Fr as P, Jt as Pn, Zn as Pt, be as Q, vi as Qn, Li as Qt, De as R, Gt as Rn, it as Rt, Ae as S, qt as Sn, Zr as St, wi as T, en as Tn, a as Tt, fi as U, Qr as Un, Wt as Ut, yr as V, Zt as Vn, f as Vt, Ct as W, fn as Wn, d as Wt, Ot as X, $r as Xn, Ji as Xt, Vn as Y, dt as Yn, g as Yt, w as Z, z as Zn, nr as Zt, O as _, Hr as _n, Oi as _t, li as a, ci as an, bi as at, pr as b, ae as bn, Ai as bt, B as c, Xt as cn, jr as ct, Dr as d, qi as dn, Ue as dt, Ur as en, lr as et, T as f, fe as fn, ki as ft, pt as g, te as gn, He as gt, ur as h, n as hn, Y as ht, Te as i, we as in, Pe as it, Et as j, ne as jn, c as jt, I as k, Rt as kn, ve as kt, Ne as l, Qn as ln, Pt as lt, ni as m, tr as mn, Bt as mt, zr as n, ui as nn, Si as nt, vn as o, l as on, Or as ot, xe as p, tn as pn, zn as pt, wt as q, S as qn, Xr as qt, Ut as r, yn as rn, Ar as rt, _r as s, Hi as sn, Ci as st, Mi as t, Ee as tn, ii as tt, yi as u, nt as un, X as ut, Se as v, Kt as vn, Rn as vt, q as w, Ki as wn, lt as wt, F as x, Gr as xn, Rr as xt, oi as y, o as yn, zt as yt, di as z, u as zn, e as zt
};