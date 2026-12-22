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
    t as i
} from "./useRouteContext-Dph7bum_.js";
import {
    t as a
} from "./useSuspenseQuery-Cs3W9ZtD.js";
import {
    m as o,
    t as s
} from "./locale-C6Q0WA3I.js";
import {
    a as c,
    i as l,
    t as u
} from "./i18n-2qSmU8WZ.js";
import {
    r as d
} from "./modules-fn56J2rH.js";
import {
    n as f,
    t as p
} from "./dashboard.index-BfaYw708.js";
import {
    t as m
} from "./CopyWorkspace-29BeRWF-.js";
import {
    t as h
} from "./arrow-right-B_83Z31W.js";
import {
    t as g
} from "./AppCard-TNUGV7Wh.js";
import {
    t as _
} from "./chart-candlestick-DcDVROMP.js";
import {
    t as v
} from "./history-DdFKSXYu.js";
import {
    t as y
} from "./layers-4Ab7nPUq.js";
import {
    t as b
} from "./link-2-C0FlT99v.js";
import {
    t as x
} from "./message-circle-BQi9DCnG.js";
import {
    t as S
} from "./radio-D81zWVUc.js";
import {
    t as C
} from "./shield-alert-DV3FW_he.js";
import {
    t as w
} from "./wallet-Cws1vQEr.js";
import {
    t as T
} from "./zap-BGwr5hVu.js";
import {
    t as E
} from "./button-D_zBAAAP.js";
import {
    a as D,
    n as O,
    o as k,
    t as A
} from "./student-home-CKaCv9tv.js";
import {
    t as j
} from "./use-modules-Dp7NKWNg.js";
import {
    t as M
} from "./MonthCard-BiHsvtsd.js";
var N = e(t(), 1),
    P = n();

function F({
    value: e,
    format: t,
    duration: n = 700
}) {
    let [r, i] = (0, N.useState)(e), a = (0, N.useRef)(null);
    return (0, N.useEffect)(() => {
        let t = a.current ?? 0;
        if (a.current = e, t === e || window.matchMedia(`(prefers-reduced-motion: reduce)`).matches) {
            i(e);
            return
        }
        let r = 0,
            o = performance.now(),
            s = a => {
                let c = Math.min(1, (a - o) / n),
                    l = 1 - (1 - c) ** 3;
                i(c >= 1 ? e : t + (e - t) * l), c < 1 && (r = requestAnimationFrame(s))
            };
        return r = requestAnimationFrame(s), () => cancelAnimationFrame(r)
    }, [e, n]), (0, P.jsx)(P.Fragment, {
        children: t(r)
    })
}
var I = {
    ok: `text-profit`,
    warn: `text-gold`,
    danger: `text-loss`
};

