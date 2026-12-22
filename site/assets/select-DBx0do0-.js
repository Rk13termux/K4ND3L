import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    s as r
} from "./dist-u0zabGr-.js";
import {
    t as i
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as a
} from "./check-DUzLft2-.js";
import {
    t as o
} from "./chevron-down-B_KkDbyl.js";
import {
    i as s,
    n as c
} from "./dist-BobFCjoG.js";
import {
    t as l
} from "./utils-B6KiDbIe.js";
import {
    i as u,
    n as d,
    r as f,
    t as p
} from "./dist-B7Y9DGmZ.js";
import {
    t as m
} from "./dist-DyDh62_g.js";
import {
    n as h,
    t as g
} from "./dist-9hEPZqys.js";
import {
    a as _,
    c as v,
    i as y,
    n as b,
    o as x,
    r as S,
    t as C
} from "./es2015-BoxhsXrf.js";
import {
    n as w,
    t as T
} from "./dist-D_gHAEmz.js";
import {
    i as E,
    n as D,
    r as O,
    t as k
} from "./dist-Bp0rOL4K.js";
import {
    n as A
} from "./dist-8_Dgf0lo.js";
var j = i(`chevron-up`, [
        [`path`, {
            d: `m18 15-6-6-6 6`,
            key: `153udz`
        }]
    ]),
    M = e(t(), 1),
    N = e(r(), 1),
    ee = Object.defineProperty,
    te = (e, t) => ee(e, `name`, {
        value: t,
        configurable: !0
    });

function P(e, [t, n]) {
    return Math.min(n, Math.max(t, e))
}
te(P, `clamp`);
var F = Object.defineProperty,
    ne = (e, t) => F(e, `name`, {
        value: t,
        configurable: !0
    });

function I(e) {
    let t = M.useRef({
        value: e,
        previous: e
    });
    return M.useMemo(() => (t.current.value !== e && (t.current.previous = t.current.value, t.current.value = e), t.current.previous), [e])
}
ne(I, `usePrevious`);
var L = n(),
    R = Object.defineProperty,
    z = (e, t) => R(e, `name`, {
        value: t,
        configurable: !0
    }),
    B = [` `, `Enter`, `ArrowUp`, `ArrowDown`],
    V = [` `, `Enter`],
    H = `Select`,
    [U, W, re] = w(H),
    [G, ie] = f(H, [re, E]),
    K = E(),
    [q, J] = G(H),
    [ae, oe] = G(H);

