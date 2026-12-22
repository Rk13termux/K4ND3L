import {
    i as e,
    t
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n,
    t as r
} from "./jsx-runtime-BpzPEenQ.js";
import {
    n as i
} from "./dist-u0zabGr-.js";
import {
    n as a,
    t as o
} from "./createServerFn-1WoW48TW.js";
import {
    t as s
} from "./useServerFn-DeGsIdPT.js";
import {
    t as c
} from "./auth-middleware-JDjVgB0Q.js";
import {
    n as l
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    m as u
} from "./locale-C6Q0WA3I.js";
import {
    a as d
} from "./i18n-2qSmU8WZ.js";
import {
    t as f
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as ee
} from "./arrow-up-right-Cew82Fai.js";
import {
    t as p
} from "./chart-candlestick-DcDVROMP.js";
import {
    i as m,
    n as h,
    o as g,
    s as _,
    t as v
} from "./select-DBx0do0-.js";
import {
    t as y
} from "./minus-BIf9XGJa.js";
import {
    t as b
} from "./save-DGlje8Z4.js";
import {
    t as x
} from "./square-CL1X8Hni.js";
import {
    t as S
} from "./trash-2-CuubWxA9.js";
import {
    n as te,
    t as C
} from "./undo-2-B2YnC3FG.js";
import {
    t as ne
} from "./x-Ca27jb9A.js";
import {
    t as w
} from "./button-D_zBAAAP.js";
import {
    t as re
} from "./input-Dd2LDwMy.js"; /* empty css              */
import {
    n as T,
    o as E,
    t as D
} from "./dialog-sXLqhDea.js";
import {
    n as ie
} from "./use-courses-LiIzI9pB.js";
import {
    t as ae
} from "./textarea-CgVLPPN2.js";
import {
    c as oe,
    f as se,
    i as ce,
    o as le,
    s as ue,
    u as de
} from "./class.functions-DlyIpWkN.js";
var O = f(`folder-open`, [
        [`path`, {
            d: `m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2`,
            key: `usdka0`
        }]
    ]),
    fe = f(`redo-2`, [
        [`path`, {
            d: `m15 14 5-5-5-5`,
            key: `12vg1m`
        }],
        [`path`, {
            d: `M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13`,
            key: `6uklza`
        }]
    ]),
    k = e(n(), 1),
    A = r();

function pe({
    onExit: e,
    initial: t,
    lessonId: n,
    initialModuleId: r,
    initialTitle: a = ``,
    initialExplanation: o = ``,
    initialCourseId: c,
    onBackground: f
}) {
    let {
        _tx: O,
        _intl: pe,
        number: j,
        locale: me
    } = d(), [M, N] = (0, k.useReducer)(de, t, se), [P, he] = (0, k.useState)(`bull`), [ge, _e] = (0, k.useState)(`martillo`), [ve, ye] = (0, k.useState)(null), F = (0, k.useRef)(null), [be, I] = (0, k.useState)(!1), [xe, L] = (0, k.useState)(``), [R, z] = (0, k.useState)(!1), [B, Se] = (0, k.useState)(a), [Ce, we] = (0, k.useState)(o), [Te, Ee] = (0, k.useState)(c ?? ``), [V, De] = (0, k.useState)(r ?? ``), [Oe, ke] = (0, k.useState)(!1), H = ie(), U = s(ce), Ae = l(), W = H.data?.find(e => e.id === Te);
    (0, k.useEffect)(() => {
        !Te && H.data?.[0] && Ee(H.data[0].id)
    }, [H.data, Te]), (0, k.useEffect)(() => {
        !V && W?.modules[0] && De(W.modules[0].id)
    }, [W, V]);
    let je = e => {
            let t = e.currentTarget.getScreenCTM(),
                n = new DOMPoint(e.clientX, e.clientY).matrixTransform(t?.inverse());
            return {
                x: Math.max(0, Math.min(ue, n.x)),
                y: Math.max(0, Math.min(700, n.y))
            }
        },
        Me = e => {
            if (e.button !== 0) return;
            e.preventDefault(), e.currentTarget.setPointerCapture(e.pointerId);
            let t = je(e),
                n = {
                    id: crypto.randomUUID(),
                    kind: P,
                    x: t.x,
                    y: t.y,
                    x2: t.x,
                    y2: t.y
                };
            if (P === `pattern`) {
                N({
                    type: `add`,
                    object: {
                        ...n,
                        x: Math.min(t.x, 1060),
                        y: Math.min(t.y, 560),
                        pattern: ge
                    }
                });
                return
            }
            if (F.current = n, P === `text`) {
                L(``), I(!0);
                return
            }
            ye(n)
        },
        Ne = e => {
            let t = F.current;
            if (!t || P === `text`) return;
            let n = je(e);
            F.current = {
                ...t,
                x2: n.x,
                y2: n.y
            }, ye(F.current)
        },
        Pe = () => {
            let e = F.current;
            !e || P === `text` || (Math.hypot(e.x2 - e.x, e.y2 - e.y) > 5 && N({
                type: `add`,
                object: e
            }), F.current = null, ye(null))
        },
        Fe = async () => {
            ke(!0);
            try {
                await U({
                    data: {
                        moduleId: V,
                        title: B,
                        explanation: Ce,
                        board: M.data,
                        ...n ? {
                            lessonId: n
                        } : {}
                    }
                }), await Ae.invalidateQueries({
                    queryKey: [`courses`]
                }), i.success(O(u.sc2a4b4cfad3f)), z(!1)
            } catch (e) {
                i.error(O(e instanceof Error ? e.message : u.sbb2f9b17d760))
            } finally {
                ke(!1)
            }
        }, Ie = [{
            kind: `bull`,
            icon: p,
            label: u.s7cf7e0860a3c
        }, {
            kind: `bear`,
            icon: p,
            label: u.sf40a60eabd2e
        }, {
            kind: `zone`,
            icon: x,
            label: u.s27288b32b3c3
        }, {
            kind: `arrow`,
            icon: ee,
            label: u.s4cb97319a01f
        }, {
            kind: `line`,
            icon: y,
            label: u.s9ded9a50d31f
        }, {
            kind: `text`,
            icon: te,
            label: u.s6eeba656c0f3
        }];
    return (0, A.jsxs)(`div`, {
        className: `class-workspace`,
        children: [(0, A.jsxs)(`header`, {
            className: `flex flex-wrap items-center justify-between gap-2 border-b border-border p-3`,
            children: [(0, A.jsx)(`h2`, {
                className: `text-sm font-semibold`,
                children: O(u.s1e5e142f0255)
            }), (0, A.jsxs)(`div`, {
                className: `flex gap-2`,
                children: [(0, A.jsxs)(w, {
                    size: `sm`,
                    onClick: () => z(!0),
                    children: [(0, A.jsx)(b, {}), O(u.s4773327c2500)]
                }), (0, A.jsx)(w, {
                    size: `icon`,
                    variant: `ghost`,
                    title: O(u.s30a0f266bbf9),
                    "aria-label": O(u.s30a0f266bbf9),
                    onClick: e,
                    children: (0, A.jsx)(ne, {})
                })]
            })]
        }), (0, A.jsxs)(`div`, {
            className: `flex flex-wrap items-center gap-1 p-3`,
            role: `toolbar`,
            "aria-label": O(u.sa038e06b0a84),
            children: [O(Ie.map(e => (0, A.jsx)(w, {
                size: `icon`,
                variant: P === e.kind ? `secondary` : `ghost`,
                title: O(e.label),
                "aria-label": O(e.label),
                "aria-pressed": P === e.kind,
                className: e.kind === `bull` ? `text-trade-up` : e.kind === `bear` ? `text-trade-down` : ``,
                onClick: () => he(e.kind),
                children: (0, A.jsx)(e.icon, {})
            }, e.kind))), (0, A.jsxs)(v, {
                value: P === `pattern` ? ge : `none`,
                onValueChange: e => {
                    e !== `none` && (_e(e), he(`pattern`))
                },
                children: [(0, A.jsx)(g, {
                    "aria-label": O(u.s8bf605030fa9),
                    className: `w-40`,
                    children: (0, A.jsx)(_, {
                        placeholder: O(u.seddcf4628fb6)
                    })
                }), (0, A.jsxs)(h, {
                    children: [(0, A.jsx)(m, {
                        value: `none`,
                        children: O(u.seddcf4628fb6)
                    }), O(oe.map(e => (0, A.jsx)(m, {
                        value: e,
                        children: O(e)
                    }, e)))]
                })]
            }), (0, A.jsx)(w, {
                size: `icon`,
                variant: `ghost`,
                title: O(u.s26060e2bc3c7),
                "aria-label": O(u.s9dd2d8303b74),
                disabled: !M.past.length,
                onClick: () => N({
                    type: `undo`
                }),
                children: (0, A.jsx)(C, {})
            }), (0, A.jsx)(w, {
                size: `icon`,
                variant: `ghost`,
                title: O(u.s81f3af24a219),
                "aria-label": O(u.s7d59e47920ac),
                disabled: !M.future.length,
                onClick: () => N({
                    type: `redo`
                }),
                children: (0, A.jsx)(fe, {})
            }), (0, A.jsx)(w, {
                size: `icon`,
                variant: `ghost`,
                title: O(u.sf3b225786202),
                "aria-label": O(u.sd9cedf9a15b6),
                onClick: () => N({
                    type: `clear`
                }),
                children: (0, A.jsx)(S, {})
            })]
        }), (0, A.jsx)(`div`, {
            className: `class-board-frame`,
            "data-background": M.data.background,
            children: (0, A.jsx)(le, {
                data: M.data,
                preview: ve,
                editable: !0,
                onPointerDown: Me,
                onPointerMove: Ne,
                onPointerUp: Pe,
                onPointerCancel: () => {
                    F.current = null, ye(null)
                }
            })
        }), (0, A.jsx)(D, {
            open: be,
            onOpenChange: I,
            children: (0, A.jsxs)(T, {
                children: [(0, A.jsx)(E, {
                    children: O(u.sca1d394cde91)
                }), (0, A.jsx)(re, {
                    "aria-label": O(u.sca1d394cde91),
                    autoFocus: !0,
                    maxLength: 300,
                    value: xe,
                    onChange: e => L(e.target.value)
                }), (0, A.jsx)(w, {
                    disabled: !xe.trim(),
                    onClick: () => {
                        F.current && N({
                            type: `add`,
                            object: {
                                ...F.current,
                                text: xe.trim()
                            }
                        }), F.current = null, I(!1)
                    },
                    children: O(u.s0c417935b48d)
                })]
            })
        }), (0, A.jsx)(D, {
            open: R,
            onOpenChange: z,
            children: (0, A.jsxs)(T, {
                children: [(0, A.jsx)(E, {
                    children: O(u.s1187bf8a1e83)
                }), (0, A.jsx)(re, {
                    "aria-label": O(u.sed05cf4cbd0f),
                    placeholder: O(u.sed05cf4cbd0f),
                    value: B,
                    onChange: e => Se(e.target.value),
                    maxLength: 120
                }), (0, A.jsxs)(v, {
                    value: Te,
                    onValueChange: e => {
                        Ee(e), De(``)
                    },
                    disabled: !!n,
                    children: [(0, A.jsx)(g, {
                        "aria-label": O(u.sed8d210745d9),
                        children: (0, A.jsx)(_, {
                            placeholder: O(u.s1bf325a12ff7)
                        })
                    }), (0, A.jsx)(h, {
                        children: O(H.data?.map(e => (0, A.jsx)(m, {
                            value: e.id,
                            children: e.title
                        }, e.id)))
                    })]
                }), (0, A.jsxs)(v, {
                    value: V,
                    onValueChange: De,
                    disabled: !!n,
                    children: [(0, A.jsx)(g, {
                        "aria-label": O(u.s6740dc8c65e9),
                        children: (0, A.jsx)(_, {
                            placeholder: O(u.s0984e09f2ee6)
                        })
                    }), (0, A.jsx)(h, {
                        children: O(W?.modules.map(e => (0, A.jsx)(m, {
                            value: e.id,
                            children: e.title
                        }, e.id)))
                    })]
                }), (0, A.jsx)(ae, {
                    "aria-label": O(u.sd3868a326196),
                    placeholder: O(u.sd3868a326196),
                    value: Ce,
                    onChange: e => we(e.target.value),
                    maxLength: 1e4
                }), (0, A.jsx)(w, {
                    disabled: Oe || B.trim().length < 3 || !V,
                    onClick: () => void Fe(),
                    children: O(Oe ? u.sd61b048b3109 : u.s4773327c2500)
                })]
            })
        })]
    })
}

