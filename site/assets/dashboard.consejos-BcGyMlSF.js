import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    r as t
} from "./dist-u0zabGr-.js";
import {
    t as n
} from "./useQuery-DZX1ORc6.js";
import {
    m as r
} from "./locale-C6Q0WA3I.js";
import {
    a as i
} from "./i18n-2qSmU8WZ.js";
import {
    t as a
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as o
} from "./lightbulb-OzfAgcsF.js";
import {
    n as s
} from "./StatCard-D2tzAnDU.js";
var c = a(`brain-circuit`, [
        [`path`, {
            d: `M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z`,
            key: `l5xja`
        }],
        [`path`, {
            d: `M9 13a4.5 4.5 0 0 0 3-4`,
            key: `10igwf`
        }],
        [`path`, {
            d: `M6.003 5.125A3 3 0 0 0 6.401 6.5`,
            key: `105sqy`
        }],
        [`path`, {
            d: `M3.477 10.896a4 4 0 0 1 .585-.396`,
            key: `ql3yin`
        }],
        [`path`, {
            d: `M6 18a4 4 0 0 1-1.967-.516`,
            key: `2e4loj`
        }],
        [`path`, {
            d: `M12 13h4`,
            key: `1ku699`
        }],
        [`path`, {
            d: `M12 18h6a2 2 0 0 1 2 2v1`,
            key: `105ag5`
        }],
        [`path`, {
            d: `M12 8h8`,
            key: `1lhi5i`
        }],
        [`path`, {
            d: `M16 8V5a2 2 0 0 1 2-2`,
            key: `u6izg6`
        }],
        [`circle`, {
            cx: `16`,
            cy: `13`,
            r: `.5`,
            key: `ry7gng`
        }],
        [`circle`, {
            cx: `18`,
            cy: `3`,
            r: `.5`,
            key: `1aiba7`
        }],
        [`circle`, {
            cx: `20`,
            cy: `21`,
            r: `.5`,
            key: `yhc1fs`
        }],
        [`circle`, {
            cx: `20`,
            cy: `8`,
            r: `.5`,
            key: `1e43v0`
        }]
    ]),
    l = e();

function u() {
    let {
        _tx: e,
        _intl: a,
        number: u,
        locale: d
    } = i(), {
        data: f
    } = n({
        queryKey: [`tips`],
        queryFn: async () => (await t.from(`tips`).select(`*`).order(`created_at`, {
            ascending: !1
        })).data ?? []
    }), p = f?.[new Date().getDate() % Math.max(1, f.length)];
    return (0, l.jsxs)(l.Fragment, {
        children: [(0, l.jsx)(s, {
            title: e(r.s272204816d13),
            subtitle: e(r.s54e47ccb0928)
        }), e(p && (0, l.jsxs)(`div`, {
            className: `relative mb-6 overflow-hidden rounded-2xl border bg-card p-8`,
            children: [(0, l.jsx)(`div`, {
                className: `absolute inset-0 bg-hero`
            }), (0, l.jsxs)(`div`, {
                className: `relative`,
                children: [(0, l.jsxs)(`span`, {
                    className: `font-mono text-xs uppercase tracking-widest text-primary`,
                    children: [e(r.sda4fe8bf91b0), ` `, e(p.category)]
                }), (0, l.jsxs)(`p`, {
                    className: `mt-3 text-2xl font-semibold leading-snug`,
                    children: [`“`, p.content, `”`]
                })]
            })]
        })), (0, l.jsxs)(`div`, {
            className: `mb-6 rounded-xl border border-dashed p-6`,
            children: [(0, l.jsxs)(`div`, {
                className: `flex items-center gap-3`,
                children: [(0, l.jsx)(c, {
                    className: `h-5 w-5 text-primary`
                }), (0, l.jsx)(`p`, {
                    className: `font-semibold`,
                    children: e(r.s9a07ff278bf4)
                })]
            }), (0, l.jsx)(`p`, {
                className: `mt-1 text-sm text-muted-foreground`,
                children: e(r.s78e165de7b98)
            })]
        }), (0, l.jsx)(`div`, {
            className: `grid gap-3 md:grid-cols-2`,
            children: e(f?.map(t => (0, l.jsxs)(`div`, {
                className: `flex gap-3 rounded-xl border bg-card shadow-card p-5`,
                children: [(0, l.jsx)(o, {
                    className: `h-5 w-5 shrink-0 text-gold`
                }), (0, l.jsxs)(`div`, {
                    children: [(0, l.jsx)(`p`, {
                        children: e(t.content)
                    }), (0, l.jsx)(`p`, {
                        className: `mt-1 text-xs text-muted-foreground`,
                        children: e(t.category)
                    })]
                })]
            }, t.id)))
        })]
    })
}
export {
    u as component
};