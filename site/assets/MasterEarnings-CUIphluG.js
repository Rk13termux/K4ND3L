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
    i as l
} from "./i18n-2qSmU8WZ.js";
import {
    i as u,
    u as d
} from "./membership.functions-vWmhYACh.js";
import {
    t as f
} from "./button-D_zBAAAP.js";
import {
    t as p
} from "./input-Dd2LDwMy.js";
import {
    n as m
} from "./use-academy-DGQGQ2iS.js";
import {
    i as h
} from "./membership-BUsk65Wy.js";
import {
    t as g
} from "./model-CcT6i-YR.js";
var _ = e(t(), 1),
    v = n();

function y(e = !0) {
    let t = a(u);
    return o({
        queryKey: [`master-earnings`],
        queryFn: () => t(),
        enabled: e
    })
}
var b = (e, t) => new Intl.DateTimeFormat(t, {
    month: `long`,
    year: `numeric`,
    timeZone: `UTC`
}).format(new Date(`${e}-15T00:00:00Z`));

function x() {
    let {
        locale: e,
        money: t
    } = l(), n = g(e).master, {
        data: r
    } = y();
    if (!r) return null;
    let a = (e, t, n = ``) => (0, v.jsxs)(`div`, {
        className: `dash-card p-5`,
        children: [(0, v.jsx)(`p`, {
            className: `text-xs text-muted-foreground`,
            children: e
        }), (0, v.jsx)(`p`, {
            className: `mt-2 font-mono text-3xl font-semibold ${n}`,
            children: t
        })]
    });
    return (0, v.jsxs)(`section`, {
        className: `mb-8`,
        children: [(0, v.jsx)(`h2`, {
            className: `mb-4 text-lg font-semibold`,
            children: n.title
        }), (0, v.jsxs)(`div`, {
            className: `grid grid-cols-2 gap-4 2xl:grid-cols-4`,
            children: [a(n.trial, r.counts.trial), a(n.active, r.counts.active, `text-success`), a(n.pending, r.counts.pending, r.counts.pending ? `text-warn` : ``), (0, v.jsxs)(`div`, {
                className: `dash-card p-5`,
                children: [(0, v.jsx)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: n.income
                }), (0, v.jsx)(`p`, {
                    className: `mt-2 font-mono text-3xl font-semibold text-primary`,
                    children: t(r.income)
                }), (0, v.jsx)(`p`, {
                    className: `mt-1 text-xs text-muted-foreground`,
                    children: n.incomeHint
                })]
            })]
        }), !r.payout && (0, v.jsxs)(`p`, {
            className: `mt-4 rounded-lg border border-warn/40 bg-warn/10 p-3 text-sm`,
            children: [n.payoutMissing, ` `, (0, v.jsx)(i, {
                to: `/dashboard/perfil`,
                className: `font-medium text-primary hover:underline`,
                children: n.goProfile
            })]
        }), (0, v.jsxs)(`div`, {
            className: `dash-card mt-4 p-5`,
            children: [(0, v.jsx)(`h3`, {
                className: `font-semibold`,
                children: n.settlements
            }), (0, v.jsx)(`p`, {
                className: `mt-1 text-xs text-muted-foreground`,
                children: n.settleRule
            }), r.months.length ? (0, v.jsx)(`div`, {
                className: `mt-3 overflow-x-auto`,
                children: (0, v.jsxs)(`table`, {
                    className: `w-full min-w-[520px] text-sm`,
                    children: [(0, v.jsx)(`thead`, {
                        className: `text-left text-xs text-muted-foreground`,
                        children: (0, v.jsxs)(`tr`, {
                            children: [(0, v.jsx)(`th`, {
                                className: `py-2 font-normal`,
                                children: n.month
                            }), (0, v.jsx)(`th`, {
                                className: `font-normal`,
                                children: n.students
                            }), (0, v.jsx)(`th`, {
                                className: `font-normal`,
                                children: n.amount
                            }), (0, v.jsx)(`th`, {
                                className: `font-normal`,
                                children: n.status
                            }), (0, v.jsx)(`th`, {
                                className: `font-normal`,
                                children: n.reference
                            })]
                        })
                    }), (0, v.jsx)(`tbody`, {
                        children: r.months.map(r => (0, v.jsxs)(`tr`, {
                            className: `border-t border-border`,
                            children: [(0, v.jsx)(`td`, {
                                className: `py-3 capitalize`,
                                children: b(r.period, e)
                            }), (0, v.jsx)(`td`, {
                                className: `font-mono`,
                                children: r.settled?.students ?? r.students
                            }), (0, v.jsx)(`td`, {
                                className: `font-mono`,
                                children: t(r.settled?.amount ?? r.amount)
                            }), (0, v.jsx)(`td`, {
                                className: r.settled ? `text-success` : `text-muted-foreground`,
                                children: r.settled ? n.settled : h(r.period) ? n.open : n.current
                            }), (0, v.jsx)(`td`, {
                                className: `text-muted-foreground`,
                                children: r.settled ? (0, v.jsxs)(v.Fragment, {
                                    children: [r.settled.reference, r.settled.proof && (0, v.jsxs)(v.Fragment, {
                                        children: [` · `, (0, v.jsx)(`a`, {
                                            href: r.settled.proof,
                                            target: `_blank`,
                                            rel: `noopener noreferrer`,
                                            className: `text-primary hover:underline`,
                                            children: n.proof
                                        })]
                                    })]
                                }) : `—`
                            })]
                        }, r.period))
                    })]
                })
            }) : (0, v.jsx)(`p`, {
                className: `mt-3 text-sm text-muted-foreground`,
                children: n.empty
            })]
        })]
    })
}

