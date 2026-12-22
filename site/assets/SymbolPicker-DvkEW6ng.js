import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    n as r,
    r as i
} from "./dist-u0zabGr-.js";
import {
    t as a
} from "./useRouteContext-Dph7bum_.js";
import {
    t as o
} from "./useQuery-DZX1ORc6.js";
import {
    t as s
} from "./useMutation-CPeVjqYG.js";
import {
    n as c
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    c as l,
    m as u
} from "./locale-C6Q0WA3I.js";
import {
    a as d
} from "./i18n-2qSmU8WZ.js";
import {
    t as f
} from "./chevron-down-B_KkDbyl.js";
import {
    t as p
} from "./search-58ec5HxR.js";
import {
    t as m
} from "./star-D1GZJ1Qo.js";
import {
    t as h
} from "./utils-B6KiDbIe.js";
import {
    t as g
} from "./button-D_zBAAAP.js";
import {
    t as _
} from "./input-Dd2LDwMy.js";
import {
    a as v,
    c as y,
    i as b,
    n as x,
    o as S,
    r as C,
    s as w,
    t as T
} from "./dist-0vKyVDda.js";
import {
    a as E,
    i as D,
    n as ee,
    o as te,
    t as O
} from "./symbol-tabs-BnF0t3GU.js";
import {
    d as k
} from "./mt5-orders-DYW_glTX.js";
import {
    n as ne,
    r as re,
    t as A
} from "./popover-Dxme93em.js";
var j = n(),
    M = e(t(), 1),
    N = 768;

function P() {
    let [e, t] = M.useState(void 0);
    return M.useEffect(() => {
        let e = window.matchMedia(`(max-width: 767px)`),
            n = () => {
                t(window.innerWidth < N)
            };
        return e.addEventListener(`change`, n), t(window.innerWidth < N), () => e.removeEventListener(`change`, n)
    }, []), !!e
}

function F(e) {
    if (!e || typeof document > `u`) return;
    let t = document.head || document.getElementsByTagName(`head`)[0],
        n = document.createElement(`style`);
    n.type = `text/css`, t.appendChild(n), n.styleSheet ? n.styleSheet.cssText = e : n.appendChild(document.createTextNode(e))
}
var ie = M.createContext({
        drawerRef: {
            current: null
        },
        overlayRef: {
            current: null
        },
        onPress: () => {},
        onRelease: () => {},
        onDrag: () => {},
        onNestedDrag: () => {},
        onNestedOpenChange: () => {},
        onNestedRelease: () => {},
        openProp: void 0,
        dismissible: !1,
        isOpen: !1,
        isDragging: !1,
        keyboardIsOpen: {
            current: !1
        },
        snapPointsOffset: null,
        snapPoints: null,
        handleOnly: !1,
        modal: !1,
        shouldFade: !1,
        activeSnapPoint: null,
        onOpenChange: () => {},
        setActiveSnapPoint: () => {},
        closeDrawer: () => {},
        direction: `bottom`,
        shouldAnimate: {
            current: !0
        },
        shouldScaleBackground: !1,
        setBackgroundColorOnScale: !0,
        noBodyStyles: !1,
        container: null,
        autoFocus: !1
    }),
    I = () => {
        let e = M.useContext(ie);
        if (!e) throw Error(`useDrawerContext must be used within a Drawer.Root`);
        return e
    };
F(`[data-vaul-drawer]{touch-action:none;will-change:transform;transition:transform .5s cubic-bezier(.32, .72, 0, 1);animation-duration:.5s;animation-timing-function:cubic-bezier(0.32,0.72,0,1)}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=bottom][data-state=open]{animation-name:slideFromBottom}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=bottom][data-state=closed]{animation-name:slideToBottom}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=top][data-state=open]{animation-name:slideFromTop}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=top][data-state=closed]{animation-name:slideToTop}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=left][data-state=open]{animation-name:slideFromLeft}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=left][data-state=closed]{animation-name:slideToLeft}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=right][data-state=open]{animation-name:slideFromRight}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=right][data-state=closed]{animation-name:slideToRight}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=bottom]{transform:translate3d(0,var(--initial-transform,100%),0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=top]{transform:translate3d(0,calc(var(--initial-transform,100%) * -1),0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=left]{transform:translate3d(calc(var(--initial-transform,100%) * -1),0,0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=right]{transform:translate3d(var(--initial-transform,100%),0,0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=top]{transform:translate3d(0,var(--snap-point-height,0),0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=bottom]{transform:translate3d(0,var(--snap-point-height,0),0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=left]{transform:translate3d(var(--snap-point-height,0),0,0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=right]{transform:translate3d(var(--snap-point-height,0),0,0)}[data-vaul-overlay][data-vaul-snap-points=false]{animation-duration:.5s;animation-timing-function:cubic-bezier(0.32,0.72,0,1)}[data-vaul-overlay][data-vaul-snap-points=false][data-state=open]{animation-name:fadeIn}[data-vaul-overlay][data-state=closed]{animation-name:fadeOut}[data-vaul-animate=false]{animation:none!important}[data-vaul-overlay][data-vaul-snap-points=true]{opacity:0;transition:opacity .5s cubic-bezier(.32, .72, 0, 1)}[data-vaul-overlay][data-vaul-snap-points=true]{opacity:1}[data-vaul-drawer]:not([data-vaul-custom-container=true])::after{content:'';position:absolute;background:inherit;background-color:inherit}[data-vaul-drawer][data-vaul-drawer-direction=top]::after{top:initial;bottom:100%;left:0;right:0;height:200%}[data-vaul-drawer][data-vaul-drawer-direction=bottom]::after{top:100%;bottom:initial;left:0;right:0;height:200%}[data-vaul-drawer][data-vaul-drawer-direction=left]::after{left:initial;right:100%;top:0;bottom:0;width:200%}[data-vaul-drawer][data-vaul-drawer-direction=right]::after{left:100%;right:initial;top:0;bottom:0;width:200%}[data-vaul-overlay][data-vaul-snap-points=true]:not([data-vaul-snap-points-overlay=true]):not(
[data-state=closed]
){opacity:0}[data-vaul-overlay][data-vaul-snap-points-overlay=true]{opacity:1}[data-vaul-handle]{display:block;position:relative;opacity:.7;background:#e2e2e4;margin-left:auto;margin-right:auto;height:5px;width:32px;border-radius:1rem;touch-action:pan-y}[data-vaul-handle]:active,[data-vaul-handle]:hover{opacity:1}[data-vaul-handle-hitarea]{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:max(100%,2.75rem);height:max(100%,2.75rem);touch-action:inherit}@media (hover:hover) and (pointer:fine){[data-vaul-drawer]{user-select:none}}@media (pointer:fine){[data-vaul-handle-hitarea]:{width:100%;height:100%}}@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes fadeOut{to{opacity:0}}@keyframes slideFromBottom{from{transform:translate3d(0,var(--initial-transform,100%),0)}to{transform:translate3d(0,0,0)}}@keyframes slideToBottom{to{transform:translate3d(0,var(--initial-transform,100%),0)}}@keyframes slideFromTop{from{transform:translate3d(0,calc(var(--initial-transform,100%) * -1),0)}to{transform:translate3d(0,0,0)}}@keyframes slideToTop{to{transform:translate3d(0,calc(var(--initial-transform,100%) * -1),0)}}@keyframes slideFromLeft{from{transform:translate3d(calc(var(--initial-transform,100%) * -1),0,0)}to{transform:translate3d(0,0,0)}}@keyframes slideToLeft{to{transform:translate3d(calc(var(--initial-transform,100%) * -1),0,0)}}@keyframes slideFromRight{from{transform:translate3d(var(--initial-transform,100%),0,0)}to{transform:translate3d(0,0,0)}}@keyframes slideToRight{to{transform:translate3d(var(--initial-transform,100%),0,0)}}`);

