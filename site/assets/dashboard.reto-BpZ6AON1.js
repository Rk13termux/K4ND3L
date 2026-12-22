import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    n as r
} from "./dist-u0zabGr-.js";
import {
    t as i
} from "./link-7VJ9-hJf.js";
import {
    t as a
} from "./useServerFn-DeGsIdPT.js";
import {
    t as o
} from "./useQuery-DZX1ORc6.js";
import {
    t as s
} from "./useMutation-CPeVjqYG.js";
import {
    n as c
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    m as l
} from "./locale-C6Q0WA3I.js";
import {
    a as u
} from "./i18n-2qSmU8WZ.js";
import {
    t as d
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as f
} from "./arrow-right-B_83Z31W.js";
import {
    n as p,
    t as m
} from "./flask-conical-m_qHfXck.js";
import {
    t as ee
} from "./bot-BXu8SCN0.js";
import {
    t as h
} from "./calendar-days-bP68sD1I.js";
import {
    t as g
} from "./chart-column-B1-coVp1.js";
import {
    t as _
} from "./chart-line-D8v6fMJ3.js";
import {
    t as v
} from "./check-DUzLft2-.js";
import {
    i as y,
    n as b,
    o as x,
    s as te,
    t as S
} from "./select-DBx0do0-.js";
import {
    A as ne,
    a as C,
    c as re,
    d as w,
    f as T,
    i as ie,
    l as E,
    o as ae,
    p as oe,
    r as se,
    s as ce,
    t as le,
    u as ue
} from "./use-panel-fold-C4OQ8oXr.js";
import {
    t as de
} from "./credit-card-DxsaiKFE.js";
import {
    G as fe,
    K as pe,
    _ as D,
    d as O,
    f as me,
    g as he,
    h as ge,
    i as _e,
    l as ve,
    m as ye,
    p as be,
    t as xe,
    u as Se
} from "./lot-memory-BKWA_pcS.js";
import {
    t as k
} from "./gift-BcT830X8.js";
import {
    t as Ce
} from "./graduation-cap-NhBMlRp3.js";
import {
    t as we
} from "./history-DdFKSXYu.js";
import {
    t as Te
} from "./layers-4Ab7nPUq.js";
import {
    t as Ee
} from "./lock-BRLSzuRK.js";
import {
    n as De
} from "./use-dictation-_LwzAr0s.js";
import {
    t as Oe
} from "./plus-BNl_c3MO.js";
import {
    t as ke
} from "./shield-alert-DV3FW_he.js";
import {
    t as A
} from "./trophy-BO1ZxXRs.js";
import {
    t as Ae
} from "./wallet-Cws1vQEr.js";
import {
    t as je
} from "./x-Ca27jb9A.js";
import {
    t as j
} from "./button-D_zBAAAP.js";
import {
    t as Me
} from "./input-Dd2LDwMy.js";
import {
    t as Ne
} from "./switch-8LafqpRW.js";
import {
    t as Pe
} from "./dashboard.reto-DwQ4YRzC.js";
import {
    o as Fe
} from "./vigia.functions-Ddw26ghm.js";
import {
    n as Ie
} from "./chart-symbols-BlWr28Ed.js";
import {
    t as Le
} from "./deriv-feed-hub-_6rhyyUt.js";
import {
    n as M,
    o as Re,
    r as ze,
    t as N
} from "./dialog-sXLqhDea.js";
import {
    i as Be
} from "./chart-analysis-drawings-Djn9Hhc7.js";
import {
    t as Ve
} from "./use-profile-DHP0gbI3.js";
import {
    n as He
} from "./StatCard-D2tzAnDU.js";
import {
    t as Ue
} from "./use-entitlement-5Ezer2vJ.js";
import {
    t as We
} from "./checkbox-KUCfBMDi.js";
import {
    t as Ge
} from "./use-ui-colors-DhH1QVRS.js";
import {
    a as Ke,
    o as P
} from "./ui-colors-6Bmjm_VI.js";
import {
    n as qe,
    r as F
} from "./credit-packs-B-I6IIOO.js";
import {
    r as Je,
    t as Ye
} from "./bold.functions-D-vZbMNi.js";
import {
    i as I,
    n as Xe,
    t as L
} from "./price-format-C3gM1W5A.js";
import {
    C as Ze,
    h as Qe,
    l as R,
    m as $e,
    p as et,
    u as tt,
    w as z,
    y as B
} from "./challenge.functions-BeLWlnZb.js";
import {
    i as nt,
    n as rt,
    r as it,
    t as at
} from "./challenge-DRoiWFoU.js";
import {
    n as ot,
    t as st
} from "./challenge-market-Bw3MKhyJ.js";
import {
    r as ct,
    t as lt
} from "./use-media-BTs9hJDV.js";
import {
    t as ut
} from "./SymbolPicker-DvkEW6ng.js";
var dt = d(`circle-plus`, [
        [`circle`, {
            cx: `12`,
            cy: `12`,
            r: `10`,
            key: `1mglay`
        }],
        [`path`, {
            d: `M8 12h8`,
            key: `1wcyev`
        }],
        [`path`, {
            d: `M12 8v8`,
            key: `napkw2`
        }]
    ]),
    V = e(t(), 1),
    ft = 1e3;

function pt(e, t) {
    let n = t?.at ? Date.parse(t.at) : NaN,
        r = t?.bid != null && t.ask != null && Number.isFinite(n) ? {
            bid: t.bid,
            ask: t.ask,
            receivedAt: n,
            at: n
        } : void 0;
    return e && (!r || e.receivedAt >= r.receivedAt) ? e : r
}

function mt(e, t, n) {
    if (!e || !t) return e;
    let r = ot({
        bid: e.bid,
        ask: e.ask,
        at: e.receivedAt
    }, t, n);
    return r.bid === e.bid && r.ask === e.ask ? e : {
        ...e,
        bid: r.bid,
        ask: r.ask
    }
}
var H = (e, t) => !!e && t - e.receivedAt <= 1e4;

function ht(e, t, n, r) {
    return t !== `deriv` || e === `cerrado` || e === `desactivado` || !n ? e : H(n, r) ? `en_vivo` : `en_pausa`
}

function gt(e, t, n) {
    if (!H(t, n)) return {
        price: e.last_price,
        floating: e.floating,
        live: !1
    };
    let r = e.side === `buy` ? t.bid : t.ask;
    return {
        price: r,
        floating: nt({
            side: e.side,
            lot: e.lot,
            openPrice: e.open_price,
            tickSize: e.tick_size,
            tickValue: e.tick_value
        }, r),
        live: !0
    }
}

function _t(e, t) {
    let n = Math.round(t.reduce((e, t) => e + t, 0) * 100) / 100;
    return {
        floating: n,
        equity: Math.round((e + n) * 100) / 100
    }
}

function vt(e, t) {
    if (t == null) return !1;
    let n = e.side === `buy` ? e.sl : e.tp,
        r = e.side === `buy` ? e.tp : e.sl;
    return n != null && t <= n || r != null && t >= r
}
var U = e => Math.max(0, Math.min(100, Math.round(e * 10) / 10)),
    W = e => Math.round(e * 100) / 100;

function yt(e, t, n) {
    let r = it(e),
        i = W(n - e.capital),
        a = r.level2 - e.capital,
        o = Math.max(0, W(t - n)),
        s = Math.max(0, W(e.capital - n)),
        c = W(e.capital - r.floor);
    return {
        gain: i,
        gainPct: Math.round(i / e.capital * 1e3) / 10,
        goal: a > 0 ? U(i / a * 100) : 0,
        level1At: a > 0 ? U((r.level1 - e.capital) / a * 100) : 0,
        level1: r.level1,
        level2: r.level2,
        floor: r.floor,
        dayLost: o,
        dayLimit: r.dayLoss,
        dayUsed: r.dayLoss > 0 ? U(o / r.dayLoss * 100) : 0,
        totalLost: s,
        totalLimit: c,
        totalUsed: c > 0 ? U(s / c * 100) : 0
    }
}
var G = n(),
    bt = `Otra cuenta simulada gratis`,
    K = e => e && !/por definir|sin premio/i.test(e) ? e.trim() : ``;

