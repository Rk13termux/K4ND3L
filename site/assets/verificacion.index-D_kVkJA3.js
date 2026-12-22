import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t
} from "./useServerFn-DeGsIdPT.js";
import {
    t as n
} from "./useQuery-DZX1ORc6.js";
import {
    t as r
} from "./verificacion.index-0smuWgOr.js";
import {
    a as i,
    c as a,
    d as o,
    g as s,
    i as c,
    n as l,
    p as u
} from "./VerificationForms-BL_drK9Z.js";
import {
    t as d
} from "./search-58ec5HxR.js";
import {
    t as f
} from "./button-D_zBAAAP.js";
import {
    t as p
} from "./input-Dd2LDwMy.js";
import {
    n as m,
    r as h,
    t as g
} from "./VerificationGate-3mIZTTk5.js";
var _ = e(),
    v = `h-11 w-full rounded-md border border-input bg-background px-3 text-sm`;

function y() {
    let e = m(),
        y = t(c),
        b = n({
            queryKey: [`verification-list`],
            queryFn: () => y(),
            enabled: e === `in`
        }),
        x = r.useSearch(),
        S = r.useNavigate(),
        {
            t: C,
            country: w
        } = a(),
        T = (e, t) => {
            S({
                to: `.`,
                replace: !0,
                search: n => {
                    let r = {
                        ...n
                    };
                    return t ? r[e] = t : delete r[e], r
                }
            })
        };
    if (e === `out` || b.data && !b.data.allowed) return (0, _.jsx)(h, {
        children: (0, _.jsx)(g, {
            signedIn: e === `in`
        })
    });
    if (b.isError) return (0, _.jsxs)(h, {
        children: [(0, _.jsx)(`p`, {
            className: `text-muted-foreground`,
            children: C.loadError
        }), (0, _.jsx)(f, {
            className: `mt-4`,
            variant: `outline`,
            onClick: () => {
                b.refetch()
            },
            children: C.retry
        })]
    });
    if (!b.data) return (0, _.jsx)(h, {
        children: (0, _.jsx)(`div`, {
            className: `h-40 animate-pulse rounded-xl bg-muted/40`
        })
    });
    let E = b.data.entities,
        D = [...new Set(E.map(e => e.pais).filter(Boolean))].sort(),
        O = s(E, x);
    return (0, _.jsxs)(h, {
        children: [(0, _.jsxs)(`p`, {
            className: `font-mono text-sm text-live`,
            children: [`TradeCampus / `, C.tag]
        }), (0, _.jsx)(`h1`, {
            className: `mt-3 max-w-3xl text-3xl font-semibold leading-tight sm:text-5xl`,
            children: C.title
        }), (0, _.jsx)(`p`, {
            className: `mt-4 max-w-2xl text-lg text-muted-foreground`,
            children: C.subtitle
        }), (0, _.jsx)(`div`, {
            className: `mt-6`,
            children: (0, _.jsx)(l, {
                variant: `outline`
            })
        }), (0, _.jsxs)(`div`, {
            className: `mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4`,
            children: [(0, _.jsxs)(`label`, {
                className: `relative grid gap-1 text-xs text-muted-foreground`,
                children: [C.search, (0, _.jsx)(d, {
                    className: `pointer-events-none absolute bottom-3.5 left-3 h-4 w-4`,
                    "aria-hidden": `true`
                }), (0, _.jsx)(p, {
                    className: `h-11 pl-9 text-foreground`,
                    type: `search`,
                    value: x.q ?? ``,
                    onChange: e => T(`q`, e.target.value)
                })]
            }), (0, _.jsxs)(`label`, {
                className: `grid gap-1 text-xs text-muted-foreground`,
                children: [C.filterKind, (0, _.jsxs)(`select`, {
                    className: v,
                    value: x.tipo ?? ``,
                    onChange: e => T(`tipo`, e.target.value),
                    children: [(0, _.jsx)(`option`, {
                        value: ``,
                        children: C.all
                    }), o.map(e => (0, _.jsx)(`option`, {
                        value: e,
                        children: C.kinds[e]
                    }, e))]
                })]
            }), (0, _.jsxs)(`label`, {
                className: `grid gap-1 text-xs text-muted-foreground`,
                children: [C.filterCountry, (0, _.jsxs)(`select`, {
                    className: v,
                    value: x.pais ?? ``,
                    onChange: e => T(`pais`, e.target.value),
                    children: [(0, _.jsx)(`option`, {
                        value: ``,
                        children: C.all
                    }), D.map(e => (0, _.jsx)(`option`, {
                        value: e,
                        children: w(e)
                    }, e))]
                })]
            }), (0, _.jsxs)(`label`, {
                className: `grid gap-1 text-xs text-muted-foreground`,
                children: [C.filterRisk, (0, _.jsxs)(`select`, {
                    className: v,
                    value: x.riesgo ?? ``,
                    onChange: e => T(`riesgo`, e.target.value),
                    children: [(0, _.jsx)(`option`, {
                        value: ``,
                        children: C.all
                    }), u.map(e => (0, _.jsx)(`option`, {
                        value: e,
                        children: C.risk[e]
                    }, e))]
                })]
            })]
        }), O.length ? (0, _.jsx)(`div`, {
            className: `mt-8 grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3`,
            children: O.map(e => (0, _.jsx)(i, {
                entity: e
            }, e.id))
        }) : (0, _.jsx)(`p`, {
            className: `mt-10 text-muted-foreground`,
            children: C.empty
        })]
    })
}
export {
    y as component
};