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
} from "./useServerFn-DeGsIdPT.js";
import {
    p as a,
    t as o
} from "./useQuery-DZX1ORc6.js";
import {
    t as ee
} from "./locale-C6Q0WA3I.js";
import {
    i as te
} from "./i18n-2qSmU8WZ.js";
import {
    t as s
} from "./arrow-right-B_83Z31W.js";
import {
    t as c
} from "./chart-candlestick-DcDVROMP.js";
import {
    t as ne
} from "./chevron-left-CNCxSDz6.js";
import {
    t as re
} from "./chevron-right-_STh4osj.js";
import {
    t as l
} from "./chart-symbols-BlWr28Ed.js";
import {
    a as u,
    n as d,
    o as f,
    r as p,
    t as m
} from "./dialog-sXLqhDea.js";
import {
    t as h
} from "./price-format-C3gM1W5A.js";
import {
    d as g
} from "./mt5-orders-DYW_glTX.js";
import {
    t as ie
} from "./use-account-choice-CoPfWvBo.js";
import {
    t as ae
} from "./AccountPicker-CP9ML1R5.js";
import {
    n as _,
    t as v
} from "./my-month-Bg-U2QR6.js";
import {
    a as y,
    c as b,
    i as oe,
    l as se,
    n as x,
    o as S,
    r as C,
    s as w,
    t as T
} from "./BrunoNightSummary-rMKjiVlN.js";
import {
    r as E
} from "./use-media-BTs9hJDV.js";
import {
    t as D
} from "./bruno-atento.webp.asset-D4Eft6sD.js";
var O = e(t(), 1),
    k = n(),
    ce = e => l.find(t => g(t, [{
        name: e
    }]) === e)?.id ?? null,
    A = e => e.replace(/ Index$/i, ``);

function le(e) {
    let t = Math.max(0, Math.round(e / 1e3));
    return t < 60 ? `${t} s` : t < 3600 ? `${Math.floor(t/60)} min` : `${Math.floor(t/3600)} h ${Math.floor(t%3600/60)} min`
}