function se(e) {
    let {
        __scopeSelect: t,
        children: n,
        open: r,
        defaultOpen: i,
        onOpenChange: a,
        value: o,
        defaultValue: s,
        onValueChange: c,
        dir: l,
        name: u,
        autoComplete: d,
        disabled: f,
        required: m,
        form: g,
        internal_do_not_use_render: _
    } = e, v = K(t), [y, b] = M.useState(null), [x, S] = M.useState(null), [C, w] = M.useState(!1), E = T(l), [D, k] = p({
        prop: r,
        defaultProp: i ?? !1,
        onChange: a,
        caller: H
    }), [A, j] = p({
        prop: o,
        defaultProp: s,
        onChange: c,
        caller: H
    }), N = M.useRef(null), ee = M.useRef(A);
    M.useEffect(() => {
        let e = g ? y?.ownerDocument.getElementById(g) : y?.form;
        if (e instanceof HTMLFormElement) {
            let t = z(() => j(ee.current), `reset`);
            return e.addEventListener(`reset`, t), () => e.removeEventListener(`reset`, t)
        }
    }, [g, y, j]);
    let te = !y || !!g || !!y.closest(`form`),
        [P, F] = M.useState(new Set),
        ne = h(),
        I = Array.from(P).map(e => e.props.value).join(`;`),
        R = M.useCallback(e => {
            F(t => new Set(t).add(e))
        }, []),
        B = M.useCallback(e => {
            F(t => {
                let n = new Set(t);
                return n.delete(e), n
            })
        }, []),
        V = {
            required: m,
            trigger: y,
            onTriggerChange: b,
            valueNode: x,
            onValueNodeChange: S,
            valueNodeHasChildren: C,
            onValueNodeHasChildrenChange: w,
            contentId: ne,
            value: A,
            onValueChange: j,
            open: D,
            onOpenChange: k,
            dir: E,
            triggerPointerDownPosRef: N,
            disabled: f,
            name: u,
            autoComplete: d,
            form: g,
            nativeOptions: P,
            nativeSelectKey: I,
            isFormControl: te
        };
    return (0, L.jsx)(O, {
        ...v,
        children: (0, L.jsx)(q, {
            scope: t,
            ...V,
            children: (0, L.jsx)(U.Provider, {
                scope: t,
                children: (0, L.jsx)(ae, {
                    scope: t,
                    onNativeOptionAdd: R,
                    onNativeOptionRemove: B,
                    children: Je(_) ? _(V) : n
                })
            })
        })
    })
}
z(se, `SelectProvider`);
var ce = z(e => {
        let {
            __scopeSelect: t,
            children: n,
            ...r
        } = e;
        return (0, L.jsx)(se, {
            __scopeSelect: t,
            ...r,
            internal_do_not_use_render: ({
                isFormControl: e
            }) => (0, L.jsxs)(L.Fragment, {
                children: [n, e ? (0, L.jsx)(qe, {
                    __scopeSelect: t
                }) : null]
            })
        })
    }, `Select`),
    le = `SelectTrigger`,
    ue = M.forwardRef(z(function(e, t) {
        let {
            __scopeSelect: n,
            disabled: r = !1,
            ...i
        } = e, a = K(n), o = J(le, n), c = o.disabled || r, l = s(t, o.onTriggerChange), d = W(n), f = M.useRef(`touch`), [p, h, g] = Ye(e => {
            let t = d().filter(e => !e.disabled),
                n = Xe(t, e, t.find(e => e.value === o.value));
            n !== void 0 && o.onValueChange(n.value)
        }), _ = z(e => {
            c || (o.onOpenChange(!0), g()), e && (o.triggerPointerDownPosRef.current = {
                x: Math.round(e.pageX),
                y: Math.round(e.pageY)
            })
        }, `handleOpen`);
        return (0, L.jsx)(k, {
            asChild: !0,
            ...a,
            children: (0, L.jsx)(m.button, {
                type: `button`,
                role: `combobox`,
                "aria-controls": o.open ? o.contentId : void 0,
                "aria-expanded": o.open,
                "aria-required": o.required,
                "aria-autocomplete": `none`,
                dir: o.dir,
                "data-state": o.open ? `open` : `closed`,
                disabled: c,
                "data-disabled": c ? `` : void 0,
                "data-placeholder": $(o.value) ? `` : void 0,
                ...i,
                ref: l,
                onClick: u(i.onClick, e => {
                    e.currentTarget.focus(), f.current !== `mouse` && _(e)
                }),
                onPointerDown: u(i.onPointerDown, e => {
                    f.current = e.pointerType;
                    let t = e.target;
                    t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), e.button === 0 && e.ctrlKey === !1 && e.pointerType === `mouse` && (_(e), e.preventDefault())
                }),
                onKeyDown: u(i.onKeyDown, e => {
                    let t = p.current !== ``;
                    !(e.ctrlKey || e.altKey || e.metaKey) && e.key.length === 1 && h(e.key), !(t && e.key === ` `) && B.includes(e.key) && (_(), e.preventDefault())
                })
            })
        })
    }, `SelectTrigger`)),
    de = `SelectValue`,
    fe = M.forwardRef(z(function(e, t) {
        let {
            __scopeSelect: n,
            className: r,
            style: i,
            children: a,
            placeholder: o = ``,
            ...c
        } = e, l = J(de, n), {
            onValueNodeHasChildrenChange: u
        } = l, f = a !== void 0, p = s(t, l.onValueNodeChange);
        d(() => {
            u(f)
        }, [u, f]);
        let h = $(l.value);
        return (0, L.jsx)(m.span, {
            ...c,
            asChild: !h && c.asChild,
            ref: p,
            style: {
                pointerEvents: `none`
            },
            children: (0, L.jsx)(M.Fragment, {
                children: h ? o : a
            }, h ? `placeholder` : `value`)
        })
    }, `SelectValue`)),
    pe = M.forwardRef(z(function(e, t) {
        let {
            __scopeSelect: n,
            children: r,
            ...i
        } = e;
        return (0, L.jsx)(m.span, {
            "aria-hidden": !0,
            ...i,
            ref: t,
            children: r || `▼`
        })
    }, `SelectIcon`)),
    [me, he] = G(`SelectPortal`, {
        forceMount: void 0
    }),
    ge = z(e => {
        let {
            __scopeSelect: t,
            forceMount: n,
            ...r
        } = e;
        return (0, L.jsx)(me, {
            scope: e.__scopeSelect,
            forceMount: n,
            children: (0, L.jsx)(y, {
                asChild: !0,
                ...r
            })
        })
    }, `SelectPortal`),
    Y = `SelectContent`,
    _e = M.forwardRef(z(function(e, t) {
        let n = he(Y, e.__scopeSelect),
            {
                forceMount: r = n.forceMount,
                ...i
            } = e,
            a = J(Y, e.__scopeSelect),
            [o, s] = M.useState();
        return d(() => {
            s(new DocumentFragment)
        }, []), (0, L.jsx)(g, {
            present: r || a.open,
            children: ({
                present: e
            }) => e ? (0, L.jsx)(xe, {
                ...i,
                ref: t
            }) : (0, L.jsx)(ve, {
                ...i,
                fragment: o
            })
        })
    }, `SelectContent`)),
    ve = M.forwardRef(z(function(e, t) {
        let {
            __scopeSelect: n,
            children: r,
            fragment: i
        } = e;
        return i ? N.createPortal((0, L.jsx)(ye, {
            scope: n,
            children: (0, L.jsx)(U.Slot, {
                scope: n,
                children: (0, L.jsx)(`div`, {
                    ref: t,
                    children: r
                })
            })
        }), i) : null
    }, `SelectContentFragment`)),
    X = 10,
    [ye, Z] = G(Y),
    be = c(`SelectContent.RemoveScroll`),
    xe = M.forwardRef(z(function(e, t) {
        let {
            __scopeSelect: n
        } = e, {
            position: r = `item-aligned`,
            onCloseAutoFocus: i,
            onEscapeKeyDown: a,
            onPointerDownOutside: o,
            side: c,
            sideOffset: l,
            align: d,
            alignOffset: f,
            arrowPadding: p,
            collisionBoundary: m,
            collisionPadding: h,
            sticky: g,
            hideWhenDetached: v,
            avoidCollisions: y,
            ...w
        } = e, T = J(Y, n), [E, D] = M.useState(null), [O, k] = M.useState(null), A = s(t, D), [j, N] = M.useState(null), [ee, te] = M.useState(null), P = W(n), [F, ne] = M.useState(!1), I = M.useRef(!1);
        M.useEffect(() => {
            if (E) return C(E)
        }, [E]), S();
        let R = M.useCallback(e => {
                let [t, ...n] = P().map(e => e.ref.current), [r] = n.slice(-1), i = document.activeElement;
                for (let n of e)
                    if (n === i || (n?.scrollIntoView({
                            block: `nearest`
                        }), n === t && O && (O.scrollTop = 0), n === r && O && (O.scrollTop = O.scrollHeight), n?.focus(), document.activeElement !== i)) return
            }, [P, O]),
            B = M.useCallback(() => R([j, E]), [R, j, E]);
        M.useEffect(() => {
            F && B()
        }, [F, B]);
        let {
            onOpenChange: V,
            triggerPointerDownPosRef: H
        } = T;
        M.useEffect(() => {
            if (E) {
                let e = {
                        x: 0,
                        y: 0
                    },
                    t = z(t => {
                        e = {
                            x: Math.abs(Math.round(t.pageX) - (H.current?.x ?? 0)),
                            y: Math.abs(Math.round(t.pageY) - (H.current?.y ?? 0))
                        }
                    }, `handlePointerMove`),
                    n = z(n => {
                        e.x <= 10 && e.y <= 10 ? n.preventDefault() : n.composedPath().includes(E) || V(!1), document.removeEventListener(`pointermove`, t), H.current = null
                    }, `handlePointerUp`);
                return H.current !== null && (document.addEventListener(`pointermove`, t), document.addEventListener(`pointerup`, n, {
                    capture: !0,
                    once: !0
                })), () => {
                    document.removeEventListener(`pointermove`, t), document.removeEventListener(`pointerup`, n, {
                        capture: !0
                    })
                }
            }
        }, [E, V, H]), M.useEffect(() => {
            let e = z(() => V(!1), `close`);
            return window.addEventListener(`blur`, e), window.addEventListener(`resize`, e), () => {
                window.removeEventListener(`blur`, e), window.removeEventListener(`resize`, e)
            }
        }, [V]);
        let [U, re] = Ye(e => {
            let t = P().filter(e => !e.disabled),
                n = Xe(t, e, t.find(e => e.ref.current === document.activeElement));
            n && setTimeout(() => n.ref.current?.focus())
        }), G = M.useCallback((e, t, n) => {
            let r = !I.current && !n;
            (T.value !== void 0 && T.value === t || r) && (N(e), r && (I.current = !0))
        }, [T.value]), ie = M.useCallback(() => E?.focus(), [E]), K = M.useCallback((e, t, n) => {
            let r = !I.current && !n;
            (T.value !== void 0 && T.value === t || r) && te(e)
        }, [T.value]), q = r === `popper` ? Ce : Se, ae = q === Ce ? {
            side: c,
            sideOffset: l,
            align: d,
            alignOffset: f,
            arrowPadding: p,
            collisionBoundary: m,
            collisionPadding: h,
            sticky: g,
            hideWhenDetached: v,
            avoidCollisions: y
        } : {};
        return (0, L.jsx)(ye, {
            scope: n,
            content: E,
            viewport: O,
            onViewportChange: k,
            itemRefCallback: G,
            selectedItem: j,
            onItemLeave: ie,
            itemTextRefCallback: K,
            focusSelectedItem: B,
            selectedItemText: ee,
            position: r,
            isPositioned: F,
            searchRef: U,
            children: (0, L.jsx)(b, {
                as: be,
                allowPinchZoom: !0,
                children: (0, L.jsx)(_, {
                    asChild: !0,
                    trapped: T.open,
                    onMountAutoFocus: e => {
                        e.preventDefault()
                    },
                    onUnmountAutoFocus: u(i, e => {
                        T.trigger?.focus({
                            preventScroll: !0
                        }), e.preventDefault()
                    }),
                    children: (0, L.jsx)(x, {
                        asChild: !0,
                        disableOutsidePointerEvents: !0,
                        onEscapeKeyDown: a,
                        onPointerDownOutside: o,
                        onFocusOutside: e => e.preventDefault(),
                        onDismiss: () => T.onOpenChange(!1),
                        children: (0, L.jsx)(q, {
                            role: `listbox`,
                            id: T.contentId,
                            "data-state": T.open ? `open` : `closed`,
                            dir: T.dir,
                            onContextMenu: e => e.preventDefault(),
                            ...w,
                            ...ae,
                            onPlaced: () => ne(!0),
                            ref: A,
                            style: {
                                display: `flex`,
                                flexDirection: `column`,
                                outline: `none`,
                                ...w.style
                            },
                            onKeyDown: u(w.onKeyDown, e => {
                                let t = e.ctrlKey || e.altKey || e.metaKey;
                                if (e.key === `Tab` && e.preventDefault(), !t && e.key.length === 1 && re(e.key), [`ArrowUp`, `ArrowDown`, `Home`, `End`].includes(e.key)) {
                                    let t = P().filter(e => !e.disabled).map(e => e.ref.current);
                                    if ([`ArrowUp`, `End`].includes(e.key) && (t = t.slice().reverse()), [`ArrowUp`, `ArrowDown`].includes(e.key)) {
                                        let n = e.target,
                                            r = t.indexOf(n);
                                        t = t.slice(r + 1)
                                    }
                                    setTimeout(() => R(t)), e.preventDefault()
                                }
                            })
                        })
                    })
                })
            })
        })
    }, `SelectContentImpl`)),
    Se = M.forwardRef(z(function(e, t) {
        let {
            __scopeSelect: n,
            onPlaced: r,
            ...i
        } = e, a = J(Y, n), o = Z(Y, n), [c, l] = M.useState(null), [u, f] = M.useState(null), p = s(t, f), h = W(n), g = M.useRef(!1), _ = M.useRef(!0), {
            viewport: v,
            selectedItem: y,
            selectedItemText: b,
            focusSelectedItem: x
        } = o, S = M.useCallback(() => {
            if (a.trigger && a.valueNode && c && u && v && y && b) {
                let e = a.trigger.getBoundingClientRect(),
                    t = u.getBoundingClientRect(),
                    n = a.valueNode.getBoundingClientRect(),
                    i = b.getBoundingClientRect();
                if (a.dir !== `rtl`) {
                    let r = i.left - t.left,
                        a = n.left - r,
                        o = e.left - a,
                        s = e.width + o,
                        l = Math.max(s, t.width),
                        u = window.innerWidth - X,
                        d = P(a, [X, Math.max(X, u - l)]);
                    c.style.minWidth = s + `px`, c.style.left = d + `px`
                } else {
                    let r = t.right - i.right,
                        a = window.innerWidth - n.right - r,
                        o = window.innerWidth - e.right - a,
                        s = e.width + o,
                        l = Math.max(s, t.width),
                        u = window.innerWidth - X,
                        d = P(a, [X, Math.max(X, u - l)]);
                    c.style.minWidth = s + `px`, c.style.right = d + `px`
                }
                let o = h(),
                    s = window.innerHeight - X * 2,
                    l = v.scrollHeight,
                    d = window.getComputedStyle(u),
                    f = parseInt(d.borderTopWidth, 10),
                    p = parseInt(d.paddingTop, 10),
                    m = parseInt(d.borderBottomWidth, 10),
                    _ = parseInt(d.paddingBottom, 10),
                    x = f + p + l + _ + m,
                    S = Math.min(y.offsetHeight * 5, x),
                    C = window.getComputedStyle(v),
                    w = parseInt(C.paddingTop, 10),
                    T = parseInt(C.paddingBottom, 10),
                    E = e.top + e.height / 2 - X,
                    D = s - E,
                    O = y.offsetHeight / 2,
                    k = y.offsetTop + O,
                    A = f + p + k,
                    j = x - A;
                if (A <= E) {
                    let e = o.length > 0 && y === o[o.length - 1].ref.current;
                    c.style.bottom = `0px`;
                    let t = u.clientHeight - v.offsetTop - v.offsetHeight,
                        n = A + Math.max(D, O + (e ? T : 0) + t + m);
                    c.style.height = n + `px`
                } else {
                    let e = o.length > 0 && y === o[0].ref.current;
                    c.style.top = `0px`;
                    let t = Math.max(E, f + v.offsetTop + (e ? w : 0) + O) + j;
                    c.style.height = t + `px`, v.scrollTop = A - E + v.offsetTop
                }
                c.style.margin = `${X}px 0`, c.style.minHeight = S + `px`, c.style.maxHeight = s + `px`, r?.(), requestAnimationFrame(() => g.current = !0)
            }
        }, [h, a.trigger, a.valueNode, c, u, v, y, b, a.dir, r]);
        d(() => S(), [S]);
        let [C, w] = M.useState();
        d(() => {
            u && w(window.getComputedStyle(u).zIndex)
        }, [u]);
        let T = M.useCallback(e => {
            e && _.current === !0 && (S(), x?.(), _.current = !1)
        }, [S, x]);
        return (0, L.jsx)(we, {
            scope: n,
            contentWrapper: c,
            shouldExpandOnScrollRef: g,
            onScrollButtonChange: T,
            children: (0, L.jsx)(`div`, {
                ref: l,
                style: {
                    display: `flex`,
                    flexDirection: `column`,
                    position: `fixed`,
                    zIndex: C
                },
                children: (0, L.jsx)(m.div, {
                    ...i,
                    ref: p,
                    style: {
                        boxSizing: `border-box`,
                        maxHeight: `100%`,
                        ...i.style
                    }
                })
            })
        })
    }, `SelectItemAlignedPosition`)),
    Ce = M.forwardRef(z(function(e, t) {
        let {
            __scopeSelect: n,
            align: r = `start`,
            collisionPadding: i = X,
            ...a
        } = e, o = K(n);
        return (0, L.jsx)(D, {
            ...o,
            ...a,
            ref: t,
            align: r,
            collisionPadding: i,
            style: {
                boxSizing: `border-box`,
                ...a.style,
                "--radix-select-content-transform-origin": `var(--radix-popper-transform-origin)`,
                "--radix-select-content-available-width": `var(--radix-popper-available-width)`,
                "--radix-select-content-available-height": `var(--radix-popper-available-height)`,
                "--radix-select-trigger-width": `var(--radix-popper-anchor-width)`,
                "--radix-select-trigger-height": `var(--radix-popper-anchor-height)`
            }
        })
    }, `SelectPopperPosition`)),
    [we, Te] = G(Y, {}),
    Ee = `SelectViewport`,
    De = M.forwardRef(z(function(e, t) {
        let {
            __scopeSelect: n,
            nonce: r,
            ...i
        } = e, a = Z(Ee, n), o = Te(Ee, n), c = s(t, a.onViewportChange), l = M.useRef(0);
        return (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsx)(`style`, {
                dangerouslySetInnerHTML: {
                    __html: `[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}`
                },
                nonce: r
            }), (0, L.jsx)(U.Slot, {
                scope: n,
                children: (0, L.jsx)(m.div, {
                    "data-radix-select-viewport": ``,
                    role: `presentation`,
                    ...i,
                    ref: c,
                    style: {
                        position: `relative`,
                        flex: 1,
                        overflow: `hidden auto`,
                        ...i.style
                    },
                    onScroll: u(i.onScroll, e => {
                        let t = e.currentTarget,
                            {
                                contentWrapper: n,
                                shouldExpandOnScrollRef: r
                            } = o;
                        if (r?.current && n) {
                            let e = Math.abs(l.current - t.scrollTop);
                            if (e > 0) {
                                let r = window.innerHeight - X * 2,
                                    i = parseFloat(n.style.minHeight),
                                    a = parseFloat(n.style.height),
                                    o = Math.max(i, a);
                                if (o < r) {
                                    let i = o + e,
                                        a = Math.min(r, i),
                                        s = i - a;
                                    n.style.height = a + `px`, n.style.bottom === `0px` && (t.scrollTop = s > 0 ? s : 0, n.style.justifyContent = `flex-end`)
                                }
                            }
                        }
                        l.current = t.scrollTop
                    })
                })
            })]
        })
    }, `SelectViewport`)),
    [Oe, ke] = G(`SelectGroup`),
    Ae = M.forwardRef(z(function(e, t) {
        let {
            __scopeSelect: n,
            ...r
        } = e, i = h();
        return (0, L.jsx)(Oe, {
            scope: n,
            id: i,
            children: (0, L.jsx)(m.div, {
                role: `group`,
                "aria-labelledby": i,
                ...r,
                ref: t
            })
        })
    }, `SelectGroup`)),
    je = `SelectLabel`,
    Me = M.forwardRef(z(function(e, t) {
        let {
            __scopeSelect: n,
            ...r
        } = e, i = ke(je, n);
        return (0, L.jsx)(m.div, {
            id: i.id,
            ...r,
            ref: t
        })
    }, `SelectLabel`)),
    Ne = `SelectItem`,
    [Pe, Fe] = G(Ne),
    Ie = M.forwardRef(z(function(e, t) {
        let {
            __scopeSelect: n,
            value: r,
            disabled: i = !1,
            textValue: a,
            ...o
        } = e, c = J(Ne, n), l = Z(Ne, n), d = c.value === r, [f, p] = M.useState(a ?? ``), [g, _] = M.useState(!1), y = v(e => l.itemRefCallback?.(e, r, i)), b = s(t, y), x = h(), S = M.useRef(`touch`), C = z(() => {
            i || (c.onValueChange(r), c.onOpenChange(!1))
        }, `handleSelect`);
        return (0, L.jsx)(Pe, {
            scope: n,
            value: r,
            disabled: i,
            textId: x,
            isSelected: d,
            onItemTextChange: M.useCallback(e => {
                p(t => t || (e?.textContent ?? ``).trim())
            }, []),
            children: (0, L.jsx)(U.ItemSlot, {
                scope: n,
                value: r,
                disabled: i,
                textValue: f,
                children: (0, L.jsx)(m.div, {
                    role: `option`,
                    "aria-labelledby": x,
                    "data-highlighted": g ? `` : void 0,
                    "aria-selected": d && g,
                    "data-state": d ? `checked` : `unchecked`,
                    "aria-disabled": i || void 0,
                    "data-disabled": i ? `` : void 0,
                    tabIndex: i ? void 0 : -1,
                    ...o,
                    ref: b,
                    onFocus: u(o.onFocus, () => _(!0)),
                    onBlur: u(o.onBlur, () => _(!1)),
                    onClick: u(o.onClick, () => {
                        S.current !== `mouse` && C()
                    }),
                    onPointerUp: u(o.onPointerUp, () => {
                        S.current === `mouse` && C()
                    }),
                    onPointerDown: u(o.onPointerDown, e => {
                        S.current = e.pointerType
                    }),
                    onPointerMove: u(o.onPointerMove, e => {
                        S.current = e.pointerType, i ? l.onItemLeave?.() : S.current === `mouse` && e.currentTarget.focus({
                            preventScroll: !0
                        })
                    }),
                    onPointerLeave: u(o.onPointerLeave, e => {
                        e.currentTarget === document.activeElement && l.onItemLeave?.()
                    }),
                    onKeyDown: u(o.onKeyDown, e => {
                        i || e.target !== e.currentTarget || (l.searchRef?.current === `` || e.key !== ` `) && (V.includes(e.key) && C(), e.key === ` ` && e.preventDefault())
                    })
                })
            })
        })
    }, `SelectItem`)),
    Q = `SelectItemText`,
    Le = M.forwardRef(z(function(e, t) {
        let {
            __scopeSelect: n,
            className: r,
            style: i,
            ...a
        } = e, o = J(Q, n), c = Z(Q, n), l = Fe(Q, n), u = oe(Q, n), [f, p] = M.useState(null), h = v(e => c.itemTextRefCallback?.(e, l.value, l.disabled)), g = s(t, p, l.onItemTextChange, h), _ = f?.textContent, y = M.useMemo(() => (0, L.jsx)(`option`, {
            value: l.value,
            disabled: l.disabled,
            children: _
        }, l.value), [l.disabled, l.value, _]), {
            onNativeOptionAdd: b,
            onNativeOptionRemove: x
        } = u;
        return d(() => (b(y), () => x(y)), [b, x, y]), (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsx)(m.span, {
                id: l.textId,
                ...a,
                ref: g
            }), l.isSelected && o.valueNode && !o.valueNodeHasChildren && !$(o.value) ? N.createPortal(a.children, o.valueNode) : null]
        })
    }, `SelectItemText`)),
    Re = `SelectItemIndicator`,
    ze = M.forwardRef(z(function(e, t) {
        let {
            __scopeSelect: n,
            ...r
        } = e;
        return Fe(Re, n).isSelected ? (0, L.jsx)(m.span, {
            "aria-hidden": !0,
            ...r,
            ref: t
        }) : null
    }, `SelectItemIndicator`)),
    Be = `SelectScrollUpButton`,
    Ve = M.forwardRef(z(function(e, t) {
        let n = Z(Be, e.__scopeSelect),
            r = Te(Be, e.__scopeSelect),
            [i, a] = M.useState(!1),
            o = s(t, r.onScrollButtonChange);
        return d(() => {
            if (n.viewport && n.isPositioned) {
                let e = function() {
                    let e = t.scrollTop > 0;
                    a(e)
                };
                z(e, `handleScroll`);
                let t = n.viewport;
                return e(), t.addEventListener(`scroll`, e), () => t.removeEventListener(`scroll`, e)
            }
        }, [n.viewport, n.isPositioned]), i ? (0, L.jsx)(We, {
            ...e,
            ref: o,
            onAutoScroll: () => {
                let {
                    viewport: e,
                    selectedItem: t
                } = n;
                e && t && (e.scrollTop -= t.offsetHeight)
            }
        }) : null
    }, `SelectScrollUpButton`)),
    He = `SelectScrollDownButton`,
    Ue = M.forwardRef(z(function(e, t) {
        let n = Z(He, e.__scopeSelect),
            r = Te(He, e.__scopeSelect),
            [i, a] = M.useState(!1),
            o = s(t, r.onScrollButtonChange);
        return d(() => {
            if (n.viewport && n.isPositioned) {
                let e = function() {
                    let e = t.scrollHeight - t.clientHeight,
                        n = Math.ceil(t.scrollTop) < e;
                    a(n)
                };
                z(e, `handleScroll`);
                let t = n.viewport;
                return e(), t.addEventListener(`scroll`, e), () => t.removeEventListener(`scroll`, e)
            }
        }, [n.viewport, n.isPositioned]), i ? (0, L.jsx)(We, {
            ...e,
            ref: o,
            onAutoScroll: () => {
                let {
                    viewport: e,
                    selectedItem: t
                } = n;
                e && t && (e.scrollTop += t.offsetHeight)
            }
        }) : null
    }, `SelectScrollDownButton`)),
    We = M.forwardRef(z(function(e, t) {
        let {
            __scopeSelect: n,
            onAutoScroll: r,
            ...i
        } = e, a = Z(`SelectScrollButton`, n), o = M.useRef(null), s = W(n), c = M.useCallback(() => {
            o.current !== null && (window.clearInterval(o.current), o.current = null)
        }, []);
        return M.useEffect(() => () => c(), [c]), d(() => {
            s().find(e => e.ref.current === document.activeElement)?.ref.current?.scrollIntoView({
                block: `nearest`
            })
        }, [s]), (0, L.jsx)(m.div, {
            "aria-hidden": !0,
            ...i,
            ref: t,
            style: {
                flexShrink: 0,
                ...i.style
            },
            onPointerDown: u(i.onPointerDown, () => {
                o.current === null && (o.current = window.setInterval(r, 50))
            }),
            onPointerMove: u(i.onPointerMove, () => {
                a.onItemLeave?.(), o.current === null && (o.current = window.setInterval(r, 50))
            }),
            onPointerLeave: u(i.onPointerLeave, () => {
                c()
            })
        })
    }, `SelectScrollButtonImpl`)),
    Ge = M.forwardRef(z(function(e, t) {
        let {
            __scopeSelect: n,
            ...r
        } = e;
        return (0, L.jsx)(m.div, {
            "aria-hidden": !0,
            ...r,
            ref: t
        })
    }, `SelectSeparator`)),
    Ke = `SelectBubbleInput`,
    qe = M.forwardRef(z(function({
        __scopeSelect: e,
        ...t
    }, n) {
        let r = J(Ke, e),
            {
                value: i,
                onValueChange: a,
                required: o,
                disabled: c,
                name: l,
                autoComplete: u,
                form: d
            } = r,
            {
                nativeOptions: f,
                nativeSelectKey: p
            } = r,
            h = M.useRef(null),
            g = s(n, h),
            _ = i ?? ``,
            v = I(_),
            y = Array.from(f).some(e => (e.props.value ?? ``) === ``);
        return M.useEffect(() => {
            let e = h.current;
            if (!e) return;
            let t = window.HTMLSelectElement.prototype,
                n = Object.getOwnPropertyDescriptor(t, `value`).set;
            if (v !== _ && n) {
                let t = new Event(`change`, {
                    bubbles: !0
                });
                n.call(e, _), e.dispatchEvent(t)
            }
        }, [v, _]), (0, L.jsxs)(m.select, {
            "aria-hidden": !0,
            required: o,
            tabIndex: -1,
            name: l,
            autoComplete: u,
            disabled: c,
            form: d,
            onChange: e => a(e.target.value),
            ...t,
            style: {
                ...A,
                ...t.style
            },
            ref: g,
            defaultValue: _,
            children: [$(i) && !y ? (0, L.jsx)(`option`, {
                value: ``
            }) : null, Array.from(f)]
        }, p)
    }, `SelectBubbleInput`));

