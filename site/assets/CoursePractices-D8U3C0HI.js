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
} from "./link-7VJ9-hJf.js";
import {
    t as o
} from "./useServerFn-DeGsIdPT.js";
import {
    t as s
} from "./useQuery-DZX1ORc6.js";
import {
    t as c
} from "./useMutation-CPeVjqYG.js";
import {
    n as l
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    c as ee,
    m as u
} from "./locale-C6Q0WA3I.js";
import {
    a as d
} from "./i18n-2qSmU8WZ.js";
import {
    i as f,
    n as p,
    o as m,
    s as h,
    t as g
} from "./select-DBx0do0-.js";
import {
    t as _
} from "./plus-BNl_c3MO.js";
import {
    t as v
} from "./rotate-ccw-BMQJQ-Cu.js";
import {
    t as y
} from "./button-D_zBAAAP.js";
import {
    t as b
} from "./input-Dd2LDwMy.js";
import {
    n as x,
    r as S,
    t as C
} from "./chart-symbols-BlWr28Ed.js";
import {
    a as w,
    n as T,
    o as E,
    t as D
} from "./dialog-sXLqhDea.js";
import {
    t as O
} from "./label-CV-cQwek.js";
import {
    n as k
} from "./class.functions-DlyIpWkN.js";
import {
    a as A,
    t as j
} from "./replay.functions-DKOcGGNs.js";
import {
    t as te
} from "./ReplayHistory-WNvaFYuk.js";
var M = n();

function N({
    lessonId: e,
    title: t
}) {
    let {
        _tx: n,
        _intl: r,
        number: i,
        locale: a
    } = d(), c = o(k), l = s({
        queryKey: [`class-media`, e],
        queryFn: () => c({
            data: {
                lessonId: e
            }
        }),
        refetchInterval: 27e5
    });
    return l.isError ? (0, M.jsx)(`p`, {
        role: `alert`,
        className: `p-5 text-sm text-destructive`,
        children: n(u.s51ff8be3de68)
    }) : l.data?.video ? (0, M.jsx)(`video`, {
        src: l.data.video,
        poster: l.data.thumbnail ?? void 0,
        controls: !0,
        playsInline: !0,
        className: `aspect-video w-full bg-background`,
        "aria-label": n(t)
    }) : (0, M.jsx)(`p`, {
        className: `p-5 text-sm text-muted-foreground`,
        children: n(u.s6baf6b512d02)
    })
}
var P = e(t(), 1),
    F = e => new Date(e.getTime() - e.getTimezoneOffset() * 6e4).toISOString().slice(0, 16);