function j(e) {
    "@babel/helpers - typeof";
    return j = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function(e) {
        return typeof e
    } : function(e) {
        return e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype ? `symbol` : typeof e
    }, j(e)
}

function me(e, t) {
    for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, `value` in r && (r.writable = !0), Object.defineProperty(e, N(r.key), r)
    }
}

function M(e, t, n) {
    return t && me(e.prototype, t), n && me(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function N(e) {
    var t = P(e, `string`);
    return j(t) == `symbol` ? t : t + ``
}

function P(e, t) {
    if (j(e) != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (j(r) != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`)
    }
    return (t === `string` ? String : Number)(e)
}

function he(e, t) {
    if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`)
}

function ge(e, t, n) {
    return t = R(t), _e(e, I() ? Reflect.construct(t, n || [], R(e).constructor) : t.apply(e, n))
}

function _e(e, t) {
    if (t && (j(t) === `object` || typeof t == `function`)) return t;
    if (t !== void 0) throw TypeError(`Derived constructors may only return object or undefined`);
    return ve(e)
}

function ve(e) {
    if (e === void 0) throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);
    return e
}

function ye(e, t) {
    if (typeof t != `function` && t !== null) throw TypeError(`Super expression must either be null or a function`);
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }), Object.defineProperty(e, "prototype", {
        writable: !1
    }), t && L(e, t)
}

function F(e) {
    var t = typeof Map == `function` ? new Map : void 0;
    return F = function(e) {
        if (e === null || !xe(e)) return e;
        if (typeof e != `function`) throw TypeError(`Super expression must either be null or a function`);
        if (t !== void 0) {
            if (t.has(e)) return t.get(e);
            t.set(e, n)
        }

        function n() {
            return be(e, arguments, R(this).constructor)
        }
        return n.prototype = Object.create(e.prototype, {
            constructor: {
                value: n,
                enumerable: !1,
                writable: !0,
                configurable: !0
            }
        }), L(n, e)
    }, F(e)
}

function be(e, t, n) {
    if (I()) return Reflect.construct.apply(null, arguments);
    var r = [null];
    r.push.apply(r, t);
    var i = new(e.bind.apply(e, r));
    return n && L(i, n.prototype), i
}

function I() {
    try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
    } catch {}
    return (I = function() {
        return !!e
    })()
}

function xe(e) {
    try {
        return Function.toString.call(e).indexOf(`[native code]`) !== -1
    } catch {
        return typeof e == `function`
    }
}

function L(e, t) {
    return L = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
        return e.__proto__ = t, e
    }, L(e, t)
}

function R(e) {
    return R = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
        return e.__proto__ || Object.getPrototypeOf(e)
    }, R(e)
}
var z = function(e) {
    function t(e) {
        var n, r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null,
            i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : null,
            a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : null;
        if (he(this, t), n = ge(this, t, [e]), n.originalRequest = i, n.originalResponse = a, n.causingError = r, r != null && (e += `, caused by ${r.toString()}`), i != null) {
            var o = i.getHeader(`X-Request-ID`) || `n/a`,
                s = i.getMethod(),
                c = i.getURL(),
                l = a ? a.getStatus() : `n/a`,
                u = a ? a.getBody() || `` : `n/a`;
            e += `, originated from request (method: ${s}, url: ${c}, response code: ${l}, response text: ${u}, request id: ${o})`
        }
        return n.message = e, n
    }
    return ye(t, e), M(t)
}(F(Error));

function B(e) {
    "@babel/helpers - typeof";
    return B = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function(e) {
        return typeof e
    } : function(e) {
        return e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype ? `symbol` : typeof e
    }, B(e)
}