function ae() {
    let e = navigator.userAgent;
    return typeof window < `u` && (/Firefox/.test(e) && /Mobile/.test(e) || /FxiOS/.test(e))
}

function oe() {
    return z(/^Mac/)
}

function se() {
    return z(/^iPhone/)
}

function L() {
    return /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
}

function R() {
    return z(/^iPad/) || oe() && navigator.maxTouchPoints > 1
}

function ce() {
    return se() || R()
}

function z(e) {
    return typeof window < `u` && window.navigator != null ? e.test(window.navigator.platform) : void 0
}
var le = 24,
    B = typeof window < `u` ? M.useLayoutEffect : M.useEffect;

function ue(...e) {
    return (...t) => {
        for (let n of e) typeof n == `function` && n(...t)
    }
}
var V = typeof document < `u` && window.visualViewport;

function H(e) {
    let t = window.getComputedStyle(e);
    return /(auto|scroll)/.test(t.overflow + t.overflowX + t.overflowY)
}

function de(e) {
    for (H(e) && (e = e.parentElement); e && !H(e);) e = e.parentElement;
    return e || document.scrollingElement || document.documentElement
}
var fe = new Set([`checkbox`, `radio`, `range`, `color`, `file`, `image`, `button`, `submit`, `reset`]),
    U = 0,
    pe;

function me(e = {}) {
    let {
        isDisabled: t
    } = e;
    B(() => {
        if (!t) return U++, U === 1 && ce() && (pe = W()), () => {
            U--, U === 0 && pe?.()
        }
    }, [t])
}

function W() {
    let e, t = 0,
        n = n => {
            e = de(n.target), (e !== document.documentElement || e !== document.body) && (t = n.changedTouches[0].pageY)
        },
        r = n => {
            if (!e || e === document.documentElement || e === document.body) {
                n.preventDefault();
                return
            }
            let r = n.changedTouches[0].pageY,
                i = e.scrollTop,
                a = e.scrollHeight - e.clientHeight;
            a !== 0 && ((i <= 0 && r > t || i >= a && r < t) && n.preventDefault(), t = r)
        },
        i = e => {
            let t = e.target;
            ge(t) && t !== document.activeElement && (e.preventDefault(), t.style.transform = `translateY(-2000px)`, t.focus(), requestAnimationFrame(() => {
                t.style.transform = ``
            }))
        },
        a = e => {
            let t = e.target;
            ge(t) && (t.style.transform = `translateY(-2000px)`, requestAnimationFrame(() => {
                t.style.transform = ``, V && (V.height < window.innerHeight ? requestAnimationFrame(() => {
                    K(t)
                }) : V.addEventListener(`resize`, () => K(t), {
                    once: !0
                }))
            }))
        },
        o = () => {
            window.scrollTo(0, 0)
        },
        s = window.pageXOffset,
        c = window.pageYOffset,
        l = ue(he(document.documentElement, `paddingRight`, `${window.innerWidth-document.documentElement.clientWidth}px`));
    window.scrollTo(0, 0);
    let u = ue(G(document, `touchstart`, n, {
        passive: !1,
        capture: !0
    }), G(document, `touchmove`, r, {
        passive: !1,
        capture: !0
    }), G(document, `touchend`, i, {
        passive: !1,
        capture: !0
    }), G(document, `focus`, a, !0), G(window, `scroll`, o));
    return () => {
        l(), u(), window.scrollTo(s, c)
    }
}

function he(e, t, n) {
    let r = e.style[t];
    return e.style[t] = n, () => {
        e.style[t] = r
    }
}

function G(e, t, n, r) {
    return e.addEventListener(t, n, r), () => {
        e.removeEventListener(t, n, r)
    }
}

function K(e) {
    let t = document.scrollingElement || document.documentElement;
    for (; e && e !== t;) {
        let t = de(e);
        if (t !== document.documentElement && t !== document.body && t !== e) {
            let n = t.getBoundingClientRect().top,
                r = e.getBoundingClientRect().top;
            e.getBoundingClientRect().bottom > t.getBoundingClientRect().bottom + le && (t.scrollTop += r - n)
        }
        e = t.parentElement
    }
}

function ge(e) {
    return e instanceof HTMLInputElement && !fe.has(e.type) || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable
}

function _e(e, t) {
    typeof e == `function` ? e(t) : e != null && (e.current = t)
}

function ve(...e) {
    return t => e.forEach(e => _e(e, t))
}

function ye(...e) {
    return M.useCallback(ve(...e), e)
}
var be = new WeakMap;

function q(e, t, n = !1) {
    if (!e || !(e instanceof HTMLElement)) return;
    let r = {};
    Object.entries(t).forEach(([t, n]) => {
        if (t.startsWith(`--`)) {
            e.style.setProperty(t, n);
            return
        }
        r[t] = e.style[t], e.style[t] = n
    }), !n && be.set(e, r)
}

function xe(e, t) {
    if (!e || !(e instanceof HTMLElement)) return;
    let n = be.get(e);
    n && (e.style[t] = n[t])
}
var J = e => {
    switch (e) {
        case `top`:
        case `bottom`:
            return !0;
        case `left`:
        case `right`:
            return !1;
        default:
            return e
    }
};

function Se(e, t) {
    if (!e) return null;
    let n = window.getComputedStyle(e),
        r = n.transform || n.webkitTransform || n.mozTransform,
        i = r.match(/^matrix3d\((.+)\)$/);
    return i ? parseFloat(i[1].split(`, `)[J(t) ? 13 : 12]) : (i = r.match(/^matrix\((.+)\)$/), i ? parseFloat(i[1].split(`, `)[J(t) ? 5 : 4]) : null)
}

function Ce(e) {
    return 8 * (Math.log(e + 1) - 2)
}

function Y(e, t) {
    if (!e) return () => {};
    let n = e.style.cssText;
    return Object.assign(e.style, t), () => {
        e.style.cssText = n
    }
}
var X = {
        DURATION: .5,
        EASE: [.32, .72, 0, 1]
    },
    we = .4,
    Te = .25,
    Ee = 100,
    De = 8,
    Oe = 16,
    ke = 26,
    Ae = `vaul-dragging`;

function je(e) {
    let t = M.useRef(e);
    return M.useEffect(() => {
        t.current = e
    }), M.useMemo(() => (...e) => t.current == null ? void 0 : t.current.call(t, ...e), [])
}

function Me({
    defaultProp: e,
    onChange: t
}) {
    let n = M.useState(e),
        [r] = n,
        i = M.useRef(r),
        a = je(t);
    return M.useEffect(() => {
        i.current !== r && (a(r), i.current = r)
    }, [r, i, a]), n
}

