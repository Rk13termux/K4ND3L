import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    m as t
} from "./locale-C6Q0WA3I.js";
import {
    a as n
} from "./i18n-2qSmU8WZ.js";
import {
    t as r
} from "./panel-B45SdA5N.js";
import {
    t as i
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as a
} from "./activity-128hMUg5.js";
import {
    t as o
} from "./flame-BVRVIR9o.js";
import {
    t as s
} from "./trending-down-D_za7j3f.js";
import {
    t as c
} from "./trending-up-B1wNAzsB.js";
import {
    t as l
} from "./utils-B6KiDbIe.js";
import {
    t as u
} from "./use-account-choice-CoPfWvBo.js";
import {
    t as d
} from "./AccountPicker-CP9ML1R5.js";
import {
    n as f
} from "./vigia-symbols-nDNcqF8s.js";
import {
    r as p,
    t as m
} from "./use-trades-BSe9mTu2.js";
import {
    t as h
} from "./SyncStatus-C-oQSgQ0.js";
var g = i(`snowflake`, [
    [`path`, {
        d: `m10 20-1.25-2.5L6 18`,
        key: `18frcb`
    }],
    [`path`, {
        d: `M10 4 8.75 6.5 6 6`,
        key: `7mghy3`
    }],
    [`path`, {
        d: `m14 20 1.25-2.5L18 18`,
        key: `1chtki`
    }],
    [`path`, {
        d: `m14 4 1.25 2.5L18 6`,
        key: `1b4wsy`
    }],
    [`path`, {
        d: `m17 21-3-6h-4`,
        key: `15hhxa`
    }],
    [`path`, {
        d: `m17 3-3 6 1.5 3`,
        key: `11697g`
    }],
    [`path`, {
        d: `M2 12h6.5L10 9`,
        key: `kv9z4n`
    }],
    [`path`, {
        d: `m20 10-1.5 2 1.5 2`,
        key: `1swlpi`
    }],
    [`path`, {
        d: `M22 12h-6.5L14 15`,
        key: `1mxi28`
    }],
    [`path`, {
        d: `m4 10 1.5 2L4 14`,
        key: `k9enpj`
    }],
    [`path`, {
        d: `m7 21 3-6-1.5-3`,
        key: `j8hb9u`
    }],
    [`path`, {
        d: `m7 3 3 6h4`,
        key: `1otusx`
    }]
]);

function _(e) {
    let t = f(e);
    return /^(MAX)?(FLIPX|PAINX|GAINX)|^S?FXVOL/.test(t) ? `Weltrade` : /^(BOOM|CRASH|STEP|VOLATILITY|JUMP|DEX|RANGE|HYBRID|DRIFT|MULTI|SKEW)/.test(t) ? `Deriv` : null
}

function v(e, t, n) {
    let r = e.trim().toUpperCase(),
        i = n.filter(e => e.symbol.trim().toUpperCase() === r),
        a = i.filter(e => e.profit > 0).length,
        o = i.reduce((e, t) => e + t.profit, 0),
        s = 0;
    for (let e = i.length - 1; e >= 0; e--) {
        let t = i[e].profit > 0;
        if (s === 0) s = t ? 1 : -1;
        else if (s > 0 === t) s += t ? 1 : -1;
        else break
    }
    return {
        name: e.trim(),
        broker: t,
        count: i.length,
        wins: a,
        net: Math.round(o * 100) / 100,
        best: i.length ? Math.max(...i.map(e => e.profit)) : 0,
        worst: i.length ? Math.min(...i.map(e => e.profit)) : 0,
        streak: s
    }
}

function y(e) {
    let t = new Map;
    for (let n of e) {
        let e = _(n.symbol);
        if (!e) continue;
        let r = n.symbol.trim(),
            i = r.toUpperCase(),
            a = t.get(i) ?? {
                name: r,
                broker: e,
                trades: []
            };
        a.trades.push(n), t.set(i, a)
    }
    return Array.from(t.values()).map(e => v(e.name, e.broker, e.trades)).sort((e, t) => t.net - e.net || e.name.localeCompare(t.name, `es`))
}

function b(e) {
    let t = (e, t) => t.net - e.net || e.name.localeCompare(t.name, `es`),
        n = e => e.count ? e.wins / e.count * 100 : 0,
        r = e.filter(e => e.net > 0 && n(e) >= 55),
        i = e.filter(e => e.net < 0),
        a = e.filter(e => !r.includes(e) && !i.includes(e));
    return {
        best: r.sort(t),
        normal: a.sort(t),
        worst: i.sort(t)
    }
}
var x = e();