function Se(e, t) {
    if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`)
}

function Ce(e, t) {
    for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, `value` in r && (r.writable = !0), Object.defineProperty(e, Te(r.key), r)
    }
}

function we(e, t, n) {
    return t && Ce(e.prototype, t), n && Ce(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function Te(e) {
    var t = Ee(e, `string`);
    return B(t) == `symbol` ? t : t + ``
}

function Ee(e, t) {
    if (B(e) != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (B(r) != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`)
    }
    return (t === `string` ? String : Number)(e)
}
var V = function() {
        function e() {
            Se(this, e)
        }
        return we(e, [{
            key: `listAllUploads`,
            value: function() {
                return Promise.resolve([])
            }
        }, {
            key: `findUploadsByFingerprint`,
            value: function(e) {
                return Promise.resolve([])
            }
        }, {
            key: `removeUpload`,
            value: function(e) {
                return Promise.resolve()
            }
        }, {
            key: `addUpload`,
            value: function(e, t) {
                return Promise.resolve(null)
            }
        }])
    }(),
    De = `3.9.8`,
    Oe = De,
    ke = typeof TextDecoder == `function` ? new TextDecoder(`utf-8`, {
        ignoreBOM: !0
    }) : void 0,
    H = typeof TextEncoder == `function` ? new TextEncoder : void 0,
    U = Array.prototype.slice.call(`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=`),
    Ae = (e => {
        let t = {};
        return e.forEach((e, n) => t[e] = n), t
    })(U),
    W = String.fromCharCode.bind(String),
    je = e => e.replace(/=/g, ``).replace(/[+\/]/g, e => e == `+` ? `-` : `_`),
    Me = e => e.replace(/[^A-Za-z0-9\+\/]/g, ``),
    Ne = e => {
        let t, n, r, i, a = ``,
            o = e.length % 3;
        for (let o = 0; o < e.length;) {
            if ((n = e.charCodeAt(o++)) > 255 || (r = e.charCodeAt(o++)) > 255 || (i = e.charCodeAt(o++)) > 255) throw TypeError(`invalid character found`);
            t = n << 16 | r << 8 | i, a += U[t >> 18 & 63] + U[t >> 12 & 63] + U[t >> 6 & 63] + U[t & 63]
        }
        return o ? a.slice(0, o - 3) + `===`.substring(o) : a
    },
    Pe = typeof btoa == `function` ? e => btoa(e) : Ne,
    Fe = typeof Uint8Array.prototype.toBase64 == `function` ? Function.prototype.call.bind(Uint8Array.prototype.toBase64) : e => {
        let t = 4096,
            n = [];
        for (let r = 0, i = e.length; r < i; r += t) n.push(W.apply(null, e.subarray(r, r + t)));
        return Pe(n.join(``))
    },
    Ie = (e, t = !1) => t ? je(Fe(e)) : Fe(e),
    Le = e => {
        if (e.length < 2) {
            var t = e.charCodeAt(0);
            return t < 128 ? e : t < 2048 ? W(192 | t >>> 6) + W(128 | t & 63) : W(224 | t >>> 12 & 15) + W(128 | t >>> 6 & 63) + W(128 | t & 63)
        }
        var t = 65536 + (e.charCodeAt(0) - 55296) * 1024 + (e.charCodeAt(1) - 56320);
        return W(240 | t >>> 18 & 7) + W(128 | t >>> 12 & 63) + W(128 | t >>> 6 & 63) + W(128 | t & 63)
    },
    Re = /[\uD800-\uDBFF][\uDC00-\uDFFF]|[^\x00-\x7F]/g,
    ze = e => e.replace(Re, Le),
    Be = H ? e => Fe(H.encode(e)) : e => Pe(ze(e)),
    G = (e, t = !1) => t ? je(Be(e)) : Be(e),
    Ve = e => G(e, !0),
    He = /[\xC0-\xDF][\x80-\xBF]|[\xE0-\xEF][\x80-\xBF]{2}|[\xF0-\xF7][\x80-\xBF]{3}/g,
    Ue = e => {
        switch (e.length) {
            case 4:
                var t = ((7 & e.charCodeAt(0)) << 18 | (63 & e.charCodeAt(1)) << 12 | (63 & e.charCodeAt(2)) << 6 | 63 & e.charCodeAt(3)) - 65536;
                return W((t >>> 10) + 55296) + W((t & 1023) + 56320);
            case 3:
                return W((15 & e.charCodeAt(0)) << 12 | (63 & e.charCodeAt(1)) << 6 | 63 & e.charCodeAt(2));
            default:
                return W((31 & e.charCodeAt(0)) << 6 | 63 & e.charCodeAt(1))
        }
    },
    We = e => e.replace(He, Ue),
    Ge = e => {
        e = e.replace(/\s+/g, ``);
        let t = e.slice(-2) === `==` ? 2 : +(e.slice(-1) === `=`),
            n = e.length - t,
            r = n & 3;
        if (r === 1 || t && t + r !== 4 || /[^A-Za-z\d+\/]/.test(e.slice(0, n))) throw TypeError(`malformed base64.`);
        e += `==`.slice(2 - (e.length & 3));
        let i, a, o, s = [];
        for (let t = 0; t < e.length;) i = Ae[e.charAt(t++)] << 18 | Ae[e.charAt(t++)] << 12 | (a = Ae[e.charAt(t++)]) << 6 | (o = Ae[e.charAt(t++)]), a === 64 ? s.push(W(i >> 16 & 255)) : o === 64 ? s.push(W(i >> 16 & 255, i >> 8 & 255)) : s.push(W(i >> 16 & 255, i >> 8 & 255, i & 255));
        return s.join(``)
    },
    Ke = typeof atob == `function` ? e => atob(Me(e)) : Ge,
    qe = typeof atob == `function` ? e => atob(e) : Ge,
    Je = typeof Uint8Array.fromBase64 == `function` ? e => Uint8Array.fromBase64(e) : e => {
        let t = qe(e),
            n = t.length,
            r = new Uint8Array(n);
        for (let e = 0; e < n; e++) r[e] = t.charCodeAt(e);
        return r
    },
    Ye = e => Je(Ze(e)),
    Xe = ke ? e => ke.decode(Je(e)) : e => We(qe(e)),
    Ze = e => Me(e.replace(/[-_]/g, e => e == `-` ? `+` : `/`)),
    Qe = e => Xe(Ze(e)),
    $e = e => {
        if (typeof e != `string`) return !1;
        let t = e.replace(/\s+/g, ``).replace(/={0,2}$/, ``);
        return t.length % 4 == 1 ? !1 : !/[^\s0-9a-zA-Z\+/]/.test(t) || !/[^\s0-9a-zA-Z\-_]/.test(t)
    },
    et = e => ({
        value: e,
        enumerable: !1,
        writable: !0,
        configurable: !0
    }),
    tt = function() {
        let e = (e, t) => Object.defineProperty(String.prototype, e, et(t));
        e(`fromBase64`, function() {
            return Qe(this)
        }), e(`toBase64`, function(e) {
            return G(this, e)
        }), e(`toBase64URI`, function() {
            return G(this, !0)
        }), e(`toBase64URL`, function() {
            return G(this, !0)
        }), e(`toUint8Array`, function() {
            return Ye(this)
        })
    },
    nt = function() {
        let e = (e, t) => Object.defineProperty(Uint8Array.prototype, e, et(t));
        e(`toBase64`, function(e) {
            return Ie(this, e)
        }), e(`toBase64URI`, function() {
            return Ie(this, !0)
        }), e(`toBase64URL`, function() {
            return Ie(this, !0)
        })
    },
    rt = {
        version: De,
        VERSION: Oe,
        atob: Ke,
        atobPolyfill: Ge,
        btoa: Pe,
        btoaPolyfill: Ne,
        fromBase64: Qe,
        toBase64: G,
        encode: G,
        encodeURI: Ve,
        encodeURL: Ve,
        utob: ze,
        btou: We,
        decode: Qe,
        isValid: $e,
        fromUint8Array: Ie,
        toUint8Array: Ye,
        extendString: tt,
        extendUint8Array: nt,
        extendBuiltins: () => {
            tt(), nt()
        }
    },
    it = t(((e, t) => {
        t.exports = function(e, t) {
            if (t = t.split(`:`)[0], e = +e, !e) return !1;
            switch (t) {
                case `http`:
                case `ws`:
                    return e !== 80;
                case `https`:
                case `wss`:
                    return e !== 443;
                case `ftp`:
                    return e !== 21;
                case `gopher`:
                    return e !== 70;
                case `file`:
                    return !1
            }
            return e !== 0
        }
    })),
    at = t((e => {
        var t = Object.prototype.hasOwnProperty,
            n;

        function r(e) {
            try {
                return decodeURIComponent(e.replace(/\+/g, ` `))
            } catch {
                return null
            }
        }

        function i(e) {
            try {
                return encodeURIComponent(e)
            } catch {
                return null
            }
        }

        function a(e) {
            for (var t = /([^=?#&]+)=?([^&]*)/g, n = {}, i; i = t.exec(e);) {
                var a = r(i[1]),
                    o = r(i[2]);
                a === null || o === null || a in n || (n[a] = o)
            }
            return n
        }

        function o(e, r) {
            r ||= ``;
            var a = [],
                o, s;
            for (s in typeof r != `string` && (r = `?`), e)
                if (t.call(e, s)) {
                    if (o = e[s], !o && (o === null || o === n || isNaN(o)) && (o = ``), s = i(s), o = i(o), s === null || o === null) continue;
                    a.push(s + `=` + o)
                } return a.length ? r + a.join(`&`) : ``
        }
        e.stringify = o, e.parse = a
    })),
    ot = e(t(((e, t) => {
        var n = it(),
            r = at(),
            i = /^[\x00-\x20\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000\ufeff]+/,
            a = /[\n\r\t]/g,
            o = /^[A-Za-z][A-Za-z0-9+-.]*:\/\//,
            s = /:\d+$/,
            c = /^([a-z][a-z0-9.+-]*:)?(\/\/)?([\\/]+)?([\S\s]*)/i,
            l = /^[a-zA-Z]:/;

        function u(e) {
            return (e || ``).toString().replace(i, ``)
        }
        var d = [
                [`#`, `hash`],
                [`?`, `query`],
                function(e, t) {
                    return p(t.protocol) ? e.replace(/\\/g, `/`) : e
                },
                [`/`, `pathname`],
                [`@`, `auth`, 1],
                [NaN, `host`, void 0, 1, 1],
                [/:(\d*)$/, `port`, void 0, 1],
                [NaN, `hostname`, void 0, 1, 1]
            ],
            f = {
                hash: 1,
                query: 1
            };

        function ee(e) {
            var t = (typeof window < `u` ? window : typeof global < `u` ? global : typeof self < `u` ? self : {}).location || {};
            e ||= t;
            var n = {},
                r = typeof e,
                i;
            if (e.protocol === `blob:`) n = new g(unescape(e.pathname), {});
            else if (r === `string`)
                for (i in n = new g(e, {}), f) delete n[i];
            else if (r === `object`) {
                for (i in e) i in f || (n[i] = e[i]);
                n.slashes === void 0 && (n.slashes = o.test(e.href))
            }
            return n
        }

        function p(e) {
            return e === `file:` || e === `ftp:` || e === `http:` || e === `https:` || e === `ws:` || e === `wss:`
        }

        function m(e, t) {
            e = u(e), e = e.replace(a, ``), t ||= {};
            var n = c.exec(e),
                r = n[1] ? n[1].toLowerCase() : ``,
                i = !!n[2],
                o = !!n[3],
                s = 0,
                l;
            return i ? o ? (l = n[2] + n[3] + n[4], s = n[2].length + n[3].length) : (l = n[2] + n[4], s = n[2].length) : o ? (l = n[3] + n[4], s = n[3].length) : l = n[4], r === `file:` ? s >= 2 && (l = l.slice(2)) : p(r) ? l = n[4] : r ? i && (l = l.slice(2)) : s >= 2 && p(t.protocol) && (l = n[4]), {
                protocol: r,
                slashes: i || p(r),
                slashesCount: s,
                rest: l
            }
        }

        function h(e, t) {
            if (e === ``) return t;
            for (var n = (t || `/`).split(`/`).slice(0, -1).concat(e.split(`/`)), r = n.length, i = n[r - 1], a = !1, o = 0; r--;) n[r] === `.` ? n.splice(r, 1) : n[r] === `..` ? (n.splice(r, 1), o++) : o && (r === 0 && (a = !0), n.splice(r, 1), o--);
            return a && n.unshift(``), (i === `.` || i === `..`) && n.push(``), n.join(`/`)
        }

        function g(e, t, i) {
            if (e = u(e), e = e.replace(a, ``), !(this instanceof g)) return new g(e, t, i);
            var o, s, c, f, _, v, y = d.slice(),
                b = typeof t,
                x = this,
                S = 0;
            for (b !== `object` && b !== `string` && (i = t, t = null), i && typeof i != `function` && (i = r.parse), t = ee(t), s = m(e || ``, t), o = !s.protocol && !s.slashes, x.slashes = s.slashes || o && t.slashes, x.protocol = s.protocol || t.protocol || ``, e = s.rest, (s.protocol === `file:` && (s.slashesCount !== 2 || l.test(e)) || !s.slashes && (s.protocol || s.slashesCount < 2 || !p(x.protocol))) && (y[3] = [/(.*)/, `pathname`]); S < y.length; S++) {
                if (f = y[S], typeof f == `function`) {
                    e = f(e, x);
                    continue
                }
                c = f[0], v = f[1], c === c ? typeof c == `string` ? (_ = c === `@` ? e.lastIndexOf(c) : e.indexOf(c), ~_ && (typeof f[2] == `number` ? (x[v] = e.slice(0, _), e = e.slice(_ + f[2])) : (x[v] = e.slice(_), e = e.slice(0, _)))) : (_ = c.exec(e)) && (x[v] = _[1], e = e.slice(0, _.index)) : x[v] = e, x[v] = x[v] || o && f[3] && t[v] || ``, f[4] && (x[v] = x[v].toLowerCase())
            }
            i && (x.query = i(x.query)), o && t.slashes && x.pathname.charAt(0) !== `/` && (x.pathname !== `` || t.pathname !== ``) && (x.pathname = h(x.pathname, t.pathname)), x.pathname.charAt(0) !== `/` && p(x.protocol) && (x.pathname = `/` + x.pathname), n(x.port, x.protocol) || (x.host = x.hostname, x.port = ``), x.username = x.password = ``, x.auth &&= (_ = x.auth.indexOf(`:`), ~_ ? (x.username = x.auth.slice(0, _), x.username = encodeURIComponent(decodeURIComponent(x.username)), x.password = x.auth.slice(_ + 1), x.password = encodeURIComponent(decodeURIComponent(x.password))) : x.username = encodeURIComponent(decodeURIComponent(x.auth)), x.password ? x.username + `:` + x.password : x.username), x.origin = x.protocol !== `file:` && p(x.protocol) && x.host ? x.protocol + `//` + x.host : `null`, x.href = x.toString()
        }

        function _(e, t, i) {
            var a = this;
            switch (e) {
                case `query`:
                    typeof t == `string` && t.length && (t = (i || r.parse)(t)), a[e] = t;
                    break;
                case `port`:
                    a[e] = t, n(t, a.protocol) ? t && (a.host = a.hostname + `:` + t) : (a.host = a.hostname, a[e] = ``);
                    break;
                case `hostname`:
                    a[e] = t, a.port && (t += `:` + a.port), a.host = t;
                    break;
                case `host`:
                    a[e] = t, s.test(t) ? (t = t.split(`:`), a.port = t.pop(), a.hostname = t.join(`:`)) : (a.hostname = t, a.port = ``);
                    break;
                case `protocol`:
                    a.protocol = t.toLowerCase(), a.slashes = !i;
                    break;
                case `pathname`:
                case `hash`:
                    if (t) {
                        var o = e === `pathname` ? `/` : `#`;
                        a[e] = t.charAt(0) === o ? t : o + t
                    } else a[e] = t;
                    break;
                case `username`:
                case `password`:
                    a[e] = encodeURIComponent(t);
                    break;
                case `auth`:
                    var c = t.indexOf(`:`);
                    ~c ? (a.username = t.slice(0, c), a.username = encodeURIComponent(decodeURIComponent(a.username)), a.password = t.slice(c + 1), a.password = encodeURIComponent(decodeURIComponent(a.password))) : a.username = encodeURIComponent(decodeURIComponent(t))
            }
            for (var l = 0; l < d.length; l++) {
                var u = d[l];
                u[4] && (a[u[1]] = a[u[1]].toLowerCase())
            }
            return a.auth = a.password ? a.username + `:` + a.password : a.username, a.origin = a.protocol !== `file:` && p(a.protocol) && a.host ? a.protocol + `//` + a.host : `null`, a.href = a.toString(), a
        }

        function v(e) {
            (!e || typeof e != `function`) && (e = r.stringify);
            var t, n = this,
                i = n.host,
                a = n.protocol;
            a && a.charAt(a.length - 1) !== `:` && (a += `:`);
            var o = a + (n.protocol && n.slashes || p(n.protocol) ? `//` : ``);
            return n.username ? (o += n.username, n.password && (o += `:` + n.password), o += `@`) : n.password ? (o += `:` + n.password, o += `@`) : n.protocol !== `file:` && p(n.protocol) && !i && n.pathname !== `/` && (o += `@`), (i[i.length - 1] === `:` || s.test(n.hostname) && !n.port) && (i += `:`), o += i + n.pathname, t = typeof n.query == `object` ? e(n.query) : n.query, t && (o += t.charAt(0) === `?` ? t : `?` + t), n.hash && (o += n.hash), o
        }
        g.prototype = {
            set: _,
            toString: v
        }, g.extractProtocol = m, g.location = ee, g.trimLeft = u, g.qs = r, t.exports = g
    }))());

function st() {
    return `xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`.replace(/[xy]/g, function(e) {
        var t = Math.random() * 16 | 0;
        return (e === `x` ? t : t & 3 | 8).toString(16)
    })
}

function ct() {
    ct = function() {
        return t
    };
    var e, t = {},
        n = Object.prototype,
        r = n.hasOwnProperty,
        i = Object.defineProperty || function(e, t, n) {
            e[t] = n.value
        },
        a = typeof Symbol == `function` ? Symbol : {},
        o = a.iterator || `@@iterator`,
        s = a.asyncIterator || `@@asyncIterator`,
        c = a.toStringTag || `@@toStringTag`;

    function l(e, t, n) {
        return Object.defineProperty(e, t, {
            value: n,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }), e[t]
    }
    try {
        l({}, ``)
    } catch {
        l = function(e, t, n) {
            return e[t] = n
        }
    }

    function u(e, t, n, r) {
        var a = t && t.prototype instanceof g ? t : g,
            o = Object.create(a.prototype);
        return i(o, `_invoke`, {
            value: ne(e, n, new E(r || []))
        }), o
    }

    function d(e, t, n) {
        try {
            return {
                type: `normal`,
                arg: e.call(t, n)
            }
        } catch (e) {
            return {
                type: `throw`,
                arg: e
            }
        }
    }
    t.wrap = u;
    var f = `suspendedStart`,
        ee = `suspendedYield`,
        p = `executing`,
        m = `completed`,
        h = {};

    function g() {}

    function _() {}

    function v() {}
    var y = {};
    l(y, o, function() {
        return this
    });
    var b = Object.getPrototypeOf,
        x = b && b(b(D([])));
    x && x !== n && r.call(x, o) && (y = x);
    var S = v.prototype = g.prototype = Object.create(y);

    function te(e) {
        [`next`, `throw`, `return`].forEach(function(t) {
            l(e, t, function(e) {
                return this._invoke(t, e)
            })
        })
    }

    function C(e, t) {
        function n(i, a, o, s) {
            var c = d(e[i], e, a);
            if (c.type !== `throw`) {
                var l = c.arg,
                    u = l.value;
                return u && K(u) == `object` && r.call(u, `__await`) ? t.resolve(u.__await).then(function(e) {
                    n(`next`, e, o, s)
                }, function(e) {
                    n(`throw`, e, o, s)
                }) : t.resolve(u).then(function(e) {
                    l.value = e, o(l)
                }, function(e) {
                    return n(`throw`, e, o, s)
                })
            }
            s(c.arg)
        }
        var a;
        i(this, `_invoke`, {
            value: function(e, r) {
                function i() {
                    return new t(function(t, i) {
                        n(e, r, t, i)
                    })
                }
                return a = a ? a.then(i, i) : i()
            }
        })
    }

    function ne(t, n, r) {
        var i = f;
        return function(a, o) {
            if (i === p) throw Error(`Generator is already running`);
            if (i === m) {
                if (a === `throw`) throw o;
                return {
                    value: e,
                    done: !0
                }
            }
            for (r.method = a, r.arg = o;;) {
                var s = r.delegate;
                if (s) {
                    var c = w(s, r);
                    if (c) {
                        if (c === h) continue;
                        return c
                    }
                }
                if (r.method === `next`) r.sent = r._sent = r.arg;
                else if (r.method === `throw`) {
                    if (i === f) throw i = m, r.arg;
                    r.dispatchException(r.arg)
                } else r.method === `return` && r.abrupt(`return`, r.arg);
                i = p;
                var l = d(t, n, r);
                if (l.type === `normal`) {
                    if (i = r.done ? m : ee, l.arg === h) continue;
                    return {
                        value: l.arg,
                        done: r.done
                    }
                }
                l.type === `throw` && (i = m, r.method = `throw`, r.arg = l.arg)
            }
        }
    }

    function w(t, n) {
        var r = n.method,
            i = t.iterator[r];
        if (i === e) return n.delegate = null, r === `throw` && t.iterator.return && (n.method = `return`, n.arg = e, w(t, n), n.method === `throw`) || r !== `return` && (n.method = `throw`, n.arg = TypeError(`The iterator does not provide a '` + r + `' method`)), h;
        var a = d(i, t.iterator, n.arg);
        if (a.type === `throw`) return n.method = `throw`, n.arg = a.arg, n.delegate = null, h;
        var o = a.arg;
        return o ? o.done ? (n[t.resultName] = o.value, n.next = t.nextLoc, n.method !== `return` && (n.method = `next`, n.arg = e), n.delegate = null, h) : o : (n.method = `throw`, n.arg = TypeError(`iterator result is not an object`), n.delegate = null, h)
    }

    function re(e) {
        var t = {
            tryLoc: e[0]
        };
        1 in e && (t.catchLoc = e[1]), 2 in e && (t.finallyLoc = e[2], t.afterLoc = e[3]), this.tryEntries.push(t)
    }

    function T(e) {
        var t = e.completion || {};
        t.type = `normal`, delete t.arg, e.completion = t
    }

    function E(e) {
        this.tryEntries = [{
            tryLoc: `root`
        }], e.forEach(re, this), this.reset(!0)
    }

    function D(t) {
        if (t || t === ``) {
            var n = t[o];
            if (n) return n.call(t);
            if (typeof t.next == `function`) return t;
            if (!isNaN(t.length)) {
                var i = -1,
                    a = function n() {
                        for (; ++i < t.length;)
                            if (r.call(t, i)) return n.value = t[i], n.done = !1, n;
                        return n.value = e, n.done = !0, n
                    };
                return a.next = a
            }
        }
        throw TypeError(K(t) + ` is not iterable`)
    }
    return _.prototype = v, i(S, `constructor`, {
        value: v,
        configurable: !0
    }), i(v, `constructor`, {
        value: _,
        configurable: !0
    }), _.displayName = l(v, c, `GeneratorFunction`), t.isGeneratorFunction = function(e) {
        var t = typeof e == `function` && e.constructor;
        return !!t && (t === _ || (t.displayName || t.name) === `GeneratorFunction`)
    }, t.mark = function(e) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(e, v) : (e.__proto__ = v, l(e, c, `GeneratorFunction`)), e.prototype = Object.create(S), e
    }, t.awrap = function(e) {
        return {
            __await: e
        }
    }, te(C.prototype), l(C.prototype, s, function() {
        return this
    }), t.AsyncIterator = C, t.async = function(e, n, r, i, a) {
        a === void 0 && (a = Promise);
        var o = new C(u(e, n, r, i), a);
        return t.isGeneratorFunction(n) ? o : o.next().then(function(e) {
            return e.done ? e.value : o.next()
        })
    }, te(S), l(S, c, `Generator`), l(S, o, function() {
        return this
    }), l(S, `toString`, function() {
        return `[object Generator]`
    }), t.keys = function(e) {
        var t = Object(e),
            n = [];
        for (var r in t) n.push(r);
        return n.reverse(),
            function e() {
                for (; n.length;) {
                    var r = n.pop();
                    if (r in t) return e.value = r, e.done = !1, e
                }
                return e.done = !0, e
            }
    }, t.values = D, E.prototype = {
        constructor: E,
        reset: function(t) {
            if (this.prev = 0, this.next = 0, this.sent = this._sent = e, this.done = !1, this.delegate = null, this.method = `next`, this.arg = e, this.tryEntries.forEach(T), !t)
                for (var n in this) n.charAt(0) === `t` && r.call(this, n) && !isNaN(+n.slice(1)) && (this[n] = e)
        },
        stop: function() {
            this.done = !0;
            var e = this.tryEntries[0].completion;
            if (e.type === `throw`) throw e.arg;
            return this.rval
        },
        dispatchException: function(t) {
            if (this.done) throw t;
            var n = this;

            function i(r, i) {
                return s.type = `throw`, s.arg = t, n.next = r, i && (n.method = `next`, n.arg = e), !!i
            }
            for (var a = this.tryEntries.length - 1; a >= 0; --a) {
                var o = this.tryEntries[a],
                    s = o.completion;
                if (o.tryLoc === `root`) return i(`end`);
                if (o.tryLoc <= this.prev) {
                    var c = r.call(o, `catchLoc`),
                        l = r.call(o, `finallyLoc`);
                    if (c && l) {
                        if (this.prev < o.catchLoc) return i(o.catchLoc, !0);
                        if (this.prev < o.finallyLoc) return i(o.finallyLoc)
                    } else if (c) {
                        if (this.prev < o.catchLoc) return i(o.catchLoc, !0)
                    } else {
                        if (!l) throw Error(`try statement without catch or finally`);
                        if (this.prev < o.finallyLoc) return i(o.finallyLoc)
                    }
                }
            }
        },
        abrupt: function(e, t) {
            for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                var i = this.tryEntries[n];
                if (i.tryLoc <= this.prev && r.call(i, `finallyLoc`) && this.prev < i.finallyLoc) {
                    var a = i;
                    break
                }
            }
            a && (e === `break` || e === `continue`) && a.tryLoc <= t && t <= a.finallyLoc && (a = null);
            var o = a ? a.completion : {};
            return o.type = e, o.arg = t, a ? (this.method = `next`, this.next = a.finallyLoc, h) : this.complete(o)
        },
        complete: function(e, t) {
            if (e.type === `throw`) throw e.arg;
            return e.type === `break` || e.type === `continue` ? this.next = e.arg : e.type === `return` ? (this.rval = this.arg = e.arg, this.method = `return`, this.next = `end`) : e.type === `normal` && t && (this.next = t), h
        },
        finish: function(e) {
            for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                var n = this.tryEntries[t];
                if (n.finallyLoc === e) return this.complete(n.completion, n.afterLoc), T(n), h
            }
        },
        catch: function(e) {
            for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                var n = this.tryEntries[t];
                if (n.tryLoc === e) {
                    var r = n.completion;
                    if (r.type === `throw`) {
                        var i = r.arg;
                        T(n)
                    }
                    return i
                }
            }
            throw Error(`illegal catch attempt`)
        },
        delegateYield: function(t, n, r) {
            return this.delegate = {
                iterator: D(t),
                resultName: n,
                nextLoc: r
            }, this.method === `next` && (this.arg = e), h
        }
    }, t
}