function Ne({
    prop: e,
    defaultProp: t,
    onChange: n = () => {}
}) {
    let [r, i] = Me({
        defaultProp: t,
        onChange: n
    }), a = e !== void 0, o = a ? e : r, s = je(n);
    return [o, M.useCallback(t => {
        if (a) {
            let n = typeof t == `function` ? t(e) : t;
            n !== e && s(n)
        } else i(t)
    }, [a, e, i, s])]
}

function Pe({
    activeSnapPointProp: e,
    setActiveSnapPointProp: t,
    snapPoints: n,
    drawerRef: r,
    overlayRef: i,
    fadeFromIndex: a,
    onSnapPointChange: o,
    direction: s = `bottom`,
    container: c,
    snapToSequentialPoint: l
}) {
    let [u, d] = Ne({
        prop: e,
        defaultProp: n?.[0],
        onChange: t
    }), [f, p] = M.useState(typeof window < `u` ? {
        innerWidth: window.innerWidth,
        innerHeight: window.innerHeight
    } : void 0);
    M.useEffect(() => {
        function e() {
            p({
                innerWidth: window.innerWidth,
                innerHeight: window.innerHeight
            })
        }
        return window.addEventListener(`resize`, e), () => window.removeEventListener(`resize`, e)
    }, []);
    let m = M.useMemo(() => u === n?.[n.length - 1] || null, [n, u]),
        h = M.useMemo(() => n?.findIndex(e => e === u) ?? null, [n, u]),
        g = n && n.length > 0 && (a || a === 0) && !Number.isNaN(a) && n[a] === u || !n,
        _ = M.useMemo(() => {
            let e = c ? {
                width: c.getBoundingClientRect().width,
                height: c.getBoundingClientRect().height
            } : typeof window < `u` ? {
                width: window.innerWidth,
                height: window.innerHeight
            } : {
                width: 0,
                height: 0
            };
            return n?.map(t => {
                let n = typeof t == `string`,
                    r = 0;
                if (n && (r = parseInt(t, 10)), J(s)) {
                    let i = n ? r : f ? t * e.height : 0;
                    return f ? s === `bottom` ? e.height - i : -e.height + i : i
                }
                let i = n ? r : f ? t * e.width : 0;
                return f ? s === `right` ? e.width - i : -e.width + i : i
            }) ?? []
        }, [n, f, c]),
        v = M.useMemo(() => h === null ? null : _?.[h], [_, h]),
        y = M.useCallback(e => {
            let t = _?.findIndex(t => t === e) ?? null;
            o(t), q(r.current, {
                transition: `transform ${X.DURATION}s cubic-bezier(${X.EASE.join(`,`)})`,
                transform: J(s) ? `translate3d(0, ${e}px, 0)` : `translate3d(${e}px, 0, 0)`
            }), _ && t !== _.length - 1 && a !== void 0 && t !== a && t < a ? q(i.current, {
                transition: `opacity ${X.DURATION}s cubic-bezier(${X.EASE.join(`,`)})`,
                opacity: `0`
            }) : q(i.current, {
                transition: `opacity ${X.DURATION}s cubic-bezier(${X.EASE.join(`,`)})`,
                opacity: `1`
            }), d(n?.[Math.max(t, 0)])
        }, [r.current, n, _, a, i, d]);
    M.useEffect(() => {
        if (u || e) {
            let t = n?.findIndex(t => t === e || t === u) ?? -1;
            _ && t !== -1 && typeof _[t] == `number` && y(_[t])
        }
    }, [u, e, n, _, y]);

    function b({
        draggedDistance: e,
        closeDrawer: t,
        velocity: r,
        dismissible: o
    }) {
        if (a === void 0) return;
        let c = s === `bottom` || s === `right` ? (v ?? 0) - e : (v ?? 0) + e,
            u = h === a - 1,
            d = h === 0,
            f = e > 0;
        if (u && q(i.current, {
                transition: `opacity ${X.DURATION}s cubic-bezier(${X.EASE.join(`,`)})`
            }), !l && r > 2 && !f) {
            o ? t() : y(_[0]);
            return
        }
        if (!l && r > 2 && f && _ && n) {
            y(_[n.length - 1]);
            return
        }
        let p = _?.reduce((e, t) => typeof e != `number` || typeof t != `number` ? e : Math.abs(t - c) < Math.abs(e - c) ? t : e),
            g = J(s) ? window.innerHeight : window.innerWidth;
        if (r > we && Math.abs(e) < g * .4) {
            let e = f ? 1 : -1;
            if (e > 0 && m && n) {
                y(_[n.length - 1]);
                return
            }
            if (d && e < 0 && o && t(), h === null) return;
            y(_[h + e]);
            return
        }
        y(p)
    }

    function x({
        draggedDistance: e
    }) {
        if (v === null) return;
        let t = s === `bottom` || s === `right` ? v - e : v + e;
        (s === `bottom` || s === `right`) && t < _[_.length - 1] || (s === `top` || s === `left`) && t > _[_.length - 1] || q(r.current, {
            transform: J(s) ? `translate3d(0, ${t}px, 0)` : `translate3d(${t}px, 0, 0)`
        })
    }

    function S(e, t) {
        if (!n || typeof h != `number` || !_ || a === void 0) return null;
        let r = h === a - 1;
        if (h >= a && t) return 0;
        if (r && !t) return 1;
        if (!g && !r) return null;
        let i = r ? h + 1 : h - 1,
            o = r ? _[i] - _[i - 1] : _[i + 1] - _[i],
            s = e / Math.abs(o);
        return r ? 1 - s : s
    }
    return {
        isLastSnapPoint: m,
        activeSnapPoint: u,
        shouldFade: g,
        getPercentageDragged: S,
        setActiveSnapPoint: d,
        activeSnapPointIndex: h,
        onRelease: b,
        onDrag: x,
        snapPointsOffset: _
    }
}

function Fe() {
    let {
        direction: e,
        isOpen: t,
        shouldScaleBackground: n,
        setBackgroundColorOnScale: r,
        noBodyStyles: i
    } = I(), a = M.useRef(null), o = (0, M.useMemo)(() => document.body.style.backgroundColor, []);

    function s() {
        return (window.innerWidth - ke) / window.innerWidth
    }
    M.useEffect(() => {
        if (t && n) {
            a.current && clearTimeout(a.current);
            let t = document.querySelector(`[data-vaul-drawer-wrapper]`) || document.querySelector(`[vaul-drawer-wrapper]`);
            if (!t) return;
            r && !i && Y(document.body, {
                background: `black`
            }), Y(t, {
                transformOrigin: J(e) ? `top` : `left`,
                transitionProperty: `transform, border-radius`,
                transitionDuration: `${X.DURATION}s`,
                transitionTimingFunction: `cubic-bezier(${X.EASE.join(`,`)})`
            });
            let n = Y(t, {
                borderRadius: `${De}px`,
                overflow: `hidden`,
                ...J(e) ? {
                    transform: `scale(${s()}) translate3d(0, calc(env(safe-area-inset-top) + 14px), 0)`
                } : {
                    transform: `scale(${s()}) translate3d(calc(env(safe-area-inset-top) + 14px), 0, 0)`
                }
            });
            return () => {
                n(), a.current = window.setTimeout(() => {
                    o ? document.body.style.background = o : document.body.style.removeProperty(`background`)
                }, X.DURATION * 1e3)
            }
        }
    }, [t, n, o])
}
var Z = null;

