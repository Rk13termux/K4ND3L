import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    m as t
} from "./locale-C6Q0WA3I.js";
import {
    a as n,
    i as r
} from "./i18n-2qSmU8WZ.js";
import {
    t as i
} from "./arrow-down-BOEIEcDc.js";
import {
    t as a
} from "./arrow-up-DycrcVCc.js";
import {
    t as o
} from "./loader-circle-Dqkxx04a.js";
import {
    t as s
} from "./utils-B6KiDbIe.js";
import {
    t as c
} from "./button-D_zBAAAP.js";
var l = e();

function u({
    account: e,
    amount: t,
    duration: r,
    payout: i,
    actions: a,
    status: o,
    footer: s,
    children: c
}) {
    let {
        _tx: u,
        _intl: d,
        number: f,
        locale: p
    } = n();
    return (0, l.jsxs)(`div`, {
        className: `quick-ticket`,
        children: [(0, l.jsx)(`div`, {
            className: `quick-ticket-account`,
            children: u(e)
        }), (0, l.jsxs)(`div`, {
            className: `quick-ticket-inputs`,
            children: [(0, l.jsx)(`div`, {
                children: u(t)
            }), (0, l.jsx)(`div`, {
                children: u(r)
            })]
        }), (0, l.jsx)(`div`, {
            className: `quick-ticket-payout`,
            children: u(i)
        }), (0, l.jsx)(`div`, {
            className: `quick-ticket-actions`,
            children: u(a)
        }), u(o && (0, l.jsx)(`div`, {
            className: `quick-ticket-status`,
            children: u(o)
        })), u(s && (0, l.jsx)(`div`, {
            className: `quick-ticket-footer`,
            children: u(s)
        })), u(c && (0, l.jsx)(`div`, {
            className: `quick-ticket-extra`,
            children: u(c)
        }))]
    })
}

function d({
    direction: e,
    onClick: u,
    disabled: d = !1,
    pending: f = !1,
    label: p,
    payment: m,
    className: h,
    ariaLabel: g
}) {
    let {
        _tx: _,
        _intl: v,
        number: y,
        locale: b
    } = n(), {
        t: x
    } = r();
    return (0, l.jsxs)(c, {
        variant: e === `up` ? `tradeUp` : `tradeDown`,
        onClick: u,
        disabled: d,
        "aria-label": _(g),
        className: s(`quick-direction-button min-h-14 flex-col gap-0.5 px-2`, h),
        children: [(0, l.jsxs)(`span`, {
            className: `flex items-center gap-1`,
            children: [_(f ? (0, l.jsx)(o, {
                className: `h-4 w-4 animate-spin`
            }) : e === t.s7c0a25c06ea3 ? (0, l.jsx)(a, {
                className: `h-4 w-4`
            }) : (0, l.jsx)(i, {
                className: `h-4 w-4`
            })), _(p ?? (e === t.s7c0a25c06ea3 ? x.quick.up : x.quick.down))]
        }), _(m && (0, l.jsx)(`span`, {
            className: `text-[10px] font-normal`,
            children: _(m)
        }))]
    })
}
export {
    u as n, d as t
};