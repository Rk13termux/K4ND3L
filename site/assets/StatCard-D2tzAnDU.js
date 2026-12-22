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
    label: e,
    value: t,
    icon: a,
    tone: o = `default`,
    hint: s
}) {
    let {
        _tx: c,
        _intl: l,
        number: u,
        locale: d
    } = n(), f = {
        default: `text-foreground`,
        profit: `text-grad-up`,
        loss: `text-grad-down`,
        gold: `text-gold`
    } [o];
    return (0, i.jsxs)(`div`, {
        className: `dash-stat min-w-0 rounded-xl border bg-card shadow-card p-4 sm:p-5`,
        "data-tone": o,
        children: [(0, i.jsxs)(`div`, {
            className: `grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2 dash-label`,
            children: [(0, i.jsx)(`span`, {
                className: `min-w-0`,
                children: c(e)
            }), (0, i.jsx)(a, {
                className: `glow-icon h-5 w-5 shrink-0`
            })]
        }), (0, i.jsx)(`p`, {
            className: r(`dash-stat-value mt-4 break-words font-mono font-semibold`, f),
            children: c(t)
        }), c(s && (0, i.jsx)(`p`, {
            className: `mt-1 text-xs text-muted-foreground`,
            children: c(s)
        }))]
    })
}

function o({
    title: e,
    subtitle: t,
    children: r
}) {
    let {
        _tx: a,
        _intl: o,
        number: s,
        locale: c
    } = n();
    return (0, i.jsxs)(`div`, {
        className: `dash-page-header mb-6 grid min-w-0 gap-4 sm:mb-8 sm:flex sm:items-end sm:justify-between`,
        children: [(0, i.jsxs)(`div`, {
            className: `min-w-0`,
            children: [(0, i.jsx)(`h1`, {
                className: `break-words text-2xl font-bold leading-tight sm:text-3xl`,
                children: a(e)
            }), a(t && (0, i.jsx)(`p`, {
                className: `mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base`,
                children: a(t)
            }))]
        }), a(r)]
    })
}

function s() {
    let {
        _tx: e,
        _intl: r,
        number: a,
        locale: o
    } = n();
    return (0, i.jsx)(`span`, {
        className: `rounded-full border border-gold/40 bg-gold/10 px-3 py-1 font-mono text-xs text-gold`,
        children: e(t.s1b4c210ee757)
    })
}
export {
    o as n, a as r, s as t
};