function Ie({
    isOpen: e,
    modal: t,
    nested: n,
    hasBeenOpened: r,
    preventScrollRestoration: i,
    noBodyStyles: a
}) {
    let [o, s] = M.useState(() => typeof window < `u` ? window.location.href : ``), c = M.useRef(0), l = M.useCallback(() => {
        if (L() && Z === null && e && !a) {
            Z = {
                position: document.body.style.position,
                top: document.body.style.top,
                left: document.body.style.left,
                height: document.body.style.height,
                right: `unset`
            };
            let {
                scrollX: e,
                innerHeight: t
            } = window;
            document.body.style.setProperty(`position`, `fixed`, `important`), Object.assign(document.body.style, {
                top: `${-c.current}px`,
                left: `${-e}px`,
                right: `0px`,
                height: `auto`
            }), window.setTimeout(() => window.requestAnimationFrame(() => {
                let e = t - window.innerHeight;
                e && c.current >= t && (document.body.style.top = `${-(c.current+e)}px`)
            }), 300)
        }
    }, [e]), u = M.useCallback(() => {
        if (L() && Z !== null && !a) {
            let e = -parseInt(document.body.style.top, 10),
                t = -parseInt(document.body.style.left, 10);
            Object.assign(document.body.style, Z), window.requestAnimationFrame(() => {
                if (i && o !== window.location.href) {
                    s(window.location.href);
                    return
                }
                window.scrollTo(t, e)
            }), Z = null
        }
    }, [o]);
    return M.useEffect(() => {
        function e() {
            c.current = window.scrollY
        }
        return e(), window.addEventListener(`scroll`, e), () => {
            window.removeEventListener(`scroll`, e)
        }
    }, []), M.useEffect(() => {
        if (t) return () => {
            typeof document > `u` || document.querySelector(`[data-vaul-drawer]`) || u()
        }
    }, [t, u]), M.useEffect(() => {
        n || !r || (e ? (!window.matchMedia(`(display-mode: standalone)`).matches && l(), t || window.setTimeout(() => {
            u()
        }, 500)) : u())
    }, [e, r, o, t, n, l, u]), {
        restorePositionSetting: u
    }
}

