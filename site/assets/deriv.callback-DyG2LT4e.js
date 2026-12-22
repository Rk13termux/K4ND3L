import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t as r
} from "./link-7VJ9-hJf.js";
import {
    n as i
} from "./useNavigate-DZKTlhbu.js";
import {
    t as a
} from "./useServerFn-DeGsIdPT.js";
import {
    m as o
} from "./locale-C6Q0WA3I.js";
import {
    a as s
} from "./i18n-2qSmU8WZ.js";
import {
    t as c
} from "./loader-circle-Dqkxx04a.js";
import {
    t as l
} from "./button-D_zBAAAP.js";
import {
    t as u
} from "./deriv.callback-iYDkjJNC.js";
import {
    n as d
} from "./deriv-trading.functions-C_0DTYzm.js";
var f = e(t()),
    p = n();

function m() {
    let {
        _tx: e,
        _intl: t,
        number: n,
        locale: m
    } = s(), {
        code: h,
        state: g,
        error: _
    } = u.useSearch(), v = a(d), y = i(), [b, x] = (0, f.useState)(_ ? o.saac70d5f9be3 : !h || !g ? o.s36862c26bf92 : null), S = (0, f.useRef)(!1);
    return (0, f.useEffect)(() => {
        S.current || !h || !g || _ || (S.current = !0, v({
            data: {
                code: h,
                state: g
            }
        }).then(() => y({
            to: `/dashboard/graficos`,
            replace: !0
        })).catch(e => x(e instanceof Error ? e.message : o.se193b6a16573)))
    }, [h, g, _, v, y]), (0, p.jsx)(`main`, {
        className: `grid min-h-svh place-items-center p-6`,
        children: (0, p.jsx)(`div`, {
            className: `max-w-sm text-center`,
            children: e(b ? (0, p.jsxs)(p.Fragment, {
                children: [(0, p.jsx)(`p`, {
                    className: `font-semibold`,
                    children: e(b)
                }), (0, p.jsx)(l, {
                    asChild: !0,
                    className: `mt-4`,
                    children: (0, p.jsx)(r, {
                        to: `/dashboard/graficos`,
                        children: e(o.s396d5072ef9f)
                    })
                })]
            }) : (0, p.jsxs)(p.Fragment, {
                children: [(0, p.jsx)(c, {
                    className: `mx-auto h-8 w-8 animate-spin text-primary`
                }), (0, p.jsx)(`p`, {
                    className: `mt-4 font-semibold`,
                    children: e(o.s6c3aa806e87b)
                }), (0, p.jsx)(`p`, {
                    className: `mt-1 text-sm text-muted-foreground`,
                    children: e(o.s6dc5ff05260c)
                })]
            }))
        })
    })
}
export {
    m as component
};