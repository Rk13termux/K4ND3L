import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    m as r
} from "./locale-C6Q0WA3I.js";
import {
    a as i
} from "./i18n-2qSmU8WZ.js";
import {
    t as a
} from "./button-D_zBAAAP.js";
import {
    n as o,
    t as s
} from "./StatCard-D2tzAnDU.js";
import {
    t as c
} from "./use-account-choice-CoPfWvBo.js";
import {
    t as l
} from "./AccountPicker-CP9ML1R5.js";
import {
    r as u,
    t as d
} from "./use-trades-BSe9mTu2.js";
import {
    t as f
} from "./SyncStatus-C-oQSgQ0.js";
import {
    n as p,
    t as m
} from "./startOfMonth-DMbscYK6.js";
import {
    t as h
} from "./subDays-Bd1ZH8S5.js";
var g = e(t()),
    _ = n(),
    v = [{
        key: `1d`,
        label: r.s565e9824d995
    }, {
        key: `3d`,
        label: r.s41a9dca7a972
    }, {
        key: `7d`,
        label: r.s4dd464d85e21
    }, {
        key: `mes`,
        label: r.s8311e539fa0c
    }];

function y(e, t = new Date) {
    return e === `1d` ? p(t) : e === `3d` ? p(h(t, 2)) : e === `7d` ? p(h(t, 6)) : m(t)
}
var b = e => e.slice(0, 16).replace(`T`, ` `);

function x({
    type: e
}) {
    let {
        _tx: t,
        _intl: n,
        number: a,
        locale: o
    } = i(), s = e === `BUY`;
    return (0, _.jsx)(`span`, {
        className: `rounded-md px-2 py-0.5 font-sans text-xs font-bold ${s?`bg-profit/15 text-profit`:`bg-loss/15 text-loss`}`,
        children: t(s ? r.s011d1ebc5a3c : r.s2f6461d3a8f8)
    })
}

function S({
    rows: e,
    open: t
}) {
    let {
        _tx: n,
        _intl: a,
        number: o,
        locale: s
    } = i(), c = [`Ticket`, r.s10140fb91e52, r.s6cc6198d9e75, `Lotes`, `Apertura`, ...t ? [] : [`Cierre`], t ? r.sba39e410db97 : r.sc7589dbf290c];
    return (0, _.jsx)(`div`, {
        className: `dash-trade-table overflow-x-auto rounded-xl border bg-card shadow-card`,
        children: (0, _.jsxs)(`table`, {
            className: `w-full text-sm`,
            children: [(0, _.jsx)(`thead`, {
                className: `border-b text-left text-xs uppercase tracking-wider text-muted-foreground`,
                children: (0, _.jsx)(`tr`, {
                    children: n(c.map(e => (0, _.jsx)(`th`, {
                        className: `px-4 py-3`,
                        children: n(e)
                    }, e)))
                })
            }), (0, _.jsx)(`tbody`, {
                className: `divide-y font-mono`,
                children: n(e.map(e => (0, _.jsxs)(`tr`, {
                    className: `hover:bg-accent/40`,
                    children: [(0, _.jsx)(`td`, {
                        className: `px-4 py-3 text-muted-foreground`,
                        children: n(e.ticket)
                    }), (0, _.jsxs)(`td`, {
                        className: `px-4 py-3 font-sans font-semibold`,
                        children: [n(e.symbol), n(e.source === `deriv_api` && (0, _.jsx)(`span`, {
                            className: `ml-2 rounded-full border border-primary/40 px-1.5 py-0.5 text-[10px] font-normal text-primary`,
                            children: n(r.s76b146201571)
                        }))]
                    }), (0, _.jsx)(`td`, {
                        className: `px-4 py-3`,
                        children: (0, _.jsx)(x, {
                            type: e.type
                        })
                    }), (0, _.jsx)(`td`, {
                        className: `px-4 py-3`,
                        children: n(e.lots)
                    }), (0, _.jsx)(`td`, {
                        className: `px-4 py-3 text-muted-foreground`,
                        children: n(b(e.open))
                    }), n(!t && (0, _.jsx)(`td`, {
                        className: `px-4 py-3 text-muted-foreground`,
                        children: n(b(e.close))
                    })), (0, _.jsx)(`td`, {
                        className: `px-4 py-3 text-right ${e.profit>=0?`text-profit`:`text-loss`}`,
                        children: n(u(e.profit))
                    })]
                }, e.ticket)))
            })]
        })
    })
}