function Je(e) {
    return typeof e == `function`
}
z(Je, `isFunction`);

function $(e) {
    return e === `` || e === void 0
}
z($, `shouldShowPlaceholder`);

function Ye(e) {
    let t = v(e),
        n = M.useRef(``),
        r = M.useRef(0),
        i = M.useCallback(e => {
            let i = n.current + e;
            t(i), z((function e(t) {
                n.current = t, window.clearTimeout(r.current), t !== `` && (r.current = window.setTimeout(() => e(``), 1e3))
            }), `updateSearch`)(i)
        }, [t]),
        a = M.useCallback(() => {
            n.current = ``, window.clearTimeout(r.current)
        }, []);
    return M.useEffect(() => () => window.clearTimeout(r.current), []), [n, i, a]
}
z(Ye, `useTypeaheadSearch`);

function Xe(e, t, n) {
    let r = t.length > 1 && Array.from(t).every(e => e === t[0]) ? t[0] : t,
        i = n ? e.indexOf(n) : -1,
        a = Ze(e, Math.max(i, 0));
    r.length === 1 && (a = a.filter(e => e !== n));
    let o = a.find(e => e.textValue.toLowerCase().startsWith(r.toLowerCase()));
    return o === n ? void 0 : o
}
z(Xe, `findNextItem`);