function Le({
    open: e,
    onOpenChange: t,
    children: n,
    onDrag: r,
    onRelease: i,
    snapPoints: a,
    shouldScaleBackground: o = !1,
    setBackgroundColorOnScale: s = !0,
    closeThreshold: c = Te,
    scrollLockTimeout: l = Ee,
    dismissible: u = !0,
    handleOnly: d = !1,
    fadeFromIndex: f = a && a.length - 1,
    activeSnapPoint: p,
    setActiveSnapPoint: m,
    fixed: h,
    modal: g = !0,
    onClose: _,
    nested: v,
    noBodyStyles: y = !1,
    direction: b = `bottom`,
    defaultOpen: x = !1,
    disablePreventScroll: S = !0,
    snapToSequentialPoint: C = !1,
    preventScrollRestoration: w = !1,
    repositionInputs: E = !0,
    onAnimationEnd: D,
    container: ee,
    autoFocus: te = !1
}) {
    let [O = !1, k] = Ne({
        defaultProp: x,
        prop: e,
        onChange: e => {
            t?.(e), !e && !v && be(), setTimeout(() => {
                D?.(e)
            }, X.DURATION * 1e3), e && !g && typeof window < `u` && window.requestAnimationFrame(() => {
                document.body.style.pointerEvents = `auto`
            }), e || (document.body.style.pointerEvents = `auto`)
        }
    }), [ne, re] = M.useState(!1), [A, j] = M.useState(!1), [N, P] = M.useState(!1), F = M.useRef(null), I = M.useRef(null), oe = M.useRef(null), se = M.useRef(null), L = M.useRef(null), R = M.useRef(!1), z = M.useRef(null), le = M.useRef(0), B = M.useRef(!1), ue = M.useRef(!x), V = M.useRef(0), H = M.useRef(null), de = M.useRef(H.current?.getBoundingClientRect().height || 0), fe = M.useRef(H.current?.getBoundingClientRect().width || 0), U = M.useRef(0), {
        activeSnapPoint: pe,
        activeSnapPointIndex: W,
        setActiveSnapPoint: he,
        onRelease: G,
        snapPointsOffset: K,
        onDrag: _e,
        shouldFade: ve,
        getPercentageDragged: ye
    } = Pe({
        snapPoints: a,
        activeSnapPointProp: p,
        setActiveSnapPointProp: m,
        drawerRef: H,
        fadeFromIndex: f,
        overlayRef: F,
        onSnapPointChange: M.useCallback(e => {
            a && e === K.length - 1 && (I.current = new Date)
        }, []),
        direction: b,
        container: ee,
        snapToSequentialPoint: C
    });
    me({
        isDisabled: !O || A || !g || N || !ne || !E || !S
    });
    let {
        restorePositionSetting: be
    } = Ie({
        isOpen: O,
        modal: g,
        nested: v ?? !1,
        hasBeenOpened: ne,
        preventScrollRestoration: w,
        noBodyStyles: y
    });

    function Y() {
        return (window.innerWidth - ke) / window.innerWidth
    }

    function je(e) {
        !u && !a || H.current && !H.current.contains(e.target) || (de.current = H.current?.getBoundingClientRect().height || 0, fe.current = H.current?.getBoundingClientRect().width || 0, j(!0), oe.current = new Date, ce() && window.addEventListener(`touchend`, () => R.current = !1, {
            once: !0
        }), e.target.setPointerCapture(e.pointerId), le.current = J(b) ? e.pageY : e.pageX)
    }

    function Me(e, t) {
        let n = e,
            r = window.getSelection()?.toString(),
            i = H.current ? Se(H.current, b) : null,
            a = new Date;
        if (n.tagName === `SELECT` || n.hasAttribute(`data-vaul-no-drag`) || n.closest(`[data-vaul-no-drag]`)) return !1;
        if (b === `right` || b === `left`) return !0;
        if (I.current && a.getTime() - I.current.getTime() < 500) return !1;
        if (i !== null && (b === `bottom` ? i > 0 : i < 0)) return !0;
        if (r && r.length > 0) return !1;
        if (L.current && a.getTime() - L.current.getTime() < l && i === 0 || t) return L.current = a, !1;
        for (; n;) {
            if (n.scrollHeight > n.clientHeight) {
                if (n.scrollTop !== 0) return L.current = new Date, !1;
                if (n.getAttribute(`role`) === `dialog`) return !0
            }
            n = n.parentNode
        }
        return !0
    }

    function Fe(e) {
        if (H.current && A) {
            let t = b === `bottom` || b === `right` ? 1 : -1,
                n = (le.current - (J(b) ? e.pageY : e.pageX)) * t,
                i = n > 0,
                s = a && !u && !i;
            if (s && W === 0) return;
            let c = Math.abs(n),
                l = document.querySelector(`[data-vaul-drawer-wrapper]`),
                d = c / (b === `bottom` || b === `top` ? de.current : fe.current),
                p = ye(c, i);
            if (p !== null && (d = p), s && d >= 1 || !R.current && !Me(e.target, i)) return;
            if (H.current.classList.add(Ae), R.current = !0, q(H.current, {
                    transition: `none`
                }), q(F.current, {
                    transition: `none`
                }), a && _e({
                    draggedDistance: n
                }), i && !a) {
                let e = Ce(n),
                    r = Math.min(e * -1, 0) * t;
                q(H.current, {
                    transform: J(b) ? `translate3d(0, ${r}px, 0)` : `translate3d(${r}px, 0, 0)`
                });
                return
            }
            let m = 1 - d;
            if ((ve || f && W === f - 1) && (r?.(e, d), q(F.current, {
                    opacity: `${m}`,
                    transition: `none`
                }, !0)), l && F.current && o) {
                let e = Math.min(Y() + d * (1 - Y()), 1),
                    t = 8 - d * 8,
                    n = Math.max(0, 14 - d * 14);
                q(l, {
                    borderRadius: `${t}px`,
                    transform: J(b) ? `scale(${e}) translate3d(0, ${n}px, 0)` : `scale(${e}) translate3d(${n}px, 0, 0)`,
                    transition: `none`
                }, !0)
            }
            if (!a) {
                let e = c * t;
                q(H.current, {
                    transform: J(b) ? `translate3d(0, ${e}px, 0)` : `translate3d(${e}px, 0, 0)`
                })
            }
        }
    }
    M.useEffect(() => {
        window.requestAnimationFrame(() => {
            ue.current = !0
        })
    }, []), M.useEffect(() => {
        var e;

        function t() {
            if (!H.current || !E) return;
            let e = document.activeElement;
            if (ge(e) || B.current) {
                let e = window.visualViewport?.height || 0,
                    t = window.innerHeight,
                    n = t - e,
                    r = H.current.getBoundingClientRect().height || 0,
                    i = r > t * .8;
                U.current ||= r;
                let o = H.current.getBoundingClientRect().top;
                if (Math.abs(V.current - n) > 60 && (B.current = !B.current), a && a.length > 0 && K && W) {
                    let e = K[W] || 0;
                    n += e
                }
                if (V.current = n, r > e || B.current) {
                    let t = H.current.getBoundingClientRect().height,
                        r = t;
                    t > e && (r = e - (i ? o : ke)), h ? H.current.style.height = `${t-Math.max(n,0)}px` : H.current.style.height = `${Math.max(r,e-o)}px`
                } else ae() || (H.current.style.height = `${U.current}px`);
                a && a.length > 0 && !B.current ? H.current.style.bottom = `0px` : H.current.style.bottom = `${Math.max(n,0)}px`
            }
        }
        return (e = window.visualViewport) == null || e.addEventListener(`resize`, t), () => window.visualViewport?.removeEventListener(`resize`, t)
    }, [W, a, K]);

    function Z(e) {
        Re(), _?.(), e || k(!1), setTimeout(() => {
            a && he(a[0])
        }, X.DURATION * 1e3)
    }

    function Le() {
        if (!H.current) return;
        let e = document.querySelector(`[data-vaul-drawer-wrapper]`),
            t = Se(H.current, b);
        q(H.current, {
            transform: `translate3d(0, 0, 0)`,
            transition: `transform ${X.DURATION}s cubic-bezier(${X.EASE.join(`,`)})`
        }), q(F.current, {
            transition: `opacity ${X.DURATION}s cubic-bezier(${X.EASE.join(`,`)})`,
            opacity: `1`
        }), o && t && t > 0 && O && q(e, {
            borderRadius: `${De}px`,
            overflow: `hidden`,
            ...J(b) ? {
                transform: `scale(${Y()}) translate3d(0, calc(env(safe-area-inset-top) + 14px), 0)`,
                transformOrigin: `top`
            } : {
                transform: `scale(${Y()}) translate3d(calc(env(safe-area-inset-top) + 14px), 0, 0)`,
                transformOrigin: `left`
            },
            transitionProperty: `transform, border-radius`,
            transitionDuration: `${X.DURATION}s`,
            transitionTimingFunction: `cubic-bezier(${X.EASE.join(`,`)})`
        }, !0)
    }

    function Re() {
        !A || !H.current || (H.current.classList.remove(Ae), R.current = !1, j(!1), se.current = new Date)
    }

    function ze(e) {
        if (!A || !H.current) return;
        H.current.classList.remove(Ae), R.current = !1, j(!1), se.current = new Date;
        let t = Se(H.current, b);
        if (!e || !Me(e.target, !1) || !t || Number.isNaN(t) || oe.current === null) return;
        let n = se.current.getTime() - oe.current.getTime(),
            r = le.current - (J(b) ? e.pageY : e.pageX),
            o = Math.abs(r) / n;
        if (o > .05 && (P(!0), setTimeout(() => {
                P(!1)
            }, 200)), a) {
            G({
                draggedDistance: r * (b === `bottom` || b === `right` ? 1 : -1),
                closeDrawer: Z,
                velocity: o,
                dismissible: u
            }), i?.(e, !0);
            return
        }
        if (b === `bottom` || b === `right` ? r > 0 : r < 0) {
            Le(), i?.(e, !0);
            return
        }
        if (o > we) {
            Z(), i?.(e, !1);
            return
        }
        let s = Math.min(H.current.getBoundingClientRect().height ?? 0, window.innerHeight),
            l = Math.min(H.current.getBoundingClientRect().width ?? 0, window.innerWidth);
        if (Math.abs(t) >= (b === `left` || b === `right` ? l : s) * c) {
            Z(), i?.(e, !1);
            return
        }
        i?.(e, !0), Le()
    }
    M.useEffect(() => (O && (q(document.documentElement, {
        scrollBehavior: `auto`
    }), I.current = new Date), () => {
        xe(document.documentElement, `scrollBehavior`)
    }), [O]);

    function Be(e) {
        let t = e ? (window.innerWidth - Oe) / window.innerWidth : 1,
            n = e ? -16 : 0;
        z.current && window.clearTimeout(z.current), q(H.current, {
            transition: `transform ${X.DURATION}s cubic-bezier(${X.EASE.join(`,`)})`,
            transform: J(b) ? `scale(${t}) translate3d(0, ${n}px, 0)` : `scale(${t}) translate3d(${n}px, 0, 0)`
        }), !e && H.current && (z.current = setTimeout(() => {
            let e = Se(H.current, b);
            q(H.current, {
                transition: `none`,
                transform: J(b) ? `translate3d(0, ${e}px, 0)` : `translate3d(${e}px, 0, 0)`
            })
        }, 500))
    }

    function Ve(e, t) {
        if (t < 0) return;
        let n = (window.innerWidth - Oe) / window.innerWidth,
            r = n + t * (1 - n),
            i = -16 + t * Oe;
        q(H.current, {
            transform: J(b) ? `scale(${r}) translate3d(0, ${i}px, 0)` : `scale(${r}) translate3d(${i}px, 0, 0)`,
            transition: `none`
        })
    }

    function He(e, t) {
        let n = J(b) ? window.innerHeight : window.innerWidth,
            r = t ? (n - Oe) / n : 1,
            i = t ? -16 : 0;
        t && q(H.current, {
            transition: `transform ${X.DURATION}s cubic-bezier(${X.EASE.join(`,`)})`,
            transform: J(b) ? `scale(${r}) translate3d(0, ${i}px, 0)` : `scale(${r}) translate3d(${i}px, 0, 0)`
        })
    }
    return M.useEffect(() => {
        g || window.requestAnimationFrame(() => {
            document.body.style.pointerEvents = `auto`
        })
    }, [g]), M.createElement(T, {
        defaultOpen: x,
        onOpenChange: e => {
            !u && !e || (e ? re(!0) : Z(!0), k(e))
        },
        open: O
    }, M.createElement(ie.Provider, {
        value: {
            activeSnapPoint: pe,
            snapPoints: a,
            setActiveSnapPoint: he,
            drawerRef: H,
            overlayRef: F,
            onOpenChange: t,
            onPress: je,
            onRelease: ze,
            onDrag: Fe,
            dismissible: u,
            shouldAnimate: ue,
            handleOnly: d,
            isOpen: O,
            isDragging: A,
            shouldFade: ve,
            closeDrawer: Z,
            onNestedDrag: Ve,
            onNestedOpenChange: Be,
            onNestedRelease: He,
            keyboardIsOpen: B,
            modal: g,
            snapPointsOffset: K,
            activeSnapPointIndex: W,
            direction: b,
            shouldScaleBackground: o,
            setBackgroundColorOnScale: s,
            noBodyStyles: y,
            container: ee,
            autoFocus: te
        }
    }, n))
}
var Re = M.forwardRef(function({
    ...e
}, t) {
    let {
        overlayRef: n,
        snapPoints: r,
        onRelease: i,
        shouldFade: a,
        isOpen: o,
        modal: s,
        shouldAnimate: c
    } = I(), l = ye(t, n), u = r && r.length > 0;
    if (!s) return null;
    let d = M.useCallback(e => i(e), [i]);
    return M.createElement(v, {
        onMouseUp: d,
        ref: l,
        "data-vaul-overlay": ``,
        "data-vaul-snap-points": o && u ? `true` : `false`,
        "data-vaul-snap-points-overlay": o && a ? `true` : `false`,
        "data-vaul-animate": c?.current ? `true` : `false`,
        ...e
    })
});
Re.displayName = `Drawer.Overlay`;
var ze = M.forwardRef(function({
    onPointerDownOutside: e,
    style: t,
    onOpenAutoFocus: n,
    ...r
}, i) {
    let {
        drawerRef: a,
        onPress: o,
        onRelease: s,
        onDrag: c,
        keyboardIsOpen: l,
        snapPointsOffset: u,
        activeSnapPointIndex: d,
        modal: f,
        isOpen: p,
        direction: m,
        snapPoints: h,
        container: g,
        handleOnly: _,
        shouldAnimate: v,
        autoFocus: y
    } = I(), [b, x] = M.useState(!1), S = ye(i, a), w = M.useRef(null), T = M.useRef(null), E = M.useRef(!1), D = h && h.length > 0;
    Fe();
    let ee = (e, t, n = 0) => {
        if (E.current) return !0;
        let r = Math.abs(e.y),
            i = Math.abs(e.x),
            a = i > r,
            o = [`bottom`, `right`].includes(t) ? 1 : -1;
        if (t === `left` || t === `right`) {
            if (!(e.x * o < 0) && i >= 0 && i <= n) return a
        } else if (!(e.y * o < 0) && r >= 0 && r <= n) return !a;
        return E.current = !0, !0
    };
    M.useEffect(() => {
        D && window.requestAnimationFrame(() => {
            x(!0)
        })
    }, []);

    function te(e) {
        w.current = null, E.current = !1, s(e)
    }
    return M.createElement(C, {
        "data-vaul-drawer-direction": m,
        "data-vaul-drawer": ``,
        "data-vaul-delayed-snap-points": b ? `true` : `false`,
        "data-vaul-snap-points": p && D ? `true` : `false`,
        "data-vaul-custom-container": g ? `true` : `false`,
        "data-vaul-animate": v?.current ? `true` : `false`,
        ...r,
        ref: S,
        style: u && u.length > 0 ? {
            "--snap-point-height": `${u[d??0]}px`,
            ...t
        } : t,
        onPointerDown: e => {
            _ || (r.onPointerDown == null || r.onPointerDown.call(r, e), w.current = {
                x: e.pageX,
                y: e.pageY
            }, o(e))
        },
        onOpenAutoFocus: e => {
            n?.(e), y || e.preventDefault()
        },
        onPointerDownOutside: t => {
            if (e?.(t), !f || t.defaultPrevented) {
                t.preventDefault();
                return
            }
            l.current &&= !1
        },
        onFocusOutside: e => {
            if (!f) {
                e.preventDefault();
                return
            }
        },
        onPointerMove: e => {
            if (T.current = e, _ || (r.onPointerMove == null || r.onPointerMove.call(r, e), !w.current)) return;
            let t = e.pageY - w.current.y,
                n = e.pageX - w.current.x,
                i = e.pointerType === `touch` ? 10 : 2;
            ee({
                x: n,
                y: t
            }, m, i) ? c(e) : (Math.abs(n) > i || Math.abs(t) > i) && (w.current = null)
        },
        onPointerUp: e => {
            r.onPointerUp == null || r.onPointerUp.call(r, e), w.current = null, E.current = !1, s(e)
        },
        onPointerOut: e => {
            r.onPointerOut == null || r.onPointerOut.call(r, e), te(T.current)
        },
        onContextMenu: e => {
            r.onContextMenu == null || r.onContextMenu.call(r, e), T.current && te(T.current)
        }
    })
});
ze.displayName = `Drawer.Content`;
var Be = 250,
    Ve = 120,
    He = M.forwardRef(function({
        preventCycle: e = !1,
        children: t,
        ...n
    }, r) {
        let {
            closeDrawer: i,
            isDragging: a,
            snapPoints: o,
            activeSnapPoint: s,
            setActiveSnapPoint: c,
            dismissible: l,
            handleOnly: u,
            isOpen: d,
            onPress: f,
            onDrag: p
        } = I(), m = M.useRef(null), h = M.useRef(!1);

        function g() {
            if (h.current) {
                y();
                return
            }
            window.setTimeout(() => {
                _()
            }, Ve)
        }

        function _() {
            if (a || e || h.current) {
                y();
                return
            }
            if (y(), !o || o.length === 0) {
                l || i();
                return
            }
            if (s === o[o.length - 1] && l) {
                i();
                return
            }
            let t = o.findIndex(e => e === s);
            if (t === -1) return;
            let n = o[t + 1];
            c(n)
        }

        function v() {
            m.current = window.setTimeout(() => {
                h.current = !0
            }, Be)
        }

        function y() {
            m.current && window.clearTimeout(m.current), h.current = !1
        }
        return M.createElement(`div`, {
            onClick: g,
            onPointerCancel: y,
            onPointerDown: e => {
                u && f(e), v()
            },
            onPointerMove: e => {
                u && p(e)
            },
            ref: r,
            "data-vaul-drawer-visible": d ? `true` : `false`,
            "data-vaul-handle": ``,
            "aria-hidden": `true`,
            ...n
        }, M.createElement(`span`, {
            "data-vaul-handle-hitarea": ``,
            "aria-hidden": `true`
        }, t))
    });