function lt(e, t, n, r, i, a, o) {
    try {
        var s = e[a](o),
            c = s.value
    } catch (e) {
        n(e);
        return
    }
    s.done ? t(c) : Promise.resolve(c).then(r, i)
}

function ut(e) {
    return function() {
        var t = this,
            n = arguments;
        return new Promise(function(r, i) {
            var a = e.apply(t, n);

            function o(e) {
                lt(a, r, i, o, s, `next`, e)
            }

            function s(e) {
                lt(a, r, i, o, s, `throw`, e)
            }
            o(void 0)
        })
    }
}

function dt(e, t) {
    return mt(e) || pt(e, t) || gt(e, t) || ft()
}

function ft() {
    throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function pt(e, t) {
    var n = e == null ? null : typeof Symbol < `u` && e[Symbol.iterator] || e[`@@iterator`];
    if (n != null) {
        var r, i, a, o, s = [],
            c = !0,
            l = !1;
        try {
            if (a = (n = n.call(e)).next, t === 0) {
                if (Object(n) !== n) return;
                c = !1
            } else
                for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
        } catch (e) {
            l = !0, i = e
        } finally {
            try {
                if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return
            } finally {
                if (l) throw i
            }
        }
        return s
    }
}

function mt(e) {
    if (Array.isArray(e)) return e
}

function K(e) {
    "@babel/helpers - typeof";
    return K = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function(e) {
        return typeof e
    } : function(e) {
        return e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype ? `symbol` : typeof e
    }, K(e)
}

function ht(e, t) {
    var n = typeof Symbol < `u` && e[Symbol.iterator] || e[`@@iterator`];
    if (!n) {
        if (Array.isArray(e) || (n = gt(e)) || t && e && typeof e.length == `number`) {
            n && (e = n);
            var r = 0,
                i = function() {};
            return {
                s: i,
                n: function() {
                    return r >= e.length ? {
                        done: !0
                    } : {
                        done: !1,
                        value: e[r++]
                    }
                },
                e: function(e) {
                    throw e
                },
                f: i
            }
        }
        throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
    }
    var a = !0,
        o = !1,
        s;
    return {
        s: function() {
            n = n.call(e)
        },
        n: function() {
            var e = n.next();
            return a = e.done, e
        },
        e: function(e) {
            o = !0, s = e
        },
        f: function() {
            try {
                !a && n.return != null && n.return()
            } finally {
                if (o) throw s
            }
        }
    }
}

function gt(e, t) {
    if (e) {
        if (typeof e == `string`) return _t(e, t);
        var n = Object.prototype.toString.call(e).slice(8, -1);
        if (n === `Object` && e.constructor && (n = e.constructor.name), n === `Map` || n === `Set`) return Array.from(e);
        if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _t(e, t)
    }
}

function _t(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
    return r
}

function vt(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var r = Object.getOwnPropertySymbols(e);
        t && (r = r.filter(function(t) {
            return Object.getOwnPropertyDescriptor(e, t).enumerable
        })), n.push.apply(n, r)
    }
    return n
}

