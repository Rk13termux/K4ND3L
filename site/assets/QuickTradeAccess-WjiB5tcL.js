import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t
} from "./link-7VJ9-hJf.js";
import {
    t as n
} from "./useServerFn-DeGsIdPT.js";
import {
    t as r
} from "./useQuery-DZX1ORc6.js";
import {
    m as i
} from "./locale-C6Q0WA3I.js";
import {
    a
} from "./i18n-2qSmU8WZ.js";
import {
    t as o
} from "./arrow-right-B_83Z31W.js";
import {
    t as s
} from "./zap-BGwr5hVu.js";
import {
    t as c
} from "./button-D_zBAAAP.js";
import {
    d as l
} from "./deriv-trading.functions-C_0DTYzm.js";
import {
    t as u
} from "./use-modules-Dp7NKWNg.js";
var d = e();

function f() {
    let {
        _tx: e,
        _intl: f,
        number: p,
        locale: m
    } = a(), h = n(l), g = u().operar, {
        data: _
    } = r({
        queryKey: [`deriv-status`],
        queryFn: () => h(),
        refetchInterval: 15e3,
        enabled: g
    }), v = _?.connected ? _.active : null;
    return g ? (0, d.jsxs)(`div`, {
        className: `mb-4 flex flex-wrap items-center justify-between gap-3 border-y border-border py-3`,
        children: [(0, d.jsxs)(`div`, {
            className: `flex items-center gap-3`,
            children: [(0, d.jsx)(s, {
                className: `h-5 w-5 text-primary`
            }), (0, d.jsxs)(`div`, {
                children: [(0, d.jsx)(`p`, {
                    className: `text-sm font-semibold`,
                    children: e(i.sac093c940d97)
                }), (0, d.jsx)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: e(v ? `${v.account_type===i.sc9c64e071d28?`Real`:`Demo`} · ${v.balance.toLocaleString(f,{minimumFractionDigits:2,maximumFractionDigits:2})} ${v.currency}` : i.s6a8567df3f1a)
                })]
            })]
        }), (0, d.jsx)(c, {
            asChild: !0,
            size: `sm`,
            children: (0, d.jsxs)(t, {
                to: `/dashboard/operar`,
                children: [e(i.sac093c940d97), (0, d.jsx)(o, {})]
            })
        })]
    }) : null
}
export {
    f as t
};