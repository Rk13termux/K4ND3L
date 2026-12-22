import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t as r
} from "./utils-B6KiDbIe.js";
import {
    i,
    r as a,
    t as o
} from "./dist-B7Y9DGmZ.js";
import {
    t as s
} from "./dist-DyDh62_g.js";
import {
    n as c,
    t as l
} from "./dist-9hEPZqys.js";
import {
    t as u
} from "./dist-D_gHAEmz.js";
import {
    n as d,
    r as f,
    t as p
} from "./dist-CcZ4T_ky.js";
var m = e(t(), 1),
    h = n(),
    g = Object.defineProperty,
    _ = (e, t) => g(e, `name`, {
        value: t,
        configurable: !0
    }),
    v = `Tabs`,
    [y, b] = a(v, [f]),
    x = f(),
    [S, C] = y(v),
    w = m.forwardRef(_(function(e, t) {
        let {
            __scopeTabs: n,
            value: r,
            onValueChange: i,
            defaultValue: a,
            orientation: l = `horizontal`,
            dir: d,
            activationMode: f = `automatic`,
            ...p
        } = e, m = u(d), [g, _] = o({
            prop: r,
            onChange: i,
            defaultProp: a ?? ``,
            caller: v
        });
        return (0, h.jsx)(S, {
            scope: n,
            baseId: c(),
            value: g,
            onValueChange: _,
            orientation: l,
            dir: m,
            activationMode: f,
            children: (0, h.jsx)(s.div, {
                dir: m,
                "data-orientation": l,
                ...p,
                ref: t
            })
        })
    }, `Tabs`)),
    T = `TabsList`,
    E = m.forwardRef(_(function(e, t) {
        let {
            __scopeTabs: n,
            loop: r = !0,
            ...i
        } = e, a = C(T, n), o = x(n);
        return (0, h.jsx)(d, {
            asChild: !0,
            ...o,
            orientation: a.orientation,
            dir: a.dir,
            loop: r,
            children: (0, h.jsx)(s.div, {
                role: `tablist`,
                "aria-orientation": a.orientation,
                ...i,
                ref: t
            })
        })
    }, `TabsList`)),
    D = `TabsTrigger`,
    O = m.forwardRef(_(function(e, t) {
        let {
            __scopeTabs: n,
            value: r,
            disabled: a = !1,
            ...o
        } = e, c = C(D, n), l = x(n), u = j(c.baseId, r), d = M(c.baseId, r), f = r === c.value;
        return (0, h.jsx)(p, {
            asChild: !0,
            ...l,
            focusable: !a,
            active: f,
            children: (0, h.jsx)(s.button, {
                type: `button`,
                role: `tab`,
                "aria-selected": f,
                "aria-controls": d,
                "data-state": f ? `active` : `inactive`,
                "data-disabled": a ? `` : void 0,
                disabled: a,
                id: u,
                ...o,
                ref: t,
                onMouseDown: i(e.onMouseDown, e => {
                    !a && e.button === 0 && e.ctrlKey === !1 ? c.onValueChange(r) : e.preventDefault()
                }),
                onKeyDown: i(e.onKeyDown, e => {
                    a || e.target !== e.currentTarget || [` `, `Enter`].includes(e.key) && c.onValueChange(r)
                }),
                onFocus: i(e.onFocus, () => {
                    let e = c.activationMode !== `manual`;
                    !f && !a && e && c.onValueChange(r)
                })
            })
        })
    }, `TabsTrigger`)),
    k = `TabsContent`,
    A = m.forwardRef(_(function(e, t) {
        let {
            __scopeTabs: n,
            value: r,
            forceMount: i,
            children: a,
            ...o
        } = e, c = C(k, n), u = j(c.baseId, r), d = M(c.baseId, r), f = r === c.value, p = m.useRef(f);
        return m.useEffect(() => {
            let e = requestAnimationFrame(() => p.current = !1);
            return () => cancelAnimationFrame(e)
        }, []), (0, h.jsx)(l, {
            present: i || f,
            children: ({
                present: n
            }) => (0, h.jsx)(s.div, {
                "data-state": f ? `active` : `inactive`,
                "data-orientation": c.orientation,
                role: `tabpanel`,
                "aria-labelledby": u,
                hidden: !n,
                id: d,
                tabIndex: 0,
                ...o,
                ref: t,
                style: {
                    ...e.style,
                    animationDuration: p.current ? `0s` : void 0
                },
                children: n && a
            })
        })
    }, `TabsContent`));

function j(e, t) {
    return `${e}-trigger-${t}`
}
_(j, `makeTriggerId`);

function M(e, t) {
    return `${e}-content-${t}`
}
_(M, `makeContentId`);
var N = w,
    P = E,
    F = O,
    I = A,
    L = N,
    R = m.forwardRef(({
        className: e,
        ...t
    }, n) => (0, h.jsx)(P, {
        ref: n,
        className: r(`inline-flex min-h-11 max-w-full flex-wrap items-center justify-center gap-1 rounded-lg bg-muted p-1 text-muted-foreground`, e),
        ...t
    }));
R.displayName = P.displayName;
var z = m.forwardRef(({
    className: e,
    ...t
}, n) => (0, h.jsx)(F, {
    ref: n,
    className: r(`inline-flex min-h-9 min-w-0 items-center justify-center whitespace-normal rounded-md px-3 py-2 text-center text-sm font-medium ring-offset-background cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow`, e),
    ...t
}));
z.displayName = F.displayName;
var B = m.forwardRef(({
    className: e,
    ...t
}, n) => (0, h.jsx)(I, {
    ref: n,
    className: r(`mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`, e),
    ...t
}));
B.displayName = I.displayName;
export {
    z as i, B as n, R as r, L as t
};