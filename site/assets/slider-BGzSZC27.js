import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    c as r,
    l as i
} from "./select-DBx0do0-.js";
import {
    i as a
} from "./dist-BobFCjoG.js";
import {
    t as o
} from "./utils-B6KiDbIe.js";
import {
    i as s,
    r as c,
    t as l
} from "./dist-B7Y9DGmZ.js";
import {
    t as u
} from "./dist-D3q3GLHU.js";
import {
    t as d
} from "./dist-DyDh62_g.js";
import {
    n as f,
    t as p
} from "./dist-D_gHAEmz.js";
var m = e(t(), 1),
    h = n(),
    g = Object.defineProperty,
    _ = (e, t) => g(e, `name`, {
        value: t,
        configurable: !0
    }),
    v = [`PageUp`, `PageDown`],
    y = [`ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight`],
    b = {
        "from-left": [`Home`, `PageDown`, `ArrowDown`, `ArrowLeft`],
        "from-right": [`Home`, `PageDown`, `ArrowDown`, `ArrowRight`],
        "from-bottom": [`Home`, `PageDown`, `ArrowDown`, `ArrowLeft`],
        "from-top": [`Home`, `PageDown`, `ArrowUp`, `ArrowLeft`]
    },
    x = `Slider`,
    [S, C, w] = f(x),
    [T, E] = c(x, [w]),
    [ee, D] = T(x),
    O = m.forwardRef(_(function(e, t) {
        let {
            name: n,
            min: r = 0,
            max: o = 100,
            step: c = 1,
            orientation: u = `horizontal`,
            disabled: d = !1,
            minStepsBetweenThumbs: f = 0,
            defaultValue: p = [r],
            value: g,
            onValueChange: b = _(() => {}, `onValueChange`),
            onValueCommit: x = _(() => {}, `onValueCommit`),
            inverted: C = !1,
            form: w,
            ...T
        } = e, E = m.useRef(new Set), D = m.useRef(0), O = m.useRef(!1), k = u === `horizontal` ? te : ne, [A, j] = m.useState(null), M = a(t, j), [N = [], P] = l({
            prop: g,
            defaultProp: p,
            onChange: _(e => {
                [...E.current][D.current]?.focus({
                    preventScroll: !0,
                    focusVisible: O.current
                }), O.current = !1, b(e)
            }, `onChange`)
        }), F = m.useRef(N), I = m.useRef(N);
        m.useEffect(() => {
            let e = w ? A?.ownerDocument.getElementById(w) : A?.closest(`form`);
            if (e instanceof HTMLFormElement) {
                let t = _(() => P(I.current), `reset`);
                return e.addEventListener(`reset`, t), () => e.removeEventListener(`reset`, t)
            }
        }, [A, w, P]);

        function L(e) {
            B(e, W(N, e))
        }
        _(L, `handleSlideStart`);

        function R(e) {
            B(e, D.current)
        }
        _(R, `handleSlideMove`);

        function z() {
            String(N) !== String(F.current) && x(N)
        }
        _(z, `handleSlideEnd`);

        function B(e, t, {
            commit: n
        } = {
            commit: !1
        }) {
            let a = Y(c),
                s = X(Math.round((e - r) / c) * c + r, a),
                l = i(s, [r, o]);
            P((e = []) => {
                let r = V(e, l, t);
                if (q(r, f * c)) {
                    D.current = r.indexOf(l);
                    let t = String(r) !== String(e);
                    return t && n && x(r), t ? r : e
                }
                return e
            })
        }
        return _(B, `updateValues`), (0, h.jsx)(ee, {
            scope: e.__scopeSlider,
            name: n,
            disabled: d,
            min: r,
            max: o,
            valueIndexToChangeRef: D,
            thumbs: E.current,
            values: N,
            orientation: u,
            form: w,
            children: (0, h.jsx)(S.Provider, {
                scope: e.__scopeSlider,
                children: (0, h.jsx)(S.Slot, {
                    scope: e.__scopeSlider,
                    children: (0, h.jsx)(k, {
                        "aria-disabled": d,
                        "data-disabled": d ? `` : void 0,
                        ...T,
                        ref: M,
                        onPointerDown: s(T.onPointerDown, () => {
                            d || (F.current = N, O.current = !1)
                        }),
                        min: r,
                        max: o,
                        inverted: C,
                        onSlideStart: d ? void 0 : L,
                        onSlideMove: d ? void 0 : R,
                        onSlideEnd: d ? void 0 : z,
                        onHomeKeyDown: () => {
                            d || (O.current = !0, B(r, 0, {
                                commit: !0
                            }))
                        },
                        onEndKeyDown: () => {
                            d || (O.current = !0, B(o, N.length - 1, {
                                commit: !0
                            }))
                        },
                        onStepKeyDown: ({
                            event: e,
                            direction: t
                        }) => {
                            if (!d) {
                                O.current = !0;
                                let n = v.includes(e.key) || e.shiftKey && y.includes(e.key) ? 10 : 1,
                                    i = D.current,
                                    a = N[i];
                                B(Z(a, {
                                    min: r,
                                    step: c,
                                    direction: t,
                                    multiplier: n
                                }), i, {
                                    commit: !0
                                })
                            }
                        }
                    })
                })
            })
        })
    }, `Slider`)),
    [k, A] = T(x, {
        startEdge: `left`,
        endEdge: `right`,
        size: `width`,
        direction: 1
    }),
    te = m.forwardRef(_(function(e, t) {
        let {
            min: n,
            max: r,
            dir: i,
            inverted: o,
            onSlideStart: s,
            onSlideMove: c,
            onSlideEnd: l,
            onStepKeyDown: u,
            ...d
        } = e, [f, g] = m.useState(null), v = a(t, g), y = m.useRef(void 0), x = p(i), S = x === `ltr`, C = S && !o || !S && o;

        function w(e) {
            let t = y.current || f.getBoundingClientRect(),
                i = J([0, t.width], C ? [n, r] : [r, n]);
            return y.current = t, i(e - t.left)
        }
        return _(w, `getValueFromPointer`), (0, h.jsx)(k, {
            scope: e.__scopeSlider,
            startEdge: C ? `left` : `right`,
            endEdge: C ? `right` : `left`,
            direction: C ? 1 : -1,
            size: `width`,
            children: (0, h.jsx)(j, {
                dir: x,
                "data-orientation": `horizontal`,
                ...d,
                ref: v,
                style: {
                    ...d.style,
                    "--radix-slider-thumb-transform": `translateX(-50%)`
                },
                onSlideStart: e => {
                    let t = w(e.clientX);
                    s?.(t)
                },
                onSlideMove: e => {
                    let t = w(e.clientX);
                    c?.(t)
                },
                onSlideEnd: () => {
                    y.current = void 0, l?.()
                },
                onStepKeyDown: e => {
                    let t = b[C ? `from-left` : `from-right`].includes(e.key);
                    u?.({
                        event: e,
                        direction: t ? -1 : 1
                    })
                }
            })
        })
    }, `SliderHorizontal`)),
    ne = m.forwardRef(_(function(e, t) {
        let {
            min: n,
            max: r,
            inverted: i,
            onSlideStart: o,
            onSlideMove: s,
            onSlideEnd: c,
            onStepKeyDown: l,
            ...u
        } = e, d = m.useRef(null), f = a(t, d), p = m.useRef(void 0), g = !i;

        function v(e) {
            let t = p.current || d.current.getBoundingClientRect(),
                i = J([0, t.height], g ? [r, n] : [n, r]);
            return p.current = t, i(e - t.top)
        }
        return _(v, `getValueFromPointer`), (0, h.jsx)(k, {
            scope: e.__scopeSlider,
            startEdge: g ? `bottom` : `top`,
            endEdge: g ? `top` : `bottom`,
            size: `height`,
            direction: g ? 1 : -1,
            children: (0, h.jsx)(j, {
                "data-orientation": `vertical`,
                ...u,
                ref: f,
                style: {
                    ...u.style,
                    "--radix-slider-thumb-transform": `translateY(50%)`
                },
                onSlideStart: e => {
                    let t = v(e.clientY);
                    o?.(t)
                },
                onSlideMove: e => {
                    let t = v(e.clientY);
                    s?.(t)
                },
                onSlideEnd: () => {
                    p.current = void 0, c?.()
                },
                onStepKeyDown: e => {
                    let t = b[g ? `from-bottom` : `from-top`].includes(e.key);
                    l?.({
                        event: e,
                        direction: t ? -1 : 1
                    })
                }
            })
        })
    }, `SliderVertical`)),
    j = m.forwardRef(_(function(e, t) {
        let {
            __scopeSlider: n,
            onSlideStart: r,
            onSlideMove: i,
            onSlideEnd: a,
            onHomeKeyDown: o,
            onEndKeyDown: c,
            onStepKeyDown: l,
            ...u
        } = e, f = D(x, n);
        return (0, h.jsx)(d.span, {
            ...u,
            ref: t,
            onKeyDown: s(e.onKeyDown, e => {
                e.key === `Home` ? (o(e), e.preventDefault()) : e.key === `End` ? (c(e), e.preventDefault()) : v.concat(y).includes(e.key) && (l(e), e.preventDefault())
            }),
            onPointerDown: s(e.onPointerDown, e => {
                let t = e.target;
                t.setPointerCapture(e.pointerId), e.preventDefault(), f.thumbs.has(t) ? t.focus({
                    preventScroll: !0,
                    focusVisible: !1
                }) : r(e)
            }),
            onPointerMove: s(e.onPointerMove, e => {
                e.target.hasPointerCapture(e.pointerId) && i(e)
            }),
            onPointerUp: s(e.onPointerUp, e => {
                let t = e.target;
                t.hasPointerCapture(e.pointerId) && (t.releasePointerCapture(e.pointerId), a(e))
            })
        })
    }, `SliderImpl`)),
    M = `SliderTrack`,
    N = m.forwardRef(_(function(e, t) {
        let {
            __scopeSlider: n,
            ...r
        } = e, i = D(M, n);
        return (0, h.jsx)(d.span, {
            "data-disabled": i.disabled ? `` : void 0,
            "data-orientation": i.orientation,
            ...r,
            ref: t
        })
    }, `SliderTrack`)),
    P = `SliderRange`,
    F = m.forwardRef(_(function(e, t) {
        let {
            __scopeSlider: n,
            ...r
        } = e, i = D(P, n), o = A(P, n), s = m.useRef(null), c = a(t, s), l = i.values.length, u = i.values.map(e => H(e, i.min, i.max)), f = l > 1 ? Math.min(...u) : 0, p = 100 - Math.max(...u);
        return (0, h.jsx)(d.span, {
            "data-orientation": i.orientation,
            "data-disabled": i.disabled ? `` : void 0,
            ...r,
            ref: c,
            style: {
                ...e.style,
                [o.startEdge]: f + `%`,
                [o.endEdge]: p + `%`
            }
        })
    }, `SliderRange`)),
    [I, L] = T(`SliderThumb`),
    R = `SliderThumbProvider`;