function xt({
    account: e,
    equity: t
}) {
    let {
        locale: n
    } = u(), r = e.challenge.rules, i = e.progress, a = yt(r, i.dayStart, t), o = (e, t = !1) => `${L(e,n,t)} USD`, s = e.status !== `en_curso` && e.status !== `no_aprobado` || !!e.level1_at, c = e.status === `nivel_2`, l = K(e.challenge.prize), d = [{
        at: a.level1At,
        label: `Nivel 1 · +${r.level1Pct} %`,
        goal: o(a.level1),
        reward: e.prizeAccount ? `Queda marcado en el ranking` : bt,
        done: s
    }, {
        at: 100,
        label: `Nivel 2 · +${r.level2Pct} %`,
        goal: o(a.level2),
        reward: l || `Cuenta aprobada`,
        done: c
    }], f = [{
        id: `dia`,
        label: `Pérdida de hoy`,
        used: a.dayUsed,
        lost: a.dayLost,
        limit: a.dayLimit,
        note: i.blockedToday ? `Bloqueada hasta mañana, 00:00 hora de Colombia` : `Máximo ${r.dailyLossPct} % al día: al llegar se cierran tus posiciones y descansa hasta mañana`
    }, {
        id: `total`,
        label: `Pérdida total`,
        used: a.totalUsed,
        lost: a.totalLost,
        limit: a.totalLimit,
        note: `Máximo ${r.totalLossPct} %: si el patrimonio baja de ${o(a.floor)} la cuenta queda no aprobada`
    }];
    return (0, G.jsxs)(`section`, {
        className: `reto-track`,
        "aria-label": `Condiciones del reto`,
        "data-testid": `reto-track`,
        children: [(0, G.jsxs)(`div`, {
            className: `reto-track-head`,
            children: [(0, G.jsxs)(`p`, {
                children: [(0, G.jsx)(A, {
                    size: 15
                }), (0, G.jsx)(`b`, {
                    children: `Metas`
                }), (0, G.jsxs)(`span`, {
                    className: a.gain >= 0 ? `text-profit` : `text-loss`,
                    children: [o(a.gain, !0), ` · `, L(a.gainPct, n, !0), ` %`]
                })]
            }), (0, G.jsxs)(`p`, {
                className: `text-muted-foreground`,
                children: [(0, G.jsx)(h, {
                    size: 14
                }), `Días operados `, (0, G.jsxs)(`b`, {
                    className: `text-foreground`,
                    children: [i.days, ` / `, r.minDays]
                }), (0, G.jsx)(`span`, {
                    className: `max-sm:hidden`,
                    children: `· mínimo para el nivel 2`
                })]
            })]
        }), (0, G.jsxs)(`div`, {
            className: `reto-line reto-line-gain`,
            role: `progressbar`,
            "aria-label": `Avance hacia el nivel 2`,
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": a.goal,
            children: [(0, G.jsx)(`i`, {
                style: {
                    width: `${a.goal}%`
                }
            }), d.map(e => (0, G.jsx)(`span`, {
                className: `reto-stop`,
                "data-done": e.done || a.goal >= e.at,
                style: {
                    left: `${e.at}%`
                },
                children: e.done ? (0, G.jsx)(v, {
                    size: 12
                }) : (0, G.jsx)(k, {
                    size: 12
                })
            }, e.label))]
        }), (0, G.jsxs)(`ol`, {
            className: `reto-stops`,
            children: [(0, G.jsxs)(`li`, {
                children: [(0, G.jsx)(`b`, {
                    children: `Inicio`
                }), (0, G.jsx)(`small`, {
                    children: o(r.capital)
                })]
            }), d.map(e => (0, G.jsxs)(`li`, {
                "data-done": e.done,
                children: [(0, G.jsx)(`b`, {
                    children: e.label
                }), (0, G.jsx)(`small`, {
                    children: e.goal
                }), (0, G.jsxs)(`em`, {
                    children: [(0, G.jsx)(k, {
                        size: 12
                    }), e.reward]
                })]
            }, e.label))]
        }), (0, G.jsx)(`div`, {
            className: `reto-track-head mt-3`,
            children: (0, G.jsxs)(`p`, {
                children: [(0, G.jsx)(ke, {
                    size: 15
                }), (0, G.jsx)(`b`, {
                    children: `Límites de pérdida`
                })]
            })
        }), (0, G.jsx)(`div`, {
            className: `reto-losses`,
            children: f.map(e => (0, G.jsxs)(`div`, {
                children: [(0, G.jsxs)(`p`, {
                    children: [(0, G.jsx)(`span`, {
                        children: e.label
                    }), (0, G.jsxs)(`b`, {
                        className: e.used >= 60 ? `text-loss` : ``,
                        children: [L(e.lost, n), ` / `, o(e.limit)]
                    })]
                }), (0, G.jsx)(`div`, {
                    className: `reto-line reto-line-loss`,
                    role: `progressbar`,
                    "aria-label": e.label,
                    "aria-valuemin": 0,
                    "aria-valuemax": 100,
                    "aria-valuenow": e.used,
                    children: (0, G.jsx)(`i`, {
                        style: {
                            width: `${e.used}%`
                        }
                    })
                }), (0, G.jsx)(`small`, {
                    children: e.note
                })]
            }, e.id))
        })]
    })
}

function St({
    orderId: e,
    name: t,
    kind: n,
    value: r,
    digits: i,
    locale: a,
    disabled: o,
    onOrder: s
}) {
    if (r == null) return (0, G.jsx)(G.Fragment, {
        children: `—`
    });
    let c = n === `sl` ? `SL` : `TP`;
    return (0, G.jsxs)(`span`, {
        className: `inline-flex items-center justify-end gap-1 whitespace-nowrap`,
        children: [(0, G.jsx)(`span`, {
            children: I(r, i, a)
        }), (0, G.jsx)(j, {
            type: `button`,
            size: `icon`,
            variant: `ghost`,
            className: `h-8 w-8 shrink-0 text-muted-foreground hover:text-loss`,
            "aria-label": `Quitar ${c} de ${t}`,
            title: `Quitar ${c}`,
            disabled: o,
            onClick: () => s(n === `sl` ? {
                kind: `levels`,
                order: e,
                sl: null
            } : {
                kind: `levels`,
                order: e,
                tp: null
            }),
            children: (0, G.jsx)(je, {
                className: `h-3.5 w-3.5`
            })
        })]
    })
}

function Ct(e) {
    let [t, n] = (0, V.useState)({}), [r, i] = (0, V.useState)(0), a = [...new Set(e)].sort().join(`,`);
    return (0, V.useEffect)(() => {
        if (!a) return;
        let e = a.split(`,`).map(e => Le().subscribeTicks(e, t => {
            let r = t.bid ?? t.price,
                a = t.ask ?? t.price;
            if (r > 0 && a >= r) {
                let o = Date.now();
                i(o), n(n => ({
                    ...n,
                    [e]: {
                        bid: r,
                        ask: a,
                        receivedAt: o,
                        at: t.time
                    }
                }))
            }
        }));
        return () => e.forEach(e => e())
    }, [a]), (0, V.useEffect)(() => {
        i(Date.now());
        let e = setInterval(() => i(Date.now()), 1e3);
        return () => clearInterval(e)
    }, []), {
        quotes: t,
        now: r
    }
}
var wt = [];