function q(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2 ? vt(Object(n), !0).forEach(function(t) {
            yt(e, t, n[t])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : vt(Object(n)).forEach(function(t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
        })
    }
    return e
}

function yt(e, t, n) {
    return t = Ct(t), t in e ? Object.defineProperty(e, t, {
        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n, e
}

function bt(e, t) {
    if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`)
}

function xt(e, t) {
    for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, `value` in r && (r.writable = !0), Object.defineProperty(e, Ct(r.key), r)
    }
}

function St(e, t, n) {
    return t && xt(e.prototype, t), n && xt(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function Ct(e) {
    var t = wt(e, `string`);
    return K(t) == `symbol` ? t : t + ``
}

function wt(e, t) {
    if (K(e) != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (K(r) != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`)
    }
    return (t === `string` ? String : Number)(e)
}
var Tt = `tus-v1`,
    Et = `ietf-draft-03`,
    Dt = `ietf-draft-05`,
    Ot = {
        endpoint: null,
        uploadUrl: null,
        metadata: {},
        metadataForPartialUploads: {},
        fingerprint: null,
        uploadSize: null,
        onProgress: null,
        onChunkComplete: null,
        onSuccess: null,
        onError: null,
        onUploadUrlAvailable: null,
        overridePatchMethod: !1,
        headers: {},
        addRequestId: !1,
        onBeforeRequest: null,
        onAfterResponse: null,
        onShouldRetry: It,
        chunkSize: 1 / 0,
        retryDelays: [0, 1e3, 3e3, 5e3],
        parallelUploads: 1,
        parallelUploadBoundaries: null,
        storeFingerprintForResuming: !0,
        removeFingerprintOnSuccess: !1,
        uploadLengthDeferred: !1,
        uploadDataDuringCreation: !1,
        urlStorage: null,
        fileReader: null,
        httpStack: null,
        protocol: Tt
    },
    kt = function() {
        function e(t, n) {
            bt(this, e), `resume` in n && console.log("tus: The `resume` option has been removed in tus-js-client v2. Please use the URL storage API instead."), this.options = n, this.options.chunkSize = Number(this.options.chunkSize), this._urlStorage = this.options.urlStorage, this.file = t, this.url = null, this._req = null, this._fingerprint = null, this._urlStorageKey = null, this._offset = null, this._aborted = !1, this._size = null, this._source = null, this._retryAttempt = 0, this._retryTimeout = null, this._offsetBeforeRetry = 0, this._parallelUploads = null, this._parallelUploadUrls = null
        }
        return St(e, [{
            key: `findPreviousUploads`,
            value: function() {
                var e = this;
                return this.options.fingerprint(this.file, this.options).then(function(t) {
                    return e._urlStorage.findUploadsByFingerprint(t)
                })
            }
        }, {
            key: `resumeFromPreviousUpload`,
            value: function(e) {
                this.url = e.uploadUrl || null, this._parallelUploadUrls = e.parallelUploadUrls || null, this._urlStorageKey = e.urlStorageKey
            }
        }, {
            key: `start`,
            value: function() {
                var e = this,
                    t = this.file;
                if (!t) {
                    this._emitError(Error(`tus: no file or stream to upload provided`));
                    return
                }
                if (![Tt, Et, Dt].includes(this.options.protocol)) {
                    this._emitError(Error(`tus: unsupported protocol ${this.options.protocol}`));
                    return
                }
                if (!this.options.endpoint && !this.options.uploadUrl && !this.url) {
                    this._emitError(Error(`tus: neither an endpoint or an upload URL is provided`));
                    return
                }
                var n = this.options.retryDelays;
                if (n != null && Object.prototype.toString.call(n) !== `[object Array]`) {
                    this._emitError(Error("tus: the `retryDelays` option must either be an array or null"));
                    return
                }
                if (this.options.parallelUploads > 1)
                    for (var r = 0, i = [`uploadUrl`, `uploadSize`, `uploadLengthDeferred`]; r < i.length; r++) {
                        var a = i[r];
                        if (this.options[a]) {
                            this._emitError(Error(`tus: cannot use the ${a} option when parallelUploads is enabled`));
                            return
                        }
                    }
                if (this.options.parallelUploadBoundaries) {
                    if (this.options.parallelUploads <= 1) {
                        this._emitError(Error("tus: cannot use the `parallelUploadBoundaries` option when `parallelUploads` is disabled"));
                        return
                    }
                    if (this.options.parallelUploads !== this.options.parallelUploadBoundaries.length) {
                        this._emitError(Error("tus: the `parallelUploadBoundaries` must have the same length as the value of `parallelUploads`"));
                        return
                    }
                }
                this.options.fingerprint(t, this.options).then(function(n) {
                    return n == null || `${n}`, e._fingerprint = n, e._source ? e._source : e.options.fileReader.openFile(t, e.options.chunkSize)
                }).then(function(t) {
                    if (e._source = t, e.options.uploadLengthDeferred) e._size = null;
                    else if (e.options.uploadSize != null) {
                        if (e._size = Number(e.options.uploadSize), Number.isNaN(e._size)) {
                            e._emitError(Error("tus: cannot convert `uploadSize` option into a number"));
                            return
                        }
                    } else if (e._size = e._source.size, e._size == null) {
                        e._emitError(Error("tus: cannot automatically derive upload's size from input. Specify it manually using the `uploadSize` option or use the `uploadLengthDeferred` option"));
                        return
                    }
                    e.options.parallelUploads > 1 || e._parallelUploadUrls != null ? e._startParallelUpload() : e._startSingleUpload()
                }).catch(function(t) {
                    e._emitError(t)
                })
            }
        }, {
            key: `_startParallelUpload`,
            value: function() {
                var t = this,
                    n = this._size,
                    r = 0;
                this._parallelUploads = [];
                var i = this._parallelUploadUrls == null ? this.options.parallelUploads : this._parallelUploadUrls.length,
                    a = this.options.parallelUploadBoundaries ?? Rt(this._source.size, i);
                this._parallelUploadUrls && a.forEach(function(e, n) {
                    e.uploadUrl = t._parallelUploadUrls[n] || null
                }), this._parallelUploadUrls = Array(a.length);
                var o = a.map(function(i, o) {
                        var s = 0;
                        return t._source.slice(i.start, i.end).then(function(c) {
                            var l = c.value;
                            return new Promise(function(c, u) {
                                var d = new e(l, q(q({}, t.options), {}, {
                                    uploadUrl: i.uploadUrl || null,
                                    storeFingerprintForResuming: !1,
                                    removeFingerprintOnSuccess: !1,
                                    parallelUploads: 1,
                                    parallelUploadBoundaries: null,
                                    metadata: t.options.metadataForPartialUploads,
                                    headers: q(q({}, t.options.headers), {}, {
                                        "Upload-Concat": `partial`
                                    }),
                                    onSuccess: c,
                                    onError: u,
                                    onProgress: function(e) {
                                        r = r - s + e, s = e, t._emitProgress(r, n)
                                    },
                                    onUploadUrlAvailable: function() {
                                        t._parallelUploadUrls[o] = d.url, t._parallelUploadUrls.filter(function(e) {
                                            return !!e
                                        }).length === a.length && t._saveUploadInUrlStorage()
                                    }
                                }));
                                d.start(), t._parallelUploads.push(d)
                            })
                        })
                    }),
                    s;
                Promise.all(o).then(function() {
                    s = t._openRequest(`POST`, t.options.endpoint), s.setHeader(`Upload-Concat`, `final;${t._parallelUploadUrls.join(` `)}`);
                    var e = At(t.options.metadata);
                    return e !== `` && s.setHeader(`Upload-Metadata`, e), t._sendRequest(s, null)
                }).then(function(e) {
                    if (!J(e.getStatus(), 200)) {
                        t._emitHttpError(s, e, `tus: unexpected response while creating upload`);
                        return
                    }
                    var n = e.getHeader(`Location`);
                    if (n == null) {
                        t._emitHttpError(s, e, `tus: invalid or missing Location header`);
                        return
                    }
                    t.url = Lt(t.options.endpoint, n), `${t.url}`, t._emitSuccess(e)
                }).catch(function(e) {
                    t._emitError(e)
                })
            }
        }, {
            key: `_startSingleUpload`,
            value: function() {
                if (this._aborted = !1, this.url != null) {
                    `${this.url}`,
                    this._resumeUpload();
                    return
                }
                if (this.options.uploadUrl != null) {
                    `${this.options.uploadUrl}`,
                    this.url = this.options.uploadUrl,
                    this._resumeUpload();
                    return
                }
                this._createUpload()
            }
        }, {
            key: `abort`,
            value: function(t) {
                var n = this;
                if (this._parallelUploads != null) {
                    var r = ht(this._parallelUploads),
                        i;
                    try {
                        for (r.s(); !(i = r.n()).done;) i.value.abort(t)
                    } catch (e) {
                        r.e(e)
                    } finally {
                        r.f()
                    }
                }
                return this._req !== null && this._req.abort(), this._aborted = !0, this._retryTimeout != null && (clearTimeout(this._retryTimeout), this._retryTimeout = null), !t || this.url == null ? Promise.resolve() : e.terminate(this.url, this.options).then(function() {
                    return n._removeFromUrlStorage()
                })
            }
        }, {
            key: `_emitHttpError`,
            value: function(e, t, n, r) {
                this._emitError(new z(n, r, e, t))
            }
        }, {
            key: `_emitError`,
            value: function(e) {
                var t = this;
                if (!this._aborted) {
                    if (this.options.retryDelays != null && (this._offset != null && this._offset > this._offsetBeforeRetry && (this._retryAttempt = 0), Ft(e, this._retryAttempt, this.options))) {
                        var n = this.options.retryDelays[this._retryAttempt++];
                        this._offsetBeforeRetry = this._offset, this._retryTimeout = setTimeout(function() {
                            t.start()
                        }, n);
                        return
                    }
                    if (typeof this.options.onError == `function`) this.options.onError(e);
                    else throw e
                }
            }
        }, {
            key: `_emitSuccess`,
            value: function(e) {
                this.options.removeFingerprintOnSuccess && this._removeFromUrlStorage(), typeof this.options.onSuccess == `function` && this.options.onSuccess({
                    lastResponse: e
                })
            }
        }, {
            key: `_emitProgress`,
            value: function(e, t) {
                typeof this.options.onProgress == `function` && this.options.onProgress(e, t)
            }
        }, {
            key: `_emitChunkComplete`,
            value: function(e, t, n) {
                typeof this.options.onChunkComplete == `function` && this.options.onChunkComplete(e, t, n)
            }
        }, {
            key: `_createUpload`,
            value: function() {
                var e = this;
                if (!this.options.endpoint) {
                    this._emitError(Error(`tus: unable to create upload because no endpoint is provided`));
                    return
                }
                var t = this._openRequest(`POST`, this.options.endpoint);
                this.options.uploadLengthDeferred ? t.setHeader(`Upload-Defer-Length`, `1`) : t.setHeader(`Upload-Length`, `${this._size}`);
                var n = At(this.options.metadata);
                n !== `` && t.setHeader(`Upload-Metadata`, n);
                var r;
                this.options.uploadDataDuringCreation && !this.options.uploadLengthDeferred ? (this._offset = 0, r = this._addChunkToRequest(t)) : ((this.options.protocol === Et || this.options.protocol === Dt) && t.setHeader(`Upload-Complete`, `?0`), r = this._sendRequest(t, null)), r.then(function(n) {
                    if (!J(n.getStatus(), 200)) {
                        e._emitHttpError(t, n, `tus: unexpected response while creating upload`);
                        return
                    }
                    var r = n.getHeader(`Location`);
                    if (r == null) {
                        e._emitHttpError(t, n, `tus: invalid or missing Location header`);
                        return
                    }
                    if (e.url = Lt(e.options.endpoint, r), `${e.url}`, typeof e.options.onUploadUrlAvailable == `function` && e.options.onUploadUrlAvailable(), e._size === 0) {
                        e._emitSuccess(n), e._source.close();
                        return
                    }
                    e._saveUploadInUrlStorage().then(function() {
                        e.options.uploadDataDuringCreation ? e._handleUploadResponse(t, n) : (e._offset = 0, e._performUpload())
                    })
                }).catch(function(n) {
                    e._emitHttpError(t, null, `tus: failed to create upload`, n)
                })
            }
        }, {
            key: `_resumeUpload`,
            value: function() {
                var e = this,
                    t = this._openRequest(`HEAD`, this.url);
                this._sendRequest(t, null).then(function(n) {
                    var r = n.getStatus();
                    if (!J(r, 200)) {
                        if (r === 423) {
                            e._emitHttpError(t, n, `tus: upload is currently locked; retry later`);
                            return
                        }
                        if (J(r, 400) && e._removeFromUrlStorage(), !e.options.endpoint) {
                            e._emitHttpError(t, n, `tus: unable to resume upload (new upload cannot be created without an endpoint)`);
                            return
                        }
                        e.url = null, e._createUpload();
                        return
                    }
                    var i = Number.parseInt(n.getHeader(`Upload-Offset`), 10);
                    if (Number.isNaN(i)) {
                        e._emitHttpError(t, n, `tus: invalid or missing offset value`);
                        return
                    }
                    var a = Number.parseInt(n.getHeader(`Upload-Length`), 10);
                    if (Number.isNaN(a) && !e.options.uploadLengthDeferred && e.options.protocol === Tt) {
                        e._emitHttpError(t, n, `tus: invalid or missing length value`);
                        return
                    }
                    typeof e.options.onUploadUrlAvailable == `function` && e.options.onUploadUrlAvailable(), e._saveUploadInUrlStorage().then(function() {
                        if (i === a) {
                            e._emitProgress(a, a), e._emitSuccess(n);
                            return
                        }
                        e._offset = i, e._performUpload()
                    })
                }).catch(function(n) {
                    e._emitHttpError(t, null, `tus: failed to resume upload`, n)
                })
            }
        }, {
            key: `_performUpload`,
            value: function() {
                var e = this;
                if (!this._aborted) {
                    var t;
                    this.options.overridePatchMethod ? (t = this._openRequest(`POST`, this.url), t.setHeader(`X-HTTP-Method-Override`, `PATCH`)) : t = this._openRequest(`PATCH`, this.url), t.setHeader(`Upload-Offset`, `${this._offset}`), this._addChunkToRequest(t).then(function(n) {
                        if (!J(n.getStatus(), 200)) {
                            e._emitHttpError(t, n, `tus: unexpected response while uploading chunk`);
                            return
                        }
                        e._handleUploadResponse(t, n)
                    }).catch(function(n) {
                        e._aborted || e._emitHttpError(t, null, `tus: failed to upload chunk at offset ${e._offset}`, n)
                    })
                }
            }
        }, {
            key: `_addChunkToRequest`,
            value: function(e) {
                var t = this,
                    n = this._offset,
                    r = this._offset + this.options.chunkSize;
                return e.setProgressHandler(function(e) {
                    t._emitProgress(n + e, t._size)
                }), this.options.protocol === Tt ? e.setHeader(`Content-Type`, `application/offset+octet-stream`) : this.options.protocol === Dt && e.setHeader(`Content-Type`, `application/partial-upload`), (r === 1 / 0 || r > this._size) && !this.options.uploadLengthDeferred && (r = this._size), this._source.slice(n, r).then(function(n) {
                    var r = n.value,
                        i = n.done,
                        a = r != null && r.size ? r.size : 0;
                    t.options.uploadLengthDeferred && i && (t._size = t._offset + a, e.setHeader(`Upload-Length`, `${t._size}`));
                    var o = t._offset + a;
                    return !t.options.uploadLengthDeferred && i && o !== t._size ? Promise.reject(Error(`upload was configured with a size of ${t._size} bytes, but the source is done after ${o} bytes`)) : r === null ? t._sendRequest(e) : ((t.options.protocol === Et || t.options.protocol === Dt) && e.setHeader(`Upload-Complete`, i ? `?1` : `?0`), t._emitProgress(t._offset, t._size), t._sendRequest(e, r))
                })
            }
        }, {
            key: `_handleUploadResponse`,
            value: function(e, t) {
                var n = Number.parseInt(t.getHeader(`Upload-Offset`), 10);
                if (Number.isNaN(n)) {
                    this._emitHttpError(e, t, `tus: invalid or missing offset value`);
                    return
                }
                if (this._emitProgress(n, this._size), this._emitChunkComplete(n - this._offset, n, this._size), this._offset = n, n === this._size) {
                    this._emitSuccess(t), this._source.close();
                    return
                }
                this._performUpload()
            }
        }, {
            key: `_openRequest`,
            value: function(e, t) {
                var n = jt(e, t, this.options);
                return this._req = n, n
            }
        }, {
            key: `_removeFromUrlStorage`,
            value: function() {
                var e = this;
                this._urlStorageKey &&= (this._urlStorage.removeUpload(this._urlStorageKey).catch(function(t) {
                    e._emitError(t)
                }), null)
            }
        }, {
            key: `_saveUploadInUrlStorage`,
            value: function() {
                var e = this;
                if (!this.options.storeFingerprintForResuming || !this._fingerprint || this._urlStorageKey !== null) return Promise.resolve();
                var t = {
                    size: this._size,
                    metadata: this.options.metadata,
                    creationTime: new Date().toString()
                };
                return this._parallelUploads ? t.parallelUploadUrls = this._parallelUploadUrls : t.uploadUrl = this.url, this._urlStorage.addUpload(this._fingerprint, t).then(function(t) {
                    e._urlStorageKey = t
                })
            }
        }, {
            key: `_sendRequest`,
            value: function(e) {
                return Mt(e, arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null, this.options)
            }
        }], [{
            key: `terminate`,
            value: function(t) {
                var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                    r = jt(`DELETE`, t, n);
                return Mt(r, null, n).then(function(e) {
                    if (e.getStatus() !== 204) throw new z(`tus: unexpected response while terminating upload`, null, r, e)
                }).catch(function(i) {
                    if (i instanceof z || (i = new z(`tus: failed to terminate upload`, i, r, null)), !Ft(i, 0, n)) throw i;
                    var a = n.retryDelays[0],
                        o = n.retryDelays.slice(1),
                        s = q(q({}, n), {}, {
                            retryDelays: o
                        });
                    return new Promise(function(e) {
                        return setTimeout(e, a)
                    }).then(function() {
                        return e.terminate(t, s)
                    })
                })
            }
        }])
    }();

function At(e) {
    return Object.entries(e).map(function(e) {
        var t = dt(e, 2),
            n = t[0],
            r = t[1];
        return `${n} ${rt.encode(String(r))}`
    }).join(`,`)
}

function J(e, t) {
    return e >= t && e < t + 100
}

function jt(e, t, n) {
    var r = n.httpStack.createRequest(e, t);
    n.protocol === Et ? r.setHeader(`Upload-Draft-Interop-Version`, `5`) : n.protocol === Dt ? r.setHeader(`Upload-Draft-Interop-Version`, `6`) : r.setHeader(`Tus-Resumable`, `1.0.0`);
    for (var i = n.headers || {}, a = 0, o = Object.entries(i); a < o.length; a++) {
        var s = dt(o[a], 2),
            c = s[0],
            l = s[1];
        r.setHeader(c, l)
    }
    if (n.addRequestId) {
        var u = st();
        r.setHeader(`X-Request-ID`, u)
    }
    return r
}

function Mt(e, t, n) {
    return Nt.apply(this, arguments)
}

function Nt() {
    return Nt = ut(ct().mark(function e(t, n, r) {
        var i;
        return ct().wrap(function(e) {
            for (;;) switch (e.prev = e.next) {
                case 0:
                    if (typeof r.onBeforeRequest != `function`) {
                        e.next = 3;
                        break
                    }
                    return e.next = 3, r.onBeforeRequest(t);
                case 3:
                    return e.next = 5, t.send(n);
                case 5:
                    if (i = e.sent, typeof r.onAfterResponse != `function`) {
                        e.next = 9;
                        break
                    }
                    return e.next = 9, r.onAfterResponse(t, i);
                case 9:
                    return e.abrupt(`return`, i);
                case 10:
                case `end`:
                    return e.stop()
            }
        }, e)
    })), Nt.apply(this, arguments)
}

function Pt() {
    var e = !0;
    return typeof navigator < `u` && navigator.onLine === !1 && (e = !1), e
}

function Ft(e, t, n) {
    return n.retryDelays == null || t >= n.retryDelays.length || e.originalRequest == null ? !1 : n && typeof n.onShouldRetry == `function` ? n.onShouldRetry(e, t, n) : It(e)
}

function It(e) {
    var t = e.originalResponse ? e.originalResponse.getStatus() : 0;
    return (!J(t, 400) || t === 409 || t === 423) && Pt()
}

function Lt(e, t) {
    return new ot.default(t, e).toString()
}

function Rt(e, t) {
    for (var n = Math.floor(e / t), r = [], i = 0; i < t; i++) r.push({
        start: n * i,
        end: n * (i + 1)
    });
    return r[t - 1].end = e, r
}
kt.defaultOptions = Ot;
var zt = function() {
    return typeof navigator < `u` && typeof navigator.product == `string` && navigator.product.toLowerCase() === `reactnative`
};

function Bt(e) {
    return new Promise(function(t, n) {
        var r = new XMLHttpRequest;
        r.responseType = `blob`, r.onload = function() {
            var e = r.response;
            t(e)
        }, r.onerror = function(e) {
            n(e)
        }, r.open(`GET`, e), r.send()
    })
}
var Vt = function() {
    return typeof window < `u` && (window.PhoneGap !== void 0 || window.Cordova !== void 0 || window.cordova !== void 0)
};

function Ht(e) {
    return new Promise(function(t, n) {
        var r = new FileReader;
        r.onload = function() {
            t({
                value: new Uint8Array(r.result)
            })
        }, r.onerror = function(e) {
            n(e)
        }, r.readAsArrayBuffer(e)
    })
}

function Ut(e) {
    "@babel/helpers - typeof";
    return Ut = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function(e) {
        return typeof e
    } : function(e) {
        return e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype ? `symbol` : typeof e
    }, Ut(e)
}

function Wt(e, t) {
    if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`)
}

function Gt(e, t) {
    for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, `value` in r && (r.writable = !0), Object.defineProperty(e, qt(r.key), r)
    }
}

function Kt(e, t, n) {
    return t && Gt(e.prototype, t), n && Gt(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function qt(e) {
    var t = Jt(e, `string`);
    return Ut(t) == `symbol` ? t : t + ``
}

function Jt(e, t) {
    if (Ut(e) != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (Ut(r) != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`)
    }
    return (t === `string` ? String : Number)(e)
}
var Yt = function() {
    function e(t) {
        Wt(this, e), this._file = t, this.size = t.size
    }
    return Kt(e, [{
        key: `slice`,
        value: function(e, t) {
            if (Vt()) return Ht(this._file.slice(e, t));
            var n = this._file.slice(e, t),
                r = t >= this.size;
            return Promise.resolve({
                value: n,
                done: r
            })
        }
    }, {
        key: `close`,
        value: function() {}
    }])
}();

