import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    a as t
} from "./i18n-2qSmU8WZ.js";
import {
    t as n
} from "./panel-B45SdA5N.js";
import {
    t as r
} from "./wallet-Cws1vQEr.js";
import {
    t as i
} from "./utils-B6KiDbIe.js";
import {
    r as a
} from "./mt5-accounts-CJ1uXtiF.js";
import {
    t as o
} from "./use-account-choice-CoPfWvBo.js";
var s = e();

function c({
    allowAll: e = !0,
    className: c
}) {
    let {
        locale: l
    } = t(), u = n(l).mt5, {
        accounts: d,
        choice: f,
        setChoice: p
    } = o(e);
    return d.length < 2 || !f ? null : (0, s.jsxs)(`label`, {
        className: i(`inline-flex min-w-0 max-w-full items-center gap-2 rounded-lg border bg-card px-3 text-sm`, c),
        children: [(0, s.jsx)(r, {
            className: `h-4 w-4 shrink-0 text-primary`,
            "aria-hidden": `true`
        }), (0, s.jsx)(`span`, {
            className: `sr-only`,
            children: u.account
        }), (0, s.jsxs)(`select`, {
            value: f,
            onChange: e => p(e.target.value),
            className: `h-10 min-w-0 max-w-full cursor-pointer truncate bg-transparent pr-1 font-medium outline-hidden`,
            children: [e && (0, s.jsx)(`option`, {
                value: `all`,
                children: u.all
            }), d.map(e => (0, s.jsxs)(`option`, {
                value: e.id,
                children: [a(e, u), e.is_primary ? ` · ${u.primary}` : ``]
            }, e.id))]
        })]
    })
}
export {
    c as t
};