function Tt({
    account: e,
    open: t,
    market: n,
    busy: i,
    sending: s,
    onOrder: c,
    onSymbol: d,
    onReview: f,
    liveTicks: p
}) {
    let {
        locale: h,
        _tx: g
    } = u(), v = e.challenge.symbols.filter(e => e.enabled !== !1), [y, b] = (0, V.useState)(v[0]?.id ?? ``), [x, te] = (0, V.useState)(`5m`), [S, de] = (0, V.useState)(null), [k, Ce] = (0, V.useState)(() => Be.filter(e => e.on).map(e => e.id)), [we, Ee] = (0, V.useState)(!1), [Oe, ke] = (0, V.useState)(0), [A, Ae] = (0, V.useState)(0), [Me, Ne] = (0, V.useState)(!1), Pe = (0, V.useRef)(null), Le = ct(lt), M = Ue(), Re = pe(), ze = Ve(), N = M.ready && !M.can(`charts_full`), He = M.ready && !M.can(`chart_trading`), We = (0, V.useMemo)(() => ({
        restricted: He,
        plain: N,
        indicators: Re.data ?? []
    }), [He, N, Re.data]), Ge = a(Fe), Ke = o({
        queryKey: [`vigia-pulse`],
        queryFn: () => Ge(),
        refetchInterval: 15e3,
        retry: 1,
        enabled: M.ready && !N
    }), P = (0, V.useMemo)(() => Ke.data?.avisos ?? [], [Ke.data]), [qe, F] = (0, V.useState)(String(v[0]?.lotMin ?? .01)), [Je, Ye] = (0, V.useState)(``), [Xe, Ze] = (0, V.useState)(``), R = oe(h), $e = ct(`(min-width: 1280px)`), et = le(`order`, ze.data?.profile?.id), [tt, z] = (0, V.useState)(!1);
    (0, V.useEffect)(() => {
        v.some(e => e.id === y) || b(v[0]?.id ?? ``)
    }, [e.id, y, v]);
    let B = v.find(e => e.id === y) ?? v[0];
    (0, V.useEffect)(() => {
        B && d(B.id)
    }, [B?.id]);
    let nt = B ? n[B.id]?.source === `deriv` : !1;
    (0, V.useEffect)(() => {
        F(String(B?.lotMin ?? .01)), Ye(``), Ze(``), z(!1), de(null)
    }, [y, B?.lotMin]);
    let rt = (0, V.useMemo)(() => ({
            id: `reto-${e.id}`,
            symbol: y,
            timeframe: x,
            layers: k
        }), [e.id, y, x, k]),
        it = S?.bars.at(-1)?.close ?? null,
        at = (0, V.useCallback)(e => {
            v.some(t => t.id === e) ? b(e) : (r.error(`Ese instrumento no está en este reto.`), Ae(e => e + 1))
        }, [v]),
        ot = (0, V.useCallback)(() => void 0, []),
        dt = v.map(e => `${e.id}:${e.name}:${e.digits}:${e.server??``}`).join(`|`),
        U = ze.data?.profile?.id ?? null,
        W = (0, V.useMemo)(() => v.map(e => ({
            id: e.id,
            name: e.name,
            broker: /weltrade/i.test(e.server ?? ``) ? `Weltrade` : `Deriv`,
            precision: e.digits
        })), [dt]),
        bt = (0, V.useMemo)(() => ({
            userId: U,
            accountId: null
        }), [U]),
        {
            quotes: K,
            now: Tt
        } = Ct([...B ? [B.id] : [], ...t.map(e => e.symbol)].filter(e => n[e]?.source === `deriv`));
    p.current = K;
    let Et = [...new Set([y, ...t.map(e => e.symbol)])].filter(e => n[e]?.source === `asesor`).sort().join(`,`),
        Dt = a(Qe),
        Ot = o({
            queryKey: [`challenge-prices`, e.id, Et],
            queryFn: () => Dt({
                data: {
                    account: e.id,
                    symbols: Et.split(`,`)
                }
            }),
            enabled: !!Et && !e.closed,
            refetchInterval: ft,
            refetchIntervalInBackground: !1,
            retry: !1
        }),
        kt = e => n[e]?.source === `deriv` ? mt(K[e], n[e]?.spread, v.find(t => t.id === e)?.digits ?? 2) : pt(Ot.data?.[e], n[e]),
        At = e => ht(n[e]?.state ?? `en_pausa`, n[e]?.source, K[e], Tt),
        jt = B ? kt(B.id) : void 0,
        q = B ? At(B.id) : `en_pausa`,
        J = B ? jt && q === `en_vivo` ? {
            ...n[B.id],
            bid: jt.bid,
            ask: jt.ask
        } : n[B.id] : void 0,
        Y = t.map(e => ({
            order: e,
            ...gt(e, kt(e.symbol), Tt),
            digits: v.find(t => t.id === e.symbol)?.digits ?? 2
        })),
        X = _t(e.balance, Y.map(e => e.floating)),
        Mt = e => {
            let t = K[e.symbol];
            c({
                kind: `close`,
                order: e.id,
                ...H(t, Date.now()) && t.at ? {
                    screen: {
                        bid: t.bid,
                        ask: t.ask,
                        at: t.at
                    }
                } : {}
            })
        },
        Nt = e => {
            let t = Y.filter(t => !e || t.order.symbol === e);
            if (!t.length) return;
            let n = Object.fromEntries([...new Set(t.map(e => e.order.symbol))].flatMap(e => {
                let t = K[e];
                return H(t, Date.now()) && t.at ? [
                    [e, {
                        bid: t.bid,
                        ask: t.ask,
                        at: t.at
                    }]
                ] : []
            }));
            c({
                kind: `close_all`,
                ids: t.map(e => e.order.id),
                ...e ? {
                    symbol: e
                } : {},
                ...Object.keys(n).length ? {
                    screens: n
                } : {}
            })
        },
        Pt = Y.filter(e => e.order.symbol === y).length,
        Ft = yt(e.challenge.rules, e.progress.dayStart, X.equity),
        It = !e.closed && !e.progress.blockedToday && Y.some(e => e.live) && (Ft.dayLost >= Ft.dayLimit || X.equity <= Ft.floor) || Y.some(e => e.live && vt(e.order, e.price)),
        Lt = (0, V.useRef)(0);
    (0, V.useEffect)(() => {
        It && Date.now() - Lt.current > 2e3 && (Lt.current = Date.now(), f())
    }, [It, Tt]);
    let Z = xe(qe),
        Rt = xe(Je),
        zt = xe(Xe),
        Q = B?.lotMin ?? .01,
        $ = B?.lotMax ?? 1 / 0,
        Bt = B?.lotStep ?? .01,
        Vt = B ? me(Z, Q, $, Bt) : `empty`,
        Ht = (Se(J?.bid ?? it, Rt, zt) === `buy` ? J?.ask : J?.bid) ?? it,
        Ut = B && B.tickSize > 0 && Z ? B.tickValue / B.tickSize * Z : null,
        Wt = ye({
            entry: Ht,
            sl: Rt,
            per: Ut,
            balance: e.balance
        }),
        Gt = tt ? ve({
            entry: Ht,
            sl: Rt,
            tp: zt,
            volume: Z,
            per: Ut
        }) : null,
        Kt = () => {
            if (tt) {
                z(!1);
                return
            }
            if (Rt == null && zt == null && Ht != null && B) {
                let e = be({
                    entry: Ht,
                    range: D(S?.bars ?? []) ?? Ht * .001,
                    digits: B.digits
                });
                Ye(String(e.sl)), Ze(String(e.tp))
            }
            z(!0)
        },
        qt = [...Y.filter(e => e.order.symbol === y).map(({
            order: e,
            price: t,
            floating: n
        }) => ({
            id: e.id,
            side: e.side,
            entry: e.open_price,
            sl: e.sl,
            tp: e.tp,
            pnl: n,
            price: t,
            openedAt: Date.parse(e.opened_at),
            volume: e.lot,
            per: e.tick_size > 0 ? e.tick_value / e.tick_size * e.lot : null,
            label: `Simulada · ${e.side===`buy`?`Compra`:`Venta`} ${e.lot}`
        })), ...Gt ? [Gt] : []],
        Jt = (0, V.useMemo)(() => B ? {
            marks: qt,
            words: {
                real: `Nivel simulado`,
                label: (e, t, n) => ne({
                    kind: e,
                    price: I(t, B.digits, h),
                    read: n,
                    currency: `USD`,
                    money: (e, t) => L(e, h, t),
                    words: {
                        top: `tope`,
                        none: `sin tope por operación`
                    }
                })
            },
            digits: B.digits,
            orders: [],
            multiplier: B.tickSize > 0 ? B.tickValue / B.tickSize : 1,
            onModifyPosition: (e, t) => {
                if (e === `nueva-orden`) {
                    t.stopLoss !== void 0 && Ye(t.stopLoss == null ? `` : String(t.stopLoss)), t.takeProfit !== void 0 && Ze(t.takeProfit == null ? `` : String(t.takeProfit));
                    return
                }
                c({
                    kind: `levels`,
                    order: e,
                    ...t.stopLoss === void 0 ? {} : {
                        sl: t.stopLoss
                    },
                    ...t.takeProfit === void 0 ? {} : {
                        tp: t.takeProfit
                    }
                })
            },
            onClosePosition: e => {
                let n = t.find(t => t.id === e);
                n && Mt(n)
            },
            onCancelOrder: e => {
                e === `nueva-orden` && z(!1)
            },
            onModifyOrder: () => void 0,
            onPositionTool: () => void 0
        } : null, [B, qt.map(e => `${e.id}:${e.pnl}:${e.sl}:${e.tp}:${e.id===`nueva-orden`?`${e.entry}:${e.per}`:``}`).join(`|`), h, i]),
        Yt = e => {
            if (!B) return;
            let t = K[B.id];
            Z != null && (z(!1), c({
                kind: `open`,
                symbol: B.id,
                side: e,
                lot: Z,
                sl: Rt,
                tp: zt,
                ...H(t, Date.now()) && t.at ? {
                    screen: {
                        bid: t.bid,
                        ask: t.ask,
                        at: t.at
                    }
                } : {}
            }))
        },
        Xt = W.map(e => At(e.id)).join(`|`),
        Zt = (0, V.useMemo)(() => (0, G.jsx)(ut, {
            symbols: W,
            value: y,
            selectedName: W.find(e => e.id === y)?.name ?? `Instrumento`,
            onChange: b,
            label: `Instrumento simulado`,
            className: `w-[min(280px,100%)]`,
            dot: e => {
                let t = At(e);
                return {
                    tone: t === `en_vivo` ? `live` : t === `cerrado` ? `closed` : `paused`,
                    label: st[t]
                }
            }
        }), [y, W, Xt]),
        Qt = i || e.closed || e.progress.blockedToday || q !== `en_vivo`;
    return (0, G.jsxs)(G.Fragment, {
        children: [(0, G.jsx)(xt, {
            account: e,
            equity: X.equity
        }), (0, G.jsxs)(`div`, {
            className: `grid min-w-0 gap-3 xl:grid-cols-[minmax(0,1fr)_auto]`,
            children: [(0, G.jsxs)(`section`, {
                className: `min-w-0 overflow-hidden rounded-xl border bg-card shadow-card`,
                children: [(0, G.jsxs)(`div`, {
                    className: `flex flex-wrap items-center gap-2 border-b p-3`,
                    children: [Zt, (0, G.jsx)(`div`, {
                        className: `flex max-w-full gap-1 overflow-x-auto`,
                        "aria-label": `Temporalidad simulada`,
                        children: Ie.map(e => (0, G.jsx)(j, {
                            type: `button`,
                            size: `sm`,
                            variant: x === e.id ? `default` : `ghost`,
                            "aria-pressed": x === e.id,
                            onClick: () => te(e.id),
                            children: e.label
                        }, e.id))
                    }), (0, G.jsxs)(j, {
                        type: `button`,
                        size: `sm`,
                        className: `ml-auto`,
                        disabled: !S?.barsReady,
                        onClick: () => ke(e => e + 1),
                        children: [(0, G.jsx)(ee, {}), g(l.sbf74738a1adc)]
                    }), !N && (0, G.jsxs)(j, {
                        type: `button`,
                        size: `sm`,
                        variant: `outline`,
                        "aria-expanded": we,
                        onClick: () => Ee(e => !e),
                        children: [(0, G.jsx)(Te, {}), g(l.sea7909c30f9f)]
                    }), Le && (0, G.jsxs)(G.Fragment, {
                        children: [(0, G.jsxs)(j, {
                            type: `button`,
                            size: `sm`,
                            variant: `outline`,
                            onClick: () => Pe.current?.indicators(),
                            children: [(0, G.jsx)(_, {}), `Indicadores`]
                        }), (0, G.jsxs)(j, {
                            type: `button`,
                            size: `sm`,
                            variant: Me ? `secondary` : `outline`,
                            "aria-pressed": Me,
                            onClick: () => {
                                Pe.current?.draw(!Me), Ne(!Me)
                            },
                            children: [(0, G.jsx)(De, {}), `Dibujar`]
                        })]
                    }), (0, G.jsxs)(`span`, {
                        className: `rounded-full border border-gold/40 bg-gold/10 px-3 py-1 font-mono text-xs text-gold`,
                        children: [(0, G.jsx)(m, {
                            className: `mr-1 inline h-3.5 w-3.5`
                        }), `Simulada`]
                    })]
                }), we && !N && (0, G.jsx)(`div`, {
                    className: `flex flex-wrap gap-2 border-b p-2`,
                    "aria-label": `Capas de análisis`,
                    children: Be.map(e => (0, G.jsx)(j, {
                        type: `button`,
                        size: `sm`,
                        variant: k.includes(e.id) ? `secondary` : `ghost`,
                        "aria-pressed": k.includes(e.id),
                        className: `min-h-8 text-xs`,
                        onClick: () => Ce(t => t.includes(e.id) ? t.filter(t => t !== e.id) : [...t, e.id]),
                        children: g(e.label)
                    }, e.id))
                }), (0, G.jsx)(`div`, {
                    className: `h-[64svh] min-h-[480px] max-h-[840px] lg:h-[calc(100svh-15rem)] lg:min-h-[560px] lg:max-h-none`,
                    children: (0, G.jsx)(fe, {
                        value: We,
                        children: B && M.ready && !Re.isPending && (0, G.jsx)(_e, {
                            win: rt,
                            active: !0,
                            single: !0,
                            throttleMs: 0,
                            symbols: W,
                            contracts: wt,
                            avisos: P,
                            realTrades: wt,
                            dailyAmount: e.progress.dayLimit,
                            analyzeRequest: Oe,
                            analyst: bt,
                            simTrade: Jt,
                            className: `h-full w-full rounded-none border-0`,
                            onActivate: ot,
                            onSymbol: (e, t) => at(t),
                            onTimeframe: (e, t) => te(t),
                            onLayers: (e, t) => Ce(t),
                            onSymbols: ot,
                            onInfo: de,
                            ...Le ? {
                                bare: !0,
                                controlRef: Pe
                            } : {}
                        }, `${rt.id}-${N?`b`:`f`}-${Le?`p`:`d`}-${A}`)
                    })
                }), (0, G.jsxs)(`div`, {
                    className: `border-t`,
                    "aria-label": `Operaciones abiertas`,
                    children: [Y.length > 1 && (0, G.jsxs)(`div`, {
                        className: `flex flex-wrap items-center justify-end gap-2 border-b px-3 py-2`,
                        children: [Pt > 0 && Pt < Y.length && (0, G.jsxs)(j, {
                            type: `button`,
                            size: `sm`,
                            variant: `outline`,
                            disabled: e.closed,
                            onClick: () => Nt(y),
                            children: [(0, G.jsx)(je, {}), `Cerrar las de `, B?.name ?? `este instrumento`, ` (`, Pt, `)`]
                        }), (0, G.jsxs)(j, {
                            type: `button`,
                            size: `sm`,
                            variant: `outline`,
                            className: `border-loss/40 text-loss hover:bg-loss/10 hover:text-loss`,
                            disabled: e.closed,
                            onClick: () => Nt(),
                            children: [(0, G.jsx)(je, {}), `Cerrar todas (`, Y.length, `)`]
                        })]
                    }), (0, G.jsx)(`div`, {
                        className: `overflow-x-auto`,
                        children: (0, G.jsxs)(`table`, {
                            className: `w-full min-w-[760px] text-left text-sm`,
                            children: [(0, G.jsx)(`thead`, {
                                className: `text-xs text-muted-foreground`,
                                children: (0, G.jsx)(`tr`, {
                                    children: [`Instrumento`, `Tipo`, `Lote`, `Entrada`, `S / L`, `T / P`, `Precio`, `Beneficio`, ``].map((e, t) => (0, G.jsx)(`th`, {
                                        className: `px-3 py-2 font-medium ${t>=2?`text-right`:``}`,
                                        children: e
                                    }, t))
                                })
                            }), (0, G.jsxs)(`tbody`, {
                                children: [Y.map(({
                                    order: t,
                                    price: n,
                                    floating: r,
                                    digits: a
                                }) => (0, G.jsxs)(`tr`, {
                                    className: `cursor-pointer border-t hover:bg-secondary/50 ${t.symbol===y?`bg-primary/5`:``}`,
                                    title: `Doble clic para abrir este instrumento en el gráfico`,
                                    onDoubleClick: () => at(t.symbol),
                                    children: [(0, G.jsx)(`td`, {
                                        className: `px-3 py-2 font-medium`,
                                        children: t.name
                                    }), (0, G.jsx)(`td`, {
                                        className: `px-3 py-2 ${t.side===`buy`?`text-profit`:`text-loss`}`,
                                        children: t.side === `buy` ? `Compra` : `Venta`
                                    }), (0, G.jsx)(`td`, {
                                        className: `px-3 py-2 text-right font-mono`,
                                        children: t.lot
                                    }), (0, G.jsx)(`td`, {
                                        className: `px-3 py-2 text-right font-mono`,
                                        children: I(t.open_price, a, h)
                                    }), (0, G.jsx)(`td`, {
                                        className: `px-3 py-2 text-right font-mono`,
                                        children: (0, G.jsx)(St, {
                                            orderId: t.id,
                                            name: t.name,
                                            kind: `sl`,
                                            value: t.sl,
                                            digits: a,
                                            locale: h,
                                            disabled: i || e.closed,
                                            onOrder: c
                                        })
                                    }), (0, G.jsx)(`td`, {
                                        className: `px-3 py-2 text-right font-mono`,
                                        children: (0, G.jsx)(St, {
                                            orderId: t.id,
                                            name: t.name,
                                            kind: `tp`,
                                            value: t.tp,
                                            digits: a,
                                            locale: h,
                                            disabled: i || e.closed,
                                            onOrder: c
                                        })
                                    }), (0, G.jsx)(`td`, {
                                        className: `px-3 py-2 text-right font-mono`,
                                        children: I(n, a, h)
                                    }), (0, G.jsx)(`td`, {
                                        className: `px-3 py-2 text-right font-mono font-semibold ${r>=0?`text-profit`:`text-loss`}`,
                                        children: L(r, h, !0)
                                    }), (0, G.jsx)(`td`, {
                                        className: `px-2 py-1 text-right`,
                                        children: (0, G.jsx)(j, {
                                            size: `icon`,
                                            variant: `ghost`,
                                            className: `h-8 w-8 text-muted-foreground hover:text-loss`,
                                            "aria-label": `Cerrar operación ${t.name}`,
                                            disabled: e.closed || ![`en_vivo`, `desactivado`].includes(At(t.symbol)),
                                            onClick: () => Mt(t),
                                            children: (0, G.jsx)(je, {})
                                        })
                                    })]
                                }, t.id)), s && (0, G.jsxs)(`tr`, {
                                    className: `border-t text-muted-foreground`,
                                    "aria-live": `polite`,
                                    children: [(0, G.jsx)(`td`, {
                                        className: `px-3 py-2 font-medium`,
                                        children: v.find(e => e.id === s.symbol)?.name ?? s.symbol
                                    }), (0, G.jsx)(`td`, {
                                        className: `px-3 py-2 ${s.side===`buy`?`text-profit`:`text-loss`}`,
                                        children: s.side === `buy` ? `Compra` : `Venta`
                                    }), (0, G.jsx)(`td`, {
                                        className: `px-3 py-2 text-right font-mono`,
                                        children: s.lot
                                    }), (0, G.jsx)(`td`, {
                                        colSpan: 6,
                                        className: `px-3 py-2 text-right`,
                                        children: `Abriendo…`
                                    })]
                                }), !Y.length && !s && (0, G.jsx)(`tr`, {
                                    className: `border-t`,
                                    children: (0, G.jsx)(`td`, {
                                        colSpan: 9,
                                        className: `px-3 py-4 text-muted-foreground`,
                                        children: `Sin operaciones abiertas.`
                                    })
                                })]
                            })]
                        })
                    }), (0, G.jsxs)(`div`, {
                        className: `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-t bg-muted/40 px-3 py-2.5 text-sm`,
                        children: [(0, G.jsxs)(`p`, {
                            className: `flex min-w-0 flex-wrap gap-x-5 gap-y-1`,
                            children: [(0, G.jsxs)(`span`, {
                                children: [`Saldo: `, (0, G.jsxs)(`b`, {
                                    className: `font-mono`,
                                    children: [L(e.balance, h), ` USD`]
                                })]
                            }), (0, G.jsxs)(`span`, {
                                children: [`Patrimonio: `, (0, G.jsxs)(`b`, {
                                    className: `font-mono`,
                                    children: [L(X.equity, h), ` USD`]
                                })]
                            }), (0, G.jsxs)(`span`, {
                                className: `text-muted-foreground`,
                                children: [Y.length, ` `, Y.length === 1 ? `operación` : `operaciones`]
                            })]
                        }), (0, G.jsxs)(`p`, {
                            className: `shrink-0 font-mono text-base font-semibold ${X.floating>=0?`text-profit`:`text-loss`}`,
                            "aria-label": `Beneficio total`,
                            children: [L(X.floating, h, !0), ` USD`]
                        })]
                    })]
                })]
            }), et.folded && $e ? (0, G.jsx)(ie, {
                className: `xl:sticky xl:top-[4.5rem] xl:h-[calc(100svh-6rem)]`,
                label: R.unfold,
                title: R.sheet,
                onOpen: () => et.set(!1)
            }) : (0, G.jsxs)(`aside`, {
                "aria-label": R.sheet,
                "data-testid": `order-sheet`,
                className: `grid h-fit min-w-0 gap-2.5 rounded-xl border bg-card p-3 shadow-card xl:sticky xl:top-[4.5rem] xl:w-[260px]`,
                children: [(0, G.jsxs)(`div`, {
                    className: `flex items-center gap-1.5`,
                    children: [(0, G.jsx)(`p`, {
                        className: `min-w-0 flex-1 truncate text-[10px] font-semibold uppercase tracking-widest text-muted-foreground`,
                        children: R.sheet
                    }), (0, G.jsx)(`span`, {
                        className: `shrink-0 rounded-full border border-gold/40 bg-gold/10 px-2 py-0.5 text-[10px] text-gold`,
                        children: R.simulated
                    }), (0, G.jsxs)(E, {
                        label: R.info,
                        children: [(0, G.jsxs)(`p`, {
                            children: [nt ? `La compra se abre al ask y la venta al bid del precio en vivo de Deriv, leído por el servidor.` : `La compra se abre al ask y la venta al bid que envía el asesor MT5.`, ` Ninguna orden sale a una cuenta real.`]
                        }), (0, G.jsxs)(`p`, {
                            children: [`Bid / Ask`, nt ? ` · Deriv` : J?.server ? ` · ${J.server}` : ``, `: `, (0, G.jsx)(`span`, {
                                className: `font-mono text-foreground`,
                                children: J?.bid == null ? `—` : `${I(J.bid,B?.digits??2,h)} / ${I(J.ask,B?.digits??2,h)}`
                            })]
                        }), (0, G.jsxs)(`p`, {
                            children: [`Último precio del gráfico: `, (0, G.jsx)(`span`, {
                                className: `font-mono text-foreground`,
                                children: I(it, B?.digits ?? 2, h)
                            })]
                        })]
                    }), $e && (0, G.jsx)(se, {
                        folded: !1,
                        side: `right`,
                        label: R.fold,
                        onToggle: () => et.set(!0),
                        testId: `order-sheet-fold`
                    })]
                }), (0, G.jsx)(ce, {
                    name: B?.name ?? `Sin instrumento`,
                    live: q === `en_vivo`,
                    stateLabel: st[q],
                    price: J?.bid == null ? `—` : `${I(J.bid,B?.digits??2,h)} / ${I(J.ask,B?.digits??2,h)}`
                }), (0, G.jsx)(ae, {
                    t: R,
                    lotLabel: `Lote simulado`,
                    value: qe,
                    onChange: F,
                    onSettle: () => {
                        B && F(String(ge(Z ?? Q, Q, $, Bt)))
                    },
                    onStep: e => F(String(he(Z ?? Q, e, Q, $, Bt))),
                    canLess: Z != null && Z > Q,
                    canMore: Z != null && Z < $,
                    chips: O(Q, $, Bt),
                    picked: Z,
                    onChip: e => F(String(e)),
                    limits: T(R.lotLimits, {
                        min: Q,
                        max: $,
                        step: Bt
                    })
                }), (0, G.jsx)(C, {
                    t: R,
                    sl: Je,
                    tp: Xe,
                    onSl: Ye,
                    onTp: Ze,
                    slLabel: `Stop loss simulado`,
                    tpLabel: `Take profit simulado`,
                    placing: tt,
                    onPlace: Kt,
                    canPlace: Ht != null
                }), (0, G.jsx)(re, {
                    t: R,
                    risk: Wt,
                    money: e => L(e, h)
                }), (0, G.jsx)(ue, {
                    t: R,
                    disabled: Qt || !B || Vt !== null,
                    buy: J?.ask == null ? null : I(J.ask, B?.digits ?? 2, h),
                    sell: J?.bid == null ? null : I(J.bid, B?.digits ?? 2, h),
                    onBuy: () => Yt(`buy`),
                    onSell: () => Yt(`sell`)
                }), B && Vt !== null && (0, G.jsx)(w, {
                    testId: `order-sheet-lot-invalid`,
                    children: T(R.lotInvalid, {
                        min: Q,
                        max: $,
                        step: Bt
                    })
                }), q !== `en_vivo` && (0, G.jsx)(w, {
                    testId: `order-sheet-paused`,
                    children: q === `en_pausa` ? nt ? `Precio en pausa: Deriv lleva más de 10 segundos sin enviar precio. Se reconecta solo.` : J?.bid == null ? `Precio en pausa: el asesor MT5 que publica los precios del reto todavía no ha enviado ninguno de este instrumento. Puedes analizar el gráfico; las órdenes se habilitan cuando llegue su precio.` : `Precio en pausa: no se abrirán ni cerrarán órdenes con un precio de más de 30 segundos.` : q === `cerrado` ? `El mercado está cerrado. Se revisará con el primer precio real al abrir.` : `Este instrumento está desactivado.`
                }), e.progress.blockedToday && (0, G.jsx)(w, {
                    children: `Bloqueada hasta mañana a las 00:00, hora de Colombia.`
                }), e.closed && (0, G.jsx)(w, {
                    tone: `muted`,
                    children: `Esta cuenta está cerrada. Puedes revisar el gráfico y el historial, pero no abrir nuevas órdenes.`
                })]
            })]
        })]
    })
}