function z(e) {
    let {
        __scopeSlider: t,
        name: n,
        children: r,
        internal_do_not_use_render: i
    } = e, a = D(R, t), o = C(t), [s, c] = m.useState(null), l = m.useMemo(() => s ? o().findIndex(e => e.ref.current === s) : -1, [o, s]), d = u(s), f = !s || !!a.form || !!s.closest(`form`), p = a.values[l], g = n ?? (a.name ? a.name + (a.values.length > 1 ? `[]` : ``) : void 0), _ = p === void 0 ? 0 : H(p, a.min, a.max);
    m.useEffect(() => {
        if (s) return a.thumbs.add(s), () => {
            a.thumbs.delete(s)
        }
    }, [s, a.thumbs]);
    let v = {
        value: p,
        name: g,
        form: a.form,
        isFormControl: f,
        index: l,
        thumb: s,
        onThumbChange: c,
        percent: _,
        size: d
    };
    return (0, h.jsx)(I, {
        scope: t,
        ...v,
        children: Q(i) ? i(v) : r
    })
}
_(z, `SliderThumbProvider`);
var B = `SliderThumbTrigger`,
    re = m.forwardRef(_(function(e, t) {
        let {
            __scopeSlider: n,
            ...r
        } = e, i = D(B, n), o = A(B, n), {
            index: c,
            value: l,
            percent: u,
            size: f,
            onThumbChange: p
        } = L(B, n), m = a(t, p), g = U(c, i.values.length), _ = f?.[o.size], v = _ ? G(_, u, o.direction) : 0;
        return (0, h.jsx)(`span`, {
            style: {
                transform: `var(--radix-slider-thumb-transform)`,
                position: `absolute`,
                [o.startEdge]: `calc(${u}% + ${v}px)`
            },
            children: (0, h.jsx)(S.ItemSlot, {
                scope: n,
                children: (0, h.jsx)(d.span, {
                    role: `slider`,
                    "aria-label": e[`aria-label`] || g,
                    "aria-valuemin": i.min,
                    "aria-valuenow": l,
                    "aria-valuemax": i.max,
                    "aria-orientation": i.orientation,
                    "data-orientation": i.orientation,
                    "data-disabled": i.disabled ? `` : void 0,
                    tabIndex: i.disabled ? void 0 : 0,
                    ...r,
                    ref: m,
                    style: l === void 0 ? {
                        display: `none`
                    } : e.style,
                    onFocus: s(e.onFocus, () => {
                        i.valueIndexToChangeRef.current = c
                    })
                })
            })
        })
    }, `SliderThumbTrigger`)),
    ie = m.forwardRef(_(function(e, t) {
        let {
            __scopeSlider: n,
            name: r,
            ...i
        } = e;
        return (0, h.jsx)(z, {
            __scopeSlider: n,
            name: r,
            internal_do_not_use_render: ({
                index: e,
                isFormControl: r
            }) => (0, h.jsxs)(h.Fragment, {
                children: [(0, h.jsx)(re, {
                    ...i,
                    ref: t,
                    __scopeSlider: n
                }), r ? (0, h.jsx)(oe, {
                    __scopeSlider: n
                }, e) : null]
            })
        })
    }, `SliderThumb`)),
    ae = `SliderBubbleInput`,
    oe = m.forwardRef(_(function({
        __scopeSlider: e,
        ...t
    }, n) {
        let {
            value: i,
            name: o,
            form: s
        } = L(ae, e), c = m.useRef(null), l = a(c, n), u = r(i);
        return m.useEffect(() => {
            let e = c.current;
            if (!e) return;
            let t = window.HTMLInputElement.prototype,
                n = Object.getOwnPropertyDescriptor(t, `value`).set;
            if (u !== i && n) {
                let t = new Event(`input`, {
                    bubbles: !0
                });
                n.call(e, i), e.dispatchEvent(t)
            }
        }, [u, i]), (0, h.jsx)(d.input, {
            style: {
                display: `none`
            },
            name: o,
            form: s,
            ...t,
            ref: l,
            defaultValue: i
        })
    }, `SliderBubbleInput`));

