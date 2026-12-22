import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t
} from "./useRouter-BKyEUoUu.js";
import {
    m as n
} from "./locale-C6Q0WA3I.js";
import {
    a as r
} from "./i18n-2qSmU8WZ.js";
import {
    t as i
} from "./button-D_zBAAAP.js";
var a = e();

function o() {
    let {
        _tx: e,
        _intl: o,
        number: s,
        locale: c
    } = r(), l = t();
    return (0, a.jsxs)(`div`, {
        role: `alert`,
        className: `space-y-4 py-8`,
        children: [(0, a.jsx)(`h1`, {
            className: `text-2xl font-semibold`,
            children: e(n.s101e86e04d8c)
        }), (0, a.jsx)(`p`, {
            className: `text-sm text-muted-foreground`,
            children: e(n.s05fec4c27503)
        }), (0, a.jsx)(i, {
            onClick: () => l.invalidate(),
            children: e(n.s1f3719e556fc)
        })]
    })
}
export {
    o as errorComponent
};