function Et({
    level: e,
    number: t,
    prize: n,
    freeAccount: r,
    onPick: i,
    onClose: a
}) {
    let o = K(n),
        s = /mentor/i.test(o),
        c = e === 1 ? [...r ? [`${bt}: ábrela cuando quieras, sin créditos`] : [], `Nivel 1 marcado en el ranking público`, `Sigues en carrera hacia el nivel 2${o?`: ${o}`:``}`] : [...o ? o.split(/\s*\+\s*/).map(e => e.charAt(0).toUpperCase() + e.slice(1)) : [], `Cuenta aprobada en el ranking público`],
        l = e === 1 ? [...r ? [{
            id: `cuenta`,
            icon: dt,
            title: `Abrir mi cuenta gratis`,
            note: `Otra cuenta simulada, sin gastar créditos`
        }] : [], {
            id: `operar`,
            icon: _,
            title: `Seguir operando esta cuenta`,
            note: `El nivel 2 necesita el doble del capital y los días mínimos`
        }, {
            id: `progreso`,
            icon: g,
            title: `Ver mi progreso`,
            note: `Saldo, días operados y pérdida usada`
        }, {
            id: `ranking`,
            icon: A,
            title: `Ver el ranking`,
            note: `Cómo vas frente a los demás`
        }] : [{
            id: `progreso`,
            icon: g,
            title: `Ver mi resultado`,
            note: `El recorrido completo de la cuenta`
        }, {
            id: `ranking`,
            icon: A,
            title: `Ver el ranking`,
            note: `Tu cuenta aparece como aprobada`
        }, {
            id: `cuenta`,
            icon: dt,
            title: `Abrir otra cuenta`,
            note: `Vuelve a intentarlo con una cuenta nueva`
        }];
    return (0, G.jsx)(N, {
        open: !0,
        onOpenChange: e => {
            e || a()
        },
        children: (0, G.jsxs)(M, {
            className: `pay-welcome`,
            "data-testid": `reto-celebration`,
            children: [(0, G.jsx)(`span`, {
                className: `pay-welcome-badge`,
                children: e === 1 ? (0, G.jsx)(k, {
                    size: 26
                }) : s ? (0, G.jsx)(Ce, {
                    size: 26
                }) : (0, G.jsx)(A, {
                    size: 26
                })
            }), (0, G.jsx)(Re, {
                className: `pay-welcome-title`,
                children: e === 1 ? `¡Felicitaciones! Llegaste al nivel 1` : `¡Lo lograste! Aprobaste el reto`
            }), (0, G.jsxs)(ze, {
                className: `pay-welcome-sub`,
                children: [e === 1 ? `La cuenta ${t} ganó el 50 % de su capital.` : `La cuenta ${t} duplicó su capital y cumplió los días mínimos.`, e === 2 && o ? ` El equipo de TradeCampus te escribirá para entregarte el premio.` : ``]
            }), (0, G.jsx)(`h3`, {
                className: `pay-welcome-label`,
                children: `Lo que desbloqueaste`
            }), (0, G.jsx)(`ul`, {
                className: `pay-welcome-list`,
                children: c.map(e => (0, G.jsxs)(`li`, {
                    children: [(0, G.jsx)(v, {
                        size: 14
                    }), e]
                }, e))
            }), (0, G.jsx)(`h3`, {
                className: `pay-welcome-label`,
                children: `¿Qué quieres hacer primero?`
            }), (0, G.jsx)(`div`, {
                className: `pay-welcome-first`,
                children: l.map(e => (0, G.jsxs)(`button`, {
                    type: `button`,
                    onClick: () => i(e.id),
                    children: [(0, G.jsx)(e.icon, {
                        size: 20
                    }), (0, G.jsxs)(`span`, {
                        children: [(0, G.jsx)(`b`, {
                            children: e.title
                        }), (0, G.jsx)(`small`, {
                            children: e.note
                        })]
                    }), (0, G.jsx)(f, {
                        size: 16
                    })]
                }, e.id))
            }), (0, G.jsx)(`button`, {
                type: `button`,
                className: `pay-welcome-later`,
                onClick: a,
                children: `Seguir aquí`
            })]
        })
    })
}
var Dt = {
        premium: `Necesitas Premium o una habilitación de administración.`,
        solo_premium: `Necesitas Premium o una habilitación de administración.`,
        cuenta_abierta: `Ya tienes una cuenta en curso en este reto.`,
        creditos_insuficientes: `No tienes créditos suficientes.`,
        limite_mes: `Ya usaste las cuentas permitidas este mes.`,
        ya_tiene: `Ya tienes una cuenta en curso en este reto.`,
        creditos: `No tienes créditos suficientes.`,
        reto_cerrado: `Este reto ya no está disponible.`,
        no_disponible: `No se pudo crear la cuenta. Inténtalo de nuevo.`,
        cuenta_cerrada: `Esta cuenta ya está cerrada.`,
        bloqueada_hoy: `La cuenta está bloqueada hasta mañana.`,
        instrumento: `Ese instrumento no está permitido en este reto.`,
        lote: `Revisa el lote mínimo, máximo y su paso.`,
        niveles: `Revisa que SL y TP estén del lado correcto del precio.`,
        mercado_cerrado: `El mercado de este instrumento está cerrado.`,
        precio_pausa: `No se pudo leer el precio de este instrumento en este momento. Tu orden no se envió; inténtalo de nuevo.`,
        sin_cuenta: `La cuenta simulada no está disponible.`,
        sin_orden: `Esa posición ya no está abierta.`,
        ocupada: `La cuenta se está actualizando. Inténtalo de nuevo.`,
        no_aprobado: `La cuenta quedó no aprobada.`
    },
    Ot = e => e ? at[e] ?? {
        manual: `Cierre manual`,
        sl: `Stop loss`,
        tp: `Take profit`,
        perdida_dia: `Pérdida máxima del día`,
        perdida_total: `Pérdida máxima total`,
        nivel_2: `Nivel 2 aprobado`,
        admin: `Cerrada por administración`
    } [e] ?? e : `—`;

