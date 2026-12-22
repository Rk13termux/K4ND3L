import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t as r
} from "./link-7VJ9-hJf.js";
import {
    r as i
} from "./route-CsV-J0jv.js";
import {
    t as a
} from "./useServerFn-DeGsIdPT.js";
import {
    t as o
} from "./useQuery-DZX1ORc6.js";
import {
    n as s,
    t as c
} from "./flask-conical-m_qHfXck.js";
import {
    t as l
} from "./info-CD5ZiUhJ.js";
import {
    t as u
} from "./shield-alert-DV3FW_he.js";
import {
    t as d
} from "./trophy-BO1ZxXRs.js";
import {
    t as f
} from "./users-bMEexXBR.js";
import {
    i as p,
    r as m
} from "./dist-BobFCjoG.js";
import {
    t as h
} from "./utils-B6KiDbIe.js";
import {
    t as g
} from "./button-D_zBAAAP.js";
import {
    i as _,
    n as v,
    r as y,
    t as ee
} from "./dist-B7Y9DGmZ.js";
import {
    t as b
} from "./dist-DyDh62_g.js";
import {
    n as te,
    t as x
} from "./dist-9hEPZqys.js";
import {
    i as S,
    o as C
} from "./es2015-BoxhsXrf.js";
import {
    a as w,
    n as T,
    o as ne,
    r as re,
    t as ie
} from "./dialog-sXLqhDea.js";
import {
    t as ae
} from "./Logo-DgDO-61x.js";
import {
    t as oe
} from "./use-ui-colors-DhH1QVRS.js";
import {
    a as E,
    o as D
} from "./ui-colors-6Bmjm_VI.js";
import {
    i as O,
    n as se,
    r as ce,
    t as le
} from "./dist-Bp0rOL4K.js";
import {
    t as ue
} from "./dist-8_Dgf0lo.js";
import {
    _ as de,
    g as fe
} from "./challenge.functions-BeLWlnZb.js";
import {
    n as pe,
    t as me
} from "./challenge-DRoiWFoU.js";
var k = e(t(), 1),
    A = n(),
    he = Object.defineProperty,
    j = (e, t) => he(e, `name`, {
        value: t,
        configurable: !0
    }),
    [M, ge] = y(`Tooltip`, [O]),
    N = O(),
    _e = `TooltipProvider`,
    ve = 700,
    P = `tooltip.open`,
    [F, I] = M(_e),
    ye = j(e => {
        let {
            __scopeTooltip: t,
            delayDuration: n = ve,
            skipDelayDuration: r = 300,
            disableHoverableContent: i = !1,
            children: a
        } = e, o = k.useRef(!0), s = k.useRef(!1), c = k.useRef(0);
        return k.useEffect(() => {
            let e = c.current;
            return () => window.clearTimeout(e)
        }, []), (0, A.jsx)(F, {
            scope: t,
            isOpenDelayedRef: o,
            delayDuration: n,
            onOpen: k.useCallback(() => {
                r <= 0 || (window.clearTimeout(c.current), o.current = !1)
            }, [r]),
            onClose: k.useCallback(() => {
                r <= 0 || (window.clearTimeout(c.current), c.current = window.setTimeout(() => o.current = !0, r))
            }, [r]),
            isPointerInTransitRef: s,
            onPointerInTransitChange: k.useCallback(e => {
                s.current = e
            }, []),
            disableHoverableContent: i,
            children: a
        })
    }, `TooltipProvider`),
    L = `Tooltip`,
    [be, R] = M(L),
    xe = j(e => {
        let {
            __scopeTooltip: t,
            children: n,
            open: r,
            defaultOpen: i,
            onOpenChange: a,
            disableHoverableContent: o,
            delayDuration: s
        } = e, c = I(L, e.__scopeTooltip), l = N(t), [u, d] = k.useState(null), [f, p] = k.useState(void 0), m = te(), h = k.useRef(0), g = o ?? c.disableHoverableContent, _ = s ?? c.delayDuration, v = k.useRef(!1), [y, b] = ee({
            prop: r,
            defaultProp: i ?? !1,
            onChange: j(e => {
                e ? (c.onOpen(), document.dispatchEvent(new CustomEvent(P))) : c.onClose(), a?.(e)
            }, `onChange`),
            caller: L
        }), x = k.useMemo(() => y ? v.current ? `delayed-open` : `instant-open` : `closed`, [y]), S = k.useCallback(() => {
            window.clearTimeout(h.current), h.current = 0, v.current = !1, b(!0)
        }, [b]), C = k.useCallback(() => {
            window.clearTimeout(h.current), h.current = 0, b(!1)
        }, [b]), w = k.useCallback(() => {
            window.clearTimeout(h.current), h.current = window.setTimeout(() => {
                v.current = !0, b(!0), h.current = 0
            }, _)
        }, [_, b]);
        k.useEffect(() => () => {
            h.current &&= (window.clearTimeout(h.current), 0)
        }, []);
        let T = f ?? m;
        return (0, A.jsx)(ce, {
            ...l,
            children: (0, A.jsx)(be, {
                scope: t,
                contentId: T,
                setContentId: p,
                open: y,
                stateAttribute: x,
                trigger: u,
                onTriggerChange: d,
                onTriggerEnter: k.useCallback(() => {
                    c.isOpenDelayedRef.current ? w() : S()
                }, [c.isOpenDelayedRef, w, S]),
                onTriggerLeave: k.useCallback(() => {
                    g ? C() : (window.clearTimeout(h.current), h.current = 0)
                }, [C, g]),
                onOpen: S,
                onClose: C,
                disableHoverableContent: g,
                children: n
            })
        })
    }, `Tooltip`),
    z = `TooltipTrigger`,
    Se = k.forwardRef(j(function(e, t) {
        let {
            __scopeTooltip: n,
            ...r
        } = e, i = R(z, n), a = I(z, n), o = N(n), s = k.useRef(null), c = p(t, s, i.onTriggerChange), l = k.useRef(!1), u = k.useRef(!1), d = k.useCallback(() => l.current = !1, []);
        return k.useEffect(() => () => document.removeEventListener(`pointerup`, d), [d]), (0, A.jsx)(le, {
            asChild: !0,
            ...o,
            children: (0, A.jsx)(b.button, {
                "aria-describedby": i.open ? i.contentId : void 0,
                "data-state": i.stateAttribute,
                ...r,
                ref: c,
                onPointerMove: _(e.onPointerMove, e => {
                    e.pointerType !== `touch` && !u.current && !a.isPointerInTransitRef.current && (i.onTriggerEnter(), u.current = !0)
                }),
                onPointerLeave: _(e.onPointerLeave, () => {
                    i.onTriggerLeave(), u.current = !1
                }),
                onPointerDown: _(e.onPointerDown, () => {
                    i.open && i.onClose(), l.current = !0, document.addEventListener(`pointerup`, d, {
                        once: !0
                    })
                }),
                onFocus: _(e.onFocus, () => {
                    l.current || i.onOpen()
                }),
                onBlur: _(e.onBlur, i.onClose),
                onClick: _(e.onClick, i.onClose)
            })
        })
    }, `TooltipTrigger`)),
    B = `TooltipPortal`,
    [Ce, we] = M(B, {
        forceMount: void 0
    }),
    Te = j(e => {
        let {
            __scopeTooltip: t,
            forceMount: n,
            children: r,
            container: i
        } = e, a = R(B, t);
        return (0, A.jsx)(Ce, {
            scope: t,
            forceMount: n,
            children: (0, A.jsx)(x, {
                present: n || a.open,
                children: (0, A.jsx)(S, {
                    asChild: !0,
                    container: i,
                    children: r
                })
            })
        })
    }, `TooltipPortal`),
    V = `TooltipContent`,
    H = k.forwardRef(j(function(e, t) {
        let n = we(V, e.__scopeTooltip),
            {
                forceMount: r = n.forceMount,
                side: i = `top`,
                ...a
            } = e,
            o = R(V, e.__scopeTooltip);
        return (0, A.jsx)(x, {
            present: r || o.open,
            children: o.disableHoverableContent ? (0, A.jsx)(U, {
                side: i,
                ...a,
                ref: t
            }) : (0, A.jsx)(Ee, {
                side: i,
                ...a,
                ref: t
            })
        })
    }, `TooltipContent`)),
    Ee = k.forwardRef(j(function(e, t) {
        let n = R(V, e.__scopeTooltip),
            r = I(V, e.__scopeTooltip),
            i = k.useRef(null),
            a = p(t, i),
            [o, s] = k.useState(null),
            {
                trigger: c,
                onClose: l
            } = n,
            u = i.current,
            {
                onPointerInTransitChange: d
            } = r,
            f = k.useCallback(() => {
                s(null), d(!1)
            }, [d]),
            m = k.useCallback((e, t) => {
                let n = e.currentTarget,
                    r = {
                        x: e.clientX,
                        y: e.clientY
                    },
                    i = G(r, W(r, n.getBoundingClientRect())),
                    a = K(t.getBoundingClientRect()),
                    o = J([...i, ...a]);
                s(o), d(!0)
            }, [d]);
        return k.useEffect(() => () => f(), [f]), k.useEffect(() => {
            if (c && u) {
                let e = j(e => m(e, u), `handleTriggerLeave`),
                    t = j(e => m(e, c), `handleContentLeave`);
                return c.addEventListener(`pointerleave`, e), u.addEventListener(`pointerleave`, t), () => {
                    c.removeEventListener(`pointerleave`, e), u.removeEventListener(`pointerleave`, t)
                }
            }
        }, [c, u, m, f]), k.useEffect(() => {
            if (o) {
                let e = j(e => {
                    let t = e.target,
                        n = {
                            x: e.clientX,
                            y: e.clientY
                        },
                        r = c?.contains(t) || u?.contains(t),
                        i = !q(n, o);
                    r ? f() : i && (f(), l())
                }, `handleTrackPointerGrace`);
                return document.addEventListener(`pointermove`, e), () => document.removeEventListener(`pointermove`, e)
            }
        }, [c, u, o, l, f]), (0, A.jsx)(U, {
            ...e,
            ref: a
        })
    }, `TooltipContentHoverable`)),
    De = m(`TooltipContent`),
    U = k.forwardRef(j(function(e, t) {
        let {
            __scopeTooltip: n,
            children: r,
            "aria-label": i,
            id: a,
            onEscapeKeyDown: o,
            onPointerDownOutside: s,
            ...c
        } = e, l = R(V, n), u = N(n), {
            onClose: d
        } = l;
        k.useEffect(() => (document.addEventListener(P, d), () => document.removeEventListener(P, d)), [d]), k.useEffect(() => {
            if (l.trigger) {
                let e = j(e => {
                    e.target instanceof Node && e.target.contains(l.trigger) && d()
                }, `handleScroll`);
                return window.addEventListener(`scroll`, e, {
                    capture: !0
                }), () => window.removeEventListener(`scroll`, e, {
                    capture: !0
                })
            }
        }, [l.trigger, d]);
        let {
            setContentId: f
        } = l;
        return v(() => (f(a), () => {
            f(void 0)
        }), [a, f]), (0, A.jsx)(C, {
            asChild: !0,
            disableOutsidePointerEvents: !1,
            onEscapeKeyDown: o,
            onPointerDownOutside: s,
            onFocusOutside: e => e.preventDefault(),
            onDismiss: d,
            children: (0, A.jsxs)(se, {
                "data-state": l.stateAttribute,
                role: i ? void 0 : `tooltip`,
                id: i ? void 0 : l.contentId,
                ...u,
                ...c,
                ref: t,
                style: {
                    ...c.style,
                    "--radix-tooltip-content-transform-origin": `var(--radix-popper-transform-origin)`,
                    "--radix-tooltip-content-available-width": `var(--radix-popper-available-width)`,
                    "--radix-tooltip-content-available-height": `var(--radix-popper-available-height)`,
                    "--radix-tooltip-trigger-width": `var(--radix-popper-anchor-width)`,
                    "--radix-tooltip-trigger-height": `var(--radix-popper-anchor-height)`
                },
                children: [(0, A.jsx)(De, {
                    children: r
                }), i ? (0, A.jsx)(ue, {
                    id: l.contentId,
                    role: `tooltip`,
                    children: i
                }) : null]
            })
        })
    }, `TooltipContentImpl`));