function S() {
    let {
        _tx: e,
        _intl: i,
        number: o,
        locale: s
    } = n(), {
        accountId: c
    } = u(!0), {
        data: f
    } = m(void 0, c), g = f?.trades ?? [], v = y(g), S = b(v), w = r(s).indices, T = g.filter(e => _(e.symbol)), E = Math.round(T.reduce((e, t) => e + t.profit, 0) * 100) / 100, D = T.length ? Math.round(T.filter(e => e.profit > 0).length / T.length * 100) : 0;
    return (0, x.jsxs)(`div`, {
        className: `space-y-6`,
        children: [(0, x.jsxs)(`div`, {
            className: `flex flex-wrap items-end justify-between gap-3`,
            children: [(0, x.jsxs)(`div`, {
                children: [(0, x.jsxs)(`p`, {
                    className: `flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-primary`,
                    children: [(0, x.jsx)(a, {
                        className: `h-3.5 w-3.5`
                    }), e(t.s4e0cee9da059)]
                }), (0, x.jsx)(`h1`, {
                    className: `mt-2 text-2xl font-semibold sm:text-3xl`,
                    children: e(t.s5b0fddea0e26)
                }), (0, x.jsx)(`p`, {
                    className: `mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground`,
                    children: e(t.s748e2e75139e)
                })]
            }), (0, x.jsxs)(`div`, {
                className: `flex flex-wrap items-center gap-3`,
                children: [(0, x.jsx)(d, {}), (0, x.jsx)(h, {}), e(f?.demo && (0, x.jsx)(`span`, {
                    className: `rounded-full border border-border bg-card px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground`,
                    children: e(t.s7c6bc8aedadd)
                }))]
            })]
        }), (0, x.jsxs)(`div`, {
            className: `grid gap-4 sm:grid-cols-3`,
            children: [(0, x.jsxs)(`div`, {
                className: `rounded-2xl border border-border bg-card p-5 shadow-card`,
                children: [(0, x.jsx)(`p`, {
                    className: `font-mono text-[10px] uppercase tracking-widest text-muted-foreground`,
                    children: e(t.sbbdc83ed9eb4)
                }), (0, x.jsx)(`p`, {
                    className: `mt-2 font-mono text-3xl font-bold`,
                    children: e(T.length)
                })]
            }), (0, x.jsxs)(`div`, {
                className: `rounded-2xl border border-border bg-card p-5 shadow-card`,
                children: [(0, x.jsx)(`p`, {
                    className: `font-mono text-[10px] uppercase tracking-widest text-muted-foreground`,
                    children: e(t.s71f5fceedb0f)
                }), (0, x.jsxs)(`p`, {
                    className: `mt-2 font-mono text-3xl font-bold`,
                    children: [e(D), `%`]
                })]
            }), (0, x.jsxs)(`div`, {
                className: `rounded-2xl border border-border bg-card p-5 shadow-card`,
                children: [(0, x.jsx)(`p`, {
                    className: `font-mono text-[10px] uppercase tracking-widest text-muted-foreground`,
                    children: e(t.s3411180ee6ea)
                }), (0, x.jsx)(`p`, {
                    className: l(`mt-2 font-mono text-3xl font-bold`, E >= 0 ? `text-profit` : `text-loss`),
                    children: e(p(E))
                })]
            })]
        }), e(v.length > 0 && [{
            key: `best`,
            title: w.best,
            hint: w.bestHint,
            tone: `text-profit`,
            list: S.best
        }, {
            key: `normal`,
            title: w.normal,
            hint: w.normalHint,
            tone: `text-foreground`,
            list: S.normal
        }, {
            key: `worst`,
            title: w.worst,
            hint: w.worstHint,
            tone: `text-loss`,
            list: S.worst
        }].map(e => (0, x.jsxs)(`section`, {
            "aria-labelledby": `indices-${e.key}`,
            className: `space-y-3`,
            children: [(0, x.jsxs)(`div`, {
                className: `flex flex-wrap items-baseline gap-x-3 gap-y-1`,
                children: [(0, x.jsxs)(`h2`, {
                    id: `indices-${e.key}`,
                    className: l(`text-lg font-semibold`, e.tone),
                    children: [e.title, ` `, (0, x.jsxs)(`span`, {
                        className: `font-mono text-sm text-muted-foreground`,
                        children: [`(`, e.list.length, `)`]
                    })]
                }), (0, x.jsx)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: e.hint
                })]
            }), e.list.length ? (0, x.jsx)(`div`, {
                className: `grid gap-4 md:grid-cols-2 xl:grid-cols-3`,
                children: e.list.map(e => (0, x.jsx)(C, {
                    s: e
                }, e.name))
            }) : (0, x.jsx)(`p`, {
                className: `rounded-2xl border border-dashed border-border px-4 py-4 text-sm text-muted-foreground`,
                children: w.empty
            })]
        }, e.key))), e(f && v.length === 0 && (0, x.jsx)(`p`, {
            className: `rounded-2xl border border-dashed border-border bg-card/50 p-6 text-center text-sm text-muted-foreground`,
            children: e(t.sbfa3ad91dd55)
        }))]
    })
}