function kt({
    prize: e,
    freeAccount: t,
    onPick: n
}) {
    let r = a($e),
        i = a(z),
        l = c(),
        u = o({
            queryKey: [`challenge-notices`],
            queryFn: () => r(),
            refetchInterval: 5e3
        }),
        d = s({
            mutationFn: e => i({
                data: {
                    id: e
                }
            }),
            onMutate: e => l.setQueryData([`challenge-notices`], t => t?.filter(t => t.id !== e)),
            onSettled: () => l.invalidateQueries({
                queryKey: [`challenge-notices`]
            })
        });
    if (!u.data?.length) return null;
    let f = u.data.filter(e => e.kind === `nivel_1` || e.kind === `nivel_2`),
        p = f.find(e => e.kind === `nivel_2`) ?? f[0],
        m = u.data.filter(e => !f.includes(e)),
        h = () => f.forEach(e => d.mutate(e.id));
    return (0, G.jsxs)(G.Fragment, {
        children: [p && (0, G.jsx)(Et, {
            level: p.kind === `nivel_2` ? 2 : 1,
            number: /RT-\d+/.exec(p.body)?.[0] ?? ``,
            prize: e,
            freeAccount: t,
            onClose: h,
            onPick: e => {
                h(), n(e)
            }
        }), m.length > 0 && (0, G.jsx)(`div`, {
            className: `mb-5 grid gap-3`,
            "aria-live": `polite`,
            children: m.map(e => (0, G.jsxs)(`div`, {
                className: `grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 rounded-xl border border-primary/30 bg-primary/10 p-4`,
                children: [(0, G.jsx)(ee, {
                    className: `mt-0.5 h-5 w-5 text-primary`
                }), (0, G.jsxs)(`div`, {
                    className: `min-w-0`,
                    children: [(0, G.jsx)(`p`, {
                        className: `text-sm font-semibold`,
                        children: `Bruno`
                    }), (0, G.jsx)(`p`, {
                        className: `mt-1 text-sm leading-relaxed`,
                        children: e.body
                    })]
                }), (0, G.jsxs)(j, {
                    size: `sm`,
                    variant: `ghost`,
                    onClick: () => d.mutate(e.id),
                    children: [(0, G.jsx)(v, {}), `Entendido`]
                })]
            }, e.id))
        })]
    })
}

