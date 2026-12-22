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
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as i
} from "./activity-128hMUg5.js";
import {
    t as a
} from "./send-ISLLsZFH.js";
import {
    t as o
} from "./user-plus-CNNogsQi.js";
import {
    t as s
} from "./users-bMEexXBR.js";
var c = r(`facebook`, [
        [`path`, {
            d: `M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z`,
            key: `1jg4f8`
        }]
    ]),
    l = r(`instagram`, [
        [`rect`, {
            width: `20`,
            height: `20`,
            x: `2`,
            y: `2`,
            rx: `5`,
            ry: `5`,
            key: `2e1cvw`
        }],
        [`path`, {
            d: `M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z`,
            key: `9exkf1`
        }],
        [`line`, {
            x1: `17.5`,
            x2: `17.51`,
            y1: `6.5`,
            y2: `6.5`,
            key: `r4j83e`
        }]
    ]),
    u = r(`music-2`, [
        [`circle`, {
            cx: `8`,
            cy: `18`,
            r: `4`,
            key: `1fc0mg`
        }],
        [`path`, {
            d: `M12 18V2l7 4`,
            key: `g04rme`
        }]
    ]),
    d = r(`youtube`, [
        [`path`, {
            d: `M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17`,
            key: `1q2vi4`
        }],
        [`path`, {
            d: `m10 15 5-3-5-3z`,
            key: `1jp15x`
        }]
    ]),
    f = e(),
    p = {
        telegram: {
            name: `Telegram`,
            icon: a
        },
        youtube: {
            name: `YouTube`,
            icon: d
        },
        instagram: {
            name: `Instagram`,
            icon: l
        },
        facebook: {
            name: `Facebook`,
            icon: c
        },
        tiktok: {
            name: `TikTok`,
            icon: u
        }
    },
    m = {
        followers: `Seguidores`,
        newToday: `Nuevos hoy`,
        interactions: `Interacciones`,
        views: `Vistas`,
        latest: t.sa4e8339aa970,
        days7: `7 días`,
        noData: t.se743e9d7cf08
    },
    h = (e, t) => e === null ? `—` : new Intl.NumberFormat(t, {
        notation: e >= 1e4 ? `compact` : `standard`,
        maximumFractionDigits: 1
    }).format(e);

function g({
    series: e,
    label: t
}) {
    let {
        _tx: r,
        _intl: i,
        number: a,
        locale: o
    } = n(), s = e.map(e => e.followers).filter(e => e !== null), c = Math.min(...s), l = Math.max(...s) - c || 1, u = e.map((e, t) => e.followers === null ? null : [4 + t * 32, 30 - (e.followers - c) / l * 24]), d = [], p = ``;
    return u.forEach(e => {
        e ? p += `${p?`L`:`M`}${e[0]} ${e[1].toFixed(1)}` : (p && d.push(p), p = ``)
    }), p && d.push(p), (0, f.jsxs)(`svg`, {
        viewBox: `0 0 200 34`,
        className: `h-8 w-full`,
        role: `img`,
        "aria-label": r(t),
        children: [r(d.map(e => (0, f.jsx)(`path`, {
            d: e,
            fill: `none`,
            className: `stroke-primary`,
            strokeWidth: `2`,
            strokeLinecap: `round`,
            strokeLinejoin: `round`
        }, e))), r(u.map((e, t) => e && (0, f.jsx)(`circle`, {
            cx: e[0],
            cy: e[1],
            r: `2`,
            className: `fill-primary`
        }, t)))]
    })
}

