import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t
} from "./link-7VJ9-hJf.js";
import {
    a as n
} from "./i18n-2qSmU8WZ.js";
import {
    t as r
} from "./panel-B45SdA5N.js";
import {
    t as i
} from "./button-D_zBAAAP.js";
var a = e();

function o() {
    let {
        locale: e
    } = n(), o = r(e).live.pub;
    return (0, a.jsxs)(`div`, {
        className: `flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-6 text-center`,
        children: [(0, a.jsx)(`p`, {
            className: `text-xl font-semibold`,
            children: o.notFound
        }), (0, a.jsx)(`p`, {
            className: `text-sm text-muted-foreground`,
            children: o.notFoundHint
        }), (0, a.jsx)(i, {
            asChild: !0,
            children: (0, a.jsx)(t, {
                to: `/`,
                children: o.home
            })
        })]
    })
}
export {
    o as t
};