function At({
    cost: e,
    credits: t,
    premium: n
}) {
    let c = a(Je),
        l = a(Ye),
        u = o({
            queryKey: [`bold-catalog`],
            queryFn: () => c(),
            enabled: n
        }),
        d = s({
            mutationFn: e => l({
                data: {
                    product: e
                }
            }),
            onSuccess: e => {
                if (!e.ok) {
                    r.error(e.code === `faltan_llaves_bold` ? `Los pagos con Bold todavía no están configurados.` : `No se pudo iniciar el pago. Inténtalo de nuevo.`);
                    return
                }
                window.location.assign(e.url)
            },
            onError: () => r.error(`No se pudo iniciar el pago`)
        }),
        f = Math.max(0, e - t);
    if (!n) return (0, G.jsxs)(`div`, {
        className: `mt-4 flex flex-wrap items-center gap-2 rounded-lg border bg-muted/30 p-3 text-sm`,
        "data-testid": `credit-gap`,
        children: [(0, G.jsx)(Ee, {
            className: `h-4 w-4 shrink-0 text-muted-foreground`
        }), (0, G.jsxs)(`span`, {
            children: [`Te faltan `, f.toLocaleString(`es-CO`), ` créditos. Los paquetes son para Premium ·`]
        }), (0, G.jsx)(i, {
            to: `/dashboard/suscripcion`,
            className: `font-semibold text-primary underline-offset-4 hover:underline`,
            children: `Activar Premium`
        })]
    });
    let p = u.data ? qe(u.data.catalog.packs, e, t) : null;
    return p ? (0, G.jsxs)(`div`, {
        className: `tone-card mt-4 grid gap-3 rounded-lg p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center`,
        "data-tone": p.pack.color,
        "data-testid": `credit-gap`,
        children: [(0, G.jsx)(`p`, {
            className: `min-w-0 text-sm font-medium`,
            children: p.text
        }), (0, G.jsxs)(j, {
            disabled: d.isPending || !u.data?.configured,
            onClick: () => d.mutate(p.pack.id),
            children: [(0, G.jsx)(de, {}), d.isPending ? `Preparando…` : `Pagar ${F(p.pack)} con Bold`]
        })]
    }) : (0, G.jsx)(`div`, {
        className: `mt-4 h-16 animate-pulse rounded-lg bg-muted/40`
    })
}

function jt({
    data: e,
    onJoined: t,
    onBack: n
}) {
    let i = Ge(),
        o = e.offers,
        [c, l] = (0, V.useState)(null),
        u = o.find(e => e.id === c) ?? o.find(e => e.join.prize) ?? o[0],
        d = u.join,
        [f, p] = (0, V.useState)(``),
        [m, ee] = (0, V.useState)(!1),
        [h, g] = (0, V.useState)(!1),
        [_, v] = (0, V.useState)(!1),
        y = a(B),
        b = s({
            mutationFn: () => y({
                data: {
                    challenge: u.id,
                    alias: f,
                    anonymous: m,
                    adult: h,
                    rules: _
                }
            }),
            onSuccess: e => {
                if (!e.ok) {
                    r.error(Dt[e.code] ?? `No se pudo crear la cuenta`);
                    return
                }
                r.success(`Cuenta ${e.number} creada`), t(e.id)
            },
            onError: e => r.error(e.message)
        }),
        x = d.prize,
        te = d.freeAccess,
        S = !x && e.usedMonth >= u.maxPerMonth,
        ne = !x && !te && d.allowed && !S && e.credits < u.cost,
        C = u.rules.capital;
    return (0, G.jsxs)(`section`, {
        className: `dash-card mx-auto max-w-3xl p-6 sm:p-8`,
        children: [(0, G.jsxs)(`div`, {
            className: `flex items-start gap-4`,
            children: [(0, G.jsx)(`div`, {
                className: `rounded-xl bg-primary/15 p-3`,
                children: (0, G.jsx)(A, {
                    className: `h-7 w-7 text-primary`
                })
            }), (0, G.jsxs)(`div`, {
                className: `min-w-0`,
                children: [(0, G.jsx)(`p`, {
                    className: `text-xs uppercase tracking-[0.2em] text-primary`,
                    children: `Reto 10X Campus`
                }), (0, G.jsx)(`h2`, {
                    className: `mt-1 text-2xl font-bold`,
                    children: `Elige tu cuenta`
                }), (0, G.jsx)(`p`, {
                    className: `mt-2 text-sm text-muted-foreground`,
                    children: `Capital simulado. Las mismas reglas en porcentaje para todos los tamaños; nada sale a MetaTrader ni a Deriv.`
                })]
            })]
        }), (0, G.jsx)(`div`, {
            className: `mt-6 grid gap-3 sm:grid-cols-3`,
            role: `radiogroup`,
            "aria-label": `Tamaño de la cuenta`,
            children: o.map(e => (0, G.jsxs)(`button`, {
                type: `button`,
                role: `radio`,
                "aria-checked": e.id === u.id,
                "data-tone": Ke(i, e.rules.capital),
                className: `tone-card rounded-xl p-4 text-left transition-colors`,
                onClick: () => l(e.id),
                children: [(0, G.jsxs)(`span`, {
                    className: `tone-badge`,
                    children: [(0, G.jsx)(`span`, {
                        className: `tone-dot`
                    }), `Cuenta `, P(e.rules.capital)]
                }), (0, G.jsx)(`span`, {
                    className: `mt-3 block font-mono text-lg font-semibold`,
                    children: e.join.prize ? `Gratis · premio` : e.join.freeAccess ? `Acceso directo` : `${e.cost.toLocaleString(`es-CO`)} créditos`
                }), (0, G.jsxs)(`span`, {
                    className: `mt-1 block text-xs text-muted-foreground`,
                    children: [`Premio: `, e.prize || `Por definir`]
                })]
            }, e.id))
        }), (0, G.jsx)(`dl`, {
            className: `mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4`,
            children: [
                [`Nivel 1`, `+${u.rules.level1Pct} %`],
                [`Nivel 2`, `+${u.rules.level2Pct} %`],
                [`Pérdida del día`, `${u.rules.dailyLossPct} % · ${(C*u.rules.dailyLossPct/100).toLocaleString(`es-CO`)} USD`],
                [`Pérdida total`, `${u.rules.totalLossPct} % · ${(C*u.rules.totalLossPct/100).toLocaleString(`es-CO`)} USD`],
                [`Días mínimos`, String(u.rules.minDays)],
                [`Lote máximo por orden`, `mínimo × ${u.lotFactor.toLocaleString(`es-CO`)}`],
                [`Cuentas este mes`, `${e.usedMonth} / ${u.maxPerMonth}`],
                [`Tus créditos`, e.credits.toLocaleString(`es-CO`)]
            ].map(([e, t]) => (0, G.jsxs)(`div`, {
                className: `rounded-lg border p-3`,
                children: [(0, G.jsx)(`dt`, {
                    className: `text-xs text-muted-foreground`,
                    children: e
                }), (0, G.jsx)(`dd`, {
                    className: `mt-1 break-words font-mono text-sm font-semibold`,
                    children: t
                })]
            }, e))
        }), (0, G.jsxs)(`div`, {
            className: `mt-6 grid gap-4`,
            children: [(0, G.jsxs)(`label`, {
                className: `grid gap-2 text-sm`,
                children: [`Alias para el ranking`, (0, G.jsx)(Me, {
                    "aria-label": `Alias para el ranking`,
                    maxLength: 24,
                    disabled: m,
                    value: f,
                    onChange: e => p(e.target.value),
                    placeholder: `Tu nombre público`
                })]
            }), (0, G.jsxs)(`label`, {
                className: `flex items-center gap-3 text-sm`,
                children: [(0, G.jsx)(Ne, {
                    checked: m,
                    onCheckedChange: ee
                }), `Participar como «Trader anónimo»`]
            }), (0, G.jsxs)(`label`, {
                className: `flex items-start gap-3 text-sm`,
                children: [(0, G.jsx)(We, {
                    checked: h,
                    onCheckedChange: e => g(e === !0)
                }), (0, G.jsx)(`span`, {
                    children: `Confirmo que soy mayor de 18 años.`
                })]
            }), (0, G.jsxs)(`label`, {
                className: `flex items-start gap-3 text-sm`,
                children: [(0, G.jsx)(We, {
                    checked: _,
                    onCheckedChange: e => v(e === !0)
                }), (0, G.jsxs)(`span`, {
                    children: [`Acepto las reglas: pérdida diaria de `, u.rules.dailyLossPct, ` %, pérdida total de `, u.rules.totalLossPct, ` %, mínimo `, u.rules.minDays, ` días operados y cierre de la cuenta al aprobar el nivel 2.`]
                })]
            })]
        }), x && (0, G.jsx)(`p`, {
            className: `mt-4 rounded-lg border border-gold/40 bg-gold/10 p-3 text-sm text-gold`,
            children: `Ganaste esta cuenta al llegar al nivel 1: entra gratis y no cuenta para tu límite del mes.`
        }), !d.allowed && (0, G.jsx)(`p`, {
            role: `alert`,
            className: `mt-4 rounded-lg border border-warn/40 bg-warn/10 p-3 text-sm`,
            children: `El acceso es solo para Premium o personas habilitadas por administración.`
        }), S && (0, G.jsxs)(`p`, {
            role: `alert`,
            className: `mt-4 rounded-lg border border-warn/40 bg-warn/10 p-3 text-sm`,
            children: [`Ya usaste tus `, u.maxPerMonth, ` cuentas de este mes.`]
        }), d.hasOpen && !x && (0, G.jsxs)(`p`, {
            role: `alert`,
            className: `mt-4 rounded-lg border border-warn/40 bg-warn/10 p-3 text-sm`,
            children: [`Ya tienes una cuenta de `, P(C), ` en curso. Puedes abrir otro tamaño.`]
        }), ne && (0, G.jsx)(At, {
            cost: u.cost,
            credits: e.credits,
            premium: e.premium
        }), (0, G.jsx)(j, {
            className: `mt-6 w-full`,
            size: `lg`,
            disabled: b.isPending || !d.allowed || S || ne || d.hasOpen && !x || !h || !_ || !m && !f.trim(),
            onClick: () => b.mutate(),
            children: b.isPending ? `Creando cuenta…` : x ? `Abrir mi cuenta gratis de premio` : te ? `Unirme con acceso directo` : `Abrir cuenta de ${P(C)} · ${u.cost.toLocaleString(`es-CO`)} créditos`
        }), n && (0, G.jsx)(j, {
            className: `mt-2 w-full`,
            variant: `ghost`,
            onClick: n,
            children: `Volver a mi cuenta`
        }), (0, G.jsx)(`p`, {
            className: `mt-3 text-center text-xs text-muted-foreground`,
            children: `Las habilitaciones con acceso directo entran gratis aunque no sean Premium.`
        })]
    })
}