function V(e = [], t, n) {
    let r = [...e];
    return r[n] = t, r.sort((e, t) => e - t)
}
_(V, `getNextSortedValues`);

function H(e, t, n) {
    let r = 100 / (n - t) * (e - t);
    return i(r, [0, 100])
}
_(H, `convertValueToPercentage`);

function U(e, t) {
    if (t > 2) return `Value ${e+1} of ${t}`;
    if (t === 2) return [`Minimum`, `Maximum`][e]
}
_(U, `getLabel`);

function W(e, t) {
    if (e.length === 1) return 0;
    let n = e.map(e => Math.abs(e - t)),
        r = Math.min(...n);
    return n.indexOf(r)
}
_(W, `getClosestValueIndex`);

function G(e, t, n) {
    let r = e / 2;
    return (r - J([0, 50], [0, r])(t) * n) * n
}
_(G, `getThumbInBoundsOffset`);

function K(e) {
    return e.slice(0, -1).map((t, n) => e[n + 1] - t)
}
_(K, `getStepsBetweenValues`);

function q(e, t) {
    if (t > 0) {
        let n = K(e);
        return Math.min(...n) >= t
    }
    return !0
}
_(q, `hasMinStepsBetweenValues`);

function J(e, t) {
    return n => {
        if (e[0] === e[1] || t[0] === t[1]) return t[0];
        let r = (t[1] - t[0]) / (e[1] - e[0]);
        return t[0] + r * (n - e[0])
    }
}
_(J, `linearScale`);

