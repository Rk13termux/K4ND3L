import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t as r
} from "./locale-C6Q0WA3I.js";
import {
    i
} from "./i18n-2qSmU8WZ.js";
import {
    t as a
} from "./deriv-feed-hub-_6rhyyUt.js";
import {
    n as o,
    s
} from "./deriv-trading-BN7JZ0z4.js";
var c = e(t(), 1),
    l = /^(Volatility \d+( \(1s\))? Index|Step Index|Boom \d+|Crash \d+)/i,
    u = [`R_75`, `R_10`, `R_25`, `R_50`, `R_100`, `1HZ75V`, `1HZ10V`, `1HZ25V`, `1HZ50V`, `1HZ100V`, `stpRNG`],
    d = new Set([`forex`, `commodities`, `cryptocurrency`, `indices`]),
    f = e => e.broker === `Deriv` && (l.test(e.name) || d.has(e.market ?? ``));

function p(e, t) {
    let n = e => {
        let t = u.indexOf(e);
        return t < 0 ? 99 : t
    };
    return e.filter(e => f(e) && o(t[e.id] ?? []).length > 0).sort((e, t) => n(e.id) - n(t.id) || e.name.localeCompare(t.name, `es`))
}

function m(e, t) {
    let n = Math.max(0, Math.ceil((e - t) / 1e3));
    return `${Math.floor(n/60)}:${String(n%60).padStart(2,`0`)}`
}
var h = n(),
    g = `#22c55e`,
    _ = `#ef4444`,
    v = `#3b82f6`;

