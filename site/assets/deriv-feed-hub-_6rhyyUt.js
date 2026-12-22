import {
    m as e
} from "./locale-C6Q0WA3I.js";
import {
    i as t
} from "./chart-symbols-BlWr28Ed.js";
var n = `wss://api.derivws.com/trading/v1/options/ws/public`,
    r = 3e4;

function i(e, n, r, i) {
    return {
        ticks_history: e,
        adjust_start_time: 1,
        count: Math.min(5e3, Math.max(1, Math.floor(r))),
        end: i ? Math.max(1, Math.floor(i / 1e3) - 1) : `latest`,
        granularity: t(n).granularity,
        style: `candles`
    }
}

function a() {
    return {
        active_symbols: `brief`
    }
}

function o(e) {
    let t = new Map;
    for (let n of e) {
        let e = n.underlying_symbol || n.symbol,
            r = n.underlying_symbol_name || n.display_name;
        if (!e || !r) continue;
        let i = Number(n.pip_size || n.pip),
            a = Number.isFinite(i) && i > 0 ? Math.max(0, Math.ceil(Math.log10(1 / i) - 1e-9)) : 2;
        t.set(e, {
            id: e,
            name: r,
            broker: `Deriv`,
            precision: a,
            ...Number.isFinite(i) && i > 0 ? {
                pipSize: i
            } : {},
            ...n.market ? {
                market: n.market
            } : {},
            ...n.submarket ? {
                submarket: n.submarket
            } : {},
            ...n.exchange_is_open == null ? {} : {
                open: n.exchange_is_open === 1 && n.is_trading_suspended !== 1
            }
        })
    }
    return [...t.values()].sort((e, t) => e.name.localeCompare(t.name, `es`))
}

function s(e) {
    return e.map(e => ({
        time: Number(e.epoch) * 1e3,
        open: Number(e.open),
        high: Number(e.high),
        low: Number(e.low),
        close: Number(e.close),
        volume: 0
    })).filter(e => [e.time, e.open, e.high, e.low, e.close].every(Number.isFinite)).sort((e, t) => e.time - t.time)
}

function c(e, t) {
    let n = Number(e.open_time);
    if (Number.isFinite(n) && n > 0) return n;
    let r = Number(e.epoch);
    return Number.isFinite(r) && t > 0 ? Math.floor(r / t) * t : null
}
var l = (e, t) => `${e}|${t}`;

function u() {
    let e = new Map;
    return {
        add(t, n) {
            let r = e.get(t);
            return r ? (r.listeners.add(n), !1) : (e.set(t, {
                listeners: new Set([n]),
                subscriptionId: null
            }), !0)
        },
        remove(t, n) {
            let r = e.get(t);
            return !r || (r.listeners.delete(n), r.listeners.size) ? null : (e.delete(t), r.subscriptionId ?? ``)
        },
        confirm(t, n) {
            let r = e.get(t);
            return r ? (r.subscriptionId = n, !0) : !1
        },
        listeners(t) {
            return [...e.get(t)?.listeners ?? []]
        },
        keys() {
            return [...e.keys()]
        },
        clearIds() {
            e.forEach(e => {
                e.subscriptionId = null
            })
        },
        size() {
            return e.size
        }
    }
}

