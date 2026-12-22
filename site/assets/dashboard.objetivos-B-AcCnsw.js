import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    n as r,
    r as i
} from "./dist-u0zabGr-.js";
import {
    t as a
} from "./useQuery-DZX1ORc6.js";
import {
    t as o
} from "./useMutation-CPeVjqYG.js";
import {
    n as s
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    c,
    m as l
} from "./locale-C6Q0WA3I.js";
import {
    a as u
} from "./i18n-2qSmU8WZ.js";
import {
    t as d
} from "./calendar-clock-CI0EJor3.js";
import {
    t as f
} from "./check-DUzLft2-.js";
import {
    t as p
} from "./plus-BNl_c3MO.js";
import {
    t as m
} from "./target-C5AT0s_s.js";
import {
    t as h
} from "./trash-2-CuubWxA9.js";
import {
    t as g
} from "./trophy-BO1ZxXRs.js";
import {
    t as _
} from "./button-D_zBAAAP.js";
import {
    t as v
} from "./input-Dd2LDwMy.js";
import {
    n as y
} from "./StatCard-D2tzAnDU.js";
var b = e(t()),
    x = n(),
    S = [`Ganar $1.000 este mes`, l.sea4956934c06, l.sc8f2417f1b1c, l.sc6fffb2a241d];

function C({
    pct: e
}) {
    let {
        _tx: t,
        _intl: n,
        number: r,
        locale: i
    } = u(), a = 2 * Math.PI * 34;
    return (0, x.jsxs)(`div`, {
        className: `relative grid h-20 w-20 place-items-center`,
        children: [(0, x.jsxs)(`svg`, {
            viewBox: `0 0 80 80`,
            className: `absolute inset-0 -rotate-90`,
            children: [(0, x.jsx)(`circle`, {
                cx: `40`,
                cy: `40`,
                r: 34,
                fill: `none`,
                stroke: `var(--muted)`,
                strokeWidth: `7`
            }), (0, x.jsx)(`circle`, {
                cx: `40`,
                cy: `40`,
                r: 34,
                fill: `none`,
                stroke: e >= 100 ? `var(--gold)` : `var(--profit)`,
                strokeWidth: `7`,
                strokeLinecap: `round`,
                strokeDasharray: a,
                strokeDashoffset: a - e / 100 * a,
                style: {
                    transition: `stroke-dashoffset .6s`
                }
            })]
        }), (0, x.jsxs)(`span`, {
            className: `font-mono text-sm font-semibold`,
            children: [t(Math.round(e)), `%`]
        })]
    })
}