function Y(e) {
    if (!Number.isFinite(e)) return 0;
    let t = e.toString();
    if (t.includes(`e`)) {
        let [e, n] = t.split(`e`), r = e.split(`.`)[1] || ``, i = Number(n);
        return Math.max(0, r.length - i)
    }
    let n = t.split(`.`)[1];
    return n ? n.length : 0
}
_(Y, `getDecimalCount`);

function X(e, t) {
    let n = 10 ** t;
    return Math.round(e * n) / n
}
_(X, `roundValue`);

function Z(e, {
    min: t,
    step: n,
    direction: r,
    multiplier: i
}) {
    let a = Y(n),
        o = (e - t) / n,
        s = Math.round(o),
        c = X(s * n + t, a) === X(e, a),
        l;
    return l = c ? s + i * r : r > 0 ? Math.ceil(o) : Math.floor(o), X(l * n + t, a)
}
_(Z, `getNextStepValue`);

function Q(e) {
    return typeof e == `function`
}
_(Q, `isFunction`);
var $ = m.forwardRef(({
    className: e,
    ...t
}, n) => (0, h.jsxs)(O, {
    ref: n,
    className: o(`relative flex w-full touch-none select-none items-center`, e),
    ...t,
    children: [(0, h.jsx)(N, {
        className: `relative h-1.5 w-full grow overflow-hidden rounded-full bg-primary/20`,
        children: (0, h.jsx)(F, {
            className: `absolute h-full bg-primary`
        })
    }), (0, h.jsx)(ie, {
        className: `block h-4 w-4 rounded-full border border-primary/50 bg-background shadow transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50`
    })]
}));
$.displayName = O.displayName;
export {
    $ as t
};