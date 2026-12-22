import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    n as r,
    t as i
} from "./link-7VJ9-hJf.js";
import {
    t as a
} from "./useSuspenseQuery-Cs3W9ZtD.js";
import {
    m as o
} from "./locale-C6Q0WA3I.js";
import {
    a as s
} from "./i18n-2qSmU8WZ.js";
import {
    t as c
} from "./activity-128hMUg5.js";
import {
    t as l
} from "./arrow-up-right-Cew82Fai.js";
import {
    t as u
} from "./AppCard-TNUGV7Wh.js";
import {
    r as d
} from "./OwnerAcademyContext-f1Tcm-OK.js";
import {
    t as f
} from "./check-DUzLft2-.js";
import {
    t as p
} from "./circle-BuF_g_mK.js";
import {
    t as m
} from "./CommunityCoach-630AVQCT.js";
import {
    t as h
} from "./copy-lYOH-T7J.js";
import {
    t as g
} from "./credit-card-DxsaiKFE.js";
import {
    t as _
} from "./globe-CNu2bGQX.js";
import {
    t as v
} from "./plus-BNl_c3MO.js";
import {
    t as y
} from "./radio-D81zWVUc.js";
import {
    t as b
} from "./send-ISLLsZFH.js";
import {
    t as x
} from "./user-plus-CNNogsQi.js";
import {
    t as S
} from "./NewWelcomes-EfyGJbVd.js";
import {
    t as C
} from "./users-bMEexXBR.js";
import {
    t as w
} from "./video-CPQQkrM8.js";
import {
    t as T
} from "./button-D_zBAAAP.js";
import {
    n as E
} from "./academy-brand-DkAfnkpg.js";
import {
    n as D
} from "./academy-command-CIWu3_JX.js";
import {
    t as O
} from "./use-academy-overview-ooaDSXgJ.js";
import {
    t as k
} from "./use-entitlement-5Ezer2vJ.js";
import {
    t as A
} from "./model-CcT6i-YR.js";
import {
    t as j
} from "./MonthHome-BkS905Nh.js";
import {
    t as M
} from "./ReplayHistory-WNvaFYuk.js";
import {
    n as N,
    r as P,
    t as F
} from "./sheet-Cb9j_ZA7.js";
import {
    t as I
} from "./progress-IzhVFbn7.js";
import {
    t as L
} from "./use-academy-link-DH_T4yn9.js";
var R = e(t(), 1),
    z = n(),
    B = [{
        key: `brand`,
        label: o.s809023c93a31,
        link: r({
            to: `/dashboard/mi-academia/pagina`,
            search: {
                seccion: `marca`
            }
        })
    }, {
        key: `landing`,
        label: o.sd900b2619f0e,
        link: r({
            to: `/dashboard/mi-academia/pagina`,
            search: {
                seccion: `landing`
            }
        })
    }, {
        key: `invitation`,
        label: o.s2f6dd1e30eb9,
        link: r({
            to: `/dashboard/mi-academia/comunidad`,
            search: {
                vista: o.s6d44fe7c23c1
            }
        })
    }, {
        key: `content`,
        label: o.sa1f372ce711a,
        link: r({
            to: `/dashboard/mi-academia/contenido`,
            search: {
                vista: `videos`
            }
        })
    }, {
        key: `telegram`,
        label: o.s20537a966dd9,
        link: r({
            to: `/dashboard/estrategias`
        })
    }, {
        key: `signal`,
        label: o.sa6134cbbc608,
        link: r({
            to: `/dashboard/mi-academia/senales`
        })
    }, {
        key: `broker`,
        label: o.s13ec6eb888e8,
        link: r({
            to: `/dashboard/mi-academia/pagina`,
            search: {
                seccion: `marca`
            }
        })
    }, {
        key: `ai`,
        label: o.s475f5a18c4d3,
        link: r({
            to: `/dashboard/mi-academia/ia`
        })
    }];