function _({
    card: e,
    labels: t = m,
    locale: r = `es`,
    badge: i,
    footer: a,
    compact: o = !1,
    className: s = ``
}) {
    let {
        _tx: c,
        _intl: l,
        number: u,
        locale: d
    } = n(), _ = p[e.red], v = e.red === `youtube` || e.views !== null ? {
        l: t.views,
        v: e.views
    } : {
        l: t.interactions,
        v: e.interactions
    };
    return (0, f.jsxs)(`article`, {
        className: `flex min-w-0 flex-col rounded-xl border border-border bg-card p-3 ${s}`,
        "data-network": e.red,
        children: [(0, f.jsxs)(`header`, {
            className: `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2`,
            children: [(0, f.jsxs)(`span`, {
                className: `flex min-w-0 items-center gap-2 text-sm font-semibold`,
                children: [(0, f.jsx)(_.icon, {
                    className: `h-4 w-4 shrink-0 text-primary`
                }), (0, f.jsx)(`span`, {
                    className: `truncate`,
                    children: e.title || c(_.name)
                })]
            }), c(i)]
        }), (0, f.jsxs)(`div`, {
            className: `mt-2 grid grid-cols-3 gap-2`,
            children: [(0, f.jsxs)(`div`, {
                className: `min-w-0`,
                children: [(0, f.jsx)(`p`, {
                    className: `text-[10px] text-muted-foreground`,
                    children: c(t.followers)
                }), (0, f.jsx)(`p`, {
                    className: `truncate font-mono text-lg font-semibold`,
                    children: c(h(e.followers, r))
                })]
            }), (0, f.jsxs)(`div`, {
                className: `min-w-0`,
                children: [(0, f.jsx)(`p`, {
                    className: `text-[10px] text-muted-foreground`,
                    children: c(t.newToday)
                }), (0, f.jsx)(`p`, {
                    className: `truncate font-mono text-lg font-semibold ${e.newToday&&e.newToday>0?`text-success`:``}`,
                    children: c(e.newToday === null ? `—` : `${e.newToday>0?`+`:``}${h(e.newToday,r)}`)
                })]
            }), (0, f.jsxs)(`div`, {
                className: `min-w-0`,
                children: [(0, f.jsx)(`p`, {
                    className: `truncate text-[10px] text-muted-foreground`,
                    children: c(v.l)
                }), (0, f.jsx)(`p`, {
                    className: `truncate font-mono text-lg font-semibold`,
                    children: c(h(v.v, r))
                })]
            })]
        }), (0, f.jsxs)(`div`, {
            className: `mt-1`,
            children: [(0, f.jsx)(`p`, {
                className: `text-[10px] text-muted-foreground`,
                children: c(t.days7)
            }), c(e.series.some(e => e.followers !== null) ? (0, f.jsx)(g, {
                series: e.series,
                label: c(`${_.name}: ${t.followers} ${t.days7}`)
            }) : (0, f.jsx)(`p`, {
                className: `text-xs text-muted-foreground`,
                children: c(t.noData)
            }))]
        }), c(!o && e.posts.length > 0 && (0, f.jsxs)(`div`, {
            className: `mt-2 border-t border-border pt-2`,
            children: [(0, f.jsx)(`p`, {
                className: `text-[10px] text-muted-foreground`,
                children: c(t.latest)
            }), (0, f.jsx)(`ul`, {
                className: `mt-1 space-y-1`,
                children: c(e.posts.slice(0, 5).map((e, t) => (0, f.jsxs)(`li`, {
                    className: `grid grid-cols-[minmax(0,1fr)_auto] gap-2 text-xs`,
                    children: [c(e.url ? (0, f.jsx)(`a`, {
                        href: e.url,
                        target: `_blank`,
                        rel: `noreferrer`,
                        className: `truncate hover:text-primary`,
                        children: e.title
                    }) : (0, f.jsx)(`span`, {
                        className: `truncate`,
                        children: e.title
                    })), (0, f.jsx)(`span`, {
                        className: `font-mono text-muted-foreground`,
                        children: c(h(e.views, r))
                    })]
                }, `${e.title}-${t}`)))
            })]
        })), c(a)]
    })
}

function v({
    students: e,
    leads: t,
    activeToday: r,
    labels: a
}) {
    let {
        _tx: c,
        _intl: l,
        number: u,
        locale: d
    } = n(), p = [{
        icon: s,
        v: e,
        l: a.students
    }, {
        icon: o,
        v: t,
        l: a.leads
    }, {
        icon: i,
        v: r,
        l: a.activeToday
    }];
    return (0, f.jsxs)(`article`, {
        className: `rounded-xl border border-primary/40 bg-card p-3`,
        "data-network": `platform`,
        children: [(0, f.jsx)(`p`, {
            className: `text-sm font-semibold`,
            children: a.title
        }), (0, f.jsx)(`div`, {
            className: `mt-2 grid grid-cols-3 gap-2`,
            children: c(p.map(e => (0, f.jsxs)(`div`, {
                className: `min-w-0`,
                children: [(0, f.jsx)(e.icon, {
                    className: `h-4 w-4 text-primary`
                }), (0, f.jsx)(`p`, {
                    className: `font-mono text-lg font-semibold`,
                    children: c(e.v)
                }), (0, f.jsx)(`p`, {
                    className: `truncate text-[10px] text-muted-foreground`,
                    children: c(e.l)
                })]
            }, e.l)))
        })]
    })
}
export {
    _ as n, u as r, v as t
};