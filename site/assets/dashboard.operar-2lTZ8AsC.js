import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    n as r,
    r as i,
    s as a
} from "./dist-u0zabGr-.js";
import {
    t as o
} from "./link-7VJ9-hJf.js";
import {
    t as s
} from "./useServerFn-DeGsIdPT.js";
import {
    t as c
} from "./useQuery-DZX1ORc6.js";
import {
    t as l
} from "./useMutation-CPeVjqYG.js";
import {
    n as ee
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    c as u,
    m as d
} from "./locale-C6Q0WA3I.js";
import {
    a as te
} from "./i18n-2qSmU8WZ.js";
import {
    i as f,
    n as p,
    o as m,
    s as ne,
    t as re,
    u as ie
} from "./select-DBx0do0-.js";
import {
    t as ae
} from "./loader-circle-Dqkxx04a.js";
import {
    t as oe
} from "./log-out-nOkzgx0d.js";
import {
    t as se
} from "./minus-BIf9XGJa.js";
import {
    t as ce
} from "./plus-BNl_c3MO.js";
import {
    t as le
} from "./settings-2-DN2DcyCT.js";
import {
    t as ue
} from "./zap-BGwr5hVu.js";
import {
    t as h
} from "./button-D_zBAAAP.js";
import {
    t as g
} from "./input-Dd2LDwMy.js";
import {
    t as de
} from "./switch-8LafqpRW.js";
import {
    r as fe
} from "./chart-symbols-BlWr28Ed.js";
import {
    r as pe,
    t as me
} from "./deriv-feed-hub-_6rhyyUt.js";
import {
    a as he,
    n as ge,
    o as _e,
    s as ve
} from "./deriv-trading-BN7JZ0z4.js";
import {
    n as ye,
    r as _,
    t as v
} from "./TickLineChart-Dh72jh-F.js";
import {
    n as be,
    o as xe,
    r as Se,
    t as Ce
} from "./dialog-sXLqhDea.js";
import {
    t as we
} from "./label-CV-cQwek.js";
import {
    a as Te,
    c as Ee,
    d as De,
    i as Oe,
    l as ke,
    o as Ae,
    r as je,
    s as Me,
    t as Ne,
    u as Pe
} from "./deriv-trading.functions-C_0DTYzm.js";
import {
    t as Fe
} from "./progress-IzhVFbn7.js";
import {
    a as Ie,
    i as Le,
    o as Re,
    r as ze,
    t as Be
} from "./SymbolPicker-DvkEW6ng.js";
import {
    n as Ve,
    t as He
} from "./TradeTicket-DrCyew0L.js";
var Ue = e(a(), 1),
    y = e(t(), 1),
    b = n();

function We({
    symbol: e,
    from: t,
    to: n,
    positive: r
}) {
    let {
        _tx: i,
        _intl: a,
        number: o,
        locale: s
    } = te(), [c, l] = (0, y.useState)([]);
    if ((0, y.useEffect)(() => {
            let r = new AbortController;
            return me().request({
                ticks_history: e,
                start: Math.floor(t / 1e3),
                end: Math.floor(n / 1e3),
                style: `ticks`,
                count: 150
            }, r.signal).then(e => {
                let r = e.history;
                l((r?.prices ?? []).flatMap((e, i) => {
                    let a = (r?.times?.[i] ?? 0) * 1e3;
                    return a >= t && a <= n && Number.isFinite(Number(e)) ? [Number(e)] : []
                }))
            }).catch(() => l([])), () => r.abort()
        }, [e, t, n]), c.length < 2) return (0, b.jsx)(`span`, {
        className: `text-[9px] text-muted-foreground`,
        children: i(d.scc5be3756b38)
    });
    let ee = Math.min(...c),
        u = Math.max(...c) - ee || 1;
    return (0, b.jsx)(`svg`, {
        viewBox: `0 0 100 24`,
        className: `h-6 w-24 shrink-0 ${r?`text-trade-up`:`text-trade-down`}`,
        role: `img`,
        "aria-label": i(d.s24a5b2bc6bf3),
        children: (0, b.jsx)(`polyline`, {
            points: c.map((e, t) => `${t/(c.length-1)*100},${22-(e-ee)/u*20}`).join(` `),
            fill: `none`,
            stroke: `currentColor`,
            strokeWidth: `1.5`
        })
    })
}

function Ge() {
    let [e, t] = (0, y.useState)(!1), n = (0, y.useRef)(null);
    return (0, y.useEffect)(() => (t(localStorage.getItem(`trade-sound`) === `on`), () => {
        n.current?.close()
    }), []), {
        sound: e,
        enableSound: e => {
            t(e), localStorage.setItem(`trade-sound`, e ? `on` : `off`);
            try {
                e && typeof AudioContext < `u` && (n.current ??= new AudioContext, n.current.resume())
            } catch {}
        },
        unlock: () => {
            try {
                e && typeof AudioContext < `u` && (n.current ??= new AudioContext, n.current.resume())
            } catch {}
        },
        notify: t => {
            if (matchMedia(`(pointer: coarse)`).matches && navigator.vibrate?.(t ? [20, 40, 20] : 20), e) try {
                let e = n.current;
                if (!e || e.state !== `running`) return;
                let r = e.createOscillator(),
                    i = e.createGain();
                r.connect(i), i.connect(e.destination), r.type = `sine`, r.frequency.setValueAtTime(t ? 660 : 440, e.currentTime), i.gain.setValueAtTime(.035, e.currentTime), i.gain.exponentialRampToValueAtTime(1e-4, e.currentTime + .22), r.start(), r.stop(e.currentTime + .23)
            } catch {}
        }
    }
}
var Ke = `wss://api.derivws.com/trading/v1/options/ws/public`,
    x = (e, t = `USD`) => `${e.toLocaleString(`es-CO`,{minimumFractionDigits:2,maximumFractionDigits:2})} ${t}`,
    S = e => e instanceof Error ? e.message : d.s9f09c70df9e8,
    C = e => new Date(e).toLocaleTimeString(`es-CO`, {
        hour12: !1
    });

function qe(e, t) {
    if (e.is_sold) return d.s0d2f454df941;
    if (e.contract_type.startsWith(`MULT`) || e.contract_type === `ACCU`) return d.s65dc3a7fcd3a;
    if (e.tick_count !== null) return `${Math.max(0,e.tick_count-(e.tick_passed??0))} ticks`;
    if (!e.date_expiry) return d.s65dc3a7fcd3a;
    let n = Math.max(0, Math.ceil(e.date_expiry - t / 1e3));
    return `${Math.floor(n/60)}:${String(n%60).padStart(2,`0`)}`
}

function Je(e) {
    let [t, n] = (0, y.useState)(null), [r, i] = (0, y.useState)(``), [a, o] = (0, y.useState)(0);
    return (0, y.useEffect)(() => {
        n(null), i(``);
        let t = new WebSocket(Ke),
            r = !1;
        return t.onopen = () => t.send(JSON.stringify({
            contracts_for: e
        })), t.onmessage = e => {
            let a = JSON.parse(String(e.data));
            a.error && i(a.error.message), a.contracts_for && (r = !0, i(``), n(a.contracts_for.available), t.close())
        }, t.onerror = () => {
            r || i(d.s22b60b35454a)
        }, () => t.close()
    }, [e, a]), {
        available: t,
        error: r,
        retry: () => o(e => e + 1)
    }
}