function Xt(e) {
    "@babel/helpers - typeof";
    return Xt = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function(e) {
        return typeof e
    } : function(e) {
        return e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype ? `symbol` : typeof e
    }, Xt(e)
}

function Zt(e, t) {
    if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`)
}

function Qt(e, t) {
    for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, `value` in r && (r.writable = !0), Object.defineProperty(e, en(r.key), r)
    }
}

function $t(e, t, n) {
    return t && Qt(e.prototype, t), n && Qt(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function en(e) {
    var t = tn(e, `string`);
    return Xt(t) == `symbol` ? t : t + ``
}

function tn(e, t) {
    if (Xt(e) != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (Xt(r) != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`)
    }
    return (t === `string` ? String : Number)(e)
}

function nn(e) {
    return e === void 0 ? 0 : e.size === void 0 ? e.length : e.size
}

function rn(e, t) {
    if (e.concat) return e.concat(t);
    if (e instanceof Blob) return new Blob([e, t], {
        type: e.type
    });
    if (e.set) {
        var n = new e.constructor(e.length + t.length);
        return n.set(e), n.set(t, e.length), n
    }
    throw Error(`Unknown data type`)
}
var an = function() {
    function e(t) {
        Zt(this, e), this._buffer = void 0, this._bufferOffset = 0, this._reader = t, this._done = !1
    }
    return $t(e, [{
        key: `slice`,
        value: function(e, t) {
            return e < this._bufferOffset ? Promise.reject(Error(`Requested data is before the reader's current offset`)) : this._readUntilEnoughDataOrDone(e, t)
        }
    }, {
        key: `_readUntilEnoughDataOrDone`,
        value: function(e, t) {
            var n = this,
                r = t <= this._bufferOffset + nn(this._buffer);
            if (this._done || r) {
                var i = this._getDataFromBuffer(e, t),
                    a = i == null && this._done;
                return Promise.resolve({
                    value: i,
                    done: a
                })
            }
            return this._reader.read().then(function(r) {
                var i = r.value;
                return r.done ? n._done = !0 : n._buffer = n._buffer === void 0 ? i : rn(n._buffer, i), n._readUntilEnoughDataOrDone(e, t)
            })
        }
    }, {
        key: `_getDataFromBuffer`,
        value: function(e, t) {
            e > this._bufferOffset && (this._buffer = this._buffer.slice(e - this._bufferOffset), this._bufferOffset = e);
            var n = nn(this._buffer) === 0;
            return this._done && n ? null : this._buffer.slice(0, t - e)
        }
    }, {
        key: `close`,
        value: function() {
            this._reader.cancel && this._reader.cancel()
        }
    }])
}();

function Y(e) {
    "@babel/helpers - typeof";
    return Y = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function(e) {
        return typeof e
    } : function(e) {
        return e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype ? `symbol` : typeof e
    }, Y(e)
}

