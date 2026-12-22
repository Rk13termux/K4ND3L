import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t
} from "./useSelector-DZeiFFIE.js";
import {
    t as n
} from "./useRouter-BKyEUoUu.js";
import {
    n as r
} from "./useMatch-cay1MgwA.js";

function i(e) {
    let i = n({
            warn: e?.router === void 0
        }),
        a = e?.router || i;
    return t(a.stores.__store, r(e, a))
}
var a = e();

function o() {
    let e = i({
        select: e => e.status === `pending` || e.isLoading
    });
    return (0, a.jsx)(`div`, {
        className: `nav-progress`,
        "data-busy": e ? `` : void 0,
        role: `progressbar`,
        "aria-hidden": !e,
        "aria-label": `…`
    })
}

function s() {
    return (0, a.jsxs)(`div`, {
        className: `screen-skeleton`,
        "aria-busy": `true`,
        children: [(0, a.jsx)(`span`, {}), (0, a.jsx)(`span`, {}), (0, a.jsx)(`span`, {})]
    })
}
export {
    s as n, i as r, o as t
};