function L() {
    let {
        _tx: e,
        _intl: t,
        number: n,
        locale: p
    } = c(), {
        preferred: m,
        fill: g
    } = l(), {
        user: N
    } = i({
        from: `/_authenticated`
    }), L = u[m].studentHome, R = s[m], z = a(f(N.id)), B = z.data, V = Date.now(), H = B ? k(B) : null, U = B ? A(B.accounts, V) : {
        kind: `none`
    }, W = B ? D(B.lives, V) : null, G = O(H), K = new Date().toLocaleDateString(R, {
        weekday: `long`,
        day: `numeric`,
        month: `long`
    }), q = Math.min(100, H?.dailyUsed ?? 0), J = (e, t = {}) => {
        let n = new Intl.NumberFormat(R, {
            minimumFractionDigits: t.digits ?? 2,
            maximumFractionDigits: t.digits ?? 2
        }).format(t.sign ? Math.abs(e) : e);
        return `${t.sign?e<0?`−`:`+`:``}${n} ${H?.currency??`USD`}`
    }, Y = e => J(e, {
        sign: !0
    }), X = j(), Z = [{
        to: `/dashboard/operar`,
        label: L.shortcuts.operar,
        icon: T
    }, {
        to: `/dashboard/graficos`,
        label: L.shortcuts.graficos,
        icon: _
    }, {
        to: `/dashboard/graficos`,
        label: L.shortcuts.replay,
        icon: v,
        replay: !0
    }, {
        to: `/dashboard/riesgo`,
        label: L.shortcuts.limites,
        icon: C
    }, {
        to: `/dashboard/cuenta`,
        label: L.shortcuts.cuenta,
        icon: b
    }].filter(e => !d(e.to, X)), Q = H?.tone === `danger` ? `var(--c-red)` : H?.tone === `warn` ? `var(--c-amber)` : `var(--c-green)`, $ = 2 * Math.PI * 52;
    return (0, P.jsxs)(`div`, {
        className: `mx-auto flex w-full max-w-7xl flex-col gap-4 xl:min-h-[calc(100dvh-7.5rem)]`,
        children: [(0, P.jsxs)(`header`, {
            className: `sr-only`,
            children: [(0, P.jsx)(`h1`, {
                children: e(g(L.hello, {
                    name: B?.name ?? ``
                }))
            }), (0, P.jsx)(`p`, {
                children: e(K)
            }), (0, P.jsx)(`p`, {
                "data-testid": `advisor-status`,
                children: e(U.kind === o.s2dbc2fd2358e ? g(L.online, {
                    s: String(U.seconds)
                }) : U.kind === o.sd1ffda5dc990 ? L.offline : L.none)
            })]
        }), (0, P.jsxs)(`div`, {
            className: `flex items-center justify-between gap-3`,
            children: [(0, P.jsx)(`p`, {
                className: `dash-label capitalize`,
                children: e(K)
            }), (0, P.jsxs)(`p`, {
                className: `dash-chip ${U.kind===`online`?`text-success`:U.kind===`offline`?`text-warn`:`text-muted-foreground`}`,
                children: [(0, P.jsx)(`span`, {
                    className: `size-1.5 rounded-full bg-current ${U.kind===`online`?`pulse-dot`:``}`
                }), e(U.kind === o.s2dbc2fd2358e ? g(L.online, {
                    s: String(U.seconds)
                }) : U.kind === o.sd1ffda5dc990 ? L.offline : L.none)]
            })]
        }), e(z.isError && (0, P.jsx)(`p`, {
            className: `text-sm text-loss`,
            children: e(L.loadError)
        })), (0, P.jsx)(M, {}), (0, P.jsxs)(`div`, {
            className: `grid flex-1 gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]`,
            children: [(0, P.jsxs)(`section`, {
                "aria-label": e(L.account),
                className: `flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8`,
                children: [(0, P.jsxs)(`h2`, {
                    className: `dash-label mb-6 flex items-center gap-2`,
                    children: [(0, P.jsx)(w, {
                        className: `size-4 text-primary glow-icon`
                    }), e(L.account)]
                }), e(!z.isLoading && !H ? (0, P.jsxs)(`div`, {
                    className: `grid flex-1 content-center gap-4`,
                    children: [(0, P.jsxs)(`div`, {
                        className: `min-w-0`,
                        children: [(0, P.jsx)(`p`, {
                            className: `text-3xl font-semibold`,
                            children: e(L.connectTitle)
                        }), (0, P.jsx)(`p`, {
                            className: `mt-2 text-sm text-muted-foreground`,
                            children: e(L.connectText)
                        })]
                    }), (0, P.jsx)(E, {
                        asChild: !0,
                        className: `w-fit`,
                        children: (0, P.jsxs)(r, {
                            to: `/dashboard/cuenta`,
                            children: [e(L.connectCta), (0, P.jsx)(h, {
                                className: `size-4`
                            })]
                        })
                    })]
                }) : (0, P.jsxs)(`div`, {
                    className: `grid flex-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto]`,
                    children: [(0, P.jsxs)(`div`, {
                        className: `min-w-0 space-y-6`,
                        children: [(0, P.jsxs)(`div`, {
                            children: [(0, P.jsx)(`p`, {
                                className: `dash-label`,
                                children: e(L.balance)
                            }), (0, P.jsx)(`p`, {
                                "data-testid": `home-balance`,
                                className: `dash-figure mt-2 break-words`,
                                children: e(H?.balance == null ? `—` : (0, P.jsx)(F, {
                                    value: H.balance,
                                    format: e => J(e)
                                }))
                            })]
                        }), (0, P.jsxs)(`div`, {
                            className: `grid grid-cols-2 gap-4`,
                            children: [(0, P.jsxs)(`div`, {
                                className: `min-w-0`,
                                children: [(0, P.jsx)(`p`, {
                                    className: `dash-label`,
                                    children: e(L.equity)
                                }), (0, P.jsx)(`p`, {
                                    "data-testid": `home-equity`,
                                    className: `mt-1 break-words font-mono text-xl font-semibold`,
                                    children: e(H?.equity == null ? `—` : (0, P.jsx)(F, {
                                        value: H.equity,
                                        format: e => J(e)
                                    }))
                                })]
                            }), (0, P.jsxs)(`div`, {
                                className: `min-w-0`,
                                children: [(0, P.jsx)(`p`, {
                                    className: `dash-label`,
                                    children: e(L.today)
                                }), (0, P.jsx)(`p`, {
                                    "data-testid": `home-today`,
                                    className: `mt-1 font-mono text-xl font-semibold ${H&&H.today<0?`text-grad-down`:H&&H.today>0?`text-grad-up`:`text-foreground`}`,
                                    children: e(H ? (0, P.jsx)(F, {
                                        value: H.today,
                                        format: Y
                                    }) : `—`)
                                }), e(H?.todayPercent != null && (0, P.jsxs)(`p`, {
                                    className: `font-mono text-xs text-muted-foreground`,
                                    children: [e(H.todayPercent >= 0 ? `+` : ``), e(H.todayPercent.toLocaleString(R, {
                                        maximumFractionDigits: 2
                                    })), ` %`]
                                }))]
                            })]
                        }), (0, P.jsxs)(`div`, {
                            className: `flex flex-wrap gap-x-8 gap-y-2 border-t border-border/60 pt-4 text-xs`,
                            children: [(0, P.jsxs)(`span`, {
                                children: [(0, P.jsx)(`span`, {
                                    className: `dash-label mr-2`,
                                    children: e(L.week)
                                }), (0, P.jsx)(`b`, {
                                    className: `font-mono font-medium ${H&&H.week<0?`text-loss`:H&&H.week>0?`text-profit`:``}`,
                                    children: e(H ? Y(H.week) : `—`)
                                })]
                            }), (0, P.jsxs)(`span`, {
                                children: [(0, P.jsx)(`span`, {
                                    className: `dash-label mr-2`,
                                    children: e(L.month)
                                }), (0, P.jsx)(`b`, {
                                    className: `font-mono font-medium ${H&&H.month<0?`text-loss`:H&&H.month>0?`text-profit`:``}`,
                                    children: e(H ? Y(H.month) : `—`)
                                })]
                            })]
                        })]
                    }), (0, P.jsxs)(`div`, {
                        className: `mx-auto flex flex-col items-center gap-3`,
                        children: [(0, P.jsxs)(`div`, {
                            className: `relative size-44`,
                            role: `progressbar`,
                            "aria-valuenow": Math.round(q),
                            "aria-valuemin": 0,
                            "aria-valuemax": 100,
                            "aria-label": e(L.today),
                            children: [(0, P.jsxs)(`svg`, {
                                viewBox: `0 0 120 120`,
                                className: `size-full -rotate-90`,
                                children: [(0, P.jsx)(`circle`, {
                                    cx: `60`,
                                    cy: `60`,
                                    r: 52,
                                    fill: `none`,
                                    stroke: `currentColor`,
                                    strokeWidth: `8`,
                                    className: `text-muted`
                                }), (0, P.jsx)(`circle`, {
                                    "data-testid": `home-limit-bar`,
                                    "data-tone": H?.tone ?? `ok`,
                                    cx: `60`,
                                    cy: `60`,
                                    r: 52,
                                    fill: `none`,
                                    stroke: Q,
                                    strokeWidth: `8`,
                                    strokeLinecap: `round`,
                                    strokeDasharray: $,
                                    strokeDashoffset: $ * (1 - q / 100),
                                    style: {
                                        filter: `drop-shadow(0 0 6px ${Q})`,
                                        transition: `stroke-dashoffset .9s ease`
                                    }
                                })]
                            }), (0, P.jsxs)(`div`, {
                                className: `absolute inset-0 flex flex-col items-center justify-center`,
                                children: [(0, P.jsx)(`p`, {
                                    className: `font-mono text-3xl font-semibold`,
                                    children: (0, P.jsx)(F, {
                                        value: Math.round(q),
                                        format: e => `${Math.round(e)}%`
                                    })
                                }), (0, P.jsx)(`p`, {
                                    className: `dash-label mt-1`,
                                    children: e(L.today)
                                })]
                            })]
                        }), (0, P.jsx)(`p`, {
                            className: `max-w-48 text-center text-xs ${H?.dailyCap?I[H.tone]:`text-muted-foreground`}`,
                            children: e(H?.dailyCap ? g(L.ofCap, {
                                pct: String(Math.round(H.dailyUsed ?? 0)),
                                cap: J(H.dailyCap, {
                                    digits: 0
                                })
                            }) : L.noCap)
                        })]
                    })]
                }))]
            }), (0, P.jsxs)(`div`, {
                className: `grid gap-4`,
                children: [(0, P.jsxs)(`section`, {
                    className: `flex flex-col rounded-2xl border border-border bg-card p-5 shadow-card`,
                    children: [(0, P.jsxs)(`h2`, {
                        className: `dash-label flex items-center gap-2`,
                        children: [(0, P.jsx)(S, {
                            className: `size-4 ${W?.status===o.s98aadb37083e?`pulse-dot rounded-full text-profit`:`text-live`}`
                        }), e(W?.status === o.s98aadb37083e ? L.liveNow : L.live)]
                    }), e(W ? (0, P.jsxs)(`div`, {
                        className: `mt-3 flex items-end justify-between gap-3`,
                        children: [(0, P.jsxs)(`div`, {
                            className: `min-w-0`,
                            children: [(0, P.jsx)(`p`, {
                                className: `line-clamp-1 font-semibold`,
                                children: W.title
                            }), (0, P.jsx)(`p`, {
                                className: `mt-1 text-sm text-muted-foreground`,
                                children: e(new Date(W.scheduled_at).toLocaleString(R, {
                                    weekday: o.sa0f4ea7d9149,
                                    day: o.scd3975cf1928,
                                    hour: `2-digit`,
                                    minute: `2-digit`
                                }))
                            })]
                        }), (0, P.jsx)(E, {
                            asChild: !0,
                            size: `sm`,
                            className: `shrink-0`,
                            children: (0, P.jsx)(r, {
                                to: `/dashboard/en-vivo`,
                                children: e(L.enter)
                            })
                        })]
                    }) : (0, P.jsx)(`p`, {
                        "data-testid": `no-live`,
                        className: `mt-3 text-sm text-muted-foreground`,
                        children: e(L.noLive)
                    }))]
                }), (0, P.jsxs)(`section`, {
                    className: `flex flex-col rounded-2xl border border-ai/40 bg-card p-5 shadow-card`,
                    children: [(0, P.jsxs)(`h2`, {
                        className: `dash-label flex items-center gap-2`,
                        children: [(0, P.jsx)(x, {
                            className: `size-4 text-ai glow-icon`
                        }), e(L.coach)]
                    }), (0, P.jsx)(`p`, {
                        "data-testid": `coach-tip`,
                        className: `mt-3 line-clamp-2 text-sm`,
                        children: e(g(L.tips[G.key], {
                            pct: String(G.pct)
                        }))
                    }), (0, P.jsx)(E, {
                        size: `sm`,
                        variant: `outline`,
                        className: `mt-3 w-fit border-ai/50 text-ai hover:text-ai`,
                        onClick: () => window.dispatchEvent(new Event(`vigia:open-advisor`)),
                        children: e(L.talk)
                    })]
                }), (0, P.jsxs)(`section`, {
                    className: `flex flex-col rounded-2xl border border-border bg-card p-5 shadow-card`,
                    children: [(0, P.jsxs)(`h2`, {
                        className: `dash-label flex items-center gap-2`,
                        children: [(0, P.jsx)(y, {
                            className: `size-4 text-live`
                        }), e(L.positions)]
                    }), (0, P.jsxs)(`div`, {
                        className: `mt-2 flex items-end justify-between gap-3`,
                        children: [(0, P.jsxs)(`div`, {
                            className: `min-w-0`,
                            children: [(0, P.jsxs)(`div`, {
                                className: `flex items-baseline gap-3`,
                                children: [(0, P.jsx)(`p`, {
                                    "data-testid": `positions-count`,
                                    className: `font-mono text-3xl font-semibold`,
                                    children: e(H?.positions.count ?? 0)
                                }), e(!!H?.positions.count && (0, P.jsxs)(`p`, {
                                    className: `font-mono text-sm ${H.positions.floating<0?`text-loss`:`text-profit`}`,
                                    children: [e(L.floating), `: `, e(Y(H.positions.floating))]
                                }))]
                            }), (0, P.jsx)(`p`, {
                                className: `mt-1 truncate text-xs text-muted-foreground`,
                                children: e(H?.positions.mainSymbol ? `${L.main}: ${H.positions.mainSymbol}` : L.noPositions)
                            })]
                        }), (0, P.jsx)(E, {
                            asChild: !0,
                            size: `sm`,
                            variant: `outline`,
                            className: `shrink-0`,
                            children: (0, P.jsx)(r, {
                                to: `/dashboard/operaciones`,
                                children: e(L.view)
                            })
                        })]
                    })]
                })]
            })]
        }), (0, P.jsx)(`nav`, {
            "aria-label": e(L.title),
            className: `grid grid-cols-2 gap-3 sm:grid-cols-5`,
            children: e(Z.map(t => (0, P.jsxs)(r, {
                to: t.to,
                ...o.s341d953e69dd in t ? {
                    search: {
                        replay: !0
                    }
                } : {},
                className: `dash-card group flex min-h-20 flex-col items-center justify-center gap-2 p-3 text-center text-sm`,
                children: [(0, P.jsx)(`span`, {
                    className: `flex size-10 items-center justify-center rounded-xl border border-primary/40 bg-primary/10 text-primary transition group-hover:shadow-[0_0_24px_-4px_var(--electric)]`,
                    children: (0, P.jsx)(t.icon, {
                        className: `size-5 glow-icon`
                    })
                }), (0, P.jsx)(`span`, {
                    className: `min-w-0`,
                    children: e(t.label)
                })]
            }, t.label)))
        })]
    })
}

function R() {
    return p.useLoaderData().studentOnly ? (0, P.jsxs)(P.Fragment, {
        children: [(0, P.jsx)(L, {}), (0, P.jsx)(g, {
            className: `mx-auto mt-4 w-full max-w-7xl`
        })]
    }) : (0, P.jsx)(m, {})
}
export {
    R as component
};