function y({
    symbol: e,
    precision: t = 2,
    contracts: n,
    demo: o
}) {
    let l = (0, c.useRef)(null),
        u = i(),
        d = (0, c.useRef)({
            q: u.t.quick,
            intl: r[u.locale]
        });
    d.current = {
        q: u.t.quick,
        intl: r[u.locale]
    };
    let f = (0, c.useRef)([]),
        p = (0, c.useRef)(n);
    p.current = n;
    let y = (0, c.useRef)(new Map),
        b = (0, c.useRef)(new Set);
    return (0, c.useEffect)(() => {
        for (let e of n) e.is_sold ? y.current.has(e.contract_id) || y.current.set(e.contract_id, b.current.has(e.contract_id) ? Date.now() : 0) : b.current.add(e.contract_id)
    }, [n]), (0, c.useEffect)(() => {
        if (o) {
            f.current = o;
            return
        }
        f.current = [];
        let t = new AbortController,
            n = () => {};
        return a().request({
            ticks_history: e,
            end: `latest`,
            count: 300,
            style: `ticks`
        }, t.signal).then(e => {
            let t = e.history,
                n = (t?.times ?? []).map((e, n) => ({
                    time: e * 1e3,
                    price: Number(t?.prices?.[n])
                }));
            f.current = [...n, ...f.current.filter(e => e.time > (n.at(-1)?.time ?? 0))]
        }).catch(() => void 0), n = a().subscribeTicks(e, e => {
            let t = f.current;
            (!t.length || e.time > t[t.length - 1].time) && (t.push(e), t.length > 2e3 && t.splice(0, t.length - 2e3))
        }), () => {
            t.abort(), n()
        }
    }, [e, o]), (0, c.useEffect)(() => {
        let n = 0,
            r = matchMedia(`(prefers-reduced-motion: reduce)`).matches,
            i = e => e.toLocaleString(d.current.intl, {
                minimumFractionDigits: t,
                maximumFractionDigits: t
            }),
            a = () => {
                n = requestAnimationFrame(a);
                let t = l.current;
                if (!t) return;
                let o = devicePixelRatio || 1,
                    c = t.clientWidth,
                    u = t.clientHeight;
                (t.width !== Math.round(c * o) || t.height !== Math.round(u * o)) && (t.width = Math.round(c * o), t.height = Math.round(u * o));
                let h = t.getContext(`2d`);
                if (!h) return;
                h.setTransform(o, 0, 0, o, 0, 0), h.clearRect(0, 0, c, u);
                let b = f.current,
                    x = Date.now();
                if (b.length < 2) {
                    h.fillStyle = `rgba(226,232,240,.6)`, h.font = `13px Sora, sans-serif`, h.textAlign = `center`, h.fillText(d.current.q.loading, c / 2, u / 2);
                    return
                }
                let S = b[b.length - 1],
                    C = p.current.filter(t => t.underlying_symbol === e && t.date_start),
                    w = C.filter(e => !e.is_sold),
                    T = Math.max(0, ...w.map(e => (e.date_expiry ?? 0) * 1e3)),
                    E = Math.max(S.time + 15e3, T + 8e3),
                    D = E - Math.max(12e4, E - Math.min(...w.map(e => e.date_start * 1e3), E) + 2e4),
                    O = b.filter(e => e.time >= D - 2e3),
                    k = O.map(e => e.price).concat(w.map(e => e.entry_spot ?? S.price)),
                    A = Math.min(...k),
                    j = Math.max(...k),
                    M = (j - A || S.price * 5e-4) * .25;
                A -= M, j += M, h.font = `600 11px 'JetBrains Mono', monospace`;
                let N = Math.max(76, h.measureText(i(S.price)).width + 12),
                    P = c - N,
                    F = u - 22,
                    I = e => (e - D) / (E - D) * P,
                    L = e => F - (e - A) / (j - A) * F;
                h.font = `10px 'JetBrains Mono', monospace`, h.fillStyle = `rgba(148,163,184,.75)`, h.strokeStyle = `rgba(148,163,184,.08)`, h.lineWidth = 1;
                let R = [15e3, 3e4, 6e4, 12e4, 3e5].find(e => e / (E - D) * P >= 70) ?? 3e5;
                h.textAlign = `center`;
                for (let e = Math.ceil(D / R) * R; e < E; e += R) {
                    let t = I(e);
                    h.beginPath(), h.moveTo(t, 0), h.lineTo(t, F), h.stroke(), h.fillText(new Date(e).toLocaleTimeString(`es-CO`, {
                        hour12: !1
                    }), t, u - 6)
                }
                h.textAlign = `left`;
                for (let e = 1; e < 5; e++) {
                    let t = A + (j - A) * e / 5,
                        n = L(t);
                    h.beginPath(), h.moveTo(0, n), h.lineTo(P, n), h.stroke(), h.fillText(i(t), P + 6, n + 3)
                }
                h.beginPath(), O.forEach((e, t) => t ? h.lineTo(I(e.time), L(e.price)) : h.moveTo(I(e.time), L(e.price)));
                let z = I(S.time),
                    B = L(S.price);
                h.strokeStyle = v, h.lineWidth = 2, h.lineJoin = `round`, h.stroke(), h.lineTo(z, F), h.lineTo(I(O[0].time), F), h.closePath();
                let V = h.createLinearGradient(0, 0, 0, F);
                V.addColorStop(0, `rgba(59,130,246,.35)`), V.addColorStop(1, `rgba(59,130,246,0)`), h.fillStyle = V, h.fill();
                for (let e of C) {
                    let t = e.date_start * 1e3,
                        n = (e.date_expiry ?? 0) * 1e3,
                        a = e.entry_spot;
                    if (a === null) continue;
                    let o = s(e.contract_type) === `BUY`,
                        c = L(a);
                    if (e.is_sold) {
                        let i = I(n || t);
                        if (i < 0) continue;
                        let a = e.profit >= 0 ? g : _;
                        h.fillStyle = a, h.beginPath(), h.arc(i, c, 4, 0, Math.PI * 2), h.fill();
                        let o = x - (y.current.get(e.contract_id) ?? 0);
                        if (h.font = `600 11px Sora, sans-serif`, h.fillText(`${e.profit>=0?`+`:``}${e.profit.toFixed(2)}`, i + 6, c - 6), o < 2500) {
                            let t = 1 - o / 2500;
                            h.globalAlpha = t, h.font = `700 ${r?28:28+(1-t)*8}px Sora, sans-serif`, h.textAlign = `center`, h.fillStyle = a;
                            let n = Math.abs(e.profit).toLocaleString(d.current.intl, {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                            });
                            h.fillText(`${e.profit>=0?`+`:`−`}${n} USD`, P / 2, F / 2 - (r ? 0 : (1 - t) * 20)), h.textAlign = `left`, h.globalAlpha = 1
                        }
                        continue
                    }
                    let l = o ? S.price > a : S.price < a,
                        u = l ? g : _,
                        f = I(t),
                        p = n ? I(n) : P;
                    h.fillStyle = l ? `rgba(34,197,94,.10)` : `rgba(239,68,68,.10)`, h.fillRect(f, Math.min(c, B), Math.max(1, p - f), Math.abs(B - c) || 1), h.setLineDash([5, 4]), h.strokeStyle = `rgba(226,232,240,.7)`, h.lineWidth = 1, h.beginPath(), h.moveTo(f, c), h.lineTo(P, c), h.stroke(), h.beginPath(), h.moveTo(f, 0), h.lineTo(f, F), h.stroke(), h.setLineDash([]), n && (h.strokeStyle = u, h.beginPath(), h.moveTo(p, 0), h.lineTo(p, F), h.stroke(), h.fillStyle = u, h.font = `600 12px 'JetBrains Mono', monospace`, h.textAlign = `center`, h.fillText(m(n, x), p, 14), h.textAlign = `left`), h.fillStyle = u, h.beginPath(), h.moveTo(f, c + (o ? -10 : 10)), h.lineTo(f - 5, c + (o ? -2 : 2)), h.lineTo(f + 5, c + (o ? -2 : 2)), h.fill(), h.font = `11px Sora, sans-serif`, h.fillStyle = `rgba(226,232,240,.9)`;
                    let v = `${d.current.q.entry} ${i(a)} · ${o?d.current.q.up:d.current.q.down} · ${e.buy_price.toFixed(2)} USD`;
                    h.fillText(v, Math.max(4, Math.min(f + 8, P - h.measureText(v).width - 4)), c + (o ? 14 : -6))
                }
                let H = r ? 0 : x % 1500 / 1500;
                h.fillStyle = `rgba(59,130,246,${.5*(1-H)})`, h.beginPath(), h.arc(z, B, 4 + H * 10, 0, Math.PI * 2), h.fill(), h.fillStyle = v, h.beginPath(), h.arc(z, B, 4, 0, Math.PI * 2), h.fill(), h.fillRect(P, B - 10, N, 20), h.fillStyle = `#fff`, h.font = `600 11px 'JetBrains Mono', monospace`, h.fillText(i(S.price), P + 6, B + 4)
            };
        return n = requestAnimationFrame(a), () => cancelAnimationFrame(n)
    }, [e, t, !!o]), (0, h.jsx)(`canvas`, {
        ref: l,
        className: `block h-full w-full`,
        "aria-label": u.fill(u.t.quick.chartAria, {
            symbol: e
        }),
        role: `img`
    })
}
export {
    f as n, p as r, y as t
};