function Ye({
    symbol: e,
    symbolName: t,
    onContracts: n,
    quick: a = !1
}) {
    let {
        _tx: o,
        _intl: ue,
        number: pe,
        locale: me
    } = te(), ye = ee(), _ = Ge(), [v, Be] = (0, y.useState)(null), [Ke, Ye] = (0, y.useState)(!1);
    (0, y.useEffect)(() => {
        a && localStorage.getItem(`quick-trade-guide`) !== `seen` && Be(0)
    }, [a]);
    let Xe = () => {
            v === 2 ? (localStorage.setItem(`quick-trade-guide`, `seen`), Be(null)) : Be(e => (e ?? 0) + 1)
        },
        Ze = s(De),
        Qe = s(je),
        $e = s(Oe),
        et = s(Ee),
        tt = s(ke),
        nt = s(Pe),
        rt = s(Ae),
        it = s(Te),
        at = s(Ne),
        ot = s(Me),
        w = c({
            queryKey: [`deriv-status`],
            queryFn: () => Ze(),
            refetchInterval: 15e3,
            retry: 1
        }),
        T = w.data?.connected ? w.data : null,
        E = T?.active,
        D = !!T && !T.expired,
        O = c({
            queryKey: [`deriv-live`, E?.account_id],
            queryFn: () => rt(),
            enabled: D,
            refetchInterval: 2e3,
            retry: 1
        }),
        st = c({
            queryKey: [`deriv-history`, E?.account_id],
            enabled: D,
            queryFn: async () => {
                let {
                    data: e
                } = await i.auth.getUser();
                if (!e.user || !E) return [];
                let {
                    data: t,
                    error: n
                } = await i.from(`deriv_contracts`).select(`id,contract_id,underlying_symbol,contract_type,stake,profit,status,currency,purchased_at,closed_at`).eq(`user_id`, e.user.id).eq(`account_id`, E.account_id).order(`purchased_at`, {
                    ascending: !1
                }).limit(1e3);
                if (n) throw n;
                return t ?? []
            },
            refetchInterval: 5e3
        }),
        k = () => {
            for (let e of [`deriv-status`, `deriv-history`, `deriv-live`, `trades`]) ye.invalidateQueries({
                queryKey: [e]
            })
        },
        [A, ct] = (0, y.useState)(`risefall`),
        [j, lt] = (0, y.useState)(`10`),
        [M, ut] = (0, y.useState)(`30s`),
        [dt, ft] = (0, y.useState)(!1),
        [N, pt] = (0, y.useState)(`100`),
        [P, mt] = (0, y.useState)(`0.03`),
        [ht, gt] = (0, y.useState)(``),
        [F, _t] = (0, y.useState)(``),
        [I, vt] = (0, y.useState)(Date.now()),
        [yt, bt] = (0, y.useState)(!1),
        [xt, St] = (0, y.useState)(!1),
        [Ct, wt] = (0, y.useState)(!1),
        [L, R] = (0, y.useState)(null),
        [z, B] = (0, y.useState)(null),
        [V, H] = (0, y.useState)(null),
        [U, Tt] = (0, y.useState)(null),
        Et = (0, y.useRef)(null);
    (0, y.useEffect)(() => {
        ct(`risefall`), H(null)
    }, [e]), (0, y.useEffect)(() => {
        let e = matchMedia(`(max-width: 1023px)`),
            t = () => bt(e.matches);
        t(), e.addEventListener(`change`, t), wt(localStorage.getItem(`deriv-trading-help`) !== `seen`);
        let n = setInterval(() => vt(Date.now()), 1e3);
        return () => {
            clearInterval(n), e.removeEventListener(`change`, t)
        }
    }, []), (0, y.useEffect)(() => {
        Et.current = null, n([])
    }, [E?.account_id, n]), (0, y.useEffect)(() => {
        let e = O.data?.contracts ?? [];
        n(e);
        let t = e.filter(e => e.is_sold),
            r = new Set(t.map(e => e.contract_id));
        if (Et.current) {
            let e = t.find(e => !Et.current?.has(e.contract_id));
            e && (Tt(e), _.notify(!0), k())
        }
        Et.current = r
    }, [O.data, n]), (0, y.useEffect)(() => {
        if (!U) return;
        let e = setTimeout(() => Tt(null), 5e3);
        return () => clearTimeout(e)
    }, [U]);
    let Dt = (0, y.useMemo)(() => {
            if (!D || !(Number(j) > 0)) return null;
            let t = {
                symbol: e,
                direction: `up`,
                stake: Number(j),
                kind: A
            };
            if (A === `risefall`) {
                let e = M.slice(-1);
                return {
                    ...t,
                    duration: Number(M.slice(0, -1)),
                    durationUnit: e
                }
            }
            return A === `multiplier` ? {
                ...t,
                multiplier: Number(N),
                ...Number(ht) > 0 ? {
                    stopLoss: Number(ht)
                } : {},
                ...Number(F) > 0 ? {
                    takeProfit: Number(F)
                } : {}
            } : {
                ...t,
                growthRate: Number(P),
                ...Number(F) > 0 ? {
                    takeProfit: Number(F)
                } : {}
            }
        }, [D, e, j, A, M, N, P, ht, F]),
        W = Je(e),
        G = ge(W.available ?? []),
        K = [`risefall`, `multiplier`, `accumulator`].filter(e => e === `risefall` ? G.length > 0 : W.available?.some(t => t.contract_type === (e === `multiplier` ? `MULTUP` : `ACCU`))),
        Ot = W.available?.find(e => e.contract_type === `MULTUP`)?.multiplier_range ?? [],
        kt = W.available?.find(e => e.contract_type === `ACCU`)?.growth_rate_range ?? [];
    (0, y.useEffect)(() => {
        if (W.available) {
            if (!K.includes(A) && K[0] && ct(K[0]), G.length && !G.some(e => `${e.duration}${e.unit}` === M)) {
                let e = G[0];
                e && (ut(`${e.duration}${e.unit}`), ft(e.unit === `t`))
            }
            Ot.length && !Ot.includes(Number(N)) && pt(String(Ot[0])), kt.length && !kt.includes(Number(P)) && mt(String(kt[0]))
        }
    }, [W.available, A, M, N, P]);
    let q = W.available && K.includes(A) ? Dt : null,
        J = c({
            queryKey: [`deriv-quotes`, E?.account_id, q],
            enabled: !!q,
            queryFn: () => {
                if (!q) throw Error(d.sab2d17d4eb80);
                return ot({
                    data: q
                })
            },
            refetchInterval: 5e3,
            retry: 1
        }),
        Y = J.data ?? {},
        At = l({
            mutationFn: () => Qe(),
            onSuccess: ({
                url: e
            }) => {
                window.location.href = e
            },
            onError: e => r.error(o(S(e)))
        }),
        X = l({
            mutationFn: e => {
                if (!q || !E) throw Error(d.s31ecea0663f1);
                return $e({
                    data: {
                        ...q,
                        direction: e,
                        ...E.account_type === `real` ? {
                            confirmReal: !0
                        } : {}
                    }
                })
            },
            onSuccess: async e => {
                H(null), _.notify(!1), await ye.cancelQueries({
                    queryKey: [`deriv-live`, E?.account_id]
                });
                let t = e.contract;
                t && ye.setQueryData([`deriv-live`, E?.account_id], e => ({
                    contracts: [t, ...(e?.contracts ?? []).filter(e => e.contract_id !== t.contract_id)]
                })), k()
            },
            onError: e => {
                H(null), r.error(o(S(e))), k()
            }
        }),
        jt = l({
            mutationFn: e => et({
                data: {
                    contractId: e
                }
            }),
            onSuccess: k,
            onError: e => r.error(o(S(e)))
        }),
        Mt = l({
            mutationFn: e => tt({
                data: {
                    accountId: e,
                    confirmReal: !0
                }
            }),
            onSuccess: () => {
                H(null), k()
            },
            onError: e => r.error(o(S(e)))
        }),
        Nt = l({
            mutationFn: e => nt({
                data: e
            }),
            onSuccess: () => {
                R(null), k(), r.success(o(d.s5fe0351d195d))
            },
            onError: e => r.error(o(S(e)))
        }),
        Pt = l({
            mutationFn: () => {
                if (!z) throw Error(d.sdd6c399cac21);
                return at({
                    data: {
                        dailyPercent: z.daily ? Number(z.daily) : null,
                        maxPercent: z.max ? Number(z.max) : null,
                        allowEdit: z.edit
                    }
                })
            },
            onSuccess: () => {
                B(null), k(), r.success(o(d.s4c57c1a4a751))
            },
            onError: e => r.error(o(S(e)))
        }),
        Ft = l({
            mutationFn: () => it(),
            onSuccess: () => {
                n([]), k()
            }
        }),
        Z = st.data ?? [],
        Q = _e(Z.map(e => ({
            ...e,
            stake: Number(e.stake),
            profit: e.profit === null ? null : Number(e.profit)
        })), new Date(I)),
        It = Math.max(T?.usedToday ?? 0, Q.lostAmount + Q.reserved),
        $ = T ? Number(j) > T.maxStake ? u(d.s304b54020db3, {
            v0: x(T.maxStake, E?.currency)
        }) : It + Number(j) > T.dailyRiskLimit ? u(d.s57e79d7de0e6, {
            v0: x(Q.lostAmount, E?.currency),
            v1: x(Q.reserved, E?.currency),
            v2: x(T.dailyRiskLimit, E?.currency),
            v3: C(T.resetAt)
        }) : `` : ``,
        Lt = (O.data?.contracts ?? []).filter(e => !e.is_sold),
        Rt = e => ut(e),
        zt = A === `risefall` ? M.endsWith(`t`) ? d.s1de0442808cb : u(d.sba5da59b1bb7, {
            v0: C(I + Number(M.slice(0, -1)) * (M.endsWith(`m`) ? 6e4 : 1e3))
        }) : d.se6107bfd9527,
        Bt = e => {
            _.unlock(), E?.account_type === `real` ? H(e) : X.mutate(e)
        },
        Vt = (e = !1) => (0, b.jsx)(`div`, {
            className: `grid grid-cols-2 gap-2`,
            children: o([d.s7c0a25c06ea3, d.s77346d0447da].filter(e => A !== d.seae2b5e3f9d5 || e === d.s7c0a25c06ea3).map(t => {
                let n = Y[t],
                    r = n && typeof n != `string`,
                    i = r ? he(n.ask, n.payout) : null;
                return (0, b.jsx)(He, {
                    direction: t,
                    className: `${e||a?``:`min-h-[88px]`} ${A===`accumulator`?`col-span-2`:``}`,
                    disabled: !q || !r || !!$ || X.isPending || Mt.isPending || w.isFetching && !T,
                    pending: X.isPending && X.variables === t,
                    onClick: () => Bt(t),
                    label: o(A === d.seae2b5e3f9d5 ? d.s83b6f673b4a3 : t === d.s7c0a25c06ea3 ? d.s41e9095a33a6 : d.seb48019df273),
                    payment: A === `risefall` && i ? `${x(i.profit,E?.currency)}` : r ? d.s3d2128d70e43 : `Cotizando…`
                }, t)
            }))
        }),
        Ht = (e = !1) => (0, b.jsxs)(`div`, {
            className: `space-y-2`,
            children: [(0, b.jsxs)(we, {
                className: `text-[11px] uppercase text-muted-foreground`,
                children: [o(d.sdaaa21d6e18f), o(` `), o(E?.currency ?? `USD`)]
            }), (0, b.jsxs)(`div`, {
                className: `flex items-center gap-1`,
                children: [(0, b.jsx)(h, {
                    size: `icon`,
                    variant: `outline`,
                    "aria-label": o(d.s9d4c4c6b1d82),
                    className: e ? `h-9 min-h-9 w-9` : `h-10 min-h-10 w-10`,
                    onClick: () => lt(String(Math.max(.35, Number(j) - 1))),
                    children: (0, b.jsx)(se, {})
                }), (0, b.jsx)(g, {
                    "aria-label": o(d.s604379db9597),
                    type: `number`,
                    min: `0.35`,
                    step: `0.01`,
                    value: j,
                    onChange: e => lt(e.target.value),
                    className: `min-w-0 text-center font-mono`
                }), (0, b.jsx)(h, {
                    size: `icon`,
                    variant: `outline`,
                    "aria-label": o(d.s98564c6471e8),
                    className: e ? `h-9 min-h-9 w-9` : `h-10 min-h-10 w-10`,
                    onClick: () => lt(String(Number(j) + 1)),
                    children: (0, b.jsx)(ce, {})
                })]
            }), o(!e && (0, b.jsx)(`div`, {
                className: `grid grid-cols-5 gap-1`,
                children: o([1, 5, 10, 25, 50].map(e => (0, b.jsx)(h, {
                    variant: Number(j) === e ? `secondary` : `ghost`,
                    className: `min-h-8 px-1 text-xs`,
                    onClick: () => lt(String(e)),
                    children: o(e)
                }, e)))
            }))]
        }),
        Ut = () => E && T && (0, b.jsxs)(`div`, {
            className: `space-y-1`,
            children: [(0, b.jsxs)(re, {
                value: E.account_id,
                onValueChange: e => Mt.mutate(e),
                disabled: Mt.isPending,
                children: [(0, b.jsx)(m, {
                    "aria-label": o(d.s3eb046f57a25),
                    children: (0, b.jsx)(ne, {})
                }), (0, b.jsx)(p, {
                    children: o(T.accounts.map(e => (0, b.jsxs)(f, {
                        value: e.account_id,
                        children: [o(e.account_type === d.sc9c64e071d28 ? `Real` : `Demo`), ` · `, o(e.currency)]
                    }, e.account_id)))
                })]
            }), (0, b.jsx)(`p`, {
                className: `break-words font-mono text-2xl font-semibold`,
                "aria-label": o(d.s44e48ac6a380),
                children: o(x(E.balance, E.currency))
            }), (0, b.jsxs)(`p`, {
                className: `text-xs text-muted-foreground`,
                children: [o(t), o(E.account_type === d.sc9c64e071d28 && (0, b.jsx)(`span`, {
                    className: `ml-2 text-destructive`,
                    children: o(d.s1f8f2fcca9dc)
                }))]
            })]
        }),
        Wt = () => A === `risefall` && (0, b.jsxs)(`div`, {
            className: `space-y-2`,
            children: [(0, b.jsx)(we, {
                className: `text-[11px] uppercase text-muted-foreground`,
                children: o(d.s63ce53f49d6a)
            }), (0, b.jsx)(`div`, {
                className: `grid grid-cols-3 gap-1`,
                children: o(G.filter(e => e.unit !== d.s8efd86fb78a5).map(e => (0, b.jsx)(h, {
                    variant: M === `${e.duration}${e.unit}` ? `secondary` : `outline`,
                    className: `min-h-9 px-1 text-xs`,
                    onClick: () => {
                        ft(!1), Rt(`${e.duration}${e.unit}`)
                    },
                    children: o(e.label)
                }, e.label)))
            }), o(G.some(e => e.unit === d.s8efd86fb78a5) && (0, b.jsxs)(`div`, {
                className: `flex gap-1`,
                children: [(0, b.jsx)(h, {
                    variant: dt ? `secondary` : `ghost`,
                    className: `min-h-8 px-2 text-xs`,
                    onClick: () => {
                        ft(e => !e)
                    },
                    children: o(d.s53adebdc2b1c)
                }), o(dt && G.filter(e => e.unit === d.s8efd86fb78a5).map(e => (0, b.jsx)(h, {
                    variant: M === `${e.duration}t` ? `secondary` : `outline`,
                    className: `min-h-8 px-2 text-xs`,
                    onClick: () => Rt(`${e.duration}t`),
                    children: o(e.duration)
                }, e.label)))]
            }))]
        }),
        Gt = () => (0, b.jsxs)(`div`, {
            className: `space-y-4 p-4`,
            children: [(0, b.jsxs)(`div`, {
                className: `flex items-center justify-between gap-2`,
                children: [(0, b.jsx)(`span`, {
                    className: `text-xs font-semibold`,
                    children: o(d.s3ed99fc5f8ac)
                }), (0, b.jsx)(h, {
                    variant: `ghost`,
                    size: `icon`,
                    className: `h-8 min-h-8 w-8`,
                    title: o(d.s45a59442c28c),
                    "aria-label": o(d.s45a59442c28c),
                    onClick: () => Ft.mutate(),
                    children: (0, b.jsx)(oe, {})
                })]
            }), o(!a && Ut()), (0, b.jsx)(`div`, {
                className: `flex flex-wrap gap-1`,
                role: `tablist`,
                "aria-label": o(d.s098e9a0feab9),
                children: o(K.map(e => (0, b.jsx)(h, {
                    role: `tab`,
                    "aria-selected": A === e,
                    variant: A === e ? `secondary` : `ghost`,
                    className: `min-h-8 px-2 text-[10px]`,
                    onClick: () => ct(e),
                    children: o(e === d.s18c99ecb5d06 ? d.s06f54dd5fa80 : e === d.s12ba618bbb4f ? d.s156d7565ab10 : d.s4c42aaec01bd)
                }, e)))
            }), o(J.isError && (0, b.jsxs)(`p`, {
                role: `alert`,
                className: `text-xs text-destructive`,
                children: [o(S(J.error)), (0, b.jsx)(h, {
                    variant: `link`,
                    onClick: () => void J.refetch(),
                    children: o(d.sea088399f5fa)
                })]
            })), o(W.error && (0, b.jsxs)(`p`, {
                role: `alert`,
                className: `text-xs text-destructive`,
                children: [o(W.error), (0, b.jsx)(h, {
                    variant: `link`,
                    onClick: W.retry,
                    children: o(d.sadec7b4f2351)
                })]
            })), o(W.available && !G.length && (0, b.jsxs)(`p`, {
                className: `text-[11px] text-muted-foreground`,
                children: [o(d.s14576b064884), o(` `), o(t), `.`]
            })), o(!a && Ht()), o(!a && Wt()), o(A === d.s12ba618bbb4f && (0, b.jsxs)(`label`, {
                className: `block space-y-1 text-xs`,
                children: [o(d.s95a8313a2209), (0, b.jsxs)(re, {
                    value: N,
                    onValueChange: pt,
                    children: [(0, b.jsx)(m, {
                        "aria-label": o(d.s95a8313a2209),
                        children: (0, b.jsx)(ne, {})
                    }), (0, b.jsx)(p, {
                        children: o(Ot.map(e => (0, b.jsxs)(f, {
                            value: String(e),
                            children: [`×`, o(e)]
                        }, e)))
                    })]
                })]
            })), o(A === d.seae2b5e3f9d5 && (0, b.jsxs)(`label`, {
                className: `block space-y-1 text-xs`,
                children: [o(d.sa31fe1223fab), (0, b.jsxs)(re, {
                    value: P,
                    onValueChange: mt,
                    children: [(0, b.jsx)(m, {
                        "aria-label": o(d.sa31fe1223fab),
                        children: (0, b.jsx)(ne, {})
                    }), (0, b.jsx)(p, {
                        children: o(kt.map(e => (0, b.jsxs)(f, {
                            value: String(e),
                            children: [o(e * 100), ` %`]
                        }, e)))
                    })]
                })]
            })), o(A !== d.s18c99ecb5d06 && (0, b.jsxs)(`div`, {
                className: `grid grid-cols-2 gap-2`,
                children: [o(A === d.s12ba618bbb4f && (0, b.jsxs)(`label`, {
                    className: `space-y-1 text-xs`,
                    children: [o(d.s58e6fa5a4619), (0, b.jsx)(g, {
                        "aria-label": o(d.secfdc406653d),
                        type: `number`,
                        min: `0`,
                        value: ht,
                        onChange: e => gt(e.target.value),
                        placeholder: o(d.s7a5984b0d823)
                    })]
                })), (0, b.jsxs)(`label`, {
                    className: `space-y-1 text-xs`,
                    children: [o(d.s0616206b448b), (0, b.jsx)(g, {
                        "aria-label": o(d.s779f60bfeaa0),
                        type: `number`,
                        min: `0`,
                        value: F,
                        onChange: e => _t(e.target.value),
                        placeholder: o(d.s7a5984b0d823)
                    })]
                })]
            })), (0, b.jsx)(`p`, {
                className: `text-[11px] text-muted-foreground`,
                "aria-live": `off`,
                children: o(zt)
            }), o(A === d.s18c99ecb5d06 && typeof Y.up == `object` && (0, b.jsxs)(`div`, {
                className: `border-t border-border pt-2`,
                children: [(0, b.jsx)(`span`, {
                    className: `text-[11px] text-muted-foreground`,
                    children: o(d.s192880cde9d3)
                }), (0, b.jsxs)(`p`, {
                    className: `text-sm font-semibold`,
                    children: [`+`, o(pe(he(Y.up.ask, Y.up.payout).percent, 1)), ` `, o(` `), o(d.sa23e8ea5ff22), o(` `), o(x(he(Y.up.ask, Y.up.payout).profit, E?.currency))]
                })]
            })), o(!a && Vt()), o(!a && Ct && (0, b.jsxs)(`div`, {
                className: `text-[11px] leading-relaxed text-muted-foreground`,
                children: [o(d.s631c648324ef), (0, b.jsx)(h, {
                    variant: `link`,
                    className: `min-h-7 px-0 text-xs`,
                    onClick: () => {
                        wt(!1), localStorage.setItem(`deriv-trading-help`, `seen`)
                    },
                    children: o(d.see24e6fed228)
                })]
            })), o($ && (0, b.jsxs)(`div`, {
                role: `alert`,
                className: `border-l-2 border-destructive pl-2 text-xs text-destructive`,
                children: [o($), o(T?.canEditLimits && (0, b.jsx)(h, {
                    variant: `link`,
                    className: `px-0 text-xs`,
                    onClick: () => R({
                        daily: String(T.dailyRiskLimit),
                        max: String(T.maxStake)
                    }),
                    children: o(d.s1ec9ab71625d)
                }))]
            })), o(U && (0, b.jsxs)(`p`, {
                role: `status`,
                className: `trade-result font-mono text-lg ${U.profit>=0?`text-trade-up`:`text-trade-down`}`,
                children: [o(U.profit >= 0 ? `+` : ``), o(x(U.profit, E?.currency))]
            })), (0, b.jsxs)(`div`, {
                className: `space-y-2 border-t border-border pt-3`,
                children: [(0, b.jsxs)(`h3`, {
                    className: `text-xs font-semibold`,
                    children: [o(d.s08630d178451), o(` `), o(Lt.length)]
                }), o(O.isError && (0, b.jsxs)(`p`, {
                    role: `alert`,
                    className: `text-xs text-destructive`,
                    children: [o(d.s3b7bf9a0a7d7), o(` `), o(S(O.error)), (0, b.jsx)(h, {
                        variant: `link`,
                        onClick: () => void O.refetch(),
                        children: o(d.sc725f8bffa86)
                    })]
                })), o(Lt.map(e => (0, b.jsxs)(`div`, {
                    className: `space-y-1 border-b border-border pb-2 text-xs`,
                    children: [(0, b.jsxs)(`div`, {
                        className: `flex items-center justify-between gap-2`,
                        children: [(0, b.jsxs)(`span`, {
                            className: `min-w-0 break-words`,
                            children: [o(fe(e.underlying_symbol).name), ` · `, o(e.contract_type === d.s43f0abf863b3 ? d.s837ff33d1a0c : ve(e.contract_type) === d.s6bb45f3794c8 ? d.s41e9095a33a6 : d.seb48019df273)]
                        }), (0, b.jsx)(`span`, {
                            className: `shrink-0 font-mono`,
                            children: o(qe(e, I))
                        })]
                    }), (0, b.jsxs)(`div`, {
                        className: `flex items-center justify-between`,
                        children: [(0, b.jsxs)(`span`, {
                            className: e.profit >= 0 ? `text-trade-up` : `text-trade-down`,
                            children: [o(e.profit >= 0 ? `+` : ``), o(x(e.profit, E?.currency))]
                        }), o(e.is_valid_to_sell && (0, b.jsx)(h, {
                            variant: `outline`,
                            className: `min-h-8 px-2 text-xs`,
                            disabled: jt.isPending,
                            onClick: () => jt.mutate(e.contract_id),
                            children: o(d.s966346d1f55c)
                        }))]
                    })]
                }, e.contract_id))), o(!Lt.length && !O.isError && (0, b.jsx)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: o(d.sd4110fb75287)
                }))]
            }), (0, b.jsxs)(`div`, {
                className: `space-y-2 border-t border-border pt-3`,
                children: [(0, b.jsxs)(`div`, {
                    className: `flex items-center justify-between`,
                    children: [(0, b.jsx)(`h3`, {
                        className: `text-xs font-semibold`,
                        children: o(d.s565e9824d995)
                    }), (0, b.jsxs)(`span`, {
                        className: `font-mono text-sm ${Q.net>=0?`text-trade-up`:`text-trade-down`}`,
                        children: [o(Q.net >= 0 ? `+` : ``), o(x(Q.net, E?.currency))]
                    })]
                }), (0, b.jsxs)(`p`, {
                    className: `text-[11px] text-muted-foreground`,
                    children: [o(Q.operations), ` `, o(` `), o(d.sfbbd7639a83b), o(` `), o(Q.won), ` `, o(` `), o(d.sc2229478c867), o(` `), o(Q.lost), ` `, o(` `), o(d.s9505682a8f55)]
                }), (0, b.jsxs)(`div`, {
                    className: `flex items-center justify-between`,
                    children: [(0, b.jsx)(`span`, {
                        className: `text-xs`,
                        children: o(d.s99383c06fa95)
                    }), (0, b.jsx)(h, {
                        size: `icon`,
                        variant: `ghost`,
                        className: `h-8 min-h-8 w-8`,
                        "aria-label": o(d.sf66befc4a9ee),
                        title: o(d.sf66befc4a9ee),
                        onClick: () => T && R({
                            daily: String(T.dailyRiskLimit),
                            max: String(T.maxStake)
                        }),
                        children: (0, b.jsx)(le, {})
                    })]
                }), (0, b.jsx)(Fe, {
                    value: T ? Math.min(100, It / T.dailyRiskLimit * 100) : 0,
                    className: `h-1.5`
                }), (0, b.jsxs)(`p`, {
                    className: `text-[11px] text-muted-foreground`,
                    children: [o(d.s95a5e9fee2c3), o(` `), o(x(Q.lostAmount, E?.currency)), ` `, o(` `), o(d.s1024ffb94080), o(` `), o(x(T?.dailyRiskLimit ?? 0, E?.currency)), o(Q.reserved > 0 && u(d.sbb6295a3f0e5, {
                        v0: x(Q.reserved, E?.currency)
                    }))]
                }), o(T && (0, b.jsxs)(`p`, {
                    className: `text-[10px] text-muted-foreground`,
                    children: [o(d.s64a7699ea2c5), o(` `), o(C(T.resetAt)), ` `, o(` `), o(d.s25f945c9434d)]
                }))]
            }), o(!!Z.length && (0, b.jsxs)(`div`, {
                className: `space-y-1`,
                children: [(0, b.jsx)(`h3`, {
                    className: `text-xs font-semibold`,
                    children: o(d.s302027905ce5)
                }), o(Z.filter(e => e.status !== d.s5fc7e38bffe0).slice(0, 8).map(e => (0, b.jsxs)(`div`, {
                    className: `flex justify-between gap-2 border-b border-border py-1 text-[11px]`,
                    children: [(0, b.jsxs)(`span`, {
                        className: `min-w-0`,
                        children: [o(C(e.purchased_at)), ` · `, o(fe(e.underlying_symbol).name), ` · `, o(e.contract_type === d.s43f0abf863b3 ? d.s837ff33d1a0c : ve(e.contract_type) === d.s6bb45f3794c8 ? d.s41e9095a33a6 : d.seb48019df273)]
                    }), (0, b.jsxs)(`span`, {
                        className: `shrink-0 font-mono ${Number(e.profit)>=0?`text-trade-up`:`text-trade-down`}`,
                        children: [o(Number(e.profit) >= 0 ? `+` : ``), o(pe(Number(e.profit ?? 0), 2))]
                    })]
                }, e.id)))]
            }))]
        });
    return D ? (0, b.jsxs)(b.Fragment, {
        children: [o(a && (0, b.jsx)(`aside`, {
            "aria-label": o(d.s2ca9f7561b2a),
            className: `quick-live-panel`,
            children: o((0, b.jsxs)(Ve, {
                account: Ut(),
                amount: Ht(!0),
                duration: A === `risefall` ? Wt() : (0, b.jsxs)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: [o(A === d.s12ba618bbb4f ? `Multiplicador ×${N}` : `Acumulador ${Number(P)*100} %`), (0, b.jsx)(`br`, {}), o(d.s58ae7aadf693)]
                }),
                payout: (0, b.jsxs)(b.Fragment, {
                    children: [(0, b.jsx)(`span`, {
                        className: `text-muted-foreground`,
                        children: o(d.sdbb142a0bc72)
                    }), (0, b.jsx)(`span`, {
                        className: `font-mono font-semibold`,
                        children: o(typeof Y.up == `object` ? `+${he(Y.up.ask,Y.up.payout).percent.toLocaleString(ue)} %` : d.s1d93e3df283b)
                    })]
                }),
                actions: Vt(),
                status: (0, b.jsxs)(b.Fragment, {
                    children: [(0, b.jsx)(`p`, {
                        children: o(zt)
                    }), o(U && (0, b.jsxs)(`p`, {
                        role: `status`,
                        className: `trade-result mt-2 text-lg ${U.profit>=0?`text-trade-up`:`text-trade-down`}`,
                        children: [o(U.profit >= 0 ? `+` : `−`), o(x(Math.abs(U.profit), E?.currency))]
                    }))]
                }),
                footer: (0, b.jsxs)(`div`, {
                    className: `flex items-center justify-between gap-2`,
                    children: [(0, b.jsx)(`span`, {
                        children: o(d.s29fad773df67)
                    }), (0, b.jsxs)(`label`, {
                        className: `flex items-center gap-2`,
                        children: [o(d.scc8b7370094d), (0, b.jsx)(de, {
                            "aria-label": o(d.s3e62b6f1dc25),
                            checked: _.sound,
                            onCheckedChange: _.enableSound
                        })]
                    })]
                }),
                children: [o(v !== null && (0, b.jsxs)(`div`, {
                    className: `mb-4 border-l-2 border-primary pl-3`,
                    children: [(0, b.jsxs)(`p`, {
                        className: `text-sm font-semibold`,
                        children: [o(v + 1), `/3 · `, o([d.s9ef3ed9a00d1, d.sf92beef24e9c, d.s6d2823bf0533][v])]
                    }), (0, b.jsx)(`p`, {
                        className: `mt-1 text-xs text-muted-foreground`,
                        children: o([d.sa96560bbc7f0, d.sdc484cdc54c6, d.s4224d358116f][v])
                    }), (0, b.jsx)(h, {
                        size: `sm`,
                        variant: `link`,
                        className: `px-0`,
                        onClick: Xe,
                        children: o(v === 2 ? d.see24e6fed228 : d.sc4d83a3b6d12)
                    })]
                })), o(J.isError && (0, b.jsx)(`p`, {
                    role: `alert`,
                    className: `mb-3 text-xs text-destructive`,
                    children: o(S(J.error))
                })), o(W.error && (0, b.jsx)(`p`, {
                    role: `alert`,
                    className: `mb-3 text-xs text-destructive`,
                    children: o(W.error)
                })), o(O.isError && (0, b.jsxs)(`p`, {
                    role: `alert`,
                    className: `mb-3 text-xs text-destructive`,
                    children: [o(d.sb2a48b45c3b0), o(` `), o(S(O.error))]
                })), o($ && (0, b.jsxs)(`div`, {
                    role: `alert`,
                    className: `mb-3 text-xs text-destructive`,
                    children: [o($), o(T?.canEditLimits && (0, b.jsx)(h, {
                        variant: `link`,
                        onClick: () => R({
                            daily: String(T.dailyRiskLimit),
                            max: String(T.maxStake)
                        }),
                        children: o(d.s1ec9ab71625d)
                    }))]
                })), (0, b.jsxs)(`details`, {
                    onToggle: e => Ye(e.currentTarget.open),
                    children: [(0, b.jsx)(`summary`, {
                        className: `cursor-pointer text-xs font-semibold`,
                        children: o(d.s6dfd0d078490)
                    }), o(Ke && Gt())]
                }), (0, b.jsxs)(`div`, {
                    className: `mt-4 space-y-2`,
                    children: [(0, b.jsx)(`h3`, {
                        className: `text-xs font-semibold`,
                        children: o(d.s539a32fcacaa)
                    }), o(Z.filter(e => e.status !== d.s5fc7e38bffe0 && new Date(e.purchased_at).toDateString() === new Date(I).toDateString()).slice(0, 20).map(e => (0, b.jsxs)(`div`, {
                        className: `flex flex-wrap items-center justify-between gap-2 border-t border-border py-2 text-xs`,
                        children: [(0, b.jsxs)(`span`, {
                            children: [o(C(e.purchased_at)), ` · `, o(ve(e.contract_type) === d.s6bb45f3794c8 ? d.s41e9095a33a6 : d.seb48019df273)]
                        }), (0, b.jsx)(We, {
                            symbol: e.underlying_symbol,
                            from: new Date(e.purchased_at).getTime(),
                            to: new Date(e.closed_at ?? e.purchased_at).getTime(),
                            positive: Number(e.profit) >= 0
                        }), (0, b.jsxs)(`span`, {
                            className: `font-mono ${Number(e.profit)>=0?`text-trade-up`:`text-trade-down`}`,
                            children: [o(Number(e.profit) >= 0 ? `+` : `−`), o(x(Math.abs(Number(e.profit)), e.currency))]
                        })]
                    }, e.id))), o(!Z.some(e => new Date(e.purchased_at).toDateString() === new Date(I).toDateString()) && (0, b.jsx)(`p`, {
                        className: `text-xs text-muted-foreground`,
                        children: o(d.se80ca5ccbfe2)
                    }))]
                })]
            }))
        })), o(!a && !yt && (0, b.jsx)(`aside`, {
            "aria-label": o(d.s2ca9f7561b2a),
            className: `h-full w-[312px] shrink-0 overflow-y-auto overscroll-contain border-l border-border bg-card`,
            children: o(Gt())
        })), o(!a && yt && (0, Ue.createPortal)((0, b.jsxs)(`div`, {
            className: `deriv-mobile-bar fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card p-3 shadow-card`,
            children: [(0, b.jsxs)(`div`, {
                className: `mb-2 grid grid-cols-[1fr_1fr_auto] items-end gap-2`,
                children: [o(Ht(!0)), (0, b.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, b.jsx)(we, {
                        className: `text-[11px] text-muted-foreground`,
                        children: o(d.s63ce53f49d6a)
                    }), o(A === d.s18c99ecb5d06 ? (0, b.jsxs)(re, {
                        value: M,
                        onValueChange: ut,
                        children: [(0, b.jsx)(m, {
                            className: `h-10`,
                            "aria-label": o(d.s34886154c5ec),
                            children: (0, b.jsx)(ne, {})
                        }), (0, b.jsx)(p, {
                            children: o(G.map(e => (0, b.jsx)(f, {
                                value: `${e.duration}${e.unit}`,
                                children: o(e.label)
                            }, e.label)))
                        })]
                    }) : (0, b.jsx)(h, {
                        variant: `outline`,
                        className: `w-full min-h-10 px-2 text-xs`,
                        onClick: () => St(!0),
                        children: o(A === d.s12ba618bbb4f ? `×${N}` : `${Number(P)*100} %`)
                    }))]
                }), (0, b.jsx)(h, {
                    size: `icon`,
                    variant: `ghost`,
                    "aria-label": o(d.s6551d897451d),
                    onClick: () => St(!0),
                    children: (0, b.jsx)(ie, {})
                })]
            }), o(Vt(!0)), (0, b.jsx)(`p`, {
                className: `mt-1 text-center text-[10px] text-muted-foreground`,
                children: o($ ? d.sb9f51bc7fb86 : zt)
            })]
        }), document.body)), (0, b.jsx)(ze, {
            open: xt,
            onOpenChange: St,
            shouldScaleBackground: !1,
            children: (0, b.jsxs)(Le, {
                className: `max-h-[90svh]`,
                children: [(0, b.jsxs)(Re, {
                    className: `px-4 pt-3 text-sm`,
                    children: [o(d.s429976482b07), o(` `), o(t)]
                }), (0, b.jsx)(Ie, {
                    className: `px-4 text-xs`,
                    children: o(d.scb533ea164c4)
                }), (0, b.jsx)(`div`, {
                    className: `overflow-y-auto`,
                    children: o(Gt())
                })]
            })
        }), (0, b.jsx)(Ce, {
            open: L !== null,
            onOpenChange: e => {
                e || R(null)
            },
            children: (0, b.jsxs)(be, {
                className: `max-h-[90svh] overflow-y-auto`,
                children: [(0, b.jsxs)(xe, {
                    children: [o(d.s3e7508528451), o(` `), o(E?.account_type === d.sc9c64e071d28 ? `Real` : `Demo`)]
                }), (0, b.jsx)(Se, {
                    children: o(d.sfd2344d560a5)
                }), o(L && (0, b.jsxs)(b.Fragment, {
                    children: [(0, b.jsxs)(`label`, {
                        className: `space-y-2 text-sm`,
                        children: [o(d.sb51bdbb0f43c), o(` `), o(E?.currency), (0, b.jsx)(g, {
                            "aria-label": o(d.s2a0c3045ec35),
                            type: `number`,
                            min: `0.01`,
                            disabled: !T?.canEditLimits,
                            value: L.daily,
                            onChange: e => R({
                                ...L,
                                daily: e.target.value
                            })
                        })]
                    }), (0, b.jsxs)(`p`, {
                        className: `text-xs text-muted-foreground`,
                        children: [o(d.s6103796ea6ca), o(` `), o(T ? C(T.resetAt) : `—`), o(d.s5e451a7eac3d), o(T?.dailyCeiling !== null && T?.dailyCeiling !== void 0 && u(d.s43be9abf0f04, {
                            v0: x(T.dailyCeiling, E?.currency)
                        }))]
                    }), (0, b.jsxs)(`label`, {
                        className: `space-y-2 text-sm`,
                        children: [o(d.s5d5efe0d03ad), o(` `), o(E?.currency), (0, b.jsx)(g, {
                            "aria-label": o(d.s7915a7620e24),
                            type: `number`,
                            min: `0.01`,
                            disabled: !T?.canEditLimits,
                            value: L.max,
                            onChange: e => R({
                                ...L,
                                max: e.target.value
                            })
                        })]
                    }), (0, b.jsxs)(`p`, {
                        className: `text-xs text-muted-foreground`,
                        children: [o(d.s32a56da6f379), o(T?.maxCeiling !== null && T?.maxCeiling !== void 0 && u(d.sd2d2d563b53a, {
                            v0: x(T.maxCeiling, E?.currency)
                        }))]
                    }), o(T?.canEditLimits ? (0, b.jsx)(h, {
                        disabled: Nt.isPending || !(Number(L.daily) > 0) || !(Number(L.max) > 0),
                        onClick: () => Nt.mutate({
                            dailyRiskLimit: Number(L.daily),
                            maxStake: Number(L.max)
                        }),
                        children: o(d.s25ddbd161630)
                    }) : (0, b.jsx)(`p`, {
                        className: `text-xs text-muted-foreground`,
                        children: o(d.s1b60575f4d26)
                    })), o(T?.academySettings && (0, b.jsx)(h, {
                        variant: `outline`,
                        onClick: () => {
                            let e = T.academySettings;
                            e && (R(null), B({
                                daily: e.dailyPercent === null ? `` : String(e.dailyPercent),
                                max: e.maxPercent === null ? `` : String(e.maxPercent),
                                edit: e.allowEdit
                            }))
                        },
                        children: o(d.s6a09e0433370)
                    }))]
                }))]
            })
        }), (0, b.jsx)(Ce, {
            open: z !== null,
            onOpenChange: e => {
                e || B(null)
            },
            children: (0, b.jsxs)(be, {
                children: [(0, b.jsx)(xe, {
                    children: o(d.seebccc45bc49)
                }), (0, b.jsx)(Se, {
                    children: o(d.sde5d66cec357)
                }), o(z && (0, b.jsxs)(b.Fragment, {
                    children: [(0, b.jsxs)(`label`, {
                        className: `space-y-2 text-sm`,
                        children: [o(d.s2b48ffbe968c), (0, b.jsx)(g, {
                            "aria-label": o(d.sd01a5f643d17),
                            type: `number`,
                            min: `0.01`,
                            max: `100`,
                            value: z.daily,
                            onChange: e => B({
                                ...z,
                                daily: e.target.value
                            })
                        })]
                    }), (0, b.jsxs)(`label`, {
                        className: `space-y-2 text-sm`,
                        children: [o(d.sab704b9470ea), (0, b.jsx)(g, {
                            "aria-label": o(d.s7fe54970b6f3),
                            type: `number`,
                            min: `0.01`,
                            max: `100`,
                            value: z.max,
                            onChange: e => B({
                                ...z,
                                max: e.target.value
                            })
                        })]
                    }), (0, b.jsxs)(`label`, {
                        className: `flex items-center gap-2 text-sm`,
                        children: [(0, b.jsx)(`input`, {
                            type: `checkbox`,
                            checked: z.edit,
                            onChange: e => B({
                                ...z,
                                edit: e.target.checked
                            })
                        }), o(d.s4deb70cae48a)]
                    }), (0, b.jsx)(h, {
                        disabled: Pt.isPending,
                        onClick: () => Pt.mutate(),
                        children: o(d.s705a57dcfc7f)
                    })]
                }))]
            })
        }), (0, b.jsx)(Ce, {
            open: V !== null,
            onOpenChange: e => {
                e || H(null)
            },
            children: (0, b.jsxs)(be, {
                children: [(0, b.jsx)(xe, {
                    children: o(d.sc7662ba4dac0)
                }), (0, b.jsxs)(Se, {
                    children: [o(V === d.s7c0a25c06ea3 ? d.s41e9095a33a6 : d.seb48019df273), ` · `, o(t), ` · `, o(x(Number(j), E?.currency)), o(d.s256bee4d5f15)]
                }), (0, b.jsxs)(h, {
                    variant: V === `up` ? `tradeUp` : `tradeDown`,
                    disabled: X.isPending || !!$,
                    onClick: () => {
                        V && X.mutate(V)
                    },
                    children: [o(d.s81b4b67ff827), o(` `), o(V === d.s7c0a25c06ea3 ? d.s41e9095a33a6 : d.seb48019df273)]
                })]
            })
        })]
    }) : (0, b.jsxs)(`aside`, {
        className: `absolute inset-x-0 bottom-0 z-20 shrink-0 border-t border-border bg-card p-4 lg:static lg:h-full lg:w-[312px] lg:border-l lg:border-t-0`,
        "aria-label": o(d.s2ca9f7561b2a),
        children: [(0, b.jsx)(`h2`, {
            className: `text-sm font-semibold`,
            children: o(d.sa2f7a0aa7aee)
        }), (0, b.jsx)(`p`, {
            className: `mt-3 text-xs text-muted-foreground`,
            children: o(w.isLoading ? d.sc92a7dd8ac90 : w.error ? S(w.error) : T?.expired ? d.sce81902a8d3d : d.s75faaf341164)
        }), o(!w.isLoading && !w.error && !T?.expired && (0, b.jsxs)(`ul`, {
            className: `mt-2 space-y-1 text-xs text-muted-foreground`,
            children: [(0, b.jsx)(`li`, {
                children: o(d.s8cf5330c7940)
            }), (0, b.jsx)(`li`, {
                children: o(d.sc44c0aab7858)
            }), (0, b.jsx)(`li`, {
                children: o(d.s37b4b6f31a82)
            })]
        })), o(!w.isLoading && (0, b.jsxs)(h, {
            className: `mt-4 w-full`,
            disabled: At.isPending,
            onClick: () => At.mutate(),
            children: [o(At.isPending && (0, b.jsx)(ae, {
                className: `animate-spin`
            })), o(T?.expired ? d.s531295b02346 : d.s45bdd2d7313f)]
        }))]
    })
}