function on() {
    on = function() {
        return t
    };
    var e, t = {},
        n = Object.prototype,
        r = n.hasOwnProperty,
        i = Object.defineProperty || function(e, t, n) {
            e[t] = n.value
        },
        a = typeof Symbol == `function` ? Symbol : {},
        o = a.iterator || `@@iterator`,
        s = a.asyncIterator || `@@asyncIterator`,
        c = a.toStringTag || `@@toStringTag`;

    function l(e, t, n) {
        return Object.defineProperty(e, t, {
            value: n,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }), e[t]
    }
    try {
        l({}, ``)
    } catch {
        l = function(e, t, n) {
            return e[t] = n
        }
    }

    function u(e, t, n, r) {
        var a = t && t.prototype instanceof g ? t : g,
            o = Object.create(a.prototype);
        return i(o, `_invoke`, {
            value: ne(e, n, new E(r || []))
        }), o
    }

    function d(e, t, n) {
        try {
            return {
                type: `normal`,
                arg: e.call(t, n)
            }
        } catch (e) {
            return {
                type: `throw`,
                arg: e
            }
        }
    }
    t.wrap = u;
    var f = `suspendedStart`,
        ee = `suspendedYield`,
        p = `executing`,
        m = `completed`,
        h = {};

    function g() {}

    function _() {}

    function v() {}
    var y = {};
    l(y, o, function() {
        return this
    });
    var b = Object.getPrototypeOf,
        x = b && b(b(D([])));
    x && x !== n && r.call(x, o) && (y = x);
    var S = v.prototype = g.prototype = Object.create(y);

    function te(e) {
        [`next`, `throw`, `return`].forEach(function(t) {
            l(e, t, function(e) {
                return this._invoke(t, e)
            })
        })
    }

    function C(e, t) {
        function n(i, a, o, s) {
            var c = d(e[i], e, a);
            if (c.type !== `throw`) {
                var l = c.arg,
                    u = l.value;
                return u && Y(u) == `object` && r.call(u, `__await`) ? t.resolve(u.__await).then(function(e) {
                    n(`next`, e, o, s)
                }, function(e) {
                    n(`throw`, e, o, s)
                }) : t.resolve(u).then(function(e) {
                    l.value = e, o(l)
                }, function(e) {
                    return n(`throw`, e, o, s)
                })
            }
            s(c.arg)
        }
        var a;
        i(this, `_invoke`, {
            value: function(e, r) {
                function i() {
                    return new t(function(t, i) {
                        n(e, r, t, i)
                    })
                }
                return a = a ? a.then(i, i) : i()
            }
        })
    }

    function ne(t, n, r) {
        var i = f;
        return function(a, o) {
            if (i === p) throw Error(`Generator is already running`);
            if (i === m) {
                if (a === `throw`) throw o;
                return {
                    value: e,
                    done: !0
                }
            }
            for (r.method = a, r.arg = o;;) {
                var s = r.delegate;
                if (s) {
                    var c = w(s, r);
                    if (c) {
                        if (c === h) continue;
                        return c
                    }
                }
                if (r.method === `next`) r.sent = r._sent = r.arg;
                else if (r.method === `throw`) {
                    if (i === f) throw i = m, r.arg;
                    r.dispatchException(r.arg)
                } else r.method === `return` && r.abrupt(`return`, r.arg);
                i = p;
                var l = d(t, n, r);
                if (l.type === `normal`) {
                    if (i = r.done ? m : ee, l.arg === h) continue;
                    return {
                        value: l.arg,
                        done: r.done
                    }
                }
                l.type === `throw` && (i = m, r.method = `throw`, r.arg = l.arg)
            }
        }
    }

    function w(t, n) {
        var r = n.method,
            i = t.iterator[r];
        if (i === e) return n.delegate = null, r === `throw` && t.iterator.return && (n.method = `return`, n.arg = e, w(t, n), n.method === `throw`) || r !== `return` && (n.method = `throw`, n.arg = TypeError(`The iterator does not provide a '` + r + `' method`)), h;
        var a = d(i, t.iterator, n.arg);
        if (a.type === `throw`) return n.method = `throw`, n.arg = a.arg, n.delegate = null, h;
        var o = a.arg;
        return o ? o.done ? (n[t.resultName] = o.value, n.next = t.nextLoc, n.method !== `return` && (n.method = `next`, n.arg = e), n.delegate = null, h) : o : (n.method = `throw`, n.arg = TypeError(`iterator result is not an object`), n.delegate = null, h)
    }

    function re(e) {
        var t = {
            tryLoc: e[0]
        };
        1 in e && (t.catchLoc = e[1]), 2 in e && (t.finallyLoc = e[2], t.afterLoc = e[3]), this.tryEntries.push(t)
    }

    function T(e) {
        var t = e.completion || {};
        t.type = `normal`, delete t.arg, e.completion = t
    }

    function E(e) {
        this.tryEntries = [{
            tryLoc: `root`
        }], e.forEach(re, this), this.reset(!0)
    }

    function D(t) {
        if (t || t === ``) {
            var n = t[o];
            if (n) return n.call(t);
            if (typeof t.next == `function`) return t;
            if (!isNaN(t.length)) {
                var i = -1,
                    a = function n() {
                        for (; ++i < t.length;)
                            if (r.call(t, i)) return n.value = t[i], n.done = !1, n;
                        return n.value = e, n.done = !0, n
                    };
                return a.next = a
            }
        }
        throw TypeError(Y(t) + ` is not iterable`)
    }
    return _.prototype = v, i(S, `constructor`, {
        value: v,
        configurable: !0
    }), i(v, `constructor`, {
        value: _,
        configurable: !0
    }), _.displayName = l(v, c, `GeneratorFunction`), t.isGeneratorFunction = function(e) {
        var t = typeof e == `function` && e.constructor;
        return !!t && (t === _ || (t.displayName || t.name) === `GeneratorFunction`)
    }, t.mark = function(e) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(e, v) : (e.__proto__ = v, l(e, c, `GeneratorFunction`)), e.prototype = Object.create(S), e
    }, t.awrap = function(e) {
        return {
            __await: e
        }
    }, te(C.prototype), l(C.prototype, s, function() {
        return this
    }), t.AsyncIterator = C, t.async = function(e, n, r, i, a) {
        a === void 0 && (a = Promise);
        var o = new C(u(e, n, r, i), a);
        return t.isGeneratorFunction(n) ? o : o.next().then(function(e) {
            return e.done ? e.value : o.next()
        })
    }, te(S), l(S, c, `Generator`), l(S, o, function() {
        return this
    }), l(S, `toString`, function() {
        return `[object Generator]`
    }), t.keys = function(e) {
        var t = Object(e),
            n = [];
        for (var r in t) n.push(r);
        return n.reverse(),
            function e() {
                for (; n.length;) {
                    var r = n.pop();
                    if (r in t) return e.value = r, e.done = !1, e
                }
                return e.done = !0, e
            }
    }, t.values = D, E.prototype = {
        constructor: E,
        reset: function(t) {
            if (this.prev = 0, this.next = 0, this.sent = this._sent = e, this.done = !1, this.delegate = null, this.method = `next`, this.arg = e, this.tryEntries.forEach(T), !t)
                for (var n in this) n.charAt(0) === `t` && r.call(this, n) && !isNaN(+n.slice(1)) && (this[n] = e)
        },
        stop: function() {
            this.done = !0;
            var e = this.tryEntries[0].completion;
            if (e.type === `throw`) throw e.arg;
            return this.rval
        },
        dispatchException: function(t) {
            if (this.done) throw t;
            var n = this;

            function i(r, i) {
                return s.type = `throw`, s.arg = t, n.next = r, i && (n.method = `next`, n.arg = e), !!i
            }
            for (var a = this.tryEntries.length - 1; a >= 0; --a) {
                var o = this.tryEntries[a],
                    s = o.completion;
                if (o.tryLoc === `root`) return i(`end`);
                if (o.tryLoc <= this.prev) {
                    var c = r.call(o, `catchLoc`),
                        l = r.call(o, `finallyLoc`);
                    if (c && l) {
                        if (this.prev < o.catchLoc) return i(o.catchLoc, !0);
                        if (this.prev < o.finallyLoc) return i(o.finallyLoc)
                    } else if (c) {
                        if (this.prev < o.catchLoc) return i(o.catchLoc, !0)
                    } else {
                        if (!l) throw Error(`try statement without catch or finally`);
                        if (this.prev < o.finallyLoc) return i(o.finallyLoc)
                    }
                }
            }
        },
        abrupt: function(e, t) {
            for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                var i = this.tryEntries[n];
                if (i.tryLoc <= this.prev && r.call(i, `finallyLoc`) && this.prev < i.finallyLoc) {
                    var a = i;
                    break
                }
            }
            a && (e === `break` || e === `continue`) && a.tryLoc <= t && t <= a.finallyLoc && (a = null);
            var o = a ? a.completion : {};
            return o.type = e, o.arg = t, a ? (this.method = `next`, this.next = a.finallyLoc, h) : this.complete(o)
        },
        complete: function(e, t) {
            if (e.type === `throw`) throw e.arg;
            return e.type === `break` || e.type === `continue` ? this.next = e.arg : e.type === `return` ? (this.rval = this.arg = e.arg, this.method = `return`, this.next = `end`) : e.type === `normal` && t && (this.next = t), h
        },
        finish: function(e) {
            for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                var n = this.tryEntries[t];
                if (n.finallyLoc === e) return this.complete(n.completion, n.afterLoc), T(n), h
            }
        },
        catch: function(e) {
            for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                var n = this.tryEntries[t];
                if (n.tryLoc === e) {
                    var r = n.completion;
                    if (r.type === `throw`) {
                        var i = r.arg;
                        T(n)
                    }
                    return i
                }
            }
            throw Error(`illegal catch attempt`)
        },
        delegateYield: function(t, n, r) {
            return this.delegate = {
                iterator: D(t),
                resultName: n,
                nextLoc: r
            }, this.method === `next` && (this.arg = e), h
        }
    }, t
}

function sn(e, t, n, r, i, a, o) {
    try {
        var s = e[a](o),
            c = s.value
    } catch (e) {
        n(e);
        return
    }
    s.done ? t(c) : Promise.resolve(c).then(r, i)
}

function cn(e) {
    return function() {
        var t = this,
            n = arguments;
        return new Promise(function(r, i) {
            var a = e.apply(t, n);

            function o(e) {
                sn(a, r, i, o, s, `next`, e)
            }

            function s(e) {
                sn(a, r, i, o, s, `throw`, e)
            }
            o(void 0)
        })
    }
}

function ln(e, t) {
    if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`)
}

function un(e, t) {
    for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, `value` in r && (r.writable = !0), Object.defineProperty(e, fn(r.key), r)
    }
}

function dn(e, t, n) {
    return t && un(e.prototype, t), n && un(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function fn(e) {
    var t = pn(e, `string`);
    return Y(t) == `symbol` ? t : t + ``
}

function pn(e, t) {
    if (Y(e) != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (Y(r) != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`)
    }
    return (t === `string` ? String : Number)(e)
}
var mn = function() {
    function e() {
        ln(this, e)
    }
    return dn(e, [{
        key: `openFile`,
        value: function() {
            var e = cn(on().mark(function e(t, n) {
                var r;
                return on().wrap(function(e) {
                    for (;;) switch (e.prev = e.next) {
                        case 0:
                            if (!(zt() && t && t.uri !== void 0)) {
                                e.next = 11;
                                break
                            }
                            return e.prev = 1, e.next = 4, Bt(t.uri);
                        case 4:
                            return r = e.sent, e.abrupt(`return`, new Yt(r));
                        case 8:
                            throw e.prev = 8, e.t0 = e.catch(1), Error(`tus: cannot fetch \`file.uri\` as Blob, make sure the uri is correct and accessible. ${e.t0}`);
                        case 11:
                            if (typeof t.slice != `function` || t.size === void 0) {
                                e.next = 13;
                                break
                            }
                            return e.abrupt(`return`, Promise.resolve(new Yt(t)));
                        case 13:
                            if (typeof t.read != `function`) {
                                e.next = 18;
                                break
                            }
                            if (n = Number(n), Number.isFinite(n)) {
                                e.next = 17;
                                break
                            }
                            return e.abrupt(`return`, Promise.reject(Error("cannot create source for stream without a finite value for the `chunkSize` option")));
                        case 17:
                            return e.abrupt(`return`, Promise.resolve(new an(t, n)));
                        case 18:
                            return e.abrupt(`return`, Promise.reject(Error(`source object may only be an instance of File, Blob, or Reader in this environment`)));
                        case 19:
                        case `end`:
                            return e.stop()
                    }
                }, e, null, [
                    [1, 8]
                ])
            }));

            function t(t, n) {
                return e.apply(this, arguments)
            }
            return t
        }()
    }])
}();

function hn(e, t) {
    return zt() ? Promise.resolve(gn(e, t)) : Promise.resolve([`tus-br`, e.name, e.type, e.size, e.lastModified, t.endpoint].join(`-`))
}

function gn(e, t) {
    var n = e.exif ? _n(JSON.stringify(e.exif)) : `noexif`;
    return [`tus-rn`, e.name || `noname`, e.size || `nosize`, n, t.endpoint].join(`/`)
}

function _n(e) {
    var t = 0;
    if (e.length === 0) return t;
    for (var n = 0; n < e.length; n++) {
        var r = e.charCodeAt(n);
        t = (t << 5) - t + r, t &= t
    }
    return t
}