function S() {
    let {
        locale: e
    } = l(), t = g(e).master, n = c(), {
        data: i
    } = y(!!m().data?.isOwner), o = a(d), [u, h] = (0, _.useState)(`USDT TRC20`), [b, x] = (0, _.useState)(``);
    (0, _.useEffect)(() => {
        i?.payout && (h(i.payout.network), x(i.payout.address))
    }, [i?.payout]);
    let S = s({
        mutationFn: () => o({
            data: {
                network: u,
                address: b
            }
        }),
        onSuccess: () => {
            r.success(t.saved), n.invalidateQueries({
                queryKey: [`master-earnings`]
            })
        },
        onError: e => r.error(e.message)
    });
    return i ? (0, v.jsxs)(`form`, {
        className: `dash-card mt-6 grid gap-4 p-6 sm:grid-cols-[200px_minmax(0,1fr)_auto] sm:items-end`,
        onSubmit: e => {
            e.preventDefault(), S.mutate()
        },
        children: [(0, v.jsxs)(`div`, {
            className: `sm:col-span-3`,
            children: [(0, v.jsx)(`h2`, {
                className: `text-lg font-semibold`,
                children: t.payoutTitle
            }), (0, v.jsx)(`p`, {
                className: `mt-1 text-sm text-muted-foreground`,
                children: t.payoutText
            })]
        }), (0, v.jsxs)(`label`, {
            className: `grid gap-2 text-sm`,
            children: [t.network, (0, v.jsx)(p, {
                required: !0,
                minLength: 2,
                maxLength: 40,
                value: u,
                onChange: e => h(e.target.value)
            })]
        }), (0, v.jsxs)(`label`, {
            className: `grid gap-2 text-sm`,
            children: [t.address, (0, v.jsx)(p, {
                required: !0,
                minLength: 10,
                maxLength: 200,
                value: b,
                onChange: e => x(e.target.value),
                className: `font-mono`,
                autoComplete: `off`
            })]
        }), (0, v.jsx)(f, {
            type: `submit`,
            disabled: S.isPending,
            children: t.save
        })]
    }) : null
}
export {
    S as n, x as t
};