He.displayName = `Drawer.Handle`;

function Ue({
    onDrag: e,
    onOpenChange: t,
    open: n,
    ...r
}) {
    let {
        onNestedDrag: i,
        onNestedOpenChange: a,
        onNestedRelease: o
    } = I();
    if (!i) throw Error(`Drawer.NestedRoot must be placed in another drawer`);
    return M.createElement(Le, {
        nested: !0,
        open: n,
        onClose: () => {
            a(!1)
        },
        onDrag: (t, n) => {
            i(t, n), e?.(t, n)
        },
        onOpenChange: e => {
            e && a(e), t?.(e)
        },
        onRelease: o,
        ...r
    })
}

function We(e) {
    let t = I(),
        {
            container: n = t.container,
            ...r
        } = e;
    return M.createElement(S, {
        container: n,
        ...r
    })
}
var Q = {
        Root: Le,
        NestedRoot: Ue,
        Content: ze,
        Overlay: Re,
        Trigger: y,
        Portal: We,
        Handle: He,
        Close: x,
        Title: w,
        Description: b
    },
    Ge = ({
        shouldScaleBackground: e = !0,
        ...t
    }) => (0, j.jsx)(Q.Root, {
        shouldScaleBackground: e,
        ...t
    });
Ge.displayName = `Drawer`;
var Ke = Q.Trigger,
    qe = Q.Portal;
