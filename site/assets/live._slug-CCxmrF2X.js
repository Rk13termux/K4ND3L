import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t
} from "./useRouter-BKyEUoUu.js";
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

function o({
    reset: e
}) {
    let o = t(),
        {
            locale: s
        } = n(),
        c = r(s).live.pub;
    return (0, a.jsxs)(`div`, {
        className: `flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-6 text-center`,
        children: [(0, a.jsx)(`p`, {
            className: `text-xl font-semibold`,
            children: c.error
        }), (0, a.jsx)(i, {
            onClick: () => {
                o.invalidate(), e()
            },
            children: c.retry
        })]
    })
}
export {
    o as errorComponent
};