function q({
    account: e,
    onSaved: t
}) {
    let {
        locale: n
    } = u(), [i, o] = (0, V.useState)(e.alias), [c, l] = (0, V.useState)(e.anonymous), d = a(Ze), f = s({
        mutationFn: () => d({
            data: {
                account: e.id,
                alias: i,
                anonymous: c
            }
        }),
        onSuccess: () => {
            r.success(`Alias guardado`), t()
        },
        onError: e => r.error(e.message)
    }), p = e.progress, m = (e, t = !1) => Xe(e, `USD`, n, t);
    return (0, G.jsxs)(`div`, {
        className: `grid gap-5`,
        children: [(0, G.jsx)(`div`, {
            className: `grid grid-cols-2 gap-3 lg:grid-cols-4`,
            children: [
                [`Saldo`, m(e.balance), Ae],
                [`Equity`, m(e.equity), _],
                [`Ganancia acumulada`, `${m(p.gain,!0)} · ${L(p.gainPct,n,!0)} %`, A],
                [`Días operados`, `${p.days} · faltan ${p.daysLeft}`, we]
            ].map(([e, t, n]) => (0, G.jsxs)(`div`, {
                className: `dash-card min-w-0 p-4`,
                children: [(0, G.jsxs)(`div`, {
                    className: `flex items-center justify-between gap-2 text-xs text-muted-foreground`,
                    children: [(0, G.jsx)(`span`, {
                        children: String(e)
                    }), (0, G.jsx)(n, {
                        className: `h-4 w-4 text-primary`
                    })]
                }), (0, G.jsx)(`p`, {
                    className: `mt-3 break-words font-mono text-lg font-semibold`,
                    children: String(t)
                })]
            }, String(e)))
        }), (0, G.jsxs)(`section`, {
            className: `dash-card p-5`,
            children: [(0, G.jsx)(`h2`, {
                className: `font-semibold`,
                children: `Camino del reto`
            }), (0, G.jsx)(`div`, {
                className: `mt-5 grid gap-5`,
                children: [{
                    label: `Nivel 1 · ${m(p.level1)}`,
                    value: p.toLevel1
                }, {
                    label: `Nivel 2 · ${m(p.level2)}`,
                    value: p.toLevel2
                }].map(e => (0, G.jsxs)(`div`, {
                    children: [(0, G.jsxs)(`div`, {
                        className: `flex justify-between gap-3 text-sm`,
                        children: [(0, G.jsx)(`span`, {
                            children: e.label
                        }), (0, G.jsxs)(`span`, {
                            className: `font-mono`,
                            children: [e.value, ` %`]
                        })]
                    }), (0, G.jsx)(`div`, {
                        className: `mt-2 h-3 overflow-hidden rounded-full bg-muted`,
                        children: (0, G.jsx)(`div`, {
                            className: `h-full rounded-full bg-primary transition-[width]`,
                            style: {
                                width: `${e.value}%`
                            }
                        })
                    })]
                }, e.label))
            }), (0, G.jsxs)(`div`, {
                className: `mt-6 grid gap-4 sm:grid-cols-2`,
                children: [(0, G.jsxs)(`div`, {
                    className: `rounded-lg border p-4`,
                    children: [(0, G.jsxs)(`div`, {
                        className: `flex justify-between text-sm`,
                        children: [(0, G.jsx)(`span`, {
                            children: `Pérdida usada hoy`
                        }), (0, G.jsxs)(`span`, {
                            className: `font-mono`,
                            children: [m(p.dayLost), ` / `, m(p.dayLimit)]
                        })]
                    }), (0, G.jsx)(`div`, {
                        className: `mt-2 h-2 rounded-full bg-muted`,
                        children: (0, G.jsx)(`div`, {
                            className: `h-full rounded-full bg-loss`,
                            style: {
                                width: `${Math.min(100,p.dayLimit?p.dayLost/p.dayLimit*100:0)}%`
                            }
                        })
                    })]
                }), (0, G.jsxs)(`div`, {
                    className: `rounded-lg border p-4`,
                    children: [(0, G.jsxs)(`div`, {
                        className: `flex justify-between text-sm`,
                        children: [(0, G.jsx)(`span`, {
                            children: `Pérdida total usada`
                        }), (0, G.jsxs)(`span`, {
                            className: `font-mono`,
                            children: [m(p.totalLost), ` / `, m(p.totalLimit)]
                        })]
                    }), (0, G.jsx)(`div`, {
                        className: `mt-2 h-2 rounded-full bg-muted`,
                        children: (0, G.jsx)(`div`, {
                            className: `h-full rounded-full bg-loss`,
                            style: {
                                width: `${Math.min(100,p.totalLimit?p.totalLost/p.totalLimit*100:0)}%`
                            }
                        })
                    })]
                })]
            })]
        }), (0, G.jsxs)(`section`, {
            className: `dash-card p-5`,
            children: [(0, G.jsx)(`h2`, {
                className: `font-semibold`,
                children: `Cómo apareces en el ranking`
            }), (0, G.jsxs)(`div`, {
                className: `mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end`,
                children: [(0, G.jsxs)(`label`, {
                    className: `grid gap-2 text-sm`,
                    children: [`Alias`, (0, G.jsx)(Me, {
                        "aria-label": `Editar alias del reto`,
                        maxLength: 24,
                        disabled: c,
                        value: i,
                        onChange: e => o(e.target.value)
                    })]
                }), (0, G.jsx)(j, {
                    disabled: f.isPending || !c && !i.trim(),
                    onClick: () => f.mutate(),
                    children: `Guardar alias`
                })]
            }), (0, G.jsxs)(`label`, {
                className: `mt-4 flex items-center gap-3 text-sm`,
                children: [(0, G.jsx)(Ne, {
                    checked: c,
                    onCheckedChange: l
                }), `Modo anónimo: «Trader anónimo»`]
            }), (0, G.jsx)(`p`, {
                className: `mt-3 text-xs text-muted-foreground`,
                children: `Tu nombre, correo y datos personales nunca aparecen en el ranking público.`
            })]
        })]
    })
}

function J({
    account: e,
    orders: t
}) {
    let {
        locale: n
    } = u();
    return (0, G.jsxs)(`section`, {
        className: `dash-card overflow-hidden`,
        children: [(0, G.jsxs)(`div`, {
            className: `border-b p-5`,
            children: [(0, G.jsx)(`h2`, {
                className: `font-semibold`,
                children: `Historial simulado`
            }), (0, G.jsx)(`p`, {
                className: `mt-1 text-sm text-muted-foreground`,
                children: `Resultados y motivos registrados por el servidor.`
            })]
        }), (0, G.jsx)(`div`, {
            className: `overflow-x-auto`,
            children: (0, G.jsxs)(`table`, {
                className: `w-full min-w-[850px] text-left text-sm`,
                children: [(0, G.jsx)(`thead`, {
                    className: `dash-label`,
                    children: (0, G.jsx)(`tr`, {
                        children: [`Apertura`, `Instrumento`, `Lado`, `Lote`, `Entrada`, `Cierre`, `Resultado`, `Motivo`].map(e => (0, G.jsx)(`th`, {
                            className: `px-4 py-3`,
                            children: e
                        }, e))
                    })
                }), (0, G.jsx)(`tbody`, {
                    children: t.map(t => (0, G.jsxs)(`tr`, {
                        className: `border-t`,
                        children: [(0, G.jsx)(`td`, {
                            className: `px-4 py-3`,
                            children: new Intl.DateTimeFormat(n, {
                                dateStyle: `short`,
                                timeStyle: `short`
                            }).format(new Date(t.opened_at))
                        }), (0, G.jsx)(`td`, {
                            className: `px-4 py-3`,
                            children: t.name
                        }), (0, G.jsx)(`td`, {
                            className: `px-4 py-3`,
                            children: t.side === `buy` ? `Compra` : `Venta`
                        }), (0, G.jsx)(`td`, {
                            className: `px-4 py-3 font-mono`,
                            children: t.lot
                        }), (0, G.jsx)(`td`, {
                            className: `px-4 py-3 font-mono`,
                            children: I(t.open_price, e.challenge.symbols.find(e => e.id === t.symbol)?.digits ?? 2, n)
                        }), (0, G.jsx)(`td`, {
                            className: `px-4 py-3 font-mono`,
                            children: I(t.close_price, e.challenge.symbols.find(e => e.id === t.symbol)?.digits ?? 2, n)
                        }), (0, G.jsxs)(`td`, {
                            className: `px-4 py-3 font-mono ${Number(t.pnl)>=0?`text-profit`:`text-loss`}`,
                            children: [L(Number(t.pnl), n, !0), ` USD`]
                        }), (0, G.jsx)(`td`, {
                            className: `px-4 py-3`,
                            children: Ot(t.reason)
                        })]
                    }, t.id))
                })]
            })
        }), !t.length && (0, G.jsx)(`p`, {
            className: `p-6 text-sm text-muted-foreground`,
            children: `Todavía no hay operaciones cerradas.`
        })]
    })
}