Q.Close;
var Je = M.forwardRef(({
    className: e,
    ...t
}, n) => (0, j.jsx)(Q.Overlay, {
    ref: n,
    className: h(`fixed inset-0 z-50 bg-black/80`, e),
    ...t
}));
Je.displayName = Q.Overlay.displayName;
var Ye = M.forwardRef(({
    className: e,
    children: t,
    ...n
}, r) => (0, j.jsxs)(qe, {
    children: [(0, j.jsx)(Je, {}), (0, j.jsxs)(Q.Content, {
        ref: r,
        className: h(`fixed inset-x-0 bottom-0 z-50 mt-24 flex h-auto flex-col rounded-t-[10px] border bg-background`, e),
        ...n,
        children: [(0, j.jsx)(`div`, {
            className: `mx-auto mt-4 h-2 w-[100px] rounded-full bg-muted`
        }), t]
    })]
}));
Ye.displayName = `DrawerContent`;
var Xe = ({
    className: e,
    ...t
}) => (0, j.jsx)(`div`, {
    className: h(`grid gap-1.5 p-4 text-center sm:text-left`, e),
    ...t
});
Xe.displayName = `DrawerHeader`;
var Ze = M.forwardRef(({
    className: e,
    ...t
}, n) => (0, j.jsx)(Q.Title, {
    ref: n,
    className: h(`text-lg font-semibold leading-none tracking-tight`, e),
    ...t
}));
Ze.displayName = Q.Title.displayName;
var Qe = M.forwardRef(({
    className: e,
    ...t
}, n) => (0, j.jsx)(Q.Description, {
    ref: n,
    className: h(`text-sm text-muted-foreground`, e),
    ...t
}));
Qe.displayName = Q.Description.displayName;

function $e(e, t, n, r = {}) {
    let i = t.find(t => r[t.id] === e);
    if (i) return i.id;
    let a = t.filter(t => k(t, n, r) === e);
    return a.length === 1 && a[0] ? a[0].id : a.find(t => t.name === e)?.id ?? null
}

function et(e, t) {
    let n = !e.includes(t);
    return {
        list: n ? [...e, t] : e.filter(e => e !== t),
        add: n
    }
}
var $ = [`symbol-favorites`];

function tt() {
    let e = c(),
        t = o({
            queryKey: $,
            staleTime: 3e5,
            queryFn: async () => {
                let {
                    data: e,
                    error: t
                } = await i.from(`symbol_favorites`).select(`symbol`).order(`created_at`);
                if (t) throw t;
                return (e ?? []).map(e => e.symbol)
            }
        }),
        n = s({
            mutationFn: async ({
                symbol: e,
                add: t
            }) => {
                let {
                    data: n
                } = await i.auth.getUser();
                if (!n.user) throw Error(u.s424bc7c92ee8);
                let {
                    error: r
                } = t ? await i.from(`symbol_favorites`).upsert({
                    user_id: n.user.id,
                    symbol: e
                }, {
                    onConflict: `user_id,symbol`,
                    ignoreDuplicates: !0
                }) : await i.from(`symbol_favorites`).delete().eq(`user_id`, n.user.id).eq(`symbol`, e);
                if (r) throw r
            },
            onMutate: ({
                symbol: t,
                add: n
            }) => {
                let r = e.getQueryData($) ?? [];
                return e.setQueryData($, n ? [...r.filter(e => e !== t), t] : r.filter(e => e !== t)), {
                    prev: r
                }
            },
            onError: (t, n, i) => {
                i && e.setQueryData($, i.prev), r.error(`No se pudo guardar el favorito.`)
            },
            onSettled: () => e.invalidateQueries({
                queryKey: $
            })
        });
    return {
        favorites: t.data ?? [],
        toggle: t => n.mutate({
            symbol: t,
            add: et(e.getQueryData($) ?? [], t).add
        })
    }
}

function nt(e) {
    let {
        user: t
    } = a({
        from: `/_authenticated`
    }), n = t.id, r = n ? `tradecampus:symbol-tab:${n}:${e?`quick`:`charts`}` : null, [i, o] = (0, M.useState)(`deriv-synthetic`);
    return (0, M.useEffect)(() => {
        let t = () => {
            try {
                o(D(r ? localStorage.getItem(r) : null, e))
            } catch {
                o(`deriv-synthetic`)
            }
        };
        return t(), window.addEventListener(`symbol-tab-change`, t), window.addEventListener(`storage`, t), () => {
            window.removeEventListener(`symbol-tab-change`, t), window.removeEventListener(`storage`, t)
        }
    }, [r, e]), {
        tab: i,
        select: (0, M.useCallback)(e => {
            if (o(e), r) try {
                localStorage.setItem(r, e), window.dispatchEvent(new Event(`symbol-tab-change`))
            } catch {}
        }, [r])
    }
}
var rt = {
        live: `bg-success`,
        paused: `bg-warn`,
        closed: `bg-muted-foreground/50`
    },
    it = {
        deriv: `text-symbol-deriv hover:text-symbol-deriv`,
        weltrade: `text-symbol-weltrade hover:text-symbol-weltrade`,
        forex: `text-symbol-forex hover:text-symbol-forex`,
        metals: `text-symbol-metals hover:text-symbol-metals`,
        indices: `text-symbol-indices hover:text-symbol-indices`,
        crypto: `text-symbol-crypto hover:text-symbol-crypto`
    };