function vn(e) {
    "@babel/helpers - typeof";
    return vn = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function(e) {
        return typeof e
    } : function(e) {
        return e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype ? `symbol` : typeof e
    }, vn(e)
}

function yn(e, t) {
    if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`)
}

function bn(e, t) {
    for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, `value` in r && (r.writable = !0), Object.defineProperty(e, Sn(r.key), r)
    }
}

function xn(e, t, n) {
    return t && bn(e.prototype, t), n && bn(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function Sn(e) {
    var t = Cn(e, `string`);
    return vn(t) == `symbol` ? t : t + ``
}

function Cn(e, t) {
    if (vn(e) != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (vn(r) != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`)
    }
    return (t === `string` ? String : Number)(e)
}
var wn = function() {
        function e() {
            yn(this, e)
        }
        return xn(e, [{
            key: `createRequest`,
            value: function(e, t) {
                return new Tn(e, t)
            }
        }, {
            key: `getName`,
            value: function() {
                return `XHRHttpStack`
            }
        }])
    }(),
    Tn = function() {
        function e(t, n) {
            yn(this, e), this._xhr = new XMLHttpRequest, this._xhr.open(t, n, !0), this._method = t, this._url = n, this._headers = {}
        }
        return xn(e, [{
            key: `getMethod`,
            value: function() {
                return this._method
            }
        }, {
            key: `getURL`,
            value: function() {
                return this._url
            }
        }, {
            key: `setHeader`,
            value: function(e, t) {
                this._xhr.setRequestHeader(e, t), this._headers[e] = t
            }
        }, {
            key: `getHeader`,
            value: function(e) {
                return this._headers[e]
            }
        }, {
            key: `setProgressHandler`,
            value: function(e) {
                `upload` in this._xhr && (this._xhr.upload.onprogress = function(t) {
                    t.lengthComputable && e(t.loaded)
                })
            }
        }, {
            key: `send`,
            value: function() {
                var e = this,
                    t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : null;
                return new Promise(function(n, r) {
                    e._xhr.onload = function() {
                        n(new En(e._xhr))
                    }, e._xhr.onerror = function(e) {
                        r(e)
                    }, e._xhr.send(t)
                })
            }
        }, {
            key: `abort`,
            value: function() {
                return this._xhr.abort(), Promise.resolve()
            }
        }, {
            key: `getUnderlyingObject`,
            value: function() {
                return this._xhr
            }
        }])
    }(),
    En = function() {
        function e(t) {
            yn(this, e), this._xhr = t
        }
        return xn(e, [{
            key: `getStatus`,
            value: function() {
                return this._xhr.status
            }
        }, {
            key: `getHeader`,
            value: function(e) {
                return this._xhr.getResponseHeader(e)
            }
        }, {
            key: `getBody`,
            value: function() {
                return this._xhr.responseText
            }
        }, {
            key: `getUnderlyingObject`,
            value: function() {
                return this._xhr
            }
        }])
    }();

function Dn(e) {
    "@babel/helpers - typeof";
    return Dn = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function(e) {
        return typeof e
    } : function(e) {
        return e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype ? `symbol` : typeof e
    }, Dn(e)
}

function On(e, t) {
    if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`)
}

function kn(e, t) {
    for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, `value` in r && (r.writable = !0), Object.defineProperty(e, jn(r.key), r)
    }
}

function An(e, t, n) {
    return t && kn(e.prototype, t), n && kn(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function jn(e) {
    var t = Mn(e, `string`);
    return Dn(t) == `symbol` ? t : t + ``
}

function Mn(e, t) {
    if (Dn(e) != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (Dn(r) != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`)
    }
    return (t === `string` ? String : Number)(e)
}
var Nn = !1;
try {
    Nn = `localStorage` in window;
    var Pn = `tusSupport`,
        Fn = localStorage.getItem(Pn);
    localStorage.setItem(Pn, Fn), Fn === null && localStorage.removeItem(Pn)
} catch (e) {
    if (e.code === e.SECURITY_ERR || e.code === e.QUOTA_EXCEEDED_ERR) Nn = !1;
    else throw e
}
var In = Nn,
    Ln = function() {
        function e() {
            On(this, e)
        }
        return An(e, [{
            key: `findAllUploads`,
            value: function() {
                var e = this._findEntries(`tus::`);
                return Promise.resolve(e)
            }
        }, {
            key: `findUploadsByFingerprint`,
            value: function(e) {
                var t = this._findEntries(`tus::${e}::`);
                return Promise.resolve(t)
            }
        }, {
            key: `removeUpload`,
            value: function(e) {
                return localStorage.removeItem(e), Promise.resolve()
            }
        }, {
            key: `addUpload`,
            value: function(e, t) {
                var n = `tus::${e}::${Math.round(Math.random()*0xe8d4a51000)}`;
                return localStorage.setItem(n, JSON.stringify(t)), Promise.resolve(n)
            }
        }, {
            key: `_findEntries`,
            value: function(e) {
                for (var t = [], n = 0; n < localStorage.length; n++) {
                    var r = localStorage.key(n);
                    if (r.indexOf(e) === 0) try {
                        var i = JSON.parse(localStorage.getItem(r));
                        i.urlStorageKey = r, t.push(i)
                    } catch {}
                }
                return t
            }
        }])
    }();

function X(e) {
    "@babel/helpers - typeof";
    return X = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function(e) {
        return typeof e
    } : function(e) {
        return e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype ? `symbol` : typeof e
    }, X(e)
}

function Rn(e, t) {
    if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`)
}

function zn(e, t) {
    for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, `value` in r && (r.writable = !0), Object.defineProperty(e, Xn(r.key), r)
    }
}

function Bn(e, t, n) {
    return t && zn(e.prototype, t), n && zn(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function Vn(e, t, n) {
    return t = Gn(t), Hn(e, Wn() ? Reflect.construct(t, n || [], Gn(e).constructor) : t.apply(e, n))
}

function Hn(e, t) {
    if (t && (X(t) === `object` || typeof t == `function`)) return t;
    if (t !== void 0) throw TypeError(`Derived constructors may only return object or undefined`);
    return Un(e)
}

function Un(e) {
    if (e === void 0) throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);
    return e
}

function Wn() {
    try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
    } catch {}
    return (Wn = function() {
        return !!e
    })()
}

function Gn(e) {
    return Gn = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
        return e.__proto__ || Object.getPrototypeOf(e)
    }, Gn(e)
}

function Kn(e, t) {
    if (typeof t != `function` && t !== null) throw TypeError(`Super expression must either be null or a function`);
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }), Object.defineProperty(e, "prototype", {
        writable: !1
    }), t && qn(e, t)
}

function qn(e, t) {
    return qn = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
        return e.__proto__ = t, e
    }, qn(e, t)
}

function Jn(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var r = Object.getOwnPropertySymbols(e);
        t && (r = r.filter(function(t) {
            return Object.getOwnPropertyDescriptor(e, t).enumerable
        })), n.push.apply(n, r)
    }
    return n
}

function Z(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2 ? Jn(Object(n), !0).forEach(function(t) {
            Yn(e, t, n[t])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Jn(Object(n)).forEach(function(t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
        })
    }
    return e
}

function Yn(e, t, n) {
    return t = Xn(t), t in e ? Object.defineProperty(e, t, {
        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n, e
}

function Xn(e) {
    var t = Zn(e, `string`);
    return X(t) == `symbol` ? t : t + ``
}

function Zn(e, t) {
    if (X(e) != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (X(r) != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`)
    }
    return (t === `string` ? String : Number)(e)
}
var Qn = Z(Z({}, kt.defaultOptions), {}, {
        httpStack: new wn,
        fileReader: new mn,
        urlStorage: In ? new Ln : new V,
        fingerprint: hn
    }),
    $n = function(e) {
        function t() {
            var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : null,
                n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
            return Rn(this, t), n = Z(Z({}, Qn), n), Vn(this, t, [e, n])
        }
        return Kn(t, e), Bn(t, null, [{
            key: `terminate`,
            value: function(e) {
                var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
                return t = Z(Z({}, Qn), t), kt.terminate(e, t)
            }
        }])
    }(kt);
typeof XMLHttpRequest == `function` && typeof Blob == `function` && Blob.prototype.slice;
var er = `tc-recording`,
    Q = `chunks`,
    $ = `meta`;

function tr() {
    return new Promise((e, t) => {
        let n = indexedDB.open(er, 1);
        n.onupgradeneeded = () => {
            n.result.createObjectStore(Q, {
                autoIncrement: !0
            }), n.result.createObjectStore($)
        }, n.onsuccess = () => e(n.result), n.onerror = () => t(n.error ?? Error(`indexedDB`))
    })
}

function nr(e) {
    return new Promise((t, n) => {
        e.oncomplete = () => t(), e.onerror = () => n(e.error ?? Error(`indexedDB`)), e.onabort = () => n(e.error ?? Error(`indexedDB`))
    })
}
async function rr() {
    let e = await tr(),
        t = e.transaction([Q, $], `readwrite`);
    t.objectStore(Q).clear(), t.objectStore($).clear(), await nr(t), e.close()
}
async function ir(e) {
    await rr();
    let t = await tr(),
        n = t.transaction($, `readwrite`);
    n.objectStore($).put(e, `current`), await nr(n), t.close()
}
async function ar(e, t) {
    let n = await tr(),
        r = n.transaction([Q, $], `readwrite`);
    r.objectStore(Q).add(e);
    let i = r.objectStore($),
        a = i.get(`current`);
    a.onsuccess = () => {
        a.result && i.put({
            ...a.result,
            seconds: t
        }, `current`)
    }, await nr(r), n.close()
}
async function or() {
    if (typeof indexedDB > `u`) return null;
    let e = await tr(),
        t = e.transaction([Q, $], `readonly`),
        n = t.objectStore($).get(`current`),
        r = t.objectStore(Q).getAll();
    await nr(t), e.close();
    let i = n.result,
        a = r.result;
    return !i || !a.length ? null : {
        meta: i,
        blob: new Blob(a, {
            type: i.mime.startsWith(`video/mp4`) ? `video/mp4` : `video/webm`
        })
    }
}
async function sr() {
    if (typeof indexedDB > `u`) return null;
    let e = await tr(),
        t = e.transaction([Q, $], `readonly`),
        n = t.objectStore($).get(`current`),
        r = t.objectStore(Q).count();
    await nr(t), e.close();
    let i = n.result;
    return i && r.result > 0 ? i : null
}
var cr = `tc-open-recording`,
    lr = o({
        method: `POST`
    }).middleware([c]).handler(a(`e69905450720279aa8aff3e3b4bec54785ae58363d5866999ddaffb117ecb402`)),
    ur = o({
        method: `POST`
    }).middleware([c]).handler(a(`636f57ada6b8cf1ab46a8dcac5c34e9b941f85bdbe98f0530d9dbf29fd38be05`)),
    dr = o({
        method: `POST`
    }).middleware([c]).handler(a(`d8f477ef4734cc89c8057723a60e25825ac07ba35105475a7cc26583b0ca373d`)),
    fr = o({
        method: `POST`
    }).middleware([c]).handler(a(`80e462f4b25a54a7566fdb1198e61a51d8b899a0c8912ec8fb519d2ef1312c0c`)),
    pr = o({
        method: `POST`
    }).middleware([c]).handler(a(`15bde8ddac7d449ea072811306daa39195590b770728a77938fcfad1e9e46566`)),
    mr = o({
        method: `POST`
    }).middleware([c]).handler(a(`409fa8a503744370d00fdca44fc97d5e42d44b4444bfc078b8c34102e78c3a65`)),
    hr = o({
        method: `POST`
    }).middleware([c]).handler(a(`a8c874be3b07920c9bc376137a9f73c2d0f33b70a5d4c7498bd95eb28dd55384`)),
    gr = o({
        method: `POST`
    }).middleware([c]).handler(a(`ceb20b8d48701d63b975aeaefde20d3dafa53eaf6bb762e6cb11b20226196978`)),
    _r = o({
        method: `POST`
    }).middleware([c]).handler(a(`83f89713b228a8bae7c093aee6532b204972d345cfcd126206f9b4e9bdad3760`));
export {
    pe as _, fr as a, dr as c, ar as d, ir as f, $n as g, sr as h, lr as i, ur as l, or as m, gr as n, mr as o, rr as p, hr as r, pr as s, _r as t, cr as u, O as v
};