function j() {
    let {
        locale: e,
        fill: t
    } = te(), n = v(e), l = ee[e], {
        ready: g,
        accountId: j,
        accounts: M
    } = ie(!1), [N, P] = (0, O.useState)(null), [F, I] = (0, O.useState)(`mes`), [L, R] = (0, O.useState)(null), [z, B] = (0, O.useState)(!1), V = E(`(min-width: 1024px)`), H = (0, O.useMemo)(() => -new Date().getTimezoneOffset(), []), U = i(se), ue = i(b), W = o({
        queryKey: [`my-month`, j, N, H],
        enabled: !!j,
        placeholderData: a,
        staleTime: 6e4,
        queryFn: () => U({
            data: {
                account_id: j,
                month: N,
                tz: H
            }
        })
    }), G = o({
        queryKey: [`my-month-day`, j, L],
        enabled: !!j && !!L,
        queryFn: () => ue({
            data: {
                account_id: j,
                day: L
            }
        })
    }), K = W.data ?? null;
    if ((0, O.useEffect)(() => {
            K && !K.current && F !== `mes` && I(`mes`)
        }, [K, F]), g && !M.length) return (0, k.jsxs)(`section`, {
        className: `mm mm-empty`,
        children: [(0, k.jsx)(`p`, {
            children: n.noAccount
        }), (0, k.jsxs)(r, {
            to: `/dashboard/cuenta`,
            className: `mm-link`,
            children: [n.connect, (0, k.jsx)(s, {
                className: `h-4 w-4`
            })]
        })]
    });
    if (W.isError && !K) return (0, k.jsxs)(`section`, {
        className: `mm mm-empty`,
        children: [(0, k.jsx)(`p`, {
            role: `alert`,
            children: n.error
        }), (0, k.jsx)(`button`, {
            type: `button`,
            className: `mm-link`,
            onClick: () => void W.refetch(),
            children: n.retry
        })]
    });
    if (!K) return (0, k.jsx)(`section`, {
        className: `mm`,
        "aria-busy": `true`,
        children: (0, k.jsx)(`div`, {
            className: `mm-skeleton`
        })
    });
    let q = (F === `semana` ? K.hero.semana : F === `hoy` ? K.hero.hoy : null) ?? K.hero.mes,
        de = K.current ? Date.now() : q.points[q.points.length - 1][0],
        J = new Intl.DateTimeFormat(l, {
            month: `long`,
            year: `numeric`,
            timeZone: `UTC`
        }).format(new Date(`${K.month}-15T12:00:00Z`)),
        fe = (new Date(`${K.cells[0].day}T12:00:00Z`).getUTCDay() + 6) % 7,
        Y = y(K.rules),
        X = K.hours.slice(6, 22),
        pe = Math.max(1, ...X.map(Math.abs)),
        Z = t => h(t, e, !0),
        Q = e => new Intl.DateTimeFormat(l, {
            weekday: `long`,
            day: `numeric`,
            month: `long`,
            timeZone: `UTC`
        }).format(new Date(`${e}T12:00:00Z`)),
        $ = e => new Intl.DateTimeFormat(l, {
            hour: `2-digit`,
            minute: `2-digit`
        }).format(new Date(e)),
        me = e => `${Q(e.day)} · ${e.count?`${Z(e.result)} ${K.currency}`:n.state[e.state]}${e.brake?` · ${n.brakeDay}`:``}`,
        he = t => (0, k.jsx)(`span`, {
            className: `mm-chip is-${t.kind}`,
            children: _(t, e)
        }, t.key),
        ge = Date.now();
    return (0, k.jsxs)(`section`, {
        className: `mm`,
        "data-testid": `my-month`,
        children: [(0, k.jsx)(`h1`, {
            className: `sr-only`,
            children: n.title
        }), (0, k.jsx)(ae, {
            allowAll: !1,
            className: `mm-account`
        }), (0, k.jsxs)(`div`, {
            className: `mm-board`,
            children: [(0, k.jsxs)(`div`, {
                className: `mm-hero`,
                "data-testid": `mm-hero`,
                children: [(0, k.jsx)(C, {
                    curve: q,
                    end: de,
                    reach: V ? .84 : .97,
                    top: V ? .33 : .46
                }), (0, k.jsxs)(`div`, {
                    className: `mm-hero-head`,
                    children: [(0, k.jsx)(`span`, {
                        className: `mm-month`,
                        children: J
                    }), (0, k.jsx)(`b`, {
                        className: `mm-total ${q.total<0?`is-loss`:``}`,
                        "data-testid": `mm-total`,
                        children: Z(q.total)
                    }), (0, k.jsx)(`span`, {
                        className: `mm-sub`,
                        children: t(q.days === 1 ? n.days.one : n.days.other, {
                            cur: K.currency,
                            n: q.days
                        })
                    })]
                }), K.current && (0, k.jsx)(`div`, {
                    className: `mm-periods`,
                    role: `group`,
                    "aria-label": n.title,
                    children: [`mes`, `semana`, `hoy`].map(e => (0, k.jsx)(`button`, {
                        type: `button`,
                        "aria-pressed": F === e,
                        onClick: () => I(e),
                        children: n.chips[e]
                    }, e))
                }), (0, k.jsxs)(`div`, {
                    className: `mm-rings`,
                    "data-testid": `mm-rings`,
                    children: [(0, k.jsx)(x, {
                        value: K.rings.green === null ? null : K.rings.green / 100,
                        text: K.rings.green === null ? n.none : `${K.rings.green}%`,
                        label: n.rings.green,
                        help: n.ringsHelp.green,
                        tone: `green`
                    }), (0, k.jsx)(x, {
                        value: K.cells.some(e => e.count) ? K.rings.streak / Math.max(1, K.cells.filter(e => e.count).length) : null,
                        text: String(K.rings.streak),
                        label: n.rings.streak,
                        help: n.ringsHelp.streak,
                        tone: `blue`
                    }), (0, k.jsx)(x, {
                        value: K.rings.brake === null ? null : K.rings.brake / 100,
                        text: K.rings.brake === null ? n.none : `${K.rings.brake}%`,
                        label: n.rings.brake,
                        help: n.ringsHelp.brake,
                        tone: K.rings.brake !== null && K.rings.brake >= 70 ? `amber` : `blue`
                    }), (0, k.jsx)(x, {
                        value: K.rings.ratio === null ? null : K.rings.ratio / 3,
                        text: K.rings.ratio === null ? n.none : h(K.rings.ratio, e),
                        label: n.rings.ratio,
                        help: n.ringsHelp.ratio,
                        tone: `blue`
                    })]
                })]
            }), (0, k.jsxs)(`div`, {
                className: `mm-cal`,
                "data-testid": `mm-calendar`,
                children: [(0, k.jsxs)(`div`, {
                    className: `mm-cal-head`,
                    children: [(0, k.jsx)(`button`, {
                        type: `button`,
                        "aria-label": n.prev,
                        onClick: () => P(S(K.month, -1)),
                        children: (0, k.jsx)(ne, {
                            className: `h-4 w-4`
                        })
                    }), (0, k.jsx)(`span`, {
                        children: J
                    }), (0, k.jsx)(`button`, {
                        type: `button`,
                        "aria-label": n.next,
                        disabled: K.current,
                        onClick: () => {
                            let e = S(K.month, 1);
                            P(e === oe(Date.now()) ? null : e)
                        },
                        children: (0, k.jsx)(re, {
                            className: `h-4 w-4`
                        })
                    })]
                }), (0, k.jsxs)(`div`, {
                    className: `mm-cal-grid`,
                    children: [n.week.map((e, t) => (0, k.jsx)(`span`, {
                        className: `mm-cal-week`,
                        "aria-hidden": `true`,
                        children: e
                    }, t)), Array.from({
                        length: fe
                    }, (e, t) => (0, k.jsx)(`span`, {}, `lead-${t}`)), K.cells.map(e => (0, k.jsxs)(`button`, {
                        type: `button`,
                        className: `mm-cell is-${e.state}${e.day===K.today?` is-today`:``}`,
                        disabled: !e.count,
                        "aria-label": me(e),
                        onClick: () => R(e.day),
                        children: [Number(e.day.slice(8)), e.brake && (0, k.jsx)(`i`, {
                            "aria-hidden": `true`
                        })]
                    }, e.day))]
                })]
            }), (0, k.jsxs)(`div`, {
                className: `mm-cards`,
                children: [(0, k.jsxs)(`div`, {
                    className: `mm-card`,
                    children: [(0, k.jsx)(`span`, {
                        children: n.best
                    }), K.best ? (0, k.jsxs)(k.Fragment, {
                        children: [(0, k.jsx)(`b`, {
                            children: A(K.best.symbol)
                        }), (0, k.jsx)(`em`, {
                            className: `is-gain`,
                            children: Z(K.best.result)
                        })]
                    }) : (0, k.jsx)(`b`, {
                        children: n.none
                    })]
                }), (0, k.jsxs)(`div`, {
                    className: `mm-card`,
                    children: [(0, k.jsx)(`span`, {
                        children: n.worst
                    }), K.worst ? (0, k.jsxs)(k.Fragment, {
                        children: [(0, k.jsx)(`b`, {
                            children: A(K.worst.symbol)
                        }), (0, k.jsx)(`em`, {
                            className: `is-loss`,
                            children: Z(K.worst.result)
                        })]
                    }) : (0, k.jsx)(`b`, {
                        children: n.none
                    })]
                }), (0, k.jsxs)(`div`, {
                    className: `mm-card mm-hour`,
                    children: [(0, k.jsx)(`span`, {
                        children: n.hour
                    }), (0, k.jsx)(`b`, {
                        children: K.bestHour === null ? n.none : `${String(K.bestHour).padStart(2,`0`)}–${String((K.bestHour+1)%24).padStart(2,`0`)} h`
                    }), (0, k.jsx)(`div`, {
                        className: `mm-hours`,
                        "aria-hidden": `true`,
                        children: X.map((e, t) => (0, k.jsx)(`i`, {
                            className: e > 0 ? t + 6 === K.bestHour ? `is-best` : `is-up` : ``,
                            style: {
                                height: `${Math.max(8,Math.abs(e)/pe*100)}%`
                            }
                        }, t))
                    })]
                }), (0, k.jsxs)(`div`, {
                    className: `mm-card mm-bruno`,
                    "data-testid": `mm-bruno`,
                    children: [(0, k.jsx)(`img`, {
                        src: D.url,
                        alt: ``,
                        width: 64,
                        height: 64,
                        loading: `lazy`
                    }), (0, k.jsx)(`div`, {
                        className: `mm-chips`,
                        children: Y.length ? Y.map(he) : (0, k.jsx)(`span`, {
                            className: `mm-chip`,
                            children: K.cells.some(e => e.count) ? n.rulesEmpty : n.empty
                        })
                    }), (0, k.jsx)(`button`, {
                        type: `button`,
                        className: `mm-more`,
                        "aria-label": n.rulesOpen,
                        onClick: () => B(!0),
                        children: (0, k.jsx)(s, {
                            className: `h-4 w-4`
                        })
                    }), (0, k.jsx)(T, {})]
                })]
            })]
        }), (0, k.jsx)(m, {
            open: !!L,
            onOpenChange: e => {
                e || R(null)
            },
            children: (0, k.jsxs)(d, {
                className: `mm-dialog`,
                children: [(0, k.jsxs)(u, {
                    children: [(0, k.jsx)(f, {
                        className: `capitalize`,
                        children: L ? Q(L) : ``
                    }), (0, k.jsx)(p, {
                        className: `sr-only`,
                        children: L ? t(n.openDay, {
                            day: Q(L)
                        }) : ``
                    })]
                }), G.isError ? (0, k.jsx)(`p`, {
                    role: `alert`,
                    children: n.error
                }) : G.data ? G.data.trades.length ? (0, k.jsx)(`ul`, {
                    className: `mm-trades`,
                    "data-testid": `mm-day-trades`,
                    children: G.data.trades.map((t, i) => {
                        let a = ce(t.s);
                        return (0, k.jsxs)(`li`, {
                            children: [(0, k.jsxs)(`div`, {
                                children: [(0, k.jsx)(`b`, {
                                    children: A(t.s)
                                }), (0, k.jsxs)(`span`, {
                                    children: [n.side[t.side], ` · `, n.lot, ` `, h(t.lots, e)]
                                })]
                            }), (0, k.jsxs)(`div`, {
                                children: [(0, k.jsx)(`span`, {
                                    children: $(t.c)
                                }), (0, k.jsx)(`span`, {
                                    children: le(t.c - t.o)
                                })]
                            }), (0, k.jsx)(`em`, {
                                className: t.r < 0 ? `is-loss` : `is-gain`,
                                children: Z(t.r)
                            }), a ? (0, k.jsx)(r, {
                                to: `/dashboard/graficos`,
                                search: {
                                    simbolo: a,
                                    vela: t.o,
                                    tf: w(t.o, ge)
                                },
                                "aria-label": `${n.seeChart} · ${A(t.s)} ${$(t.o)}`,
                                title: n.seeChart,
                                children: (0, k.jsx)(c, {
                                    className: `h-4 w-4`
                                })
                            }) : (0, k.jsx)(`span`, {})]
                        }, `${t.c}-${i}`)
                    })
                }) : (0, k.jsx)(`p`, {
                    children: n.dayEmpty
                }) : (0, k.jsx)(`div`, {
                    className: `mm-skeleton is-small`
                })]
            })
        }), (0, k.jsx)(m, {
            open: z,
            onOpenChange: B,
            children: (0, k.jsxs)(d, {
                className: `mm-dialog`,
                children: [(0, k.jsxs)(u, {
                    children: [(0, k.jsx)(f, {
                        children: n.rulesTitle
                    }), (0, k.jsx)(p, {
                        className: `sr-only`,
                        children: J
                    })]
                }), K.rules.length ? (0, k.jsx)(`ul`, {
                    className: `mm-rules`,
                    "data-testid": `mm-rules`,
                    children: K.rules.map(t => (0, k.jsx)(`li`, {
                        className: `is-${t.kind}`,
                        children: _(t, e)
                    }, t.key))
                }) : (0, k.jsx)(`p`, {
                    children: n.rulesEmpty
                })]
            })
        })]
    })
}
var M = j;
export {
    M as component
};