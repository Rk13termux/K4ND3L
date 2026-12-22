import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    m as r
} from "./locale-C6Q0WA3I.js";
import {
    a as i
} from "./i18n-2qSmU8WZ.js";
import {
    t as a
} from "./x-Ca27jb9A.js";
import {
    t as o
} from "./utils-B6KiDbIe.js";
import {
    a as s,
    c,
    i as l,
    n as u,
    o as d,
    r as f,
    s as p,
    t as m
} from "./dist-0vKyVDda.js";
var h = n(),
    g = e(t(), 1),
    _ = m,
    v = c,
    y = d,
    b = g.forwardRef(({
        className: e,
        ...t
    }, n) => (0, h.jsx)(s, {
        ref: n,
        className: o(`fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0`, e),
        ...t
    }));
b.displayName = s.displayName;
var x = g.forwardRef(({
    className: e,
    children: t,
    ...n
}, s) => {
    let {
        _tx: c,
        _intl: l,
        number: d,
        locale: p
    } = i();
    return (0, h.jsxs)(y, {
        children: [(0, h.jsx)(b, {}), (0, h.jsxs)(f, {
            ref: s,
            className: o(`ui-dialog-surface fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg`, e),
            ...n,
            children: [c(t), (0, h.jsxs)(u, {
                className: `absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground`,
                children: [(0, h.jsx)(a, {
                    className: `h-4 w-4`
                }), (0, h.jsx)(`span`, {
                    className: `sr-only`,
                    children: c(r.sbbfa773e5a63)
                })]
            })]
        })]
    })
});
x.displayName = f.displayName;
var S = ({
    className: e,
    ...t
}) => (0, h.jsx)(`div`, {
    className: o(`flex flex-col space-y-1.5 text-center sm:text-left`, e),
    ...t
});
S.displayName = `DialogHeader`;
var C = ({
    className: e,
    ...t
}) => (0, h.jsx)(`div`, {
    className: o(`flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2`, e),
    ...t
});
C.displayName = `DialogFooter`;
var w = g.forwardRef(({
    className: e,
    ...t
}, n) => (0, h.jsx)(p, {
    ref: n,
    className: o(`text-lg font-semibold leading-none tracking-tight`, e),
    ...t
}));
w.displayName = p.displayName;
var T = g.forwardRef(({
    className: e,
    ...t
}, n) => (0, h.jsx)(l, {
    ref: n,
    className: o(`text-sm text-muted-foreground`, e),
    ...t
}));
T.displayName = l.displayName;
export {
    S as a, C as i, x as n, w as o, T as r, v as s, _ as t
};