function Y({
    view: e,
    accountId: t,
    startJoin: n,
    onJoinEnd: l,
    onView: d,
    onAccount: f
}) {
    let {
        _tx: ee
    } = u(), h = c(), g = Ge(), _ = a(et), v = a(tt), ne = a(R), [C, re] = (0, V.useState)(!!n), w = e => {
        re(e), e || l?.()
    };
    (0, V.useEffect)(() => {
        n && re(!0)
    }, [n]);
    let T = o({
            queryKey: [`challenge-home`, t ?? `auto`],
            queryFn: () => _({
                data: t ? {
                    account: t
                } : {}
            }),
            refetchInterval: 5e3,
            refetchIntervalInBackground: !1
        }),
        ie = () => h.invalidateQueries({
            queryKey: [`challenge-home`]
        }),
        E = T.data?.account && !T.data.account.closed ? T.data.account.id : null,
        ae = (0, V.useRef)(0),
        oe = (0, V.useRef)(!1),
        se = (0, V.useRef)({}),
        ce = async () => {
            if (!E || oe.current || ae.current > 0) return;
            oe.current = !0;
            let e = Date.now(),
                t = Object.fromEntries(Object.entries(se.current).flatMap(([t, n]) => H(n, e) && n.at ? [
                    [t, {
                        bid: n.bid,
                        ask: n.ask,
                        at: n.at
                    }]
                ] : []));
            try {
                await v({
                    data: {
                        account: E,
                        ...Object.keys(t).length ? {
                            screens: t
                        } : {}
                    }
                })
            } catch {} finally {
                oe.current = !1
            }
            ie(), h.invalidateQueries({
                queryKey: [`challenge-notices`]
            })
        };
    (0, V.useEffect)(() => {
        if (!E) return;
        let e = setInterval(() => {
            document.hidden || ce()
        }, 5e3);
        return () => clearInterval(e)
    }, [E]);
    let [le, ue] = (0, V.useState)([]), [de, fe] = (0, V.useState)(null), pe = s({
        mutationFn: async e => {
            if (!E) return {
                ok: !1,
                code: `sin_cuenta`
            };
            let t = e => {
                    if (e.kind !== `levels` || e.screen) return e;
                    let t = T.data?.open.find(t => t.id === e.order)?.symbol,
                        n = t ? se.current[t] : void 0;
                    return H(n, Date.now()) && n.at ? {
                        ...e,
                        screen: {
                            bid: n.bid,
                            ask: n.ask,
                            at: n.at
                        }
                    } : e
                },
                n = e => {
                    let n = t(e);
                    return ne({
                        data: {
                            account: E,
                            op: n.kind === `close_all` ? {
                                kind: `close_all`,
                                ...n.symbol ? {
                                    symbol: n.symbol
                                } : {},
                                ...n.screens ? {
                                    screens: n.screens
                                } : {}
                            } : n
                        }
                    })
                },
                r = await n(e);
            if (r.ok || r.code !== `precio_pausa` || e.kind !== `open`) return r;
            await new Promise(e => setTimeout(e, 350));
            let i = se.current[e.symbol];
            return H(i, Date.now()) && i.at && i.at !== e.screen?.at ? n({
                ...e,
                screen: {
                    bid: i.bid,
                    ask: i.ask,
                    at: i.at
                }
            }) : r
        },
        onMutate: e => {
            ae.current += 1, e.kind === `close` ? ue(t => [...t, e.order]) : e.kind === `close_all` ? ue(t => [...t, ...e.ids]) : e.kind === `open` && fe(e)
        },
        onSuccess: async (e, n) => {
            if (!e.ok) {
                r.error(Dt[e.code] ?? `No se pudo completar la orden simulada`);
                return
            }
            let i = [`challenge-home`, t ?? `auto`];
            if (await h.cancelQueries({
                    queryKey: i
                }), h.setQueryData(i, t => t?.account ? {
                    ...t,
                    account: {
                        ...t.account,
                        ...e.account ?? {}
                    },
                    open: n.kind === `open` ? e.order ? [e.order, ...t.open] : t.open : n.kind === `close` ? t.open.filter(e => e.id !== n.order) : n.kind === `close_all` ? t.open.filter(t => !(e.closed ?? []).includes(t.id)) : t.open.map(e => e.id === n.order ? {
                        ...e,
                        ...n.sl === void 0 ? {} : {
                            sl: n.sl
                        },
                        ...n.tp === void 0 ? {} : {
                            tp: n.tp
                        }
                    } : e)
                } : t), n.kind === `close_all`) {
                let t = e.closed?.length ?? 0,
                    n = e.left ?? 0;
                r.success(t === 1 ? `1 operación cerrada` : `${t} operaciones cerradas`), n > 0 && r.warning(n === 1 ? `1 operación sigue abierta: su instrumento no tiene precio ahora.` : `${n} operaciones siguen abiertas: su instrumento no tiene precio ahora.`)
            } else r.success(n.kind === `open` ? e.usedScreen ? `Orden abierta con el precio reciente de tu pantalla · quedó en auditoría` : `Orden simulada abierta` : n.kind === `close` ? `Operación cerrada` : `Niveles actualizados`)
        },
        onError: e => r.error(e.message),
        onSettled: (e, t, n) => {
            --ae.current, n.kind === `close` ? ue(e => e.filter(e => e !== n.order)) : n.kind === `close_all` ? ue(e => e.filter(e => !n.ids.includes(e))) : n.kind === `open` && fe(e => e === n ? null : e), ie()
        }
    }), D = T.data, O = D?.account;
    return (0, G.jsxs)(`div`, {
        className: `min-w-0`,
        children: [(0, G.jsx)(He, {
            title: `Reto 10X Campus`,
            subtitle: `Simulador propio con reglas de riesgo. Ninguna orden sale a MetaTrader ni a Deriv.`,
            children: (0, G.jsxs)(`div`, {
                className: `flex flex-wrap items-center gap-2`,
                children: [(0, G.jsxs)(`span`, {
                    className: `rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 text-xs text-gold`,
                    children: [(0, G.jsx)(m, {
                        className: `mr-1 inline h-3.5 w-3.5`
                    }), `Siempre simulada`]
                }), (0, G.jsx)(j, {
                    variant: `outline`,
                    asChild: !0,
                    children: (0, G.jsxs)(i, {
                        to: `/reto`,
                        target: `_blank`,
                        children: [(0, G.jsx)(A, {}), `Ranking público`]
                    })
                })]
            })
        }), (0, G.jsx)(kt, {
            prize: O?.challenge.prize ?? D?.offers[0]?.prize ?? null,
            freeAccount: !!D?.offers.some(e => e.join.prize),
            onPick: e => {
                e === `cuenta` ? w(!0) : e === `ranking` ? window.open(`/reto`, `_blank`, `noopener`) : (w(!1), d(e))
            }
        }), T.isPending && (0, G.jsx)(`div`, {
            className: `h-72 animate-pulse rounded-xl bg-muted/40`
        }), T.error && (0, G.jsx)(`p`, {
            role: `alert`,
            className: `dash-card p-6 text-loss`,
            children: T.error.message
        }), D && !D.offers.length && !O && (0, G.jsxs)(`section`, {
            className: `dash-card p-8 text-center`,
            children: [(0, G.jsx)(A, {
                className: `mx-auto h-10 w-10 text-muted-foreground`
            }), (0, G.jsx)(`h2`, {
                className: `mt-4 text-xl font-semibold`,
                children: `No hay un reto abierto en este momento`
            }), (0, G.jsx)(`p`, {
                className: `mt-2 text-sm text-muted-foreground`,
                children: `Cuando administración abra el próximo reto, aquí podrás unirte.`
            })]
        }), D && D.offers.length > 0 && (!O || C) && (0, G.jsx)(jt, {
            data: D,
            onJoined: e => {
                re(!1), f(e), ie()
            },
            onBack: O ? () => w(!1) : void 0
        }), D && O && !C && (0, G.jsxs)(G.Fragment, {
            children: [(0, G.jsxs)(`div`, {
                className: `mb-5 grid gap-3 rounded-xl border bg-card p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center`,
                children: [(0, G.jsxs)(`div`, {
                    className: `min-w-0`,
                    children: [(0, G.jsxs)(`div`, {
                        className: `flex flex-wrap items-center gap-2`,
                        children: [(0, G.jsx)(`span`, {
                            className: `font-mono font-semibold`,
                            children: O.number
                        }), (0, G.jsxs)(`span`, {
                            className: `tone-badge`,
                            "data-tone": Ke(g, O.start),
                            children: [(0, G.jsx)(`span`, {
                                className: `tone-dot`
                            }), `Cuenta `, P(O.start)]
                        }), (0, G.jsx)(`span`, {
                            className: `rounded-full border px-2 py-0.5 text-xs`,
                            children: rt[O.status]
                        }), O.free && (0, G.jsx)(`span`, {
                            className: `text-xs text-muted-foreground`,
                            children: `Habilitada`
                        })]
                    }), (0, G.jsxs)(`p`, {
                        className: `mt-1 text-sm text-muted-foreground`,
                        children: [O.challenge.name, ` · inicio `, new Intl.DateTimeFormat(`es-CO`, {
                            dateStyle: `medium`
                        }).format(new Date(O.started_at))]
                    }), O.reason && (0, G.jsxs)(`p`, {
                        className: `mt-2 text-sm text-warn`,
                        children: [Ot(O.reason.startsWith(`admin`) ? `admin` : O.reason), O.reason.startsWith(`admin:`) ? ` · ${O.reason.slice(6).trim()}` : ``]
                    })]
                }), (0, G.jsxs)(`div`, {
                    className: `flex flex-wrap gap-2`,
                    children: [D.accounts.length > 1 && (0, G.jsxs)(S, {
                        value: O.id,
                        onValueChange: f,
                        children: [(0, G.jsx)(x, {
                            "aria-label": `Cuenta del reto`,
                            className: `w-60`,
                            children: (0, G.jsx)(te, {})
                        }), (0, G.jsx)(b, {
                            children: D.accounts.map(e => (0, G.jsxs)(y, {
                                value: e.id,
                                children: [e.number, ` · `, P(e.start), ` · `, rt[e.status]]
                            }, e.id))
                        })]
                    }), D.offers.some(e => e.join.prize) ? (0, G.jsxs)(j, {
                        className: `bg-gold text-black hover:bg-gold/90`,
                        onClick: () => w(!0),
                        children: [(0, G.jsx)(p, {}), `Abrir mi cuenta gratis`]
                    }) : D.offers.length > 0 && (0, G.jsxs)(j, {
                        onClick: () => w(!0),
                        children: [(0, G.jsx)(Oe, {}), `Abrir otra cuenta`]
                    })]
                })]
            }), (0, G.jsx)(`div`, {
                className: `mb-5 flex max-w-full gap-1 overflow-x-auto rounded-lg bg-muted p-1`,
                role: `tablist`,
                "aria-label": `Secciones del reto`,
                children: [{
                    id: `operar`,
                    label: `Operar simulado`
                }, {
                    id: `progreso`,
                    label: `Mi progreso`
                }, {
                    id: `historial`,
                    label: `Historial`
                }].map(t => (0, G.jsx)(j, {
                    role: `tab`,
                    "aria-selected": e === t.id,
                    variant: e === t.id ? `default` : `ghost`,
                    className: `shrink-0`,
                    onClick: () => d(t.id),
                    children: t.label
                }, t.id))
            }), e === `operar` && (0, G.jsx)(Tt, {
                account: O,
                open: D.open.filter(e => !le.includes(e.id)),
                market: D.market,
                busy: de != null,
                sending: de,
                onOrder: e => pe.mutate(e),
                onReview: () => void ce(),
                liveTicks: se,
                onSymbol: () => void 0
            }), e === `progreso` && (0, G.jsx)(q, {
                account: O,
                onSaved: ie
            }), e === `historial` && (0, G.jsx)(J, {
                account: O,
                orders: D.history
            })]
        })]
    })
}

function X() {
    let e = Pe.useSearch(),
        t = Pe.useNavigate(),
        n = e.vista === `progreso` || e.vista === `historial` ? e.vista : `operar`;
    return (0, G.jsx)(Y, {
        view: n,
        accountId: e.cuenta,
        startJoin: e.nueva === 1,
        onJoinEnd: () => t({
            to: `.`,
            search: e => ({
                ...e,
                nueva: void 0
            }),
            replace: !0
        }),
        onView: e => t({
            to: `.`,
            search: t => ({
                ...t,
                vista: e === `operar` ? void 0 : e
            })
        }),
        onAccount: e => t({
            to: `.`,
            search: t => ({
                ...t,
                cuenta: e,
                nueva: void 0
            })
        })
    })
}
export {
    X as component
};