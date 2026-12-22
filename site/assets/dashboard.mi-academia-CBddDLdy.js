import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    n as t
} from "./Match-IawUdbkT.js";
import {
    m as n
} from "./locale-C6Q0WA3I.js";
import {
    a as r
} from "./i18n-2qSmU8WZ.js";
import {
    n as i,
    t as a
} from "./OwnerAcademyContext-f1Tcm-OK.js";
import {
    n as o
} from "./use-academy-DGQGQ2iS.js";
var s = e();

function c() {
    let {
        _tx: e,
        _intl: c,
        number: l,
        locale: u
    } = r(), {
        data: d,
        isLoading: f
    } = o();
    return f ? (0, s.jsx)(`p`, {
        className: `text-sm text-muted-foreground`,
        children: e(n.s857591a52625)
    }) : d?.owned ? (0, s.jsx)(i, {
        academy: d.owned,
        children: (0, s.jsx)(t, {})
    }) : (0, s.jsx)(a, {})
}
export {
    c as component
};