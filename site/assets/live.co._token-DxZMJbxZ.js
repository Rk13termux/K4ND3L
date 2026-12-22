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
    let {
        locale: o
    } = n(), s = t(), c = r(o).live.pub;
    return (0, a.jsx)(`main`, {
        className: `grid min-h-screen place-items-center bg-background p-6 text-center text-foreground`,
        children: (0, a.jsxs)(`div`, {
            children: [(0, a.jsx)(`p`, {
                className: `text-sm text-muted-foreground`,
                children: c.error
            }), (0, a.jsx)(i, {
                className: `mt-3`,
                onClick: () => {
                    s.invalidate(), e()
                },
                children: c.retry
            })]
        })
    })
}
export {
    o as errorComponent
};