function I({
    courseId: e,
    academyId: t
}) {
    let {
        _tx: n,
        _intl: k,
        number: N,
        locale: I
    } = d(), [L, R] = (0, P.useState)(!1), [z, B] = (0, P.useState)(u.sce462c1b7370), [V, H] = (0, P.useState)(`BOOM1000`), [U, W] = (0, P.useState)(`5m`), [G, K] = (0, P.useState)(``), [q, J] = (0, P.useState)(``), [Y, X] = (0, P.useState)(`none`), Z = o(j), ne = o(A), re = l(), Q = s({
        queryKey: [`course-practices`, e],
        queryFn: () => Z({
            data: {
                courseId: e
            }
        })
    }), ie = s({
        queryKey: [`practice-rules`, t],
        enabled: !!t,
        queryFn: async () => {
            if (!t) return [];
            let e = await i.from(`strategy_rules`).select(`id,strategy`).eq(`academy_id`, t).eq(`active`, !0).order(`strategy`).limit(100);
            if (e.error) throw e.error;
            return e.data
        }
    }), $ = c({
        mutationFn: () => ne({
            data: {
                courseId: e,
                title: z,
                symbol: V,
                timeframe: U,
                from: new Date(G).getTime(),
                to: new Date(q).getTime(),
                ruleId: Y === `none` ? null : Y
            }
        }),
        onSuccess: t => {
            r.success(n(ee(u.s2a80af5c5a90, {
                v0: t.count
            }))), R(!1), re.invalidateQueries({
                queryKey: [`course-practices`, e]
            })
        },
        onError: e => r.error(n(e instanceof Error ? e.message : u.s1cf4468fe43d))
    });
    return (0, M.jsxs)(`section`, {
        className: `min-w-0 border-y border-border py-5`,
        "aria-label": n(u.s16841c63a873),
        children: [(0, M.jsxs)(`div`, {
            className: `flex flex-wrap items-center justify-between gap-2`,
            children: [(0, M.jsx)(`h3`, {
                className: `font-semibold`,
                children: n(u.s3ddcabad8e9b)
            }), n(t && (0, M.jsxs)(y, {
                variant: `outline`,
                size: `sm`,
                onClick: () => {
                    K(F(new Date(Date.now() - 864e5))), J(F(new Date(Date.now() - 6e5))), R(!0)
                },
                children: [(0, M.jsx)(_, {}), n(u.sdebcb7ded9cf)]
            }))]
        }), n(Q.isPending ? (0, M.jsx)(`p`, {
            className: `mt-3 text-xs text-muted-foreground`,
            children: n(u.s59322363ea69)
        }) : Q.isError ? (0, M.jsx)(`p`, {
            className: `mt-3 text-xs text-destructive`,
            children: n(u.s60746282576f)
        }) : Q.data?.length ? (0, M.jsx)(`ul`, {
            className: `mt-3 divide-y border-t`,
            children: n(Q.data.map(e => (0, M.jsxs)(`li`, {
                className: `flex flex-wrap items-center justify-between gap-2 py-3`,
                children: [(0, M.jsxs)(`div`, {
                    className: `min-w-0`,
                    children: [(0, M.jsx)(`p`, {
                        className: `text-sm font-medium`,
                        children: e.title
                    }), (0, M.jsxs)(`p`, {
                        className: `text-xs text-muted-foreground`,
                        children: [S(e.symbol).name, ` · `, n(e.timeframe), ` · `, n(new Date(e.start_at).toLocaleDateString(k))]
                    })]
                }), (0, M.jsx)(y, {
                    asChild: !0,
                    size: `sm`,
                    variant: `outline`,
                    children: (0, M.jsxs)(a, {
                        to: `/dashboard/graficos`,
                        search: {
                            practica: e.id
                        },
                        children: [(0, M.jsx)(v, {}), n(u.sace64087bd43)]
                    })
                })]
            }, e.id)))
        }) : (0, M.jsx)(`p`, {
            className: `mt-3 text-xs text-muted-foreground`,
            children: n(u.sa842ce35948e)
        })), n(t && (0, M.jsx)(te, {
            courseId: e
        })), (0, M.jsx)(D, {
            open: L,
            onOpenChange: R,
            children: (0, M.jsxs)(T, {
                className: `max-h-[85svh] overflow-y-auto`,
                children: [(0, M.jsx)(w, {
                    children: (0, M.jsx)(E, {
                        children: n(u.s9c11352fece6)
                    })
                }), (0, M.jsxs)(`div`, {
                    className: `space-y-3`,
                    children: [(0, M.jsxs)(`div`, {
                        children: [(0, M.jsx)(O, {
                            children: n(u.sa0520dcb25f5)
                        }), (0, M.jsx)(b, {
                            value: z,
                            onChange: e => B(e.target.value)
                        })]
                    }), (0, M.jsxs)(`div`, {
                        children: [(0, M.jsx)(O, {
                            children: n(u.s3b535d1ca8be)
                        }), (0, M.jsxs)(g, {
                            value: V,
                            onValueChange: H,
                            children: [(0, M.jsx)(m, {
                                "aria-label": n(u.s7bb5754affec),
                                children: (0, M.jsx)(h, {})
                            }), (0, M.jsx)(p, {
                                children: n(C.filter(e => e.broker === `Deriv`).map(e => (0, M.jsx)(f, {
                                    value: e.id,
                                    children: e.name
                                }, e.id)))
                            })]
                        })]
                    }), (0, M.jsxs)(`div`, {
                        children: [(0, M.jsx)(O, {
                            children: n(u.s7eb60360cc00)
                        }), (0, M.jsxs)(g, {
                            value: U,
                            onValueChange: e => W(e),
                            children: [(0, M.jsx)(m, {
                                children: (0, M.jsx)(h, {})
                            }), (0, M.jsx)(p, {
                                children: n(x.map(e => (0, M.jsx)(f, {
                                    value: e.id,
                                    children: n(e.label)
                                }, e.id)))
                            })]
                        })]
                    }), (0, M.jsxs)(`div`, {
                        className: `grid gap-3 sm:grid-cols-2`,
                        children: [(0, M.jsxs)(`div`, {
                            children: [(0, M.jsx)(O, {
                                children: n(u.se462f499fcc6)
                            }), (0, M.jsx)(b, {
                                "aria-label": n(u.s47fd2705400e),
                                type: `datetime-local`,
                                value: G,
                                onChange: e => K(e.target.value)
                            })]
                        }), (0, M.jsxs)(`div`, {
                            children: [(0, M.jsx)(O, {
                                children: n(u.sfea900a4769a)
                            }), (0, M.jsx)(b, {
                                "aria-label": n(u.s0728c8fb64d2),
                                type: `datetime-local`,
                                value: q,
                                onChange: e => J(e.target.value)
                            })]
                        })]
                    }), (0, M.jsxs)(`div`, {
                        children: [(0, M.jsx)(O, {
                            children: n(u.s419f213bed23)
                        }), (0, M.jsxs)(g, {
                            value: Y,
                            onValueChange: X,
                            children: [(0, M.jsx)(m, {
                                children: (0, M.jsx)(h, {})
                            }), (0, M.jsxs)(p, {
                                children: [(0, M.jsx)(f, {
                                    value: `none`,
                                    children: n(u.s782bf81284dc)
                                }), n(ie.data?.map(e => (0, M.jsx)(f, {
                                    value: e.id,
                                    children: n(e.strategy)
                                }, e.id)))]
                            })]
                        })]
                    }), (0, M.jsx)(`p`, {
                        className: `text-xs text-muted-foreground`,
                        children: n(u.s965485ac24e3)
                    }), (0, M.jsx)(y, {
                        className: `w-full`,
                        disabled: $.isPending || !G || !q || z.trim().length < 3,
                        onClick: () => $.mutate(),
                        children: n($.isPending ? u.sbcace415070c : u.sb6a1d0c945ae)
                    })]
                })]
            })
        })]
    })
}
export {
    N as n, I as t
};