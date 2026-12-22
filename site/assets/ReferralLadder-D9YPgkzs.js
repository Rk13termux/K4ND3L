import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t
} from "./link-7VJ9-hJf.js";
import {
    t as n
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as r
} from "./arrow-right-B_83Z31W.js";
import {
    t as i
} from "./check-DUzLft2-.js";
import {
    n as a
} from "./plans-DlBbzsZg.js";
import {
    t as o
} from "./bruno-atento.webp.asset-D4Eft6sD.js";
var s = n(`user-round`, [
        [`circle`, {
            cx: `12`,
            cy: `8`,
            r: `5`,
            key: `1hypcn`
        }],
        [`path`, {
            d: `M20 21a8 8 0 0 0-16 0`,
            key: `rfgkzh`
        }]
    ]),
    c = e();

function l() {
    return (0, c.jsx)(`div`, {
        className: `plan-sunrise`,
        "aria-hidden": `true`,
        children: (0, c.jsxs)(`svg`, {
            viewBox: `0 0 600 200`,
            preserveAspectRatio: `none`,
            children: [(0, c.jsx)(`path`, {
                d: `M0 190 90 155 135 165 210 110 270 130 335 60 390 95 435 75 505 120 600 95V200H0Z`,
                fill: `var(--plan-mountain)`
            }), (0, c.jsx)(`path`, {
                d: `M0 190 90 155 135 165 210 110 270 130 335 60 390 95 435 75 505 120 600 95`,
                fill: `none`,
                stroke: `var(--plan-crest)`,
                strokeWidth: `1.4`
            })]
        })
    })
}

function u({
    count: e = 0,
    link: n = !1,
    steps: l = [30, 60, 90],
    credits: u = 300
}) {
    return (0, c.jsxs)(`section`, {
        className: `referral-ladder`,
        "aria-label": `Escalera VIP`,
        children: [(0, c.jsx)(`div`, {
            className: `ladder-steps`,
            children: l.slice(0, 3).map((t, n) => (0, c.jsxs)(`div`, {
                className: e > n ? `is-earned` : ``,
                children: [(0, c.jsx)(`span`, {
                    children: e > n ? (0, c.jsx)(i, {
                        size: 18
                    }) : (0, c.jsx)(s, {
                        size: 18
                    })
                }), (0, c.jsxs)(`b`, {
                    children: [n + 1, ` `, n ? `amigos` : `amigo`]
                }), (0, c.jsxs)(`strong`, {
                    children: [t, ` días`]
                }), (0, c.jsxs)(`small`, {
                    children: [`VIP · +`, u.toLocaleString(`es-CO`), ` créditos / mes`]
                })]
            }, n))
        }), (0, c.jsxs)(`div`, {
            className: `ladder-bruno`,
            children: [(0, c.jsx)(`img`, {
                src: o.url,
                width: 72,
                height: 80,
                alt: `Bruno`,
                className: `-scale-x-100`
            }), (0, c.jsx)(`p`, {
                children: a(e, l[0] ?? 30, u)
            }), n && (0, c.jsx)(t, {
                to: `/dashboard/referidos`,
                "aria-label": `Invitar amigos`,
                children: (0, c.jsx)(r, {
                    size: 22
                })
            })]
        })]
    })
}
export {
    l as n, u as t
};