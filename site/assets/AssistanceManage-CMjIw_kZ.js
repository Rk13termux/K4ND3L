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
} from "./useRouter-BKyEUoUu.js";
import {
    t as a
} from "./useServerFn-DeGsIdPT.js";
import {
    n as o
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    i as s
} from "./i18n-2qSmU8WZ.js";
import {
    c,
    r as l,
    t as u
} from "./assist-FHrYZTfF.js";
import {
    t as d
} from "./arrow-left-C5iNi338.js";
import {
    a as f,
    i as p,
    n as m,
    r as h
} from "./AssistanceBooking-bS0N4A-t.js";
import {
    t as g
} from "./LanguageSwitcher-1muvww4T.js";
import {
    r as _,
    t as v
} from "./HomeLanding-CWuVGQ6p.js";
import {
    t as y
} from "./button-D_zBAAAP.js";
import {
    t as b
} from "./copy-mUiKIENH.js";
import {
    t as x
} from "./Logo-DgDO-61x.js";
var S = e(t(), 1),
    C = n();

function w({
    booking: e
}) {
    let {
        locale: t,
        fill: n
    } = s(), w = u(t).manage, T = i(), E = o(), D = a(l), O = a(c), [k, A] = (0, S.useState)(`view`), [j, M] = (0, S.useState)(null), [N, P] = (0, S.useState)(!1), [F, I] = (0, S.useState)(null), L = !!e && e.status === `reservada` && !e.past, R = async (e, t) => {
        P(!0), I(null);
        try {
            let n = await e();
            n.ok && (await T.invalidate(), A(`view`), M(null), E.invalidateQueries({
                queryKey: h
            })), I(n.ok ? t : w.failed)
        } catch {
            I(w.failed)
        }
        P(!1)
    };
    return (0, C.jsxs)(`div`, {
        lang: t,
        className: `partners-landing home-landing min-h-screen text-foreground`,
        children: [(0, C.jsx)(`header`, {
            className: `fixed inset-x-0 top-3 z-50 px-3`,
            children: (0, C.jsxs)(`div`, {
                className: `partner-pill-nav mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full py-2 pl-5 pr-3 text-[oklch(0.97_0_0)]`,
                children: [(0, C.jsx)(r, {
                    to: `/`,
                    className: `min-w-0 shrink-0`,
                    children: (0, C.jsx)(x, {})
                }), (0, C.jsx)(g, {
                    compact: !0
                })]
            })
        }), (0, C.jsx)(`main`, {
            children: (0, C.jsxs)(`section`, {
                className: `relative isolate overflow-hidden pb-20 pt-32 sm:pt-40`,
                children: [(0, C.jsx)(`div`, {
                    className: `partner-hero-glow absolute inset-0 -z-10`,
                    "aria-hidden": `true`
                }), (0, C.jsxs)(`div`, {
                    className: `partner-container max-w-3xl`,
                    children: [(0, C.jsxs)(r, {
                        to: `/copy`,
                        className: `inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground`,
                        children: [(0, C.jsx)(d, {
                            className: `h-4 w-4`
                        }), w.backCopy]
                    }), (0, C.jsx)(_, {
                        title: w.title,
                        accent: w.title.split(` `).slice(-1)[0] ?? ``,
                        className: `mt-6`
                    }), (0, C.jsx)(`div`, {
                        className: `home-copy-block mt-8 grid gap-5 p-6 sm:p-9`,
                        children: e ? (0, C.jsxs)(C.Fragment, {
                            children: [(0, C.jsx)(`p`, {
                                children: (0, C.jsx)(`span`, {
                                    className: `home-label`,
                                    "data-accent": e.status === `cancelada` ? `red` : `green`,
                                    children: w.status[e.status] ?? e.status
                                })
                            }), (0, C.jsx)(`p`, {
                                className: `text-2xl font-semibold leading-snug first-letter:uppercase`,
                                children: n(w.when, {
                                    when: f(e.start, t)
                                })
                            }), F && (0, C.jsx)(`p`, {
                                role: `status`,
                                className: `rounded-xl bg-white/10 p-3 text-sm`,
                                children: F
                            }), L && k === `view` && (0, C.jsxs)(C.Fragment, {
                                children: [(0, C.jsx)(m, {
                                    booking: e,
                                    manageLink: !1
                                }), (0, C.jsxs)(`div`, {
                                    className: `flex flex-wrap gap-3 border-t border-white/15 pt-5`,
                                    children: [(0, C.jsx)(y, {
                                        variant: `outline`,
                                        className: `min-h-11 rounded-full bg-transparent px-6`,
                                        onClick: () => {
                                            A(`move`), I(null)
                                        },
                                        children: w.reschedule
                                    }), (0, C.jsx)(y, {
                                        variant: `outline`,
                                        className: `min-h-11 rounded-full border-[var(--p-red)]/60 bg-transparent px-6`,
                                        onClick: () => {
                                            A(`cancel`), I(null)
                                        },
                                        children: w.cancel
                                    })]
                                })]
                            }), L && k === `cancel` && (0, C.jsxs)(`div`, {
                                role: `alertdialog`,
                                "aria-label": w.cancelConfirm,
                                className: `grid gap-3 border-t border-white/15 pt-5`,
                                children: [(0, C.jsx)(`p`, {
                                    className: `font-medium`,
                                    children: w.cancelConfirm
                                }), (0, C.jsxs)(`div`, {
                                    className: `flex flex-wrap gap-3`,
                                    children: [(0, C.jsx)(y, {
                                        disabled: N,
                                        variant: `destructive`,
                                        className: `min-h-11 rounded-full px-6`,
                                        onClick: () => R(() => D({
                                            data: {
                                                token: e.token
                                            }
                                        }), w.cancelled),
                                        children: w.cancel
                                    }), (0, C.jsx)(y, {
                                        disabled: N,
                                        variant: `outline`,
                                        className: `min-h-11 rounded-full bg-transparent px-6`,
                                        onClick: () => A(`view`),
                                        children: w.keep
                                    })]
                                })]
                            }), L && k === `move` && (0, C.jsxs)(`div`, {
                                className: `grid gap-5 border-t border-white/15 pt-5`,
                                children: [(0, C.jsx)(`h2`, {
                                    className: `text-lg font-semibold`,
                                    children: w.rescheduleTitle
                                }), (0, C.jsx)(p, {
                                    value: j,
                                    onChange: M
                                }), (0, C.jsxs)(`div`, {
                                    className: `flex flex-wrap gap-3`,
                                    children: [(0, C.jsx)(y, {
                                        disabled: N || !j,
                                        className: `home-copy-cta min-h-11 rounded-full px-6`,
                                        onClick: () => j && R(() => O({
                                            data: {
                                                token: e.token,
                                                start: j
                                            }
                                        }), w.moved),
                                        children: w.move
                                    }), (0, C.jsx)(y, {
                                        disabled: N,
                                        variant: `outline`,
                                        className: `min-h-11 rounded-full bg-transparent px-6`,
                                        onClick: () => A(`view`),
                                        children: w.keep
                                    })]
                                })]
                            }), !L && (0, C.jsx)(`div`, {
                                children: (0, C.jsx)(y, {
                                    asChild: !0,
                                    className: `home-copy-cta min-h-11 rounded-full px-6`,
                                    children: (0, C.jsx)(r, {
                                        to: `/copy`,
                                        hash: `asistencia`,
                                        children: w.bookAgain
                                    })
                                })
                            })]
                        }) : (0, C.jsx)(`p`, {
                            role: `status`,
                            className: `text-lg`,
                            children: w.notFound
                        })
                    })]
                })]
            })
        }), (0, C.jsx)(v, {
            legal: b(t).risk
        })]
    })
}
export {
    w as t
};