function C({
    s: e
}) {
    let {
        _tx: r
    } = n();
    return (0, x.jsxs)(`article`, {
        className: l(`rounded-2xl border bg-card p-5 transition-shadow`, e.net > 0 ? `index-glow-up` : e.net < 0 ? `index-glow-down` : `border-border`),
        children: [(0, x.jsxs)(`header`, {
            className: `flex items-center justify-between gap-3`,
            children: [(0, x.jsxs)(`div`, {
                className: `min-w-0`,
                children: [(0, x.jsx)(`h3`, {
                    className: `truncate font-mono text-base font-semibold`,
                    children: e.name
                }), (0, x.jsx)(`p`, {
                    className: `mt-0.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground`,
                    children: r(e.broker)
                })]
            }), (0, x.jsxs)(`span`, {
                className: l(`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider`, e.net >= 0 ? `bg-profit/10 text-profit` : `bg-loss/10 text-loss`),
                children: [r(e.net >= 0 ? (0, x.jsx)(c, {
                    className: `h-3 w-3`
                }) : (0, x.jsx)(s, {
                    className: `h-3 w-3`
                })), r(p(e.net))]
            })]
        }), (0, x.jsxs)(`dl`, {
            className: `mt-4 grid grid-cols-2 gap-3 border-t border-border pt-4 text-sm`,
            children: [(0, x.jsxs)(`div`, {
                children: [(0, x.jsx)(`dt`, {
                    className: `font-mono text-[10px] uppercase tracking-widest text-muted-foreground`,
                    children: r(t.s5d75e579d86a)
                }), (0, x.jsx)(`dd`, {
                    className: `mt-1 font-mono font-semibold`,
                    children: r(e.count)
                })]
            }), (0, x.jsxs)(`div`, {
                children: [(0, x.jsx)(`dt`, {
                    className: `font-mono text-[10px] uppercase tracking-widest text-muted-foreground`,
                    children: r(t.scfc12b76fde6)
                }), (0, x.jsxs)(`dd`, {
                    className: `mt-1 font-mono font-semibold`,
                    children: [r(Math.round(e.wins / e.count * 100)), `%`]
                })]
            }), (0, x.jsxs)(`div`, {
                children: [(0, x.jsx)(`dt`, {
                    className: `font-mono text-[10px] uppercase tracking-widest text-muted-foreground`,
                    children: r(t.se6e923317483)
                }), (0, x.jsxs)(`dd`, {
                    className: `mt-1 font-mono text-xs font-semibold`,
                    children: [(0, x.jsx)(`span`, {
                        className: `text-profit`,
                        children: r(p(e.best))
                    }), ` / `, (0, x.jsx)(`span`, {
                        className: `text-loss`,
                        children: r(p(e.worst))
                    })]
                })]
            }), (0, x.jsxs)(`div`, {
                children: [(0, x.jsx)(`dt`, {
                    className: `font-mono text-[10px] uppercase tracking-widest text-muted-foreground`,
                    children: r(t.se3c381a36a44)
                }), (0, x.jsxs)(`dd`, {
                    className: l(`mt-1 flex items-center gap-1 font-mono font-semibold`, e.streak > 0 ? `text-profit` : `text-loss`),
                    children: [r(e.streak > 0 ? (0, x.jsx)(o, {
                        className: `h-3.5 w-3.5`
                    }) : (0, x.jsx)(g, {
                        className: `h-3.5 w-3.5`
                    })), r(Math.abs(e.streak)), ` `, r(e.streak > 0 ? t.s1bc1a1852e9d : t.s9505682a8f55)]
                })]
            })]
        })]
    })
}
export {
    S as component
};