function W(e, t) {
    let n = Math.abs(t.top - e.y),
        r = Math.abs(t.bottom - e.y),
        i = Math.abs(t.right - e.x),
        a = Math.abs(t.left - e.x);
    switch (Math.min(n, r, i, a)) {
        case a:
            return `left`;
        case i:
            return `right`;
        case n:
            return `top`;
        case r:
            return `bottom`;
        default:
            throw Error(`unreachable`)
    }
}
j(W, `getExitSideFromRect`);

function G(e, t, n = 5) {
    let r = [];
    switch (t) {
        case `top`:
            r.push({
                x: e.x - n,
                y: e.y + n
            }, {
                x: e.x + n,
                y: e.y + n
            });
            break;
        case `bottom`:
            r.push({
                x: e.x - n,
                y: e.y - n
            }, {
                x: e.x + n,
                y: e.y - n
            });
            break;
        case `left`:
            r.push({
                x: e.x + n,
                y: e.y - n
            }, {
                x: e.x + n,
                y: e.y + n
            });
            break;
        case `right`:
            r.push({
                x: e.x - n,
                y: e.y - n
            }, {
                x: e.x - n,
                y: e.y + n
            })
    }
    return r
}
j(G, `getPaddedExitPoints`);

function K(e) {
    let {
        top: t,
        right: n,
        bottom: r,
        left: i
    } = e;
    return [{
        x: i,
        y: t
    }, {
        x: n,
        y: t
    }, {
        x: n,
        y: r
    }, {
        x: i,
        y: r
    }]
}
j(K, `getPointsFromRect`);

