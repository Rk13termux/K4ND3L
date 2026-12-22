import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    n as t
} from "./dist-u0zabGr-.js";
import {
    i as n
} from "./i18n-2qSmU8WZ.js";
import {
    t as r
} from "./arrow-up-right-Cew82Fai.js";
import {
    t as i
} from "./copy-lYOH-T7J.js";
import {
    t as a
} from "./button-D_zBAAAP.js";
import {
    n as o
} from "./membership-BUsk65Wy.js";
import {
    t as s
} from "./model-CcT6i-YR.js";
var c = e();

function l({
    variant: e = `default`
}) {
    let {
        locale: l
    } = n(), u = s(l).landing.deriv, d = o.replace(`https://`, ``);
    return (0, c.jsxs)(`div`, {
        className: `min-w-0`,
        children: [(0, c.jsx)(a, {
            asChild: !0,
            variant: e,
            children: (0, c.jsxs)(`a`, {
                href: o,
                target: `_blank`,
                rel: `noopener noreferrer`,
                children: [u.button, (0, c.jsx)(r, {})]
            })
        }), (0, c.jsxs)(`p`, {
            className: `mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground`,
            children: [(0, c.jsx)(`span`, {
                children: u.note
            }), (0, c.jsx)(`span`, {
                className: `break-all font-mono`,
                children: d
            }), (0, c.jsxs)(`button`, {
                type: `button`,
                className: `inline-flex min-h-8 items-center gap-1 rounded-md px-2 text-primary hover:underline`,
                onClick: async () => {
                    await navigator.clipboard.writeText(o), t.success(u.copied)
                },
                children: [(0, c.jsx)(i, {
                    className: `h-3.5 w-3.5`
                }), u.copy]
            })]
        })]
    })
}
export {
    l as t
};