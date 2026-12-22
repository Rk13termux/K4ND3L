import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    a as t,
    n
} from "./locale-C6Q0WA3I.js";
import {
    i as r
} from "./i18n-2qSmU8WZ.js";
import {
    t as i
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as a
} from "./utils-B6KiDbIe.js";
var o = i(`languages`, [
        [`path`, {
            d: `m5 8 6 6`,
            key: `1wu5hv`
        }],
        [`path`, {
            d: `m4 14 6-6 2-3`,
            key: `1k1g8d`
        }],
        [`path`, {
            d: `M2 5h12`,
            key: `or177f`
        }],
        [`path`, {
            d: `M7 2h1`,
            key: `1t2jsx`
        }],
        [`path`, {
            d: `m22 22-5-10-5 10`,
            key: `don7ne`
        }],
        [`path`, {
            d: `M14 18h6`,
            key: `1m8k6r`
        }]
    ]),
    s = e();

function c({
    className: e,
    compact: i = !1
}) {
    let {
        locale: c,
        setLocale: l,
        t: u
    } = r();
    return (0, s.jsxs)(`div`, {
        role: `group`,
        "aria-label": u.language.label,
        className: a(`inline-flex shrink-0 items-center gap-0.5 rounded-full border border-white/15 p-0.5 text-xs`, e),
        children: [!i && (0, s.jsx)(o, {
            className: `mx-1 h-3.5 w-3.5 opacity-70`,
            "aria-hidden": `true`
        }), n.map(e => (0, s.jsx)(`button`, {
            type: `button`,
            lang: e,
            "aria-pressed": c === e,
            title: u.language.names[e],
            "aria-label": u.language.names[e],
            onClick: () => l(e),
            className: a(`min-h-8 min-w-8 rounded-full px-2 font-mono font-semibold transition-colors`, c === e ? `bg-primary text-primary-foreground` : `text-[oklch(0.78_0.008_260)] hover:text-[oklch(0.97_0_0)]`),
            children: t[e]
        }, e))]
    })
}
export {
    c as t
};