function at(e) {
    let {
        _tx: t,
        _intl: n,
        number: r,
        locale: i
    } = d(), a = P(), o = (0, M.useId)(), [s, c] = (0, M.useState)(!1), [h, v] = (0, M.useState)(``), {
        tab: y,
        select: b
    } = nt(e.quick ?? !1), {
        favorites: x,
        toggle: S
    } = tt(), C = e.quick ? O : ee, w = C.find(e => e.key === y) ?? C[0], T = (0, M.useMemo)(() => E(e.symbols, w.key, x, h), [e.symbols, w.key, x, h]), D = t => {
        e.onChange(t), c(!1), v(``)
    }, k = (0, j.jsxs)(`div`, {
        className: `flex min-h-0 flex-1 flex-col overflow-hidden`,
        children: [(0, j.jsx)(`div`, {
            role: `tablist`,
            "aria-label": t(u.sc5232c80067b),
            className: `flex shrink-0 gap-1 overflow-x-auto border-b border-border p-2`,
            children: t(C.map((e, n) => (0, j.jsxs)(g, {
                variant: `ghost`,
                size: `sm`,
                role: `tab`,
                id: `${o}-${e.key}`,
                "aria-controls": `${o}-list`,
                "aria-selected": w.key === e.key,
                tabIndex: w.key === e.key ? 0 : -1,
                onClick: () => {
                    b(e.key), v(``)
                },
                onKeyDown: e => {
                    if (![`ArrowRight`, `ArrowLeft`, `Home`, `End`].includes(e.key)) return;
                    e.preventDefault();
                    let t = e.key === `Home` ? C[0] : e.key === `End` ? C[C.length - 1] : C[(n + (e.key === `ArrowRight` ? 1 : -1) + C.length) % C.length];
                    t && (b(t.key), v(``), document.getElementById(`${o}-${t.key}`)?.focus())
                },
                className: `shrink-0 whitespace-nowrap rounded-sm border-b-2 px-2.5 ${it[e.tone]} ${w.key===e.key?`border-current bg-secondary`:`border-transparent`}`,
                children: [t(e.key === u.saee20c6a981f ? (0, j.jsx)(m, {
                    className: `h-3 w-3 fill-current`,
                    "aria-hidden": !0
                }) : (0, j.jsx)(`span`, {
                    className: `h-2 w-2 shrink-0 rounded-full bg-current`,
                    "aria-hidden": !0
                })), t(e.label)]
            }, e.key)))
        }), (0, j.jsxs)(`div`, {
            className: `relative shrink-0 border-b border-border p-2`,
            children: [(0, j.jsx)(p, {
                className: `pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground`,
                "aria-hidden": !0
            }), (0, j.jsx)(_, {
                autoFocus: !a,
                "aria-label": t(l(u.scc57a8c43195, {
                    v0: w.label
                })),
                placeholder: t(l(u.s062ea4b25548, {
                    v0: w.label
                })),
                value: h,
                onChange: e => v(e.target.value),
                className: `h-10 pl-8`
            })]
        }), (0, j.jsx)(`div`, {
            role: `tabpanel`,
            id: `${o}-list`,
            "aria-labelledby": `${o}-${w.key}`,
            className: `min-h-0 flex-1 overflow-y-auto p-1`,
            children: (0, j.jsxs)(`div`, {
                role: `listbox`,
                "aria-label": t(e.label ?? u.s42370f8a25e3),
                children: [t(e.loading && !e.symbols.length && (0, j.jsx)(`p`, {
                    className: `p-3 text-sm text-muted-foreground`,
                    children: t(u.s0765948445c0)
                })), t(!T.length && !e.loading && (0, j.jsx)(`p`, {
                    className: `p-3 text-sm text-muted-foreground`,
                    children: t(w.key === u.saee20c6a981f && !h ? u.s149254f63abb : u.s99f4150f71bb)
                })), t(T.map(n => {
                    let r = x.includes(n.id),
                        i = te(n),
                        a = e.dot?.(n.id);
                    return (0, j.jsxs)(`div`, {
                        className: `grid grid-cols-[minmax(0,1fr)_auto] items-center rounded-md ${n.id===e.value?`bg-primary/15`:`hover:bg-secondary`}`,
                        children: [(0, j.jsxs)(g, {
                            variant: `ghost`,
                            role: `option`,
                            "aria-selected": n.id === e.value,
                            onClick: () => D(n.id),
                            className: `min-h-11 min-w-0 justify-start px-2 text-left font-normal`,
                            children: [a && (0, j.jsx)(`span`, {
                                role: `img`,
                                "aria-label": a.label,
                                title: a.label,
                                className: `h-2 w-2 shrink-0 rounded-full ${rt[a.tone]}`
                            }), (0, j.jsx)(`span`, {
                                className: `min-w-0 truncate`,
                                children: n.name
                            }), t(i && (0, j.jsx)(`span`, {
                                className: `shrink-0 rounded-sm border border-border px-1.5 text-[10px] text-muted-foreground`,
                                children: t(u.s73b01db705a0)
                            }))]
                        }), (0, j.jsx)(g, {
                            variant: `ghost`,
                            size: `icon`,
                            "aria-label": t(l(r ? u.s18b3981518db : u.sbdd2ec8662e9, {
                                v0: n.name
                            })),
                            "aria-pressed": r,
                            onClick: () => S(n.id),
                            className: `text-muted-foreground hover:text-symbol-metals`,
                            children: (0, j.jsx)(m, {
                                className: `h-4 w-4 ${r?`fill-symbol-metals text-symbol-metals`:``}`
                            })
                        })]
                    }, n.id)
                }))]
            })
        })]
    }), N = (0, j.jsxs)(g, {
        variant: `outline`,
        "aria-label": t(e.label ?? u.s3b535d1ca8be),
        className: `h-9 min-w-0 justify-between gap-2 px-3 text-sm font-semibold ${e.className??``}`,
        children: [(0, j.jsxs)(`span`, {
            className: `flex min-w-0 items-center gap-2`,
            children: [(() => {
                let t = e.dot?.(e.value);
                return t ? (0, j.jsx)(`span`, {
                    role: `img`,
                    "aria-label": t.label,
                    title: t.label,
                    className: `h-2 w-2 shrink-0 rounded-full ${rt[t.tone]}`
                }) : null
            })(), (0, j.jsx)(`span`, {
                className: `min-w-0 truncate`,
                children: t(e.selectedName)
            })]
        }), (0, j.jsx)(f, {
            className: `h-4 w-4 shrink-0 opacity-60`,
            "aria-hidden": !0
        })]
    });
    return a ? (0, j.jsxs)(Ge, {
        open: s,
        onOpenChange: c,
        children: [(0, j.jsx)(Ke, {
            asChild: !0,
            children: t(N)
        }), (0, j.jsxs)(Ye, {
            className: `h-[82svh]`,
            children: [(0, j.jsx)(Xe, {
                className: `py-2`,
                children: (0, j.jsx)(Ze, {
                    children: t(e.label ?? u.s3b535d1ca8be)
                })
            }), t(k)]
        })]
    }) : (0, j.jsxs)(A, {
        open: s,
        onOpenChange: c,
        children: [(0, j.jsx)(re, {
            asChild: !0,
            children: t(N)
        }), (0, j.jsx)(ne, {
            align: `start`,
            className: `flex h-[min(70vh,560px)] w-[min(760px,calc(100vw-2rem))] flex-col p-0`,
            children: t(k)
        })]
    })
}
export {
    Qe as a, Ye as i, $e as n, Ze as o, Ge as r, P as s, at as t
};