function q(e, t) {
    let {
        x: n,
        y: r
    } = e, i = !1;
    for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
        let o = t[e],
            s = t[a],
            c = o.x,
            l = o.y,
            u = s.x,
            d = s.y;
        l > r != d > r && n < (u - c) * (r - l) / (d - l) + c && (i = !i)
    }
    return i
}
j(q, `isPointInPolygon`);

function J(e) {
    let t = e.slice();
    return t.sort((e, t) => e.x < t.x ? -1 : e.x > t.x ? 1 : e.y < t.y ? -1 : +(e.y > t.y)), Y(t)
}
j(J, `getHull`);

function Y(e) {
    if (e.length <= 1) return e.slice();
    let t = [];
    for (let n = 0; n < e.length; n++) {
        let r = e[n];
        for (; t.length >= 2;) {
            let e = t[t.length - 1],
                n = t[t.length - 2];
            if ((e.x - n.x) * (r.y - n.y) >= (e.y - n.y) * (r.x - n.x)) t.pop();
            else break
        }
        t.push(r)
    }
    t.pop();
    let n = [];
    for (let t = e.length - 1; t >= 0; t--) {
        let r = e[t];
        for (; n.length >= 2;) {
            let e = n[n.length - 1],
                t = n[n.length - 2];
            if ((e.x - t.x) * (r.y - t.y) >= (e.y - t.y) * (r.x - t.x)) n.pop();
            else break
        }
        n.push(r)
    }
    return n.pop(), t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n)
}
j(Y, `getHullPresorted`);
var Oe = ye,
    ke = xe,
    Ae = Se,
    je = Te,
    X = H,
    Me = Oe,
    Ne = ke,
    Pe = Ae,
    Z = k.forwardRef(({
        className: e,
        sideOffset: t = 4,
        ...n
    }, r) => (0, A.jsx)(je, {
        children: (0, A.jsx)(X, {
            ref: r,
            sideOffset: t,
            className: h(`z-50 overflow-hidden rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-tooltip-content-transform-origin)`, e),
            ...n
        })
    }));