function V({
    academy: e
}) {
    let {
        _tx: t,
        _intl: n,
        number: r,
        locale: u
    } = s(), {
        data: d
    } = a(O(e.id)), b = D(d.checks, `plan_pago`), [S, k] = (0, R.useState)(!1), j = L(e.id), V = E(e.slug), W = (0, z.jsxs)(z.Fragment, {
        children: [(0, z.jsx)(T, {
            asChild: !0,
            children: (0, z.jsxs)(i, {
                to: `/dashboard/mi-academia/senales`,
                children: [(0, z.jsx)(v, {}), t(o.sbbe985ba18c4)]
            })
        }), (0, z.jsx)(T, {
            asChild: !0,
            variant: `outline`,
            children: (0, z.jsxs)(i, {
                to: `/dashboard/mi-academia/contenido`,
                search: {
                    vista: `videos`
                },
                children: [(0, z.jsx)(w, {}), t(o.s0294bbaee693)]
            })
        }), (0, z.jsxs)(T, {
            variant: `outline`,
            disabled: j.isPending,
            onClick: () => j.mutate(V),
            children: [(0, z.jsx)(h, {}), t(o.s04658eb515ce)]
        }), (0, z.jsx)(T, {
            asChild: !0,
            variant: `outline`,
            children: (0, z.jsxs)(`a`, {
                href: V,
                target: `_blank`,
                rel: `noreferrer`,
                children: [(0, z.jsx)(_, {}), t(o.sdd8a9fd59c2c)]
            })
        })]
    });
    return (0, z.jsxs)(`div`, {
        className: `space-y-8`,
        children: [(0, z.jsxs)(`header`, {
            className: `flex flex-wrap items-start justify-between gap-5`,
            children: [(0, z.jsxs)(`div`, {
                className: `min-w-0`,
                children: [(0, z.jsx)(`p`, {
                    className: `mb-2 text-xs font-semibold uppercase tracking-widest text-primary`,
                    children: t(o.sbd22310231e3)
                }), (0, z.jsx)(`h1`, {
                    className: `break-words text-2xl font-bold sm:text-3xl`,
                    children: t(e.name)
                }), (0, z.jsx)(`p`, {
                    className: `mt-2 text-sm text-muted-foreground`,
                    children: t(o.s7f40fce71093)
                })]
            }), (0, z.jsx)(`div`, {
                className: `hidden flex-wrap justify-end gap-2 lg:flex`,
                children: t(W)
            }), (0, z.jsx)(T, {
                className: `shrink-0 lg:hidden`,
                size: `icon`,
                "aria-label": t(o.s67ca7024fde1),
                onClick: () => k(!0),
                children: (0, z.jsx)(v, {})
            })]
        }), (0, z.jsxs)(`div`, {
            className: `grid grid-cols-2 gap-3 lg:grid-cols-4`,
            children: [(0, z.jsx)(H, {
                label: t(o.s3d75e629d3fc),
                value: String(d.students),
                hint: `+${d.newStudents} nuevos esta semana`,
                icon: C,
                help: d.students ? o.s6824545ebe35 : o.s64f87fcef687
            }), (0, z.jsx)(H, {
                label: t(o.s1e07ed7cfad7),
                value: String(d.newLeads),
                hint: `Personas interesadas`,
                icon: x,
                help: d.newLeads ? o.s492da86e0060 : o.sc5144ec44ea4
            }), (0, z.jsx)(H, {
                label: t(o.s973556e8d0d4),
                value: String(d.openSignals),
                hint: `Activas y TP1 alcanzado`,
                icon: y,
                help: d.openSignals ? o.sd410574570e7 : o.s9e5caa03eab8
            }), (0, z.jsxs)(`div`, {
                className: `flex min-w-0 flex-col rounded-lg border bg-card p-4 sm:p-5`,
                children: [(0, z.jsxs)(`div`, {
                    className: `flex items-start justify-between gap-2`,
                    children: [(0, z.jsx)(`p`, {
                        className: `text-xs text-muted-foreground`,
                        children: t(o.sc101ee85a3df)
                    }), (0, z.jsx)(g, {
                        className: `h-4 w-4 shrink-0 text-primary`
                    })]
                }), (0, z.jsxs)(`p`, {
                    className: `mt-4 break-words text-lg font-semibold leading-snug`,
                    children: [A(u).landing.price.amount, ` `, A(u).landing.price.unit]
                }), (0, z.jsx)(T, {
                    asChild: !0,
                    variant: `link`,
                    className: `mt-auto justify-start px-0 pt-3 text-xs`,
                    children: (0, z.jsxs)(i, {
                        to: `/dashboard/mi-academia/comunidad`,
                        children: [t(o.sfbb7b81f955b), (0, z.jsx)(l, {})]
                    })
                })]
            })]
        }), t(b.percent < 100 && (0, z.jsxs)(`section`, {
            "aria-labelledby": `launch-title`,
            className: `border-y py-6`,
            children: [(0, z.jsxs)(`div`, {
                className: `mb-4 flex items-center justify-between gap-3`,
                children: [(0, z.jsx)(`h2`, {
                    id: `launch-title`,
                    className: `text-lg font-semibold`,
                    children: t(o.s6b78f4e664c7)
                }), (0, z.jsxs)(`span`, {
                    className: `shrink-0 font-mono text-sm text-primary`,
                    children: [t(b.completed - 1), `/7`]
                })]
            }), (0, z.jsx)(I, {
                value: b.percent,
                "aria-label": t(o.s01ca7ee9c031),
                className: `mb-5`
            }), (0, z.jsx)(`ul`, {
                className: `grid gap-x-8 lg:grid-cols-2`,
                children: t(B.filter(e => e.key !== `broker`).map(e => {
                    let n = !!d.checks[e.key] || !1;
                    return (0, z.jsxs)(`li`, {
                        className: `flex min-h-14 items-center gap-3 border-b border-border/60 py-2`,
                        children: [t(n ? (0, z.jsx)(f, {
                            className: `h-4 w-4 shrink-0 text-primary`
                        }) : (0, z.jsx)(p, {
                            className: `h-4 w-4 shrink-0 text-muted-foreground`
                        })), (0, z.jsxs)(`span`, {
                            className: `min-w-0 flex-1 text-sm ${n?`text-muted-foreground`:`text-foreground`}`,
                            children: [t(e.label), t(!1)]
                        }), t(n ? (0, z.jsx)(`span`, {
                            className: `text-xs text-muted-foreground`,
                            children: t(o.s91acde292c91)
                        }) : (0, z.jsx)(T, {
                            asChild: !0,
                            size: `sm`,
                            variant: `ghost`,
                            children: (0, z.jsxs)(i, {
                                ...e.link,
                                children: [t(o.s3d2c6c97cc95), (0, z.jsx)(l, {})]
                            })
                        }))]
                    }, e.key)
                }))
            })]
        })), (0, z.jsx)(m, {
            academyId: e.id
        }), (0, z.jsxs)(`section`, {
            "aria-labelledby": `today-title`,
            children: [(0, z.jsxs)(`div`, {
                className: `mb-5 flex items-center gap-2`,
                children: [(0, z.jsx)(c, {
                    className: `h-5 w-5 text-primary`
                }), (0, z.jsx)(`h2`, {
                    id: `today-title`,
                    className: `text-xl font-semibold`,
                    children: t(o.s565e9824d995)
                })]
            }), (0, z.jsxs)(`div`, {
                className: `min-w-0`,
                children: [(0, z.jsx)(`h3`, {
                    className: `mb-4 text-base font-semibold`,
                    children: t(o.sc2476fc237c8)
                }), t(d.activity.length ? (0, z.jsx)(`ul`, {
                    className: `divide-y border-t`,
                    children: t(d.activity.map(e => (0, z.jsx)(`li`, {
                        children: (0, z.jsx)(U, {
                            event: e
                        })
                    }, e.id)))
                }) : (0, z.jsx)(`p`, {
                    className: `border-t py-6 text-sm text-muted-foreground`,
                    children: t(o.s6e3be9d2deeb)
                }))]
            })]
        }), (0, z.jsx)(M, {
            academyId: e.id
        }), (0, z.jsx)(F, {
            open: S,
            onOpenChange: k,
            children: (0, z.jsxs)(N, {
                side: `bottom`,
                className: `rounded-t-lg`,
                children: [(0, z.jsx)(P, {
                    children: t(o.s67ca7024fde1)
                }), (0, z.jsx)(`div`, {
                    className: `mt-5 grid grid-cols-2 gap-3 pb-6`,
                    onClick: () => k(!1),
                    children: t(W)
                })]
            })
        })]
    })
}