function w() {
    let {
        _tx: e,
        _intl: t,
        number: n,
        locale: w
    } = u(), T = s(), [E, D] = (0, b.useState)({
        title: ``,
        target: ``,
        current: ``,
        deadline: ``
    }), [O, k] = (0, b.useState)({}), {
        data: A = []
    } = a({
        queryKey: [`goals`],
        queryFn: async () => (await i.from(`goals`).select(`*`).order(`created_at`)).data ?? []
    }), j = () => T.invalidateQueries({
        queryKey: [`goals`]
    }), M = o({
        mutationFn: async () => {
            let {
                data: e
            } = await i.auth.getUser(), {
                error: t
            } = await i.from(`goals`).insert({
                user_id: e.user.id,
                title: E.title,
                target: Number(E.target),
                current: Number(E.current || 0),
                deadline: E.deadline || null
            });
            if (t) throw t
        },
        onSuccess: () => {
            D({
                title: ``,
                target: ``,
                current: ``,
                deadline: ``
            }), j(), r.success(e(l.s20eaa401583d))
        },
        onError: t => r.error(e(t.message))
    }), N = o({
        mutationFn: async ({
            id: e,
            current: t
        }) => {
            let {
                error: n
            } = await i.from(`goals`).update({
                current: t
            }).eq(`id`, e);
            if (n) throw n
        },
        onSuccess: (e, {
            id: t
        }) => {
            k(e => {
                let n = {
                    ...e
                };
                return delete n[t], n
            }), j()
        },
        onError: t => r.error(e(t.message))
    }), P = o({
        mutationFn: async e => {
            await i.from(`goals`).delete().eq(`id`, e)
        },
        onSuccess: j
    }), F = A.map(e => Math.min(100, Number(e.current) / Math.max(1, Number(e.target)) * 100)), I = F.filter(e => e >= 100).length, L = F.length ? F.reduce((e, t) => e + t, 0) / F.length : 0;
    return (0, x.jsxs)(x.Fragment, {
        children: [(0, x.jsx)(y, {
            title: e(l.s90c121a56fc9),
            subtitle: e(l.s5fb112e4e995)
        }), (0, x.jsx)(`div`, {
            className: `mb-6 grid gap-3 grid-cols-3`,
            children: e([{
                icon: m,
                label: l.s5203471a090d,
                val: A.length - I,
                cls: l.s20aaf08a7ed1
            }, {
                icon: g,
                label: l.s7cce8c8f409b,
                val: I,
                cls: l.sb76f5523766c
            }, {
                icon: f,
                label: l.s9f88c689a936,
                val: `${Math.round(L)}%`,
                cls: l.s892b23b63b0f
            }].map(t => (0, x.jsxs)(`div`, {
                className: `rounded-2xl border bg-card p-4 shadow-card sm:p-5`,
                children: [(0, x.jsx)(t.icon, {
                    className: `h-5 w-5 ${t.cls}`
                }), (0, x.jsx)(`p`, {
                    className: `mt-2 font-mono text-2xl font-semibold`,
                    children: e(t.val)
                }), (0, x.jsx)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: e(t.label)
                })]
            }, t.label)))
        }), (0, x.jsxs)(`form`, {
            onSubmit: e => {
                e.preventDefault(), M.mutate()
            },
            className: `mb-6 rounded-2xl border bg-card p-5 shadow-card`,
            children: [(0, x.jsx)(`p`, {
                className: `mb-3 font-semibold`,
                children: e(l.s41dd79948dcf)
            }), (0, x.jsxs)(`div`, {
                className: `grid gap-3 md:grid-cols-5`,
                children: [(0, x.jsx)(v, {
                    placeholder: e(l.s87e8751a588f),
                    value: E.title,
                    onChange: e => D({
                        ...E,
                        title: e.target.value
                    }),
                    required: !0,
                    className: `md:col-span-2`
                }), (0, x.jsx)(v, {
                    type: `number`,
                    placeholder: e(l.s8d546a6dea9f),
                    value: E.target,
                    onChange: e => D({
                        ...E,
                        target: e.target.value
                    }),
                    required: !0
                }), (0, x.jsx)(v, {
                    type: `number`,
                    placeholder: e(l.s7bb2ee60f7c8),
                    value: E.current,
                    onChange: e => D({
                        ...E,
                        current: e.target.value
                    })
                }), (0, x.jsx)(v, {
                    type: `date`,
                    value: E.deadline,
                    onChange: e => D({
                        ...E,
                        deadline: e.target.value
                    })
                })]
            }), (0, x.jsxs)(`div`, {
                className: `mt-3 flex flex-wrap items-center gap-2`,
                children: [e(S.map(t => (0, x.jsx)(`button`, {
                    type: `button`,
                    onClick: () => D({
                        ...E,
                        title: t
                    }),
                    className: `rounded-full border px-3 py-1 text-xs text-muted-foreground hover:border-primary hover:text-foreground`,
                    children: e(t)
                }, t))), (0, x.jsxs)(_, {
                    type: `submit`,
                    className: `ml-auto bg-brand`,
                    disabled: M.isPending,
                    children: [(0, x.jsx)(p, {
                        className: `mr-1 h-4 w-4`
                    }), e(l.s41261d093150)]
                })]
            })]
        }), e(A.length === 0 && (0, x.jsx)(`p`, {
            className: `rounded-2xl border border-dashed p-10 text-center text-muted-foreground`,
            children: e(l.s9baf5ee201bb)
        })), (0, x.jsx)(`div`, {
            className: `grid gap-4 md:grid-cols-2 xl:grid-cols-3`,
            children: e(A.map((n, r) => {
                let i = F[r] ?? 0,
                    a = n.deadline ? Math.ceil((new Date(n.deadline).getTime() - Date.now()) / 864e5) : null;
                return (0, x.jsxs)(`div`, {
                    className: `rounded-2xl border p-5 shadow-card ${i>=100?`border-gold/40 bg-gold/5`:`bg-card`}`,
                    children: [(0, x.jsxs)(`div`, {
                        className: `flex items-start gap-4`,
                        children: [(0, x.jsx)(C, {
                            pct: i
                        }), (0, x.jsxs)(`div`, {
                            className: `min-w-0 flex-1`,
                            children: [(0, x.jsxs)(`div`, {
                                className: `flex justify-between gap-2`,
                                children: [(0, x.jsx)(`p`, {
                                    className: `font-semibold leading-tight`,
                                    children: n.title
                                }), (0, x.jsx)(`button`, {
                                    onClick: () => P.mutate(n.id),
                                    "aria-label": e(l.s54e140f9f073),
                                    children: (0, x.jsx)(h, {
                                        className: `h-4 w-4 text-muted-foreground hover:text-loss`
                                    })
                                })]
                            }), (0, x.jsxs)(`p`, {
                                className: `mt-1 font-mono text-sm text-muted-foreground`,
                                children: [e(Number(n.current).toLocaleString(t)), ` / `, e(Number(n.target).toLocaleString(t))]
                            }), e(i >= 100 ? (0, x.jsxs)(`p`, {
                                className: `mt-2 inline-flex items-center gap-1 text-xs font-medium text-gold`,
                                children: [(0, x.jsx)(g, {
                                    className: `h-3 w-3`
                                }), e(l.sb4b6632e7584)]
                            }) : a !== null && (0, x.jsxs)(`p`, {
                                className: `mt-2 inline-flex items-center gap-1 text-xs ${a<0?`text-loss`:`text-muted-foreground`}`,
                                children: [(0, x.jsx)(d, {
                                    className: `h-3 w-3`
                                }), e(a < 0 ? l.sa3678923a1c9 : c(l.saef4546910d6, {
                                    v0: a
                                }))]
                            }))]
                        })]
                    }), (0, x.jsxs)(`div`, {
                        className: `mt-4 flex gap-2`,
                        children: [(0, x.jsx)(v, {
                            type: `number`,
                            placeholder: e(l.seb9df79d5e9a),
                            className: `h-9`,
                            value: O[n.id] ?? ``,
                            onChange: e => k({
                                ...O,
                                [n.id]: e.target.value
                            })
                        }), (0, x.jsx)(_, {
                            size: `sm`,
                            variant: `outline`,
                            disabled: !O[n.id],
                            onClick: () => N.mutate({
                                id: n.id,
                                current: Number(O[n.id])
                            }),
                            children: e(l.sa0b626d6e9f0)
                        })]
                    })]
                }, n.id)
            }))
        })]
    })
}
export {
    w as component
};