function Xe() {
    return c({
        queryKey: [`quick-symbols`],
        staleTime: 18e5,
        queryFn: async () => {
            let e = (await pe()).filter(ye),
                t = await Promise.all(e.map(async e => {
                    try {
                        let t = await me().request({
                            contracts_for: e.id
                        });
                        return [e.id, t.contracts_for?.available ?? []]
                    } catch {
                        return [e.id, void 0]
                    }
                }));
            return _(e, Object.fromEntries(t))
        }
    })
}

function Ze() {
    let {
        _tx: e,
        _intl: t,
        number: n,
        locale: r
    } = te(), i = Xe(), [a, s] = (0, y.useState)(`R_75`), [c, l] = (0, y.useState)([]), [ee, u] = (0, y.useState)(Date.now());
    (0, y.useEffect)(() => {
        let e = setInterval(() => u(Date.now()), 1e3);
        return () => clearInterval(e)
    }, []);
    let f = i.data ?? [];
    (0, y.useEffect)(() => {
        let e = f[0];
        e && !f.some(e => e.id === a) && s(e.id)
    }, [f, a]);
    let p = f.find(e => e.id === a) ?? fe(a),
        m = (0, y.useMemo)(() => c.filter(e => !e.is_sold), [c]);
    return (0, b.jsxs)(`div`, {
        className: `quick-live-workspace -m-4 flex flex-col sm:-m-6 lg:min-h-[calc(100svh-4rem)]`,
        children: [(0, b.jsxs)(`div`, {
            className: `flex flex-wrap items-center gap-3 border-b border-border bg-card px-3 py-2`,
            children: [(0, b.jsx)(ue, {
                className: `h-4 w-4 text-primary`,
                "aria-hidden": !0
            }), (0, b.jsx)(`h1`, {
                className: `text-base font-semibold`,
                children: e(d.sac093c940d97)
            }), (0, b.jsx)(Be, {
                quick: !0,
                label: e(d.s3b535d1ca8be),
                className: `w-56`,
                symbols: f,
                loading: i.isLoading,
                value: a,
                selectedName: i.isLoading ? `Cargando instrumentos…` : p.name,
                onChange: s
            }), (0, b.jsx)(`span`, {
                className: `text-xs text-muted-foreground`,
                children: e(d.secfee7e139e8)
            }), e(i.isError && (0, b.jsx)(`span`, {
                role: `alert`,
                className: `text-xs text-destructive`,
                children: e(d.s34d1a08d74b8)
            })), (0, b.jsx)(o, {
                to: `/dashboard/graficos`,
                className: `ml-auto text-xs text-muted-foreground hover:text-foreground`,
                children: e(d.saa643a2a65fe)
            })]
        }), (0, b.jsxs)(`div`, {
            className: `relative flex min-h-0 flex-1 flex-col lg:flex-row`,
            children: [(0, b.jsxs)(`div`, {
                className: `flex min-w-0 flex-1 flex-col`,
                children: [(0, b.jsx)(`div`, {
                    className: `quick-live-chart relative h-[45svh] lg:h-auto lg:min-h-[480px] lg:flex-1`,
                    children: (0, b.jsx)(v, {
                        symbol: a,
                        precision: p.precision,
                        contracts: c
                    })
                }), (0, b.jsxs)(`div`, {
                    className: `border-t border-border bg-card px-3 py-2 pb-3 lg:pb-2`,
                    children: [(0, b.jsxs)(`h2`, {
                        className: `text-xs font-semibold`,
                        children: [e(d.s08630d178451), ` `, e(m.length)]
                    }), e(m.length ? (0, b.jsx)(`div`, {
                        className: `mt-1 flex gap-2 overflow-x-auto`,
                        children: e(m.map(t => (0, b.jsxs)(`div`, {
                            className: `shrink-0 rounded-md border border-border px-3 py-1.5 text-xs`,
                            children: [(0, b.jsxs)(`span`, {
                                children: [fe(t.underlying_symbol).name, ` · `, e(ve(t.contract_type) === d.s6bb45f3794c8 ? d.s41e9095a33a6 : d.seb48019df273)]
                            }), (0, b.jsx)(`span`, {
                                className: `ml-2 font-mono`,
                                children: e(qe(t, ee))
                            }), (0, b.jsxs)(`span`, {
                                className: `ml-2 font-mono ${t.profit>=0?`text-trade-up`:`text-trade-down`}`,
                                children: [e(t.profit >= 0 ? `+` : ``), e(n(t.profit, 2))]
                            })]
                        }, t.contract_id)))
                    }) : (0, b.jsx)(`p`, {
                        className: `text-xs text-muted-foreground`,
                        children: e(d.sd4110fb75287)
                    })), (0, b.jsx)(`p`, {
                        className: `mt-1 text-[10px] text-muted-foreground`,
                        children: e(d.s5329a8ccd3c1)
                    })]
                })]
            }), (0, b.jsx)(Ye, {
                symbol: a,
                symbolName: p.name,
                onContracts: l,
                quick: !0
            })]
        })]
    })
}
export {
    Ze as component
};