function H({
    label: e,
    value: t,
    hint: n,
    help: r,
    icon: i
}) {
    let {
        _tx: a,
        _intl: o,
        number: c,
        locale: l
    } = s();
    return (0, z.jsxs)(`div`, {
        className: `min-w-0 rounded-lg border bg-card p-4 sm:p-5`,
        children: [(0, z.jsxs)(`div`, {
            className: `flex items-start justify-between gap-2`,
            children: [(0, z.jsx)(`p`, {
                className: `text-xs text-muted-foreground`,
                children: a(e)
            }), (0, z.jsx)(i, {
                className: `h-4 w-4 shrink-0 text-primary`
            })]
        }), (0, z.jsx)(`p`, {
            className: `mt-3 font-mono text-3xl font-semibold`,
            children: a(t)
        }), (0, z.jsx)(`p`, {
            className: `mt-2 text-xs font-medium text-primary`,
            children: a(n)
        }), (0, z.jsx)(`p`, {
            className: `mt-2 text-xs leading-relaxed text-muted-foreground`,
            children: a(r)
        })]
    })
}

function U({
    event: e
}) {
    let {
        _tx: t,
        _intl: n,
        number: a,
        locale: c
    } = s(), u = {
        student: o.sd0ae2b56ac9e,
        lead: o.sc13a845907bc,
        signal: o.sbc35b1818951,
        closed: o.sa8a941d71254,
        video: `Video subido`,
        deriv: o.se03221d92262
    } [e.kind] ?? `Actividad`, d = {
        ganada: o.s8c1c5df5dcbf,
        perdida: o.s317bf5eec2ed,
        cancelada: `Cancelada`,
        won: o.s8c1c5df5dcbf,
        lost: o.s317bf5eec2ed,
        sold: o.s0d2f454df941,
        open: o.s9ec86dc730a9
    } [e.result ?? ``], f = e.kind === `student` ? C : e.kind === `lead` ? x : e.kind === `video` ? w : b, p = e.kind === `student` || e.kind === `lead` ? r({
        to: `/dashboard/mi-academia/comunidad`,
        search: {
            vista: e.kind === `lead` ? `leads` : o.s6d44fe7c23c1
        }
    }) : e.kind === `video` ? r({
        to: `/dashboard/mi-academia/contenido`,
        search: {
            vista: `videos`
        }
    }) : r({
        to: `/dashboard/mi-academia/senales`
    });
    return (0, z.jsxs)(i, {
        ...p,
        className: `flex items-start gap-3 py-4`,
        children: [(0, z.jsx)(`span`, {
            className: `grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary/10 text-primary`,
            children: (0, z.jsx)(f, {
                className: `h-4 w-4`
            })
        }), (0, z.jsxs)(`span`, {
            className: `min-w-0 flex-1`,
            children: [(0, z.jsxs)(`span`, {
                className: `block text-xs text-muted-foreground`,
                children: [t(u), t(d ? ` · ${d}` : ``)]
            }), (0, z.jsx)(`span`, {
                className: `block break-words text-sm font-medium`,
                children: t(e.label)
            }), (0, z.jsx)(`time`, {
                className: `mt-1 block text-xs text-muted-foreground`,
                dateTime: e.at,
                children: t(new Date(e.at).toLocaleString(n, {
                    dateStyle: o.sa0f4ea7d9149,
                    timeStyle: o.sa0f4ea7d9149
                }))
            })]
        }), (0, z.jsx)(l, {
            className: `h-4 w-4 shrink-0 text-muted-foreground`
        })]
    })
}

function W() {
    let e = d(),
        t = k().plans;
    return (0, z.jsxs)(`div`, {
        className: `space-y-6`,
        children: [(0, z.jsx)(j, {}), t && (0, z.jsx)(S, {}), (0, z.jsx)(V, {
            academy: e
        }), (0, z.jsx)(u, {
            className: `mt-6`
        })]
    })
}
export {
    W as component
};