function Ze(e, t) {
    return e.map((n, r) => e[(t + r) % e.length])
}
z(Ze, `wrapArray`);
var Qe = ce,
    $e = Ae,
    et = fe,
    tt = M.forwardRef(({
        className: e,
        children: t,
        ...n
    }, r) => (0, L.jsxs)(ue, {
        ref: r,
        className: l(`flex min-h-11 min-w-0 w-full items-center justify-between gap-2 rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background cursor-pointer data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:min-w-0 [&>span]:text-left [&>span]:break-words [&_svg]:shrink-0`, e),
        ...n,
        children: [t, (0, L.jsx)(pe, {
            asChild: !0,
            children: (0, L.jsx)(o, {
                className: `h-4 w-4 shrink-0 opacity-50`
            })
        })]
    }));
tt.displayName = ue.displayName;
var nt = M.forwardRef(({
    className: e,
    ...t
}, n) => (0, L.jsx)(Ve, {
    ref: n,
    className: l(`flex cursor-default items-center justify-center py-1`, e),
    ...t,
    children: (0, L.jsx)(j, {
        className: `h-4 w-4`
    })
}));
nt.displayName = Ve.displayName;
var rt = M.forwardRef(({
    className: e,
    ...t
}, n) => (0, L.jsx)(Ue, {
    ref: n,
    className: l(`flex cursor-default items-center justify-center py-1`, e),
    ...t,
    children: (0, L.jsx)(o, {
        className: `h-4 w-4`
    })
}));
rt.displayName = Ue.displayName;
var it = M.forwardRef(({
    className: e,
    children: t,
    position: n = `popper`,
    ...r
}, i) => (0, L.jsx)(ge, {
    children: (0, L.jsxs)(_e, {
        ref: i,
        className: l(`relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)`, n === `popper` && `data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1`, e),
        position: n,
        ...r,
        children: [(0, L.jsx)(nt, {}), (0, L.jsx)(De, {
            className: l(`p-1`, n === `popper` && `h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]`),
            children: t
        }), (0, L.jsx)(rt, {})]
    })
}));
it.displayName = _e.displayName;
var at = M.forwardRef(({
    className: e,
    ...t
}, n) => (0, L.jsx)(Me, {
    ref: n,
    className: l(`px-2 py-1.5 text-sm font-semibold`, e),
    ...t
}));
at.displayName = Me.displayName;
var ot = M.forwardRef(({
    className: e,
    children: t,
    ...n
}, r) => (0, L.jsxs)(Ie, {
    ref: r,
    className: l(`relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50`, e),
    ...n,
    children: [(0, L.jsx)(`span`, {
        className: `absolute right-2 flex h-3.5 w-3.5 items-center justify-center`,
        children: (0, L.jsx)(ze, {
            children: (0, L.jsx)(a, {
                className: `h-4 w-4`
            })
        })
    }), (0, L.jsx)(Le, {
        children: t
    })]
}));
ot.displayName = Ie.displayName;
var st = M.forwardRef(({
    className: e,
    ...t
}, n) => (0, L.jsx)(Ge, {
    ref: n,
    className: l(`-mx-1 my-1 h-px bg-muted`, e),
    ...t
}));
st.displayName = Ge.displayName;
export {
    at as a, I as c, ot as i, P as l, it as n, tt as o, $e as r, et as s, Qe as t, j as u
};