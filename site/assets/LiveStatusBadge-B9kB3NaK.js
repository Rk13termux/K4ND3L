import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    m as t
} from "./locale-C6Q0WA3I.js";
import {
    a as n
} from "./i18n-2qSmU8WZ.js";
import {
    t as r
} from "./utils-B6KiDbIe.js";
var i = e();

function a({
    status: e,
    className: a
}) {
    let {
        _tx: o,
        _intl: s,
        number: c,
        locale: l
    } = n();
    return e === `live` ? (0, i.jsxs)(`span`, {
        className: r(`live-badge inline-flex shrink-0 items-center gap-1.5 rounded px-2 py-0.5 text-[11px] font-bold tracking-wide`, a),
        children: [(0, i.jsx)(`span`, {
            className: `live-dot h-1.5 w-1.5 rounded-full`
        }), o(t.sc56b7983f12e)]
    }) : (0, i.jsx)(`span`, {
        className: r(`shrink-0 rounded border border-border px-2 py-0.5 text-[11px] text-muted-foreground`, a),
        children: o(e === t.sba92ed73c97b ? t.s0aa33022f785 : t.s9d4bd96f5f80)
    })
}
export {
    a as t
};