function C() {
    let {
        _tx: e,
        _intl: t,
        number: n,
        locale: m
    } = i(), [h, b] = (0, g.useState)(`1d`), x = p(new Date).getTime(), C = (0, g.useMemo)(() => ({
        from: y(h),
        to: null
    }), [h, x]), {
        accountId: w
    } = c(!0), {
        data: T,
        isFetching: E
    } = d(C, w), D = [...T?.trades ?? []].reverse(), O = T?.open ?? [], k = O.reduce((e, t) => e + t.profit, 0);
    return (0, _.jsxs)(_.Fragment, {
        children: [(0, _.jsx)(o, {
            title: e(r.s5d75e579d86a),
            children: (0, _.jsxs)(`div`, {
                className: `flex flex-wrap items-center gap-3`,
                children: [(0, _.jsx)(l, {}), (0, _.jsx)(f, {}), e(T?.demo && (0, _.jsx)(s, {}))]
            })
        }), (0, _.jsxs)(`section`, {
            className: `mb-8`,
            children: [(0, _.jsxs)(`div`, {
                className: `mb-3 flex flex-wrap items-center gap-3`,
                children: [(0, _.jsxs)(`span`, {
                    className: `relative flex h-2.5 w-2.5`,
                    children: [(0, _.jsx)(`span`, {
                        className: `absolute inline-flex h-full w-full animate-ping rounded-full bg-profit opacity-60 motion-reduce:animate-none`
                    }), (0, _.jsx)(`span`, {
                        className: `relative inline-flex h-2.5 w-2.5 rounded-full bg-profit`
                    })]
                }), (0, _.jsxs)(`h2`, {
                    className: `text-lg font-bold`,
                    children: [e(r.s860fa47922ac), e(O.length), `)`]
                }), e(O.length > 0 && (0, _.jsxs)(`span`, {
                    className: `font-mono text-sm ${k>=0?`text-profit`:`text-loss`}`,
                    children: [e(r.sf3717218c2fe), ` `, e(u(k))]
                }))]
            }), e(O.length ? (0, _.jsx)(S, {
                rows: O,
                open: !0
            }) : (0, _.jsx)(`p`, {
                className: `rounded-xl border border-dashed bg-card px-4 py-6 text-center text-sm text-muted-foreground`,
                children: e(r.s44d1068aa660)
            }))]
        }), (0, _.jsxs)(`div`, {
            className: `mb-3 flex flex-wrap items-center gap-3`,
            children: [(0, _.jsxs)(`h2`, {
                className: `text-lg font-bold`,
                children: [e(r.secd797a1e5eb), e(D.length), `)`]
            }), (0, _.jsx)(`div`, {
                role: `group`,
                "aria-label": e(r.s8109b90b0d92),
                className: `flex flex-wrap gap-1 rounded-lg border bg-card p-1`,
                children: e(v.map(t => (0, _.jsx)(a, {
                    variant: h === t.key ? `default` : `ghost`,
                    type: `button`,
                    "aria-pressed": h === t.key,
                    onClick: () => b(t.key),
                    className: `min-h-9 rounded-md px-3 text-sm font-semibold transition-colors`,
                    children: e(t.label)
                }, t.key)))
            }), e(E && (0, _.jsx)(`span`, {
                className: `text-xs text-muted-foreground`,
                children: e(r.s6b416d9c401b)
            }))]
        }), e(D.length ? (0, _.jsx)(S, {
            rows: D
        }) : (0, _.jsx)(`p`, {
            className: `rounded-xl border border-dashed bg-card px-4 py-6 text-center text-sm text-muted-foreground`,
            children: e(r.s0f3bf140c56f)
        }))]
    })
}
export {
    C as component
};