Z.displayName = X.displayName;
var Fe = {
        manual: `Cierre manual`,
        sl: `Stop loss`,
        tp: `Take profit`,
        perdida_dia: `Freno diario`,
        perdida_total: `Pérdida máxima total`,
        nivel_2: `Nivel 2`,
        admin: `Administración`
    },
    Ie = e => `${e>=0?`+`:`−`}${Math.abs(e).toLocaleString(`es-CO`,{minimumFractionDigits:2,maximumFractionDigits:2})}`,
    Q = (e, t) => e.toLocaleString(`es-CO`, {
        minimumFractionDigits: t,
        maximumFractionDigits: t
    }),
    Le = e => new Intl.DateTimeFormat(`es-CO`, {
        day: `2-digit`,
        month: `short`,
        hour: `2-digit`,
        minute: `2-digit`,
        timeZone: `America/Bogota`
    }).format(new Date(e));

function Re({
    account: e,
    name: t,
    onClose: n
}) {
    let r = a(de),
        i = o({
            queryKey: [`challenge-example-history`, e],
            queryFn: () => r({
                data: {
                    account: e ?? ``
                }
            }),
            enabled: !!e
        }),
        s = i.data;
    return (0, A.jsx)(ie, {
        open: !!e,
        onOpenChange: e => {
            e || n()
        },
        children: (0, A.jsxs)(T, {
            className: `max-h-[85dvh] max-w-3xl overflow-hidden border-[#1E3A5F] bg-[#0b1526] p-0 text-slate-100`,
            children: [(0, A.jsxs)(w, {
                className: `border-b border-white/10 p-5 text-left`,
                children: [(0, A.jsxs)(ne, {
                    children: [`Historial de `, t]
                }), (0, A.jsxs)(re, {
                    className: `text-slate-400`,
                    children: [`Cuenta de ejemplo del programa: operaciones simuladas con precios reales, sin premio ni puesto en el ranking.`, s?.note ? ` Motivo del cierre: ${s.note}.` : ``]
                })]
            }), (0, A.jsxs)(`div`, {
                className: `max-h-[60dvh] overflow-auto`,
                "data-testid": `example-history`,
                children: [i.isPending && (0, A.jsx)(`div`, {
                    className: `m-5 h-40 animate-pulse rounded-xl bg-white/5`
                }), i.error && (0, A.jsx)(`p`, {
                    role: `alert`,
                    className: `p-5 text-sm text-rose-200`,
                    children: `No se pudo cargar el historial.`
                }), s && (s.orders.length ? (0, A.jsxs)(`table`, {
                    className: `w-full min-w-[640px] text-left text-sm`,
                    children: [(0, A.jsx)(`thead`, {
                        className: `sticky top-0 bg-[#0b1526] text-xs uppercase tracking-wider text-slate-500`,
                        children: (0, A.jsx)(`tr`, {
                            children: [`Apertura`, `Instrumento`, `Lado`, `Lote`, `Entrada`, `Cierre`, `Resultado`, `Motivo`].map(e => (0, A.jsx)(`th`, {
                                className: `px-4 py-3 font-medium`,
                                children: e
                            }, e))
                        })
                    }), (0, A.jsx)(`tbody`, {
                        children: s.orders.map(e => (0, A.jsxs)(`tr`, {
                            className: `border-t border-white/[0.07]`,
                            children: [(0, A.jsx)(`td`, {
                                className: `px-4 py-3 whitespace-nowrap`,
                                children: Le(e.opened_at)
                            }), (0, A.jsx)(`td`, {
                                className: `px-4 py-3`,
                                children: e.name
                            }), (0, A.jsx)(`td`, {
                                className: `px-4 py-3`,
                                children: e.side === `buy` ? `Compra` : `Venta`
                            }), (0, A.jsx)(`td`, {
                                className: `px-4 py-3 font-mono`,
                                children: e.lot
                            }), (0, A.jsx)(`td`, {
                                className: `px-4 py-3 font-mono`,
                                children: Q(e.open_price, e.digits)
                            }), (0, A.jsx)(`td`, {
                                className: `px-4 py-3 font-mono`,
                                children: Q(e.close_price, e.digits)
                            }), (0, A.jsxs)(`td`, {
                                className: `px-4 py-3 font-mono ${e.pnl>=0?`text-emerald-300`:`text-rose-300`}`,
                                children: [Ie(e.pnl), ` USD`]
                            }), (0, A.jsx)(`td`, {
                                className: `px-4 py-3 text-slate-400`,
                                children: Fe[e.reason ?? ``] ?? `—`
                            })]
                        }, e.id))
                    })]
                }) : (0, A.jsx)(`p`, {
                    className: `p-6 text-sm text-slate-400`,
                    children: `Esta cuenta todavía no tiene operaciones cerradas.`
                }))]
            })]
        })
    })
}
var ze = i(`/reto`),
    Be = {
        en_curso: `border-sky-400/40 bg-sky-400/10 text-sky-200`,
        nivel_1: `border-violet-400/40 bg-violet-400/10 text-violet-200`,
        nivel_2: `border-amber-400/40 bg-amber-400/10 text-amber-200`,
        no_aprobado: `border-rose-400/40 bg-rose-400/10 text-rose-200`
    },
    $ = e => e ? me[e] ?? e : `—`;

