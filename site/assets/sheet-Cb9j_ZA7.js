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
    r as s
} from "./button-D_zBAAAP.js";
import {
    a as c,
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
    v = d,
    y = g.forwardRef(({
        className: e,
        ...t
    }, n) => (0, h.jsx)(c, {
        className: o(`fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0`, e),
        ...t,
        ref: n
    }));
y.displayName = c.displayName;
var b = s(`fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out`, {
        variants: {
            side: {
                top: `inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top`,
                bottom: `inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom`,
                left: `inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm`,
                right: `inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm`
            }
        },
        defaultVariants: {
            side: `right`
        }
    }),
    x = g.forwardRef(({
        side: e = `right`,
        className: t,
        children: n,
        ...s
    }, c) => {
        let {
            _tx: l,
            _intl: d,
            number: p,
            locale: m
        } = i();
        return (0, h.jsxs)(v, {
            children: [(0, h.jsx)(y, {}), (0, h.jsxs)(f, {
                ref: c,
                className: o(b({
                    side: e
                }), t),
                ...s,
                children: [(0, h.jsxs)(u, {
                    className: `absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary`,
                    children: [(0, h.jsx)(a, {
                        className: `h-4 w-4`
                    }), (0, h.jsx)(`span`, {
                        className: `sr-only`,
                        children: l(r.sbbfa773e5a63)
                    })]
                }), l(n)]
            })]
        })
    });
x.displayName = f.displayName;
var S = g.forwardRef(({
    className: e,
    ...t
}, n) => (0, h.jsx)(p, {
    ref: n,
    className: o(`text-lg font-semibold text-foreground`, e),
    ...t
}));
S.displayName = p.displayName;
var C = g.forwardRef(({
    className: e,
    ...t
}, n) => (0, h.jsx)(l, {
    ref: n,
    className: o(`text-sm text-muted-foreground`, e),
    ...t
}));
C.displayName = l.displayName;
export {
    x as n, S as r, _ as t
};