import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t
} from "./link-7VJ9-hJf.js";
import {
    m as n
} from "./locale-C6Q0WA3I.js";
import {
    a as r
} from "./i18n-2qSmU8WZ.js";
import {
    t as i
} from "./book-open-W1eiWWBU.js";
import {
    t as a
} from "./circle-check-IMNTL8B6.js";
import {
    t as o
} from "./circle-play-YPA13Ixv.js";
import {
    t as s
} from "./clock-DUr4FZmr.js";
import {
    n as c,
    r as l,
    t as u
} from "./use-courses-LiIzI9pB.js";
import {
    a as d,
    i as f,
    n as p,
    r as m,
    t as h
} from "./courses-B2D2dhEz.js";
var g = e();

function _({
    academyId: e,
    preview: _ = !1,
    emptyText: v
} = {}) {
    let {
        _tx: y,
        _intl: b,
        number: x,
        locale: S
    } = r(), {
        data: C = [],
        isLoading: w
    } = c(e), {
        data: T = []
    } = l(), E = C.map(e => _ ? u(e) : e).filter(e => e.published && e.lessonIds.length > 0);
    return w ? null : E.length ? (0, g.jsx)(`div`, {
        className: `grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3`,
        children: y(E.map(e => {
            let r = m(e.lessonIds, T);
            return (0, g.jsxs)(t, {
                to: `/dashboard/curso/$courseId`,
                params: {
                    courseId: e.id
                },
                search: _ ? {
                    vista: `estudiante`
                } : {},
                className: `group overflow-hidden rounded-2xl border bg-card shadow-card transition hover:-translate-y-0.5 hover:border-primary/50`,
                children: [(0, g.jsxs)(`div`, {
                    className: `relative aspect-video overflow-hidden bg-hero grid-lines`,
                    children: [y(e.cover_url ? (0, g.jsx)(`img`, {
                        src: e.cover_url,
                        alt: y(n.sda39a3ee5e6b),
                        className: `h-full w-full object-cover`,
                        loading: `lazy`
                    }) : (0, g.jsx)(`div`, {
                        className: `flex h-full items-center justify-center`,
                        children: (0, g.jsx)(i, {
                            className: `h-12 w-12 text-primary`
                        })
                    })), (0, g.jsx)(`span`, {
                        className: `absolute left-3 top-3 rounded-full bg-background/85 px-2 py-0.5 text-xs font-semibold`,
                        children: y(d(h, e.category))
                    }), y(r.finished && (0, g.jsxs)(`span`, {
                        className: `absolute right-3 top-3 flex items-center gap-1 rounded-full bg-success px-2 py-0.5 text-xs font-semibold text-success-foreground`,
                        children: [(0, g.jsx)(a, {
                            className: `h-3 w-3`
                        }), y(n.s64676014105c)]
                    })), (0, g.jsx)(o, {
                        className: `absolute bottom-3 right-3 h-10 w-10 text-primary opacity-90 transition group-hover:scale-110`
                    })]
                }), (0, g.jsxs)(`div`, {
                    className: `p-5`,
                    children: [(0, g.jsx)(`p`, {
                        className: `font-semibold`,
                        children: e.title
                    }), y(e.description && (0, g.jsx)(`p`, {
                        className: `mt-1 line-clamp-2 text-sm text-muted-foreground`,
                        children: e.description
                    })), (0, g.jsxs)(`p`, {
                        className: `mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground`,
                        children: [(0, g.jsx)(`span`, {
                            children: y(d(p, e.level))
                        }), (0, g.jsxs)(`span`, {
                            children: [y(e.lessonIds.length), ` `, ` `, y(n.s84da6d67f40a)]
                        }), y(e.minutes > 0 && (0, g.jsxs)(`span`, {
                            className: `flex items-center gap-1`,
                            children: [(0, g.jsx)(s, {
                                className: `h-3 w-3`
                            }), y(f(e.minutes))]
                        }))]
                    }), (0, g.jsxs)(`div`, {
                        className: `mt-3`,
                        children: [(0, g.jsxs)(`div`, {
                            className: `mb-1 flex justify-between text-xs`,
                            children: [(0, g.jsxs)(`span`, {
                                children: [y(r.completed), ` `, ` `, y(n.s600ccd1b7156), ` `, y(r.total)]
                            }), (0, g.jsxs)(`span`, {
                                className: `font-mono text-primary`,
                                children: [y(r.pct), `%`]
                            })]
                        }), (0, g.jsx)(`div`, {
                            className: `h-1.5 rounded-full bg-muted`,
                            children: (0, g.jsx)(`div`, {
                                className: `h-full rounded-full bg-primary transition-all`,
                                style: {
                                    width: `${r.pct}%`
                                }
                            })
                        })]
                    })]
                })]
            }, e.id)
        }))
    }) : (0, g.jsx)(`p`, {
        className: `rounded-2xl border border-dashed p-6 text-sm text-muted-foreground`,
        children: v ?? y(n.s71c202e86187)
    })
}
export {
    _ as t
};