function Ve() {
    let e = a(fe),
        {
            tam: t
        } = ze.useSearch(),
        n = oe(),
        i = o({
            queryKey: [`challenge-ranking`, t ?? `todas`],
            queryFn: () => e({
                data: t ? {
                    size: t
                } : {}
            }),
            refetchInterval: 15e3,
            placeholderData: e => e
        }),
        p = i.data,
        [m, h] = (0, k.useState)(null);
    return (0, A.jsx)(Me, {
        delayDuration: 150,
        children: (0, A.jsxs)(`main`, {
            className: `min-h-screen bg-[#050b16] text-slate-100`,
            children: [(0, A.jsxs)(`div`, {
                className: `pointer-events-none fixed inset-0 overflow-hidden`,
                children: [(0, A.jsx)(`div`, {
                    className: `absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[110px]`
                }), (0, A.jsx)(`div`, {
                    className: `absolute right-0 top-1/3 h-80 w-80 rounded-full bg-amber-400/10 blur-[120px]`
                })]
            }), (0, A.jsxs)(`div`, {
                className: `relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8`,
                children: [(0, A.jsxs)(`header`, {
                    className: `flex flex-wrap items-center justify-between gap-4`,
                    children: [(0, A.jsx)(r, {
                        to: `/`,
                        "aria-label": `TradeCampus, inicio`,
                        children: (0, A.jsx)(ae, {})
                    }), (0, A.jsx)(g, {
                        variant: `outline`,
                        className: `border-white/15 bg-white/5 text-white hover:bg-white/10`,
                        asChild: !0,
                        children: (0, A.jsx)(r, {
                            to: `/dashboard/reto`,
                            children: `Entrar al reto`
                        })
                    })]
                }), (0, A.jsxs)(`section`, {
                    className: `py-12 text-center sm:py-16`,
                    children: [(0, A.jsxs)(`div`, {
                        className: `mx-auto flex w-fit items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-amber-200`,
                        children: [(0, A.jsx)(d, {
                            className: `h-4 w-4`
                        }), `Ranking público`]
                    }), (0, A.jsxs)(`h1`, {
                        className: `mt-6 text-4xl font-black tracking-tight sm:text-6xl`,
                        children: [`Reto `, (0, A.jsx)(`span`, {
                            className: `text-amber-300`,
                            children: `10X`
                        }), ` Campus`]
                    }), (0, A.jsx)(`p`, {
                        className: `mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base`,
                        children: `El progreso de quienes aceptan el desafío. Cuentas siempre simuladas; alias elegido por cada persona o modo anónimo.`
                    }), p && (0, A.jsx)(`ul`, {
                        className: `mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-3`,
                        children: p.prizes.map(e => (0, A.jsxs)(`li`, {
                            "data-tone": E(n, e.capital),
                            className: `tone-card rounded-xl px-4 py-3 text-left`,
                            children: [(0, A.jsxs)(`span`, {
                                className: `tone-badge`,
                                children: [(0, A.jsx)(`span`, {
                                    className: `tone-dot`
                                }), `Cuenta `, D(e.capital)]
                            }), (0, A.jsxs)(`span`, {
                                className: `mt-2 flex items-start gap-2 text-sm text-slate-200`,
                                children: [(0, A.jsx)(s, {
                                    className: `mt-0.5 h-4 w-4 shrink-0 tone-text`
                                }), e.prize || `Premio por definir`]
                            })]
                        }, e.capital))
                    })]
                }), i.isPending && (0, A.jsx)(`div`, {
                    className: `h-80 animate-pulse rounded-2xl bg-white/5`
                }), i.error && (0, A.jsx)(`p`, {
                    role: `alert`,
                    className: `rounded-xl border border-rose-400/30 bg-rose-400/10 p-5 text-rose-200`,
                    children: `No se pudo cargar el ranking.`
                }), p && (0, A.jsxs)(A.Fragment, {
                    children: [(0, A.jsx)(`div`, {
                        className: `grid grid-cols-2 gap-3 lg:grid-cols-5`,
                        children: [{
                            label: `Participantes`,
                            value: p.totals.all,
                            icon: f
                        }, {
                            label: `En curso`,
                            value: p.totals.en_curso,
                            icon: c
                        }, {
                            label: `Nivel 1`,
                            value: p.totals.nivel_1,
                            icon: d
                        }, {
                            label: `Nivel 2`,
                            value: p.totals.nivel_2,
                            icon: s
                        }, {
                            label: `No aprobado`,
                            value: p.totals.no_aprobado,
                            icon: u
                        }].map(e => (0, A.jsxs)(`div`, {
                            className: `rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur`,
                            children: [(0, A.jsx)(e.icon, {
                                className: `h-5 w-5 text-blue-300`
                            }), (0, A.jsx)(`p`, {
                                className: `mt-4 font-mono text-3xl font-bold`,
                                children: e.value
                            }), (0, A.jsx)(`p`, {
                                className: `mt-1 text-xs text-slate-400`,
                                children: e.label
                            })]
                        }, e.label))
                    }), (0, A.jsxs)(`section`, {
                        className: `mt-8 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] shadow-2xl backdrop-blur`,
                        children: [(0, A.jsxs)(`div`, {
                            className: `border-b border-white/10 p-5`,
                            children: [(0, A.jsx)(`h2`, {
                                className: `text-lg font-semibold`,
                                children: `Clasificación`
                            }), (0, A.jsx)(`p`, {
                                className: `mt-1 text-sm text-slate-400`,
                                children: `Ordenada por resultado en porcentaje, para comparar cuentas de distinto tamaño. Se muestran hasta 200 cuentas.`
                            }), (0, A.jsxs)(`div`, {
                                className: `mt-4 flex flex-wrap gap-2`,
                                role: `group`,
                                "aria-label": `Filtrar por tamaño de cuenta`,
                                children: [(0, A.jsx)(r, {
                                    to: `/reto`,
                                    search: {},
                                    "aria-current": p.size == null ? `true` : void 0,
                                    className: `rounded-full border px-3 py-1.5 text-xs font-semibold ${p.size==null?`border-white/40 bg-white/10 text-white`:`border-white/10 text-slate-400 hover:text-white`}`,
                                    children: `Todas`
                                }), p.sizes.map(e => (0, A.jsxs)(r, {
                                    to: `/reto`,
                                    search: {
                                        tam: e
                                    },
                                    "data-tone": E(n, e),
                                    "aria-current": p.size === e ? `true` : void 0,
                                    className: `tone-badge px-3 py-1.5 ${p.size===e?`ring-1 ring-current`:`opacity-70 hover:opacity-100`}`,
                                    children: [(0, A.jsx)(`span`, {
                                        className: `tone-dot`
                                    }), Math.round(e).toLocaleString(`es-CO`)]
                                }, e))]
                            })]
                        }), (0, A.jsx)(`div`, {
                            className: `overflow-x-auto`,
                            children: (0, A.jsxs)(`table`, {
                                className: `w-full min-w-[860px] text-left text-sm`,
                                children: [(0, A.jsx)(`thead`, {
                                    className: `text-xs uppercase tracking-wider text-slate-500`,
                                    children: (0, A.jsx)(`tr`, {
                                        children: [`#`, `Trader`, `Cuenta`, `Estado`, `Equity`, `Resultado`, `Días`, `Cierre`].map(e => (0, A.jsx)(`th`, {
                                            className: `px-5 py-4 font-medium`,
                                            children: e
                                        }, e))
                                    })
                                }), (0, A.jsx)(`tbody`, {
                                    children: p.rows.map(e => (0, A.jsxs)(`tr`, {
                                        "data-example": e.example ? `true` : void 0,
                                        className: e.example ? `ranking-example` : `border-t border-white/[0.07]`,
                                        children: [(0, A.jsx)(`td`, {
                                            className: `px-5 py-4 font-mono text-lg`,
                                            children: e.place == null ? (0, A.jsx)(`span`, {
                                                className: `text-sm text-slate-500`,
                                                "aria-label": `Sin puesto`,
                                                children: `—`
                                            }) : e.place <= 3 ? [`🥇`, `🥈`, `🥉`][e.place - 1] : String(e.place).padStart(2, `0`)
                                        }), (0, A.jsx)(`td`, {
                                            className: `px-5 py-4 font-medium`,
                                            children: e.example && e.history ? (0, A.jsxs)(`span`, {
                                                className: `inline-flex items-center gap-2`,
                                                children: [(0, A.jsx)(`button`, {
                                                    type: `button`,
                                                    className: `rounded text-left underline decoration-white/20 underline-offset-4 hover:decoration-white/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300`,
                                                    onClick: () => h({
                                                        id: e.history ?? ``,
                                                        name: e.name
                                                    }),
                                                    children: e.name
                                                }), (0, A.jsxs)(Ne, {
                                                    children: [(0, A.jsx)(Pe, {
                                                        asChild: !0,
                                                        children: (0, A.jsx)(`button`, {
                                                            type: `button`,
                                                            className: `rounded-full text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300`,
                                                            "aria-label": `Cuenta de ejemplo del programa`,
                                                            children: (0, A.jsx)(l, {
                                                                className: `h-4 w-4`,
                                                                "aria-hidden": !0
                                                            })
                                                        })
                                                    }), (0, A.jsx)(Z, {
                                                        children: `Cuenta de ejemplo del programa`
                                                    })]
                                                })]
                                            }) : e.name
                                        }), (0, A.jsx)(`td`, {
                                            className: `px-5 py-4`,
                                            children: (0, A.jsxs)(`span`, {
                                                className: `tone-badge`,
                                                "data-tone": E(n, e.capital),
                                                children: [(0, A.jsx)(`span`, {
                                                    className: `tone-dot`
                                                }), D(e.capital)]
                                            })
                                        }), (0, A.jsx)(`td`, {
                                            className: `px-5 py-4`,
                                            children: (0, A.jsx)(`span`, {
                                                className: `rounded-full border px-2.5 py-1 text-xs ${Be[e.status]}`,
                                                children: pe[e.status]
                                            })
                                        }), (0, A.jsxs)(`td`, {
                                            className: `px-5 py-4 font-mono`,
                                            children: [e.equity.toFixed(2), ` USD`]
                                        }), (0, A.jsxs)(`td`, {
                                            className: `px-5 py-4 font-mono ${e.gainPct>=0?`text-emerald-300`:`text-rose-300`}`,
                                            children: [e.gainPct >= 0 ? `+` : ``, e.gainPct, ` %`]
                                        }), (0, A.jsx)(`td`, {
                                            className: `px-5 py-4 font-mono`,
                                            children: e.days
                                        }), (0, A.jsxs)(`td`, {
                                            className: `px-5 py-4 text-slate-400`,
                                            children: [$(e.reason), e.note && (0, A.jsx)(`span`, {
                                                className: `mt-1 block text-xs text-slate-300`,
                                                children: e.note
                                            })]
                                        })]
                                    }, e.key))
                                })]
                            })
                        }), !p.rows.length && (0, A.jsx)(`p`, {
                            className: `p-8 text-center text-slate-400`,
                            children: `Todavía no hay participantes públicos.`
                        }), p.rows.some(e => e.example) && (0, A.jsxs)(`p`, {
                            className: `flex items-center gap-2 border-t border-white/10 px-5 py-3 text-xs text-slate-400`,
                            "data-testid": `ranking-example-note`,
                            children: [(0, A.jsx)(`span`, {
                                className: `h-3 w-3 shrink-0 rounded-sm border border-[#1E3A5F] bg-[#0F1E36]`,
                                "aria-hidden": !0
                            }), `Filas en azul claro: cuentas de ejemplo`]
                        })]
                    }), (0, A.jsxs)(`section`, {
                        className: `mt-8 rounded-2xl border border-rose-300/15 bg-rose-300/[0.04] p-6`,
                        children: [(0, A.jsxs)(`div`, {
                            className: `flex items-center gap-3`,
                            children: [(0, A.jsx)(u, {
                                className: `h-6 w-6 text-rose-300`
                            }), (0, A.jsxs)(`div`, {
                                children: [(0, A.jsx)(`h2`, {
                                    className: `text-lg font-semibold`,
                                    children: `Por qué se cerraron las cuentas`
                                }), (0, A.jsx)(`p`, {
                                    className: `mt-1 text-sm text-slate-400`,
                                    children: `El motivo queda visible para que las reglas sean claras.`
                                })]
                            })]
                        }), (0, A.jsxs)(`div`, {
                            className: `mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4`,
                            children: [Object.entries(p.why).map(([e, t]) => (0, A.jsxs)(`div`, {
                                className: `rounded-xl border border-white/10 bg-black/15 p-4`,
                                children: [(0, A.jsx)(`p`, {
                                    className: `font-mono text-2xl font-bold text-rose-200`,
                                    children: t
                                }), (0, A.jsx)(`p`, {
                                    className: `mt-1 text-sm text-slate-300`,
                                    children: $(e)
                                })]
                            }, e)), !Object.keys(p.why).length && (0, A.jsx)(`p`, {
                                className: `text-sm text-slate-400`,
                                children: `Ninguna cuenta cerrada por incumplir las reglas.`
                            })]
                        })]
                    })]
                }), (0, A.jsx)(`footer`, {
                    className: `py-10 text-center text-xs text-slate-500`,
                    children: `TradeCampus · Reto 10X · Simulación sin órdenes reales`
                })]
            }), (0, A.jsx)(Re, {
                account: m?.id ?? null,
                name: m?.name ?? ``,
                onClose: () => h(null)
            })]
        })
    })
}
var He = Ve;
export {
    He as component
};