function d(t = () => new WebSocket(n)) {
    let i = null,
        a = !1,
        o = 0,
        d = null,
        f = null,
        p = null,
        m = [],
        h = new Map,
        g = new Map,
        _ = u(),
        v = new Set,
        y = 0,
        b = u(),
        x = e => b.listeners(l(e, 0)),
        S = e => {
            let t = JSON.stringify(e);
            i && a ? i.send(t) : (m.push(t), T())
        },
        C = e => {
            let [t, n] = e.split(`|`), r = ++o;
            if (g.set(r, e), n === `tick`) {
                S({
                    ticks: t,
                    subscribe: 1,
                    req_id: r
                });
                return
            }
            S({
                ticks_history: t,
                adjust_start_time: 1,
                count: 1,
                end: `latest`,
                granularity: Number(n),
                style: `candles`,
                subscribe: 1,
                req_id: r
            })
        },
        w = () => {
            f && clearTimeout(f), f = setTimeout(() => {
                if (!_.size() && !h.size) {
                    let e = i;
                    i = null, a = !1, d && clearInterval(d), e?.close()
                }
            }, 3e4)
        };

    function T() {
        if (i) return;
        y++;
        let n = t();
        i = n, a = !1, v.forEach(e => e(`connecting`)), n.onopen = () => {
            i === n && (a = !0, v.forEach(e => e(`connected`)), m.splice(0).forEach(e => n.send(e)), d = setInterval(() => {
                a && n.send(JSON.stringify({
                    ping: 1
                }))
            }, r))
        }, n.onmessage = t => {
            let n;
            try {
                n = JSON.parse(String(t.data))
            } catch {
                return
            }
            if (n.req_id && g.has(n.req_id)) {
                let e = g.get(n.req_id);
                g.delete(n.req_id);
                let t = n.subscription?.id,
                    r = e.endsWith(`|tick`) ? null : _;
                t && (r ? !r.confirm(e, t) : !b.confirm(l(e.split(`|`)[0], 0), t)) && S({
                    forget: t
                });
                return
            }
            if (n.req_id && h.has(n.req_id)) {
                let t = h.get(n.req_id);
                h.delete(n.req_id), n.error ? t.reject(Error(n.error.message || e.se3f82214d321)) : t.resolve(n), !_.size() && !h.size && w();
                return
            }
            if (n.tick) {
                let {
                    symbol: e,
                    quote: t,
                    epoch: r,
                    bid: i,
                    ask: a
                } = n.tick;
                if (e && Number.isFinite(Number(t)) && r) {
                    let n = Number(i) > 0 && Number(a) >= Number(i) ? {
                        bid: Number(i),
                        ask: Number(a)
                    } : {};
                    x(e).forEach(e => e({
                        time: Number(r) * 1e3,
                        price: Number(t),
                        ...n
                    }))
                }
                return
            }
            if (n.ohlc) {
                let e = Number(n.ohlc.granularity),
                    t = n.ohlc.symbol;
                if (!t || !e) return;
                let r = c(n.ohlc, e);
                if (r === null) return;
                let i = s([{
                    ...n.ohlc,
                    epoch: r
                }])[0];
                if (!i) return;
                _.listeners(l(t, e)).forEach(t => t(i, e))
            }
        }, n.onerror = () => void 0, n.onclose = () => {
            i === n && (i = null, a = !1, d && clearInterval(d), h.forEach(t => t.reject(Error(e.s66d1bb3acc45))), h.clear(), g.clear(), v.forEach(e => e(`disconnected`)), _.clearIds(), b.clearIds(), b.size() && setTimeout(() => b.keys().forEach(e => C(`${e.split(`|`)[0]}|tick`)), 2e3), _.size() && (p = setTimeout(() => {
                p = null, _.keys().forEach(C)
            }, 2e3)))
        }
    }
    return {
        request(t, n) {
            return new Promise((r, i) => {
                let a = ++o,
                    s = setTimeout(() => {
                        h.delete(a), i(Error(e.s004a055e4b4a))
                    }, 15e3),
                    c = () => {
                        clearTimeout(s), n?.removeEventListener(`abort`, l)
                    },
                    l = () => {
                        h.delete(a), c(), i(new DOMException(`Consulta cancelada`, `AbortError`))
                    };
                if (n?.aborted) {
                    l();
                    return
                }
                n?.addEventListener(`abort`, l, {
                    once: !0
                }), h.set(a, {
                    resolve: e => {
                        c(), r(e)
                    },
                    reject: e => {
                        c(), i(e)
                    }
                }), S({
                    ...t,
                    req_id: a
                })
            })
        },
        subscribe(e, t, n) {
            let r = l(e, t);
            f &&= (clearTimeout(f), null), _.add(r, n) && C(r);
            let i = !1;
            return () => {
                if (i) return;
                i = !0;
                let e = _.remove(r, n);
                e && S({
                    forget: e
                }), !_.size() && !h.size && w(), !_.size() && p && (clearTimeout(p), p = null)
            }
        },
        subscribeTicks(e, t) {
            let n = l(e, 0);
            f &&= (clearTimeout(f), null), b.add(n, t) && C(`${e}|tick`);
            let r = !1;
            return () => {
                if (r) return;
                r = !0;
                let e = b.remove(n, t);
                e && S({
                    forget: e
                })
            }
        },
        onState(e) {
            return v.add(e), () => {
                v.delete(e)
            }
        },
        stats: () => ({
            sockets: y,
            live: _.size(),
            open: !!i
        })
    }
}
var f = null;

function p() {
    return f ??= d(), f
}
var m = null;

function h(t) {
    return m ??= p().request(a()).then(t => {
        let n = o(t.active_symbols ?? []);
        if (!n.length) throw Error(e.sc366dcb99bc0);
        return n
    }).catch(e => {
        throw m = null, e
    }), t ? Promise.race([m, new Promise((e, n) => t.addEventListener(`abort`, () => n(new DOMException(`Consulta cancelada`, `AbortError`)), {
        once: !0
    }))]) : m
}
async function g(e, t, n, r, a) {
    return s((await p().request(i(e, t, n, r), a)).candles ?? [])
}

function _(e, n, r) {
    let i = t(n).granularity,
        a = null,
        o = p().onState(e => r.connection(e));
    r.connection(`connected`);
    let s = p().subscribe(e, i, e => {
        a && e.time > a.time && r.bar(a, !0), a = e, r.bar(e, !1)
    });
    return () => {
        o(), s()
    }
}
export {
    _ as i, g as n, h as r, p as t
};