import {
    i as e,
    t
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n,
    t as r
} from "./jsx-runtime-BpzPEenQ.js";
Object.freeze({
    status: `aborted`
});

function i(e, t, n) {
    function r(n, r) {
        var i;
        Object.defineProperty(n, "_zod", {
            value: n._zod ?? {},
            enumerable: !1
        }), (i = n._zod).traits ?? (i.traits = new Set), n._zod.traits.add(e), t(n, r);
        for (let e in o.prototype) e in n || Object.defineProperty(n, e, {
            value: o.prototype[e].bind(n)
        });
        n._zod.constr = o, n._zod.def = r
    }
    let i = n?.Parent ?? Object;
    class a extends i {}
    Object.defineProperty(a, "name", {
        value: e
    });

    function o(e) {
        var t;
        let i = n?.Parent ? new a : this;
        r(i, e), (t = i._zod).deferred ?? (t.deferred = []);
        for (let e of i._zod.deferred) e();
        return i
    }
    return Object.defineProperty(o, "init", {
        value: r
    }), Object.defineProperty(o, Symbol.hasInstance, {
        value: t => n?.Parent && t instanceof n.Parent ? !0 : t?._zod?.traits?.has(e)
    }), Object.defineProperty(o, "name", {
        value: e
    }), o
}
var a = class extends Error {
        constructor() {
            super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`)
        }
    },
    o = {};

function s(e) {
    return e && Object.assign(o, e), o
}

function c(e) {
    let t = Object.values(e).filter(e => typeof e == `number`);
    return Object.entries(e).filter(([e, n]) => t.indexOf(+e) === -1).map(([e, t]) => t)
}

function l(e, t) {
    return typeof t == `bigint` ? t.toString() : t
}

function u(e) {
    return {
        get value() {
            {
                let t = e();
                return Object.defineProperty(this, "value", {
                    value: t
                }), t
            }
        }
    }
}

function d(e) {
    return e == null
}

function f(e) {
    let t = +!!e.startsWith(`^`),
        n = e.endsWith(`$`) ? e.length - 1 : e.length;
    return e.slice(t, n)
}

function p(e, t) {
    let n = (e.toString().split(`.`)[1] || ``).length,
        r = (t.toString().split(`.`)[1] || ``).length,
        i = n > r ? n : r;
    return Number.parseInt(e.toFixed(i).replace(`.`, ``)) % Number.parseInt(t.toFixed(i).replace(`.`, ``)) / 10 ** i
}

function m(e, t, n) {
    Object.defineProperty(e, t, {
        get() {
            {
                let r = n();
                return e[t] = r, r
            }
        },
        set(n) {
            Object.defineProperty(e, t, {
                value: n
            })
        },
        configurable: !0
    })
}

function h(e, t, n) {
    Object.defineProperty(e, t, {
        value: n,
        writable: !0,
        enumerable: !0,
        configurable: !0
    })
}

function g(e) {
    return JSON.stringify(e)
}
var _ = Error.captureStackTrace ? Error.captureStackTrace : (...e) => {};

function v(e) {
    return typeof e == `object` && !!e && !Array.isArray(e)
}
var y = u(() => {
    if (typeof navigator < `u` && navigator?.userAgent?.includes(`Cloudflare`)) return !1;
    try {
        return Function(``), !0
    } catch {
        return !1
    }
});

function b(e) {
    if (v(e) === !1) return !1;
    let t = e.constructor;
    if (t === void 0) return !0;
    let n = t.prototype;
    return v(n) !== !1 && Object.prototype.hasOwnProperty.call(n, `isPrototypeOf`) !== !1
}
var ee = new Set([`string`, `number`, `symbol`]);

function x(e) {
    return e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`)
}

function S(e, t, n) {
    let r = new e._zod.constr(t ?? e._zod.def);
    return (!t || n?.parent) && (r._zod.parent = e), r
}

function C(e) {
    let t = e;
    if (!t) return {};
    if (typeof t == `string`) return {
        error: () => t
    };
    if (t?.message !== void 0) {
        if (t?.error !== void 0) throw Error("Cannot specify both `message` and `error` params");
        t.error = t.message
    }
    return delete t.message, typeof t.error == `string` ? {
        ...t,
        error: () => t.error
    } : t
}

function te(e) {
    return Object.keys(e).filter(t => e[t]._zod.optin === `optional` && e[t]._zod.optout === `optional`)
}
var ne = {
    safeint: [-(2 ** 53 - 1), 2 ** 53 - 1],
    int32: [-2147483648, 2147483647],
    uint32: [0, 4294967295],
    float32: [-34028234663852886e22, 34028234663852886e22],
    float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};

function re(e, t) {
    let n = {},
        r = e._zod.def;
    for (let e in t) {
        if (!(e in r.shape)) throw Error(`Unrecognized key: "${e}"`);
        t[e] && (n[e] = r.shape[e])
    }
    return S(e, {
        ...e._zod.def,
        shape: n,
        checks: []
    })
}

function ie(e, t) {
    let n = {
            ...e._zod.def.shape
        },
        r = e._zod.def;
    for (let e in t) {
        if (!(e in r.shape)) throw Error(`Unrecognized key: "${e}"`);
        t[e] && delete n[e]
    }
    return S(e, {
        ...e._zod.def,
        shape: n,
        checks: []
    })
}

function ae(e, t) {
    if (!b(t)) throw Error(`Invalid input to extend: expected a plain object`);
    return S(e, {
        ...e._zod.def,
        get shape() {
            let n = {
                ...e._zod.def.shape,
                ...t
            };
            return h(this, `shape`, n), n
        },
        checks: []
    })
}

function oe(e, t) {
    return S(e, {
        ...e._zod.def,
        get shape() {
            let n = {
                ...e._zod.def.shape,
                ...t._zod.def.shape
            };
            return h(this, `shape`, n), n
        },
        catchall: t._zod.def.catchall,
        checks: []
    })
}

function se(e, t, n) {
    let r = t._zod.def.shape,
        i = {
            ...r
        };
    if (n)
        for (let t in n) {
            if (!(t in r)) throw Error(`Unrecognized key: "${t}"`);
            n[t] && (i[t] = e ? new e({
                type: `optional`,
                innerType: r[t]
            }) : r[t])
        } else
            for (let t in r) i[t] = e ? new e({
                type: `optional`,
                innerType: r[t]
            }) : r[t];
    return S(t, {
        ...t._zod.def,
        shape: i,
        checks: []
    })
}

function ce(e, t, n) {
    let r = t._zod.def.shape,
        i = {
            ...r
        };
    if (n)
        for (let t in n) {
            if (!(t in i)) throw Error(`Unrecognized key: "${t}"`);
            n[t] && (i[t] = new e({
                type: `nonoptional`,
                innerType: r[t]
            }))
        } else
            for (let t in r) i[t] = new e({
                type: `nonoptional`,
                innerType: r[t]
            });
    return S(t, {
        ...t._zod.def,
        shape: i,
        checks: []
    })
}

function w(e, t = 0) {
    for (let n = t; n < e.issues.length; n++)
        if (e.issues[n]?.continue !== !0) return !0;
    return !1
}

function T(e, t) {
    return t.map(t => {
        var n;
        return (n = t).path ?? (n.path = []), t.path.unshift(e), t
    })
}

function le(e) {
    return typeof e == `string` ? e : e?.message
}

function E(e, t, n) {
    let r = {
        ...e,
        path: e.path ?? []
    };
    return e.message || (r.message = le(e.inst?._zod.def?.error?.(e)) ?? le(t?.error?.(e)) ?? le(n.customError?.(e)) ?? le(n.localeError?.(e)) ?? `Invalid input`), delete r.inst, delete r.continue, t?.reportInput || delete r.input, r
}

function ue(e) {
    return Array.isArray(e) ? `array` : typeof e == `string` ? `string` : `unknown`
}

function D(...e) {
    let [t, n, r] = e;
    return typeof t == `string` ? {
        message: t,
        code: `custom`,
        input: n,
        inst: r
    } : {
        ...t
    }
}
var de = (e, t) => {
        e.name = `$ZodError`, Object.defineProperty(e, "_zod", {
            value: e._zod,
            enumerable: !1
        }), Object.defineProperty(e, "issues", {
            value: t,
            enumerable: !1
        }), Object.defineProperty(e, "message", {
            get() {
                return JSON.stringify(t, l, 2)
            },
            enumerable: !0
        }), Object.defineProperty(e, "toString", {
            value: () => e.message,
            enumerable: !1
        })
    },
    fe = i(`$ZodError`, de),
    pe = i(`$ZodError`, de, {
        Parent: Error
    });

function me(e, t = e => e.message) {
    let n = {},
        r = [];
    for (let i of e.issues) i.path.length > 0 ? (n[i.path[0]] = n[i.path[0]] || [], n[i.path[0]].push(t(i))) : r.push(t(i));
    return {
        formErrors: r,
        fieldErrors: n
    }
}

function he(e, t) {
    let n = t || function(e) {
            return e.message
        },
        r = {
            _errors: []
        },
        i = e => {
            for (let t of e.issues)
                if (t.code === `invalid_union` && t.errors.length) t.errors.map(e => i({
                    issues: e
                }));
                else if (t.code === `invalid_key`) i({
                issues: t.issues
            });
            else if (t.code === `invalid_element`) i({
                issues: t.issues
            });
            else if (t.path.length === 0) r._errors.push(n(t));
            else {
                let e = r,
                    i = 0;
                for (; i < t.path.length;) {
                    let r = t.path[i];
                    i === t.path.length - 1 ? (e[r] = e[r] || {
                        _errors: []
                    }, e[r]._errors.push(n(t))) : e[r] = e[r] || {
                        _errors: []
                    }, e = e[r], i++
                }
            }
        };
    return i(e), r
}
var ge = e => (t, n, r, i) => {
        let o = r ? Object.assign(r, {
                async: !1
            }) : {
                async: !1
            },
            c = t._zod.run({
                value: n,
                issues: []
            }, o);
        if (c instanceof Promise) throw new a;
        if (c.issues.length) {
            let t = new((i?.Err) ?? e)(c.issues.map(e => E(e, o, s())));
            throw _(t, i?.callee), t
        }
        return c.value
    },
    _e = e => async (t, n, r, i) => {
        let a = r ? Object.assign(r, {
                async: !0
            }) : {
                async: !0
            },
            o = t._zod.run({
                value: n,
                issues: []
            }, a);
        if (o instanceof Promise && (o = await o), o.issues.length) {
            let t = new((i?.Err) ?? e)(o.issues.map(e => E(e, a, s())));
            throw _(t, i?.callee), t
        }
        return o.value
    }, ve = e => (t, n, r) => {
        let i = r ? {
                ...r,
                async: !1
            } : {
                async: !1
            },
            o = t._zod.run({
                value: n,
                issues: []
            }, i);
        if (o instanceof Promise) throw new a;
        return o.issues.length ? {
            success: !1,
            error: new(e ?? fe)(o.issues.map(e => E(e, i, s())))
        } : {
            success: !0,
            data: o.value
        }
    }, ye = ve(pe), be = e => async (t, n, r) => {
        let i = r ? Object.assign(r, {
                async: !0
            }) : {
                async: !0
            },
            a = t._zod.run({
                value: n,
                issues: []
            }, i);
        return a instanceof Promise && (a = await a), a.issues.length ? {
            success: !1,
            error: new e(a.issues.map(e => E(e, i, s())))
        } : {
            success: !0,
            data: a.value
        }
    }, xe = be(pe), Se = /^[cC][^\s-]{8,}$/, Ce = /^[0-9a-z]+$/, we = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/, Te = /^[0-9a-vA-V]{20}$/, Ee = /^[A-Za-z0-9]{27}$/, De = /^[a-zA-Z0-9_-]{21}$/, Oe = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, ke = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Ae = e => e ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/, je = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Me = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;

function Ne() {
    return new RegExp(Me, `u`)
}
var Pe = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
    Fe = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})$/,
    Ie = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
    Le = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
    Re = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,
    ze = /^[A-Za-z0-9_-]*$/,
    Be = /^([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+$/,
    Ve = /^\+(?:[0-9]){6,14}[0-9]$/,
    He = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`,
    Ue = RegExp(`^${He}$`);

function We(e) {
    let t = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
    return typeof e.precision == `number` ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`
}

function Ge(e) {
    return RegExp(`^${We(e)}$`)
}

function Ke(e) {
    let t = We({
            precision: e.precision
        }),
        n = [`Z`];
    e.local && n.push(``), e.offset && n.push(`([+-]\\d{2}:\\d{2})`);
    let r = `${t}(?:${n.join(`|`)})`;
    return RegExp(`^${He}T(?:${r})$`)
}
var qe = e => {
        let t = e ? `[\\s\\S]{${e?.minimum??0},${e?.maximum??``}}` : `[\\s\\S]*`;
        return RegExp(`^${t}$`)
    },
    Je = /^\d+$/,
    Ye = /^-?\d+(?:\.\d+)?/i,
    Xe = /true|false/i,
    Ze = /null/i,
    Qe = /^[^A-Z]*$/,
    $e = /^[^a-z]*$/,
    O = i(`$ZodCheck`, (e, t) => {
        var n;
        e._zod ??= {}, e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = [])
    }),
    et = {
        number: `number`,
        bigint: `bigint`,
        object: `date`
    },
    tt = i(`$ZodCheckLessThan`, (e, t) => {
        O.init(e, t);
        let n = et[typeof t.value];
        e._zod.onattach.push(e => {
            let n = e._zod.bag,
                r = (t.inclusive ? n.maximum : n.exclusiveMaximum) ?? 1 / 0;
            t.value < r && (t.inclusive ? n.maximum = t.value : n.exclusiveMaximum = t.value)
        }), e._zod.check = r => {
            (t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
                origin: n,
                code: `too_big`,
                maximum: t.value,
                input: r.value,
                inclusive: t.inclusive,
                inst: e,
                continue: !t.abort
            })
        }
    }),
    nt = i(`$ZodCheckGreaterThan`, (e, t) => {
        O.init(e, t);
        let n = et[typeof t.value];
        e._zod.onattach.push(e => {
            let n = e._zod.bag,
                r = (t.inclusive ? n.minimum : n.exclusiveMinimum) ?? -1 / 0;
            t.value > r && (t.inclusive ? n.minimum = t.value : n.exclusiveMinimum = t.value)
        }), e._zod.check = r => {
            (t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
                origin: n,
                code: `too_small`,
                minimum: t.value,
                input: r.value,
                inclusive: t.inclusive,
                inst: e,
                continue: !t.abort
            })
        }
    }),
    rt = i(`$ZodCheckMultipleOf`, (e, t) => {
        O.init(e, t), e._zod.onattach.push(e => {
            var n;
            (n = e._zod.bag).multipleOf ?? (n.multipleOf = t.value)
        }), e._zod.check = n => {
            if (typeof n.value != typeof t.value) throw Error(`Cannot mix number and bigint in multiple_of check.`);
            (typeof n.value == `bigint` ? n.value % t.value === BigInt(0) : p(n.value, t.value) === 0) || n.issues.push({
                origin: typeof n.value,
                code: `not_multiple_of`,
                divisor: t.value,
                input: n.value,
                inst: e,
                continue: !t.abort
            })
        }
    }),
    it = i(`$ZodCheckNumberFormat`, (e, t) => {
        O.init(e, t), t.format = t.format || `float64`;
        let n = t.format?.includes(`int`),
            r = n ? `int` : `number`,
            [i, a] = ne[t.format];
        e._zod.onattach.push(e => {
            let r = e._zod.bag;
            r.format = t.format, r.minimum = i, r.maximum = a, n && (r.pattern = Je)
        }), e._zod.check = o => {
            let s = o.value;
            if (n) {
                if (!Number.isInteger(s)) {
                    o.issues.push({
                        expected: r,
                        format: t.format,
                        code: `invalid_type`,
                        input: s,
                        inst: e
                    });
                    return
                }
                if (!Number.isSafeInteger(s)) {
                    s > 0 ? o.issues.push({
                        input: s,
                        code: `too_big`,
                        maximum: 2 ** 53 - 1,
                        note: `Integers must be within the safe integer range.`,
                        inst: e,
                        origin: r,
                        continue: !t.abort
                    }) : o.issues.push({
                        input: s,
                        code: `too_small`,
                        minimum: -(2 ** 53 - 1),
                        note: `Integers must be within the safe integer range.`,
                        inst: e,
                        origin: r,
                        continue: !t.abort
                    });
                    return
                }
            }
            s < i && o.issues.push({
                origin: `number`,
                input: s,
                code: `too_small`,
                minimum: i,
                inclusive: !0,
                inst: e,
                continue: !t.abort
            }), s > a && o.issues.push({
                origin: `number`,
                input: s,
                code: `too_big`,
                maximum: a,
                inst: e
            })
        }
    }),
    at = i(`$ZodCheckMaxLength`, (e, t) => {
        var n;
        O.init(e, t), (n = e._zod.def).when ?? (n.when = e => {
            let t = e.value;
            return !d(t) && t.length !== void 0
        }), e._zod.onattach.push(e => {
            let n = e._zod.bag.maximum ?? 1 / 0;
            t.maximum < n && (e._zod.bag.maximum = t.maximum)
        }), e._zod.check = n => {
            let r = n.value;
            if (r.length <= t.maximum) return;
            let i = ue(r);
            n.issues.push({
                origin: i,
                code: `too_big`,
                maximum: t.maximum,
                inclusive: !0,
                input: r,
                inst: e,
                continue: !t.abort
            })
        }
    }),
    ot = i(`$ZodCheckMinLength`, (e, t) => {
        var n;
        O.init(e, t), (n = e._zod.def).when ?? (n.when = e => {
            let t = e.value;
            return !d(t) && t.length !== void 0
        }), e._zod.onattach.push(e => {
            let n = e._zod.bag.minimum ?? -1 / 0;
            t.minimum > n && (e._zod.bag.minimum = t.minimum)
        }), e._zod.check = n => {
            let r = n.value;
            if (r.length >= t.minimum) return;
            let i = ue(r);
            n.issues.push({
                origin: i,
                code: `too_small`,
                minimum: t.minimum,
                inclusive: !0,
                input: r,
                inst: e,
                continue: !t.abort
            })
        }
    }),
    st = i(`$ZodCheckLengthEquals`, (e, t) => {
        var n;
        O.init(e, t), (n = e._zod.def).when ?? (n.when = e => {
            let t = e.value;
            return !d(t) && t.length !== void 0
        }), e._zod.onattach.push(e => {
            let n = e._zod.bag;
            n.minimum = t.length, n.maximum = t.length, n.length = t.length
        }), e._zod.check = n => {
            let r = n.value,
                i = r.length;
            if (i === t.length) return;
            let a = ue(r),
                o = i > t.length;
            n.issues.push({
                origin: a,
                ...o ? {
                    code: `too_big`,
                    maximum: t.length
                } : {
                    code: `too_small`,
                    minimum: t.length
                },
                inclusive: !0,
                exact: !0,
                input: n.value,
                inst: e,
                continue: !t.abort
            })
        }
    }),
    ct = i(`$ZodCheckStringFormat`, (e, t) => {
        var n, r;
        O.init(e, t), e._zod.onattach.push(e => {
            let n = e._zod.bag;
            n.format = t.format, t.pattern && (n.patterns ??= new Set, n.patterns.add(t.pattern))
        }), t.pattern ? (n = e._zod).check ?? (n.check = n => {
            t.pattern.lastIndex = 0, !t.pattern.test(n.value) && n.issues.push({
                origin: `string`,
                code: `invalid_format`,
                format: t.format,
                input: n.value,
                ...t.pattern ? {
                    pattern: t.pattern.toString()
                } : {},
                inst: e,
                continue: !t.abort
            })
        }) : (r = e._zod).check ?? (r.check = () => {})
    }),
    lt = i(`$ZodCheckRegex`, (e, t) => {
        ct.init(e, t), e._zod.check = n => {
            t.pattern.lastIndex = 0, !t.pattern.test(n.value) && n.issues.push({
                origin: `string`,
                code: `invalid_format`,
                format: `regex`,
                input: n.value,
                pattern: t.pattern.toString(),
                inst: e,
                continue: !t.abort
            })
        }
    }),
    ut = i(`$ZodCheckLowerCase`, (e, t) => {
        t.pattern ??= Qe, ct.init(e, t)
    }),
    dt = i(`$ZodCheckUpperCase`, (e, t) => {
        t.pattern ??= $e, ct.init(e, t)
    }),
    ft = i(`$ZodCheckIncludes`, (e, t) => {
        O.init(e, t);
        let n = x(t.includes),
            r = new RegExp(typeof t.position == `number` ? `^.{${t.position}}${n}` : n);
        t.pattern = r, e._zod.onattach.push(e => {
            let t = e._zod.bag;
            t.patterns ??= new Set, t.patterns.add(r)
        }), e._zod.check = n => {
            n.value.includes(t.includes, t.position) || n.issues.push({
                origin: `string`,
                code: `invalid_format`,
                format: `includes`,
                includes: t.includes,
                input: n.value,
                inst: e,
                continue: !t.abort
            })
        }
    }),
    pt = i(`$ZodCheckStartsWith`, (e, t) => {
        O.init(e, t);
        let n = RegExp(`^${x(t.prefix)}.*`);
        t.pattern ??= n, e._zod.onattach.push(e => {
            let t = e._zod.bag;
            t.patterns ??= new Set, t.patterns.add(n)
        }), e._zod.check = n => {
            n.value.startsWith(t.prefix) || n.issues.push({
                origin: `string`,
                code: `invalid_format`,
                format: `starts_with`,
                prefix: t.prefix,
                input: n.value,
                inst: e,
                continue: !t.abort
            })
        }
    }),
    mt = i(`$ZodCheckEndsWith`, (e, t) => {
        O.init(e, t);
        let n = RegExp(`.*${x(t.suffix)}$`);
        t.pattern ??= n, e._zod.onattach.push(e => {
            let t = e._zod.bag;
            t.patterns ??= new Set, t.patterns.add(n)
        }), e._zod.check = n => {
            n.value.endsWith(t.suffix) || n.issues.push({
                origin: `string`,
                code: `invalid_format`,
                format: `ends_with`,
                suffix: t.suffix,
                input: n.value,
                inst: e,
                continue: !t.abort
            })
        }
    }),
    ht = i(`$ZodCheckOverwrite`, (e, t) => {
        O.init(e, t), e._zod.check = e => {
            e.value = t.tx(e.value)
        }
    }),
    gt = class {
        constructor(e = []) {
            this.content = [], this.indent = 0, this && (this.args = e)
        }
        indented(e) {
            this.indent += 1, e(this), --this.indent
        }
        write(e) {
            if (typeof e == `function`) {
                e(this, {
                    execution: `sync`
                }), e(this, {
                    execution: `async`
                });
                return
            }
            let t = e.split(`
`).filter(e => e),
                n = Math.min(...t.map(e => e.length - e.trimStart().length)),
                r = t.map(e => e.slice(n)).map(e => ` `.repeat(this.indent * 2) + e);
            for (let e of r) this.content.push(e)
        }
        compile() {
            let e = Function,
                t = this?.args,
                n = [...(this?.content ?? [``]).map(e => `  ${e}`)];
            return new e(...t, n.join(`
`))
        }
    },
    _t = {
        major: 4,
        minor: 0,
        patch: 0
    },
    k = i(`$ZodType`, (e, t) => {
        var n;
        e ??= {}, e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = _t;
        let r = [...e._zod.def.checks ?? []];
        e._zod.traits.has(`$ZodCheck`) && r.unshift(e);
        for (let t of r)
            for (let n of t._zod.onattach) n(e);
        if (r.length === 0)(n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
            e._zod.run = e._zod.parse
        });
        else {
            let t = (e, t, n) => {
                let r = w(e),
                    i;
                for (let o of t) {
                    if (o._zod.def.when) {
                        if (!o._zod.def.when(e)) continue
                    } else if (r) continue;
                    let t = e.issues.length,
                        s = o._zod.check(e);
                    if (s instanceof Promise && n?.async === !1) throw new a;
                    if (i || s instanceof Promise) i = (i ?? Promise.resolve()).then(async () => {
                        await s, e.issues.length !== t && (r ||= w(e, t))
                    });
                    else {
                        if (e.issues.length === t) continue;
                        r ||= w(e, t)
                    }
                }
                return i ? i.then(() => e) : e
            };
            e._zod.run = (n, i) => {
                let o = e._zod.parse(n, i);
                if (o instanceof Promise) {
                    if (i.async === !1) throw new a;
                    return o.then(e => t(e, r, i))
                }
                return t(o, r, i)
            }
        }
        e[`~standard`] = {
            validate: t => {
                try {
                    let n = ye(e, t);
                    return n.success ? {
                        value: n.data
                    } : {
                        issues: n.error?.issues
                    }
                } catch {
                    return xe(e, t).then(e => e.success ? {
                        value: e.data
                    } : {
                        issues: e.error?.issues
                    })
                }
            },
            vendor: `zod`,
            version: 1
        }
    }),
    vt = i(`$ZodString`, (e, t) => {
        k.init(e, t), e._zod.pattern = [...e?._zod.bag?.patterns ?? []].pop() ?? qe(e._zod.bag), e._zod.parse = (n, r) => {
            if (t.coerce) try {
                n.value = String(n.value)
            } catch {}
            return typeof n.value == `string` || n.issues.push({
                expected: `string`,
                code: `invalid_type`,
                input: n.value,
                inst: e
            }), n
        }
    }),
    A = i(`$ZodStringFormat`, (e, t) => {
        ct.init(e, t), vt.init(e, t)
    }),
    yt = i(`$ZodGUID`, (e, t) => {
        t.pattern ??= ke, A.init(e, t)
    }),
    bt = i(`$ZodUUID`, (e, t) => {
        if (t.version) {
            let e = {
                v1: 1,
                v2: 2,
                v3: 3,
                v4: 4,
                v5: 5,
                v6: 6,
                v7: 7,
                v8: 8
            } [t.version];
            if (e === void 0) throw Error(`Invalid UUID version: "${t.version}"`);
            t.pattern ??= Ae(e)
        } else t.pattern ??= Ae();
        A.init(e, t)
    }),
    xt = i(`$ZodEmail`, (e, t) => {
        t.pattern ??= je, A.init(e, t)
    }),
    St = i(`$ZodURL`, (e, t) => {
        A.init(e, t), e._zod.check = n => {
            try {
                let r = n.value,
                    i = new URL(r),
                    a = i.href;
                t.hostname && (t.hostname.lastIndex = 0, t.hostname.test(i.hostname) || n.issues.push({
                    code: `invalid_format`,
                    format: `url`,
                    note: `Invalid hostname`,
                    pattern: Be.source,
                    input: n.value,
                    inst: e,
                    continue: !t.abort
                })), t.protocol && (t.protocol.lastIndex = 0, t.protocol.test(i.protocol.endsWith(`:`) ? i.protocol.slice(0, -1) : i.protocol) || n.issues.push({
                    code: `invalid_format`,
                    format: `url`,
                    note: `Invalid protocol`,
                    pattern: t.protocol.source,
                    input: n.value,
                    inst: e,
                    continue: !t.abort
                })), n.value = !r.endsWith(`/`) && a.endsWith(`/`) ? a.slice(0, -1) : a;
                return
            } catch {
                n.issues.push({
                    code: `invalid_format`,
                    format: `url`,
                    input: n.value,
                    inst: e,
                    continue: !t.abort
                })
            }
        }
    }),
    Ct = i(`$ZodEmoji`, (e, t) => {
        t.pattern ??= Ne(), A.init(e, t)
    }),
    wt = i(`$ZodNanoID`, (e, t) => {
        t.pattern ??= De, A.init(e, t)
    }),
    Tt = i(`$ZodCUID`, (e, t) => {
        t.pattern ??= Se, A.init(e, t)
    }),
    Et = i(`$ZodCUID2`, (e, t) => {
        t.pattern ??= Ce, A.init(e, t)
    }),
    Dt = i(`$ZodULID`, (e, t) => {
        t.pattern ??= we, A.init(e, t)
    }),
    Ot = i(`$ZodXID`, (e, t) => {
        t.pattern ??= Te, A.init(e, t)
    }),
    kt = i(`$ZodKSUID`, (e, t) => {
        t.pattern ??= Ee, A.init(e, t)
    }),
    At = i(`$ZodISODateTime`, (e, t) => {
        t.pattern ??= Ke(t), A.init(e, t)
    }),
    jt = i(`$ZodISODate`, (e, t) => {
        t.pattern ??= Ue, A.init(e, t)
    }),
    Mt = i(`$ZodISOTime`, (e, t) => {
        t.pattern ??= Ge(t), A.init(e, t)
    }),
    Nt = i(`$ZodISODuration`, (e, t) => {
        t.pattern ??= Oe, A.init(e, t)
    }),
    Pt = i(`$ZodIPv4`, (e, t) => {
        t.pattern ??= Pe, A.init(e, t), e._zod.onattach.push(e => {
            let t = e._zod.bag;
            t.format = `ipv4`
        })
    }),
    Ft = i(`$ZodIPv6`, (e, t) => {
        t.pattern ??= Fe, A.init(e, t), e._zod.onattach.push(e => {
            let t = e._zod.bag;
            t.format = `ipv6`
        }), e._zod.check = n => {
            try {
                new URL(`http://[${n.value}]`)
            } catch {
                n.issues.push({
                    code: `invalid_format`,
                    format: `ipv6`,
                    input: n.value,
                    inst: e,
                    continue: !t.abort
                })
            }
        }
    }),
    It = i(`$ZodCIDRv4`, (e, t) => {
        t.pattern ??= Ie, A.init(e, t)
    }),
    Lt = i(`$ZodCIDRv6`, (e, t) => {
        t.pattern ??= Le, A.init(e, t), e._zod.check = n => {
            let [r, i] = n.value.split(`/`);
            try {
                if (!i) throw Error();
                let e = Number(i);
                if (`${e}` !== i || e < 0 || e > 128) throw Error();
                new URL(`http://[${r}]`)
            } catch {
                n.issues.push({
                    code: `invalid_format`,
                    format: `cidrv6`,
                    input: n.value,
                    inst: e,
                    continue: !t.abort
                })
            }
        }
    });

function Rt(e) {
    if (e === ``) return !0;
    if (e.length % 4 != 0) return !1;
    try {
        return atob(e), !0
    } catch {
        return !1
    }
}
var zt = i(`$ZodBase64`, (e, t) => {
    t.pattern ??= Re, A.init(e, t), e._zod.onattach.push(e => {
        e._zod.bag.contentEncoding = `base64`
    }), e._zod.check = n => {
        Rt(n.value) || n.issues.push({
            code: `invalid_format`,
            format: `base64`,
            input: n.value,
            inst: e,
            continue: !t.abort
        })
    }
});

function Bt(e) {
    if (!ze.test(e)) return !1;
    let t = e.replace(/[-_]/g, e => e === `-` ? `+` : `/`);
    return Rt(t.padEnd(Math.ceil(t.length / 4) * 4, `=`))
}
var Vt = i(`$ZodBase64URL`, (e, t) => {
        t.pattern ??= ze, A.init(e, t), e._zod.onattach.push(e => {
            e._zod.bag.contentEncoding = `base64url`
        }), e._zod.check = n => {
            Bt(n.value) || n.issues.push({
                code: `invalid_format`,
                format: `base64url`,
                input: n.value,
                inst: e,
                continue: !t.abort
            })
        }
    }),
    Ht = i(`$ZodE164`, (e, t) => {
        t.pattern ??= Ve, A.init(e, t)
    });

function Ut(e, t = null) {
    try {
        let n = e.split(`.`);
        if (n.length !== 3) return !1;
        let [r] = n;
        if (!r) return !1;
        let i = JSON.parse(atob(r));
        return !(`typ` in i && i?.typ !== `JWT` || !i.alg || t && (!(`alg` in i) || i.alg !== t))
    } catch {
        return !1
    }
}
var Wt = i(`$ZodJWT`, (e, t) => {
        A.init(e, t), e._zod.check = n => {
            Ut(n.value, t.alg) || n.issues.push({
                code: `invalid_format`,
                format: `jwt`,
                input: n.value,
                inst: e,
                continue: !t.abort
            })
        }
    }),
    Gt = i(`$ZodNumber`, (e, t) => {
        k.init(e, t), e._zod.pattern = e._zod.bag.pattern ?? Ye, e._zod.parse = (n, r) => {
            if (t.coerce) try {
                n.value = Number(n.value)
            } catch {}
            let i = n.value;
            if (typeof i == `number` && !Number.isNaN(i) && Number.isFinite(i)) return n;
            let a = typeof i == `number` ? Number.isNaN(i) ? `NaN` : Number.isFinite(i) ? void 0 : `Infinity` : void 0;
            return n.issues.push({
                expected: `number`,
                code: `invalid_type`,
                input: i,
                inst: e,
                ...a ? {
                    received: a
                } : {}
            }), n
        }
    }),
    Kt = i(`$ZodNumber`, (e, t) => {
        it.init(e, t), Gt.init(e, t)
    }),
    qt = i(`$ZodBoolean`, (e, t) => {
        k.init(e, t), e._zod.pattern = Xe, e._zod.parse = (n, r) => {
            if (t.coerce) try {
                n.value = !!n.value
            } catch {}
            let i = n.value;
            return typeof i == `boolean` || n.issues.push({
                expected: `boolean`,
                code: `invalid_type`,
                input: i,
                inst: e
            }), n
        }
    }),
    Jt = i(`$ZodNull`, (e, t) => {
        k.init(e, t), e._zod.pattern = Ze, e._zod.values = new Set([null]), e._zod.parse = (t, n) => {
            let r = t.value;
            return r === null || t.issues.push({
                expected: `null`,
                code: `invalid_type`,
                input: r,
                inst: e
            }), t
        }
    }),
    Yt = i(`$ZodUnknown`, (e, t) => {
        k.init(e, t), e._zod.parse = e => e
    }),
    Xt = i(`$ZodNever`, (e, t) => {
        k.init(e, t), e._zod.parse = (t, n) => (t.issues.push({
            expected: `never`,
            code: `invalid_type`,
            input: t.value,
            inst: e
        }), t)
    });

function Zt(e, t, n) {
    e.issues.length && t.issues.push(...T(n, e.issues)), t.value[n] = e.value
}
var Qt = i(`$ZodArray`, (e, t) => {
    k.init(e, t), e._zod.parse = (n, r) => {
        let i = n.value;
        if (!Array.isArray(i)) return n.issues.push({
            expected: `array`,
            code: `invalid_type`,
            input: i,
            inst: e
        }), n;
        n.value = Array(i.length);
        let a = [];
        for (let e = 0; e < i.length; e++) {
            let o = i[e],
                s = t.element._zod.run({
                    value: o,
                    issues: []
                }, r);
            s instanceof Promise ? a.push(s.then(t => Zt(t, n, e))) : Zt(s, n, e)
        }
        return a.length ? Promise.all(a).then(() => n) : n
    }
});

function $t(e, t, n) {
    e.issues.length && t.issues.push(...T(n, e.issues)), t.value[n] = e.value
}

function en(e, t, n, r) {
    e.issues.length ? r[n] === void 0 ? n in r ? t.value[n] = void 0 : t.value[n] = e.value : t.issues.push(...T(n, e.issues)) : e.value === void 0 ? n in r && (t.value[n] = void 0) : t.value[n] = e.value
}
var tn = i(`$ZodObject`, (e, t) => {
    k.init(e, t);
    let n = u(() => {
        let e = Object.keys(t.shape);
        for (let n of e)
            if (!(t.shape[n] instanceof k)) throw Error(`Invalid element at key "${n}": expected a Zod schema`);
        let n = te(t.shape);
        return {
            shape: t.shape,
            keys: e,
            keySet: new Set(e),
            numKeys: e.length,
            optionalKeys: new Set(n)
        }
    });
    m(e._zod, `propValues`, () => {
        let e = t.shape,
            n = {};
        for (let t in e) {
            let r = e[t]._zod;
            if (r.values) {
                n[t] ?? (n[t] = new Set);
                for (let e of r.values) n[t].add(e)
            }
        }
        return n
    });
    let r = e => {
            let t = new gt([`shape`, `payload`, `ctx`]),
                r = n.value,
                i = e => {
                    let t = g(e);
                    return `shape[${t}]._zod.run({ value: input[${t}], issues: [] }, ctx)`
                };
            t.write(`const input = payload.value;`);
            let a = Object.create(null),
                o = 0;
            for (let e of r.keys) a[e] = `key_${o++}`;
            t.write(`const newResult = {}`);
            for (let e of r.keys)
                if (r.optionalKeys.has(e)) {
                    let n = a[e];
                    t.write(`const ${n} = ${i(e)};`);
                    let r = g(e);
                    t.write(`
        if (${n}.issues.length) {
          if (input[${r}] === undefined) {
            if (${r} in input) {
              newResult[${r}] = undefined;
            }
          } else {
            payload.issues = payload.issues.concat(
              ${n}.issues.map((iss) => ({
                ...iss,
                path: iss.path ? [${r}, ...iss.path] : [${r}],
              }))
            );
          }
        } else if (${n}.value === undefined) {
          if (${r} in input) newResult[${r}] = undefined;
        } else {
          newResult[${r}] = ${n}.value;
        }
        `)
                } else {
                    let n = a[e];
                    t.write(`const ${n} = ${i(e)};`), t.write(`
          if (${n}.issues.length) payload.issues = payload.issues.concat(${n}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${g(e)}, ...iss.path] : [${g(e)}]
          })));`), t.write(`newResult[${g(e)}] = ${n}.value`)
                } t.write(`payload.value = newResult;`), t.write(`return payload;`);
            let s = t.compile();
            return (t, n) => s(e, t, n)
        },
        i, a = v,
        s = !o.jitless,
        c = s && y.value,
        l = t.catchall,
        d;
    e._zod.parse = (o, u) => {
        d ??= n.value;
        let f = o.value;
        if (!a(f)) return o.issues.push({
            expected: `object`,
            code: `invalid_type`,
            input: f,
            inst: e
        }), o;
        let p = [];
        if (s && c && u?.async === !1 && u.jitless !== !0) i ||= r(t.shape), o = i(o, u);
        else {
            o.value = {};
            let e = d.shape;
            for (let t of d.keys) {
                let n = e[t],
                    r = n._zod.run({
                        value: f[t],
                        issues: []
                    }, u),
                    i = n._zod.optin === `optional` && n._zod.optout === `optional`;
                r instanceof Promise ? p.push(r.then(e => i ? en(e, o, t, f) : $t(e, o, t))) : i ? en(r, o, t, f) : $t(r, o, t)
            }
        }
        if (!l) return p.length ? Promise.all(p).then(() => o) : o;
        let m = [],
            h = d.keySet,
            g = l._zod,
            _ = g.def.type;
        for (let e of Object.keys(f)) {
            if (h.has(e)) continue;
            if (_ === `never`) {
                m.push(e);
                continue
            }
            let t = g.run({
                value: f[e],
                issues: []
            }, u);
            t instanceof Promise ? p.push(t.then(t => $t(t, o, e))) : $t(t, o, e)
        }
        return m.length && o.issues.push({
            code: `unrecognized_keys`,
            keys: m,
            input: f,
            inst: e
        }), p.length ? Promise.all(p).then(() => o) : o
    }
});

function nn(e, t, n, r) {
    for (let n of e)
        if (n.issues.length === 0) return t.value = n.value, t;
    return t.issues.push({
        code: `invalid_union`,
        input: t.value,
        inst: n,
        errors: e.map(e => e.issues.map(e => E(e, r, s())))
    }), t
}
var rn = i(`$ZodUnion`, (e, t) => {
        k.init(e, t), m(e._zod, `optin`, () => t.options.some(e => e._zod.optin === `optional`) ? `optional` : void 0), m(e._zod, `optout`, () => t.options.some(e => e._zod.optout === `optional`) ? `optional` : void 0), m(e._zod, `values`, () => {
            if (t.options.every(e => e._zod.values)) return new Set(t.options.flatMap(e => Array.from(e._zod.values)))
        }), m(e._zod, `pattern`, () => {
            if (t.options.every(e => e._zod.pattern)) {
                let e = t.options.map(e => e._zod.pattern);
                return RegExp(`^(${e.map(e=>f(e.source)).join(`|`)})$`)
            }
        }), e._zod.parse = (n, r) => {
            let i = !1,
                a = [];
            for (let e of t.options) {
                let t = e._zod.run({
                    value: n.value,
                    issues: []
                }, r);
                if (t instanceof Promise) a.push(t), i = !0;
                else {
                    if (t.issues.length === 0) return t;
                    a.push(t)
                }
            }
            return i ? Promise.all(a).then(t => nn(t, n, e, r)) : nn(a, n, e, r)
        }
    }),
    an = i(`$ZodDiscriminatedUnion`, (e, t) => {
        rn.init(e, t);
        let n = e._zod.parse;
        m(e._zod, `propValues`, () => {
            let e = {};
            for (let n of t.options) {
                let r = n._zod.propValues;
                if (!r || Object.keys(r).length === 0) throw Error(`Invalid discriminated union option at index "${t.options.indexOf(n)}"`);
                for (let [t, n] of Object.entries(r)) {
                    e[t] || (e[t] = new Set);
                    for (let r of n) e[t].add(r)
                }
            }
            return e
        });
        let r = u(() => {
            let e = t.options,
                n = new Map;
            for (let r of e) {
                let e = r._zod.propValues[t.discriminator];
                if (!e || e.size === 0) throw Error(`Invalid discriminated union option at index "${t.options.indexOf(r)}"`);
                for (let t of e) {
                    if (n.has(t)) throw Error(`Duplicate discriminator value "${String(t)}"`);
                    n.set(t, r)
                }
            }
            return n
        });
        e._zod.parse = (i, a) => {
            let o = i.value;
            if (!v(o)) return i.issues.push({
                code: `invalid_type`,
                expected: `object`,
                input: o,
                inst: e
            }), i;
            let s = r.value.get(o?.[t.discriminator]);
            return s ? s._zod.run(i, a) : t.unionFallback ? n(i, a) : (i.issues.push({
                code: `invalid_union`,
                errors: [],
                note: `No matching discriminator`,
                input: o,
                path: [t.discriminator],
                inst: e
            }), i)
        }
    }),
    on = i(`$ZodIntersection`, (e, t) => {
        k.init(e, t), e._zod.parse = (e, n) => {
            let r = e.value,
                i = t.left._zod.run({
                    value: r,
                    issues: []
                }, n),
                a = t.right._zod.run({
                    value: r,
                    issues: []
                }, n);
            return i instanceof Promise || a instanceof Promise ? Promise.all([i, a]).then(([t, n]) => cn(e, t, n)) : cn(e, i, a)
        }
    });

function sn(e, t) {
    if (e === t || e instanceof Date && t instanceof Date && +e == +t) return {
        valid: !0,
        data: e
    };
    if (b(e) && b(t)) {
        let n = Object.keys(t),
            r = Object.keys(e).filter(e => n.indexOf(e) !== -1),
            i = {
                ...e,
                ...t
            };
        for (let n of r) {
            let r = sn(e[n], t[n]);
            if (!r.valid) return {
                valid: !1,
                mergeErrorPath: [n, ...r.mergeErrorPath]
            };
            i[n] = r.data
        }
        return {
            valid: !0,
            data: i
        }
    }
    if (Array.isArray(e) && Array.isArray(t)) {
        if (e.length !== t.length) return {
            valid: !1,
            mergeErrorPath: []
        };
        let n = [];
        for (let r = 0; r < e.length; r++) {
            let i = e[r],
                a = t[r],
                o = sn(i, a);
            if (!o.valid) return {
                valid: !1,
                mergeErrorPath: [r, ...o.mergeErrorPath]
            };
            n.push(o.data)
        }
        return {
            valid: !0,
            data: n
        }
    }
    return {
        valid: !1,
        mergeErrorPath: []
    }
}

function cn(e, t, n) {
    if (t.issues.length && e.issues.push(...t.issues), n.issues.length && e.issues.push(...n.issues), w(e)) return e;
    let r = sn(t.value, n.value);
    if (!r.valid) throw Error(`Unmergable intersection. Error path: ${JSON.stringify(r.mergeErrorPath)}`);
    return e.value = r.data, e
}
var ln = i(`$ZodRecord`, (e, t) => {
        k.init(e, t), e._zod.parse = (n, r) => {
            let i = n.value;
            if (!b(i)) return n.issues.push({
                expected: `record`,
                code: `invalid_type`,
                input: i,
                inst: e
            }), n;
            let a = [];
            if (t.keyType._zod.values) {
                let o = t.keyType._zod.values;
                n.value = {};
                for (let e of o)
                    if (typeof e == `string` || typeof e == `number` || typeof e == `symbol`) {
                        let o = t.valueType._zod.run({
                            value: i[e],
                            issues: []
                        }, r);
                        o instanceof Promise ? a.push(o.then(t => {
                            t.issues.length && n.issues.push(...T(e, t.issues)), n.value[e] = t.value
                        })) : (o.issues.length && n.issues.push(...T(e, o.issues)), n.value[e] = o.value)
                    } let s;
                for (let e in i) o.has(e) || (s ??= [], s.push(e));
                s && s.length > 0 && n.issues.push({
                    code: `unrecognized_keys`,
                    input: i,
                    inst: e,
                    keys: s
                })
            } else {
                n.value = {};
                for (let o of Reflect.ownKeys(i)) {
                    if (o === `__proto__`) continue;
                    let c = t.keyType._zod.run({
                        value: o,
                        issues: []
                    }, r);
                    if (c instanceof Promise) throw Error(`Async schemas not supported in object keys currently`);
                    if (c.issues.length) {
                        n.issues.push({
                            origin: `record`,
                            code: `invalid_key`,
                            issues: c.issues.map(e => E(e, r, s())),
                            input: o,
                            path: [o],
                            inst: e
                        }), n.value[c.value] = c.value;
                        continue
                    }
                    let l = t.valueType._zod.run({
                        value: i[o],
                        issues: []
                    }, r);
                    l instanceof Promise ? a.push(l.then(e => {
                        e.issues.length && n.issues.push(...T(o, e.issues)), n.value[c.value] = e.value
                    })) : (l.issues.length && n.issues.push(...T(o, l.issues)), n.value[c.value] = l.value)
                }
            }
            return a.length ? Promise.all(a).then(() => n) : n
        }
    }),
    un = i(`$ZodEnum`, (e, t) => {
        k.init(e, t);
        let n = c(t.entries);
        e._zod.values = new Set(n), e._zod.pattern = RegExp(`^(${n.filter(e=>ee.has(typeof e)).map(e=>typeof e==`string`?x(e):e.toString()).join(`|`)})$`), e._zod.parse = (t, r) => {
            let i = t.value;
            return e._zod.values.has(i) || t.issues.push({
                code: `invalid_value`,
                values: n,
                input: i,
                inst: e
            }), t
        }
    }),
    dn = i(`$ZodLiteral`, (e, t) => {
        k.init(e, t), e._zod.values = new Set(t.values), e._zod.pattern = RegExp(`^(${t.values.map(e=>typeof e==`string`?x(e):e?e.toString():String(e)).join(`|`)})$`), e._zod.parse = (n, r) => {
            let i = n.value;
            return e._zod.values.has(i) || n.issues.push({
                code: `invalid_value`,
                values: t.values,
                input: i,
                inst: e
            }), n
        }
    }),
    fn = i(`$ZodTransform`, (e, t) => {
        k.init(e, t), e._zod.parse = (e, n) => {
            let r = t.transform(e.value, e);
            if (n.async) return (r instanceof Promise ? r : Promise.resolve(r)).then(t => (e.value = t, e));
            if (r instanceof Promise) throw new a;
            return e.value = r, e
        }
    }),
    pn = i(`$ZodOptional`, (e, t) => {
        k.init(e, t), e._zod.optin = `optional`, e._zod.optout = `optional`, m(e._zod, `values`, () => t.innerType._zod.values ? new Set([...t.innerType._zod.values, void 0]) : void 0), m(e._zod, `pattern`, () => {
            let e = t.innerType._zod.pattern;
            return e ? RegExp(`^(${f(e.source)})?$`) : void 0
        }), e._zod.parse = (e, n) => t.innerType._zod.optin === `optional` ? t.innerType._zod.run(e, n) : e.value === void 0 ? e : t.innerType._zod.run(e, n)
    }),
    mn = i(`$ZodNullable`, (e, t) => {
        k.init(e, t), m(e._zod, `optin`, () => t.innerType._zod.optin), m(e._zod, `optout`, () => t.innerType._zod.optout), m(e._zod, `pattern`, () => {
            let e = t.innerType._zod.pattern;
            return e ? RegExp(`^(${f(e.source)}|null)$`) : void 0
        }), m(e._zod, `values`, () => t.innerType._zod.values ? new Set([...t.innerType._zod.values, null]) : void 0), e._zod.parse = (e, n) => e.value === null ? e : t.innerType._zod.run(e, n)
    }),
    hn = i(`$ZodDefault`, (e, t) => {
        k.init(e, t), e._zod.optin = `optional`, m(e._zod, `values`, () => t.innerType._zod.values), e._zod.parse = (e, n) => {
            if (e.value === void 0) return e.value = t.defaultValue, e;
            let r = t.innerType._zod.run(e, n);
            return r instanceof Promise ? r.then(e => gn(e, t)) : gn(r, t)
        }
    });

function gn(e, t) {
    return e.value === void 0 && (e.value = t.defaultValue), e
}
var _n = i(`$ZodPrefault`, (e, t) => {
        k.init(e, t), e._zod.optin = `optional`, m(e._zod, `values`, () => t.innerType._zod.values), e._zod.parse = (e, n) => (e.value === void 0 && (e.value = t.defaultValue), t.innerType._zod.run(e, n))
    }),
    vn = i(`$ZodNonOptional`, (e, t) => {
        k.init(e, t), m(e._zod, `values`, () => {
            let e = t.innerType._zod.values;
            return e ? new Set([...e].filter(e => e !== void 0)) : void 0
        }), e._zod.parse = (n, r) => {
            let i = t.innerType._zod.run(n, r);
            return i instanceof Promise ? i.then(t => yn(t, e)) : yn(i, e)
        }
    });

function yn(e, t) {
    return !e.issues.length && e.value === void 0 && e.issues.push({
        code: `invalid_type`,
        expected: `nonoptional`,
        input: e.value,
        inst: t
    }), e
}
var bn = i(`$ZodCatch`, (e, t) => {
        k.init(e, t), e._zod.optin = `optional`, m(e._zod, `optout`, () => t.innerType._zod.optout), m(e._zod, `values`, () => t.innerType._zod.values), e._zod.parse = (e, n) => {
            let r = t.innerType._zod.run(e, n);
            return r instanceof Promise ? r.then(r => (e.value = r.value, r.issues.length && (e.value = t.catchValue({
                ...e,
                error: {
                    issues: r.issues.map(e => E(e, n, s()))
                },
                input: e.value
            }), e.issues = []), e)) : (e.value = r.value, r.issues.length && (e.value = t.catchValue({
                ...e,
                error: {
                    issues: r.issues.map(e => E(e, n, s()))
                },
                input: e.value
            }), e.issues = []), e)
        }
    }),
    xn = i(`$ZodPipe`, (e, t) => {
        k.init(e, t), m(e._zod, `values`, () => t.in._zod.values), m(e._zod, `optin`, () => t.in._zod.optin), m(e._zod, `optout`, () => t.out._zod.optout), e._zod.parse = (e, n) => {
            let r = t.in._zod.run(e, n);
            return r instanceof Promise ? r.then(e => Sn(e, t, n)) : Sn(r, t, n)
        }
    });

function Sn(e, t, n) {
    return w(e) ? e : t.out._zod.run({
        value: e.value,
        issues: e.issues
    }, n)
}
var Cn = i(`$ZodReadonly`, (e, t) => {
    k.init(e, t), m(e._zod, `propValues`, () => t.innerType._zod.propValues), m(e._zod, `values`, () => t.innerType._zod.values), m(e._zod, `optin`, () => t.innerType._zod.optin), m(e._zod, `optout`, () => t.innerType._zod.optout), e._zod.parse = (e, n) => {
        let r = t.innerType._zod.run(e, n);
        return r instanceof Promise ? r.then(wn) : wn(r)
    }
});

function wn(e) {
    return e.value = Object.freeze(e.value), e
}
var Tn = i(`$ZodLazy`, (e, t) => {
        k.init(e, t), m(e._zod, `innerType`, () => t.getter()), m(e._zod, `pattern`, () => e._zod.innerType._zod.pattern), m(e._zod, `propValues`, () => e._zod.innerType._zod.propValues), m(e._zod, `optin`, () => e._zod.innerType._zod.optin), m(e._zod, `optout`, () => e._zod.innerType._zod.optout), e._zod.parse = (t, n) => e._zod.innerType._zod.run(t, n)
    }),
    En = i(`$ZodCustom`, (e, t) => {
        O.init(e, t), k.init(e, t), e._zod.parse = (e, t) => e, e._zod.check = n => {
            let r = n.value,
                i = t.fn(r);
            if (i instanceof Promise) return i.then(t => Dn(t, n, r, e));
            Dn(i, n, r, e)
        }
    });

function Dn(e, t, n, r) {
    if (!e) {
        let e = {
            code: `custom`,
            input: n,
            inst: r,
            path: [...r._zod.def.path ?? []],
            continue: !r._zod.def.abort
        };
        r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(D(e))
    }
}
var On = class {
    constructor() {
        this._map = new Map, this._idmap = new Map
    }
    add(e, ...t) {
        let n = t[0];
        if (this._map.set(e, n), n && typeof n == `object` && `id` in n) {
            if (this._idmap.has(n.id)) throw Error(`ID ${n.id} already exists in the registry`);
            this._idmap.set(n.id, e)
        }
        return this
    }
    clear() {
        return this._map = new Map, this._idmap = new Map, this
    }
    remove(e) {
        let t = this._map.get(e);
        return t && typeof t == `object` && `id` in t && this._idmap.delete(t.id), this._map.delete(e), this
    }
    get(e) {
        let t = e._zod.parent;
        if (t) {
            let n = {
                ...this.get(t) ?? {}
            };
            return delete n.id, {
                ...n,
                ...this._map.get(e)
            }
        }
        return this._map.get(e)
    }
    has(e) {
        return this._map.has(e)
    }
};

function kn() {
    return new On
}
var j = kn();

function An(e, t) {
    return new e({
        type: `string`,
        ...C(t)
    })
}

function jn(e, t) {
    return new e({
        type: `string`,
        format: `email`,
        check: `string_format`,
        abort: !1,
        ...C(t)
    })
}

function Mn(e, t) {
    return new e({
        type: `string`,
        format: `guid`,
        check: `string_format`,
        abort: !1,
        ...C(t)
    })
}

function Nn(e, t) {
    return new e({
        type: `string`,
        format: `uuid`,
        check: `string_format`,
        abort: !1,
        ...C(t)
    })
}

function Pn(e, t) {
    return new e({
        type: `string`,
        format: `uuid`,
        check: `string_format`,
        abort: !1,
        version: `v4`,
        ...C(t)
    })
}

function Fn(e, t) {
    return new e({
        type: `string`,
        format: `uuid`,
        check: `string_format`,
        abort: !1,
        version: `v6`,
        ...C(t)
    })
}

function In(e, t) {
    return new e({
        type: `string`,
        format: `uuid`,
        check: `string_format`,
        abort: !1,
        version: `v7`,
        ...C(t)
    })
}

function Ln(e, t) {
    return new e({
        type: `string`,
        format: `url`,
        check: `string_format`,
        abort: !1,
        ...C(t)
    })
}

function Rn(e, t) {
    return new e({
        type: `string`,
        format: `emoji`,
        check: `string_format`,
        abort: !1,
        ...C(t)
    })
}

function zn(e, t) {
    return new e({
        type: `string`,
        format: `nanoid`,
        check: `string_format`,
        abort: !1,
        ...C(t)
    })
}

function Bn(e, t) {
    return new e({
        type: `string`,
        format: `cuid`,
        check: `string_format`,
        abort: !1,
        ...C(t)
    })
}

function Vn(e, t) {
    return new e({
        type: `string`,
        format: `cuid2`,
        check: `string_format`,
        abort: !1,
        ...C(t)
    })
}

function Hn(e, t) {
    return new e({
        type: `string`,
        format: `ulid`,
        check: `string_format`,
        abort: !1,
        ...C(t)
    })
}

function Un(e, t) {
    return new e({
        type: `string`,
        format: `xid`,
        check: `string_format`,
        abort: !1,
        ...C(t)
    })
}

function Wn(e, t) {
    return new e({
        type: `string`,
        format: `ksuid`,
        check: `string_format`,
        abort: !1,
        ...C(t)
    })
}

function Gn(e, t) {
    return new e({
        type: `string`,
        format: `ipv4`,
        check: `string_format`,
        abort: !1,
        ...C(t)
    })
}

function Kn(e, t) {
    return new e({
        type: `string`,
        format: `ipv6`,
        check: `string_format`,
        abort: !1,
        ...C(t)
    })
}

function qn(e, t) {
    return new e({
        type: `string`,
        format: `cidrv4`,
        check: `string_format`,
        abort: !1,
        ...C(t)
    })
}

function Jn(e, t) {
    return new e({
        type: `string`,
        format: `cidrv6`,
        check: `string_format`,
        abort: !1,
        ...C(t)
    })
}

function Yn(e, t) {
    return new e({
        type: `string`,
        format: `base64`,
        check: `string_format`,
        abort: !1,
        ...C(t)
    })
}

function Xn(e, t) {
    return new e({
        type: `string`,
        format: `base64url`,
        check: `string_format`,
        abort: !1,
        ...C(t)
    })
}

function Zn(e, t) {
    return new e({
        type: `string`,
        format: `e164`,
        check: `string_format`,
        abort: !1,
        ...C(t)
    })
}

function Qn(e, t) {
    return new e({
        type: `string`,
        format: `jwt`,
        check: `string_format`,
        abort: !1,
        ...C(t)
    })
}

function $n(e, t) {
    return new e({
        type: `string`,
        format: `datetime`,
        check: `string_format`,
        offset: !1,
        local: !1,
        precision: null,
        ...C(t)
    })
}

function er(e, t) {
    return new e({
        type: `string`,
        format: `date`,
        check: `string_format`,
        ...C(t)
    })
}

function tr(e, t) {
    return new e({
        type: `string`,
        format: `time`,
        check: `string_format`,
        precision: null,
        ...C(t)
    })
}

function nr(e, t) {
    return new e({
        type: `string`,
        format: `duration`,
        check: `string_format`,
        ...C(t)
    })
}

function rr(e, t) {
    return new e({
        type: `number`,
        checks: [],
        ...C(t)
    })
}

function ir(e, t) {
    return new e({
        type: `number`,
        check: `number_format`,
        abort: !1,
        format: `safeint`,
        ...C(t)
    })
}

function ar(e, t) {
    return new e({
        type: `boolean`,
        ...C(t)
    })
}

function or(e, t) {
    return new e({
        type: `null`,
        ...C(t)
    })
}

function sr(e) {
    return new e({
        type: `unknown`
    })
}

function cr(e, t) {
    return new e({
        type: `never`,
        ...C(t)
    })
}

function lr(e, t) {
    return new tt({
        check: `less_than`,
        ...C(t),
        value: e,
        inclusive: !1
    })
}

function ur(e, t) {
    return new tt({
        check: `less_than`,
        ...C(t),
        value: e,
        inclusive: !0
    })
}

function dr(e, t) {
    return new nt({
        check: `greater_than`,
        ...C(t),
        value: e,
        inclusive: !1
    })
}

function fr(e, t) {
    return new nt({
        check: `greater_than`,
        ...C(t),
        value: e,
        inclusive: !0
    })
}

function pr(e, t) {
    return new rt({
        check: `multiple_of`,
        ...C(t),
        value: e
    })
}

function mr(e, t) {
    return new at({
        check: `max_length`,
        ...C(t),
        maximum: e
    })
}

function hr(e, t) {
    return new ot({
        check: `min_length`,
        ...C(t),
        minimum: e
    })
}

function gr(e, t) {
    return new st({
        check: `length_equals`,
        ...C(t),
        length: e
    })
}

function _r(e, t) {
    return new lt({
        check: `string_format`,
        format: `regex`,
        ...C(t),
        pattern: e
    })
}

function vr(e) {
    return new ut({
        check: `string_format`,
        format: `lowercase`,
        ...C(e)
    })
}

function yr(e) {
    return new dt({
        check: `string_format`,
        format: `uppercase`,
        ...C(e)
    })
}

function br(e, t) {
    return new ft({
        check: `string_format`,
        format: `includes`,
        ...C(t),
        includes: e
    })
}

function xr(e, t) {
    return new pt({
        check: `string_format`,
        format: `starts_with`,
        ...C(t),
        prefix: e
    })
}

function Sr(e, t) {
    return new mt({
        check: `string_format`,
        format: `ends_with`,
        ...C(t),
        suffix: e
    })
}

function M(e) {
    return new ht({
        check: `overwrite`,
        tx: e
    })
}

function Cr(e) {
    return M(t => t.normalize(e))
}

function wr() {
    return M(e => e.trim())
}

function Tr() {
    return M(e => e.toLowerCase())
}

function Er() {
    return M(e => e.toUpperCase())
}

function Dr(e, t, n) {
    return new e({
        type: `array`,
        element: t,
        ...C(n)
    })
}

function Or(e, t, n) {
    let r = C(n);
    return r.abort ??= !0, new e({
        type: `custom`,
        check: `custom`,
        fn: t,
        ...r
    })
}

function kr(e, t, n) {
    return new e({
        type: `custom`,
        check: `custom`,
        fn: t,
        ...C(n)
    })
}
var Ar = class {
    constructor(e) {
        this.counter = 0, this.metadataRegistry = e?.metadata ?? j, this.target = e?.target ?? `draft-2020-12`, this.unrepresentable = e?.unrepresentable ?? `throw`, this.override = e?.override ?? (() => {}), this.io = e?.io ?? `output`, this.seen = new Map
    }
    process(e, t = {
        path: [],
        schemaPath: []
    }) {
        var n;
        let r = e._zod.def,
            i = {
                guid: `uuid`,
                url: `uri`,
                datetime: `date-time`,
                json_string: `json-string`,
                regex: ``
            },
            a = this.seen.get(e);
        if (a) return a.count++, t.schemaPath.includes(e) && (a.cycle = t.path), a.schema;
        let o = {
            schema: {},
            count: 1,
            cycle: void 0,
            path: t.path
        };
        this.seen.set(e, o);
        let s = e._zod.toJSONSchema?.();
        if (s) o.schema = s;
        else {
            let n = {
                    ...t,
                    schemaPath: [...t.schemaPath, e],
                    path: t.path
                },
                a = e._zod.parent;
            if (a) o.ref = a, this.process(a, n), this.seen.get(a).isParent = !0;
            else {
                let t = o.schema;
                switch (r.type) {
                    case `string`: {
                        let n = t;
                        n.type = `string`;
                        let {
                            minimum: r,
                            maximum: a,
                            format: s,
                            patterns: c,
                            contentEncoding: l
                        } = e._zod.bag;
                        if (typeof r == `number` && (n.minLength = r), typeof a == `number` && (n.maxLength = a), s && (n.format = i[s] ?? s, n.format === `` && delete n.format), l && (n.contentEncoding = l), c && c.size > 0) {
                            let e = [...c];
                            e.length === 1 ? n.pattern = e[0].source : e.length > 1 && (o.schema.allOf = [...e.map(e => ({
                                ...this.target === `draft-7` ? {
                                    type: `string`
                                } : {},
                                pattern: e.source
                            }))])
                        }
                        break
                    }
                    case `number`: {
                        let n = t,
                            {
                                minimum: r,
                                maximum: i,
                                format: a,
                                multipleOf: o,
                                exclusiveMaximum: s,
                                exclusiveMinimum: c
                            } = e._zod.bag;
                        n.type = typeof a == `string` && a.includes(`int`) ? `integer` : `number`, typeof c == `number` && (n.exclusiveMinimum = c), typeof r == `number` && (n.minimum = r, typeof c == `number` && (c >= r ? delete n.minimum : delete n.exclusiveMinimum)), typeof s == `number` && (n.exclusiveMaximum = s), typeof i == `number` && (n.maximum = i, typeof s == `number` && (s <= i ? delete n.maximum : delete n.exclusiveMaximum)), typeof o == `number` && (n.multipleOf = o);
                        break
                    }
                    case `boolean`: {
                        let e = t;
                        e.type = `boolean`;
                        break
                    }
                    case `bigint`:
                        if (this.unrepresentable === `throw`) throw Error(`BigInt cannot be represented in JSON Schema`);
                        break;
                    case `symbol`:
                        if (this.unrepresentable === `throw`) throw Error(`Symbols cannot be represented in JSON Schema`);
                        break;
                    case `null`:
                        t.type = `null`;
                        break;
                    case `any`:
                        break;
                    case `unknown`:
                        break;
                    case `undefined`:
                        if (this.unrepresentable === `throw`) throw Error(`Undefined cannot be represented in JSON Schema`);
                        break;
                    case `void`:
                        if (this.unrepresentable === `throw`) throw Error(`Void cannot be represented in JSON Schema`);
                        break;
                    case `never`:
                        t.not = {};
                        break;
                    case `date`:
                        if (this.unrepresentable === `throw`) throw Error(`Date cannot be represented in JSON Schema`);
                        break;
                    case `array`: {
                        let i = t,
                            {
                                minimum: a,
                                maximum: o
                            } = e._zod.bag;
                        typeof a == `number` && (i.minItems = a), typeof o == `number` && (i.maxItems = o), i.type = `array`, i.items = this.process(r.element, {
                            ...n,
                            path: [...n.path, `items`]
                        });
                        break
                    }
                    case `object`: {
                        let e = t;
                        e.type = `object`, e.properties = {};
                        let i = r.shape;
                        for (let t in i) e.properties[t] = this.process(i[t], {
                            ...n,
                            path: [...n.path, `properties`, t]
                        });
                        let a = new Set(Object.keys(i)),
                            o = new Set([...a].filter(e => {
                                let t = r.shape[e]._zod;
                                return this.io === `input` ? t.optin === void 0 : t.optout === void 0
                            }));
                        o.size > 0 && (e.required = Array.from(o)), r.catchall?._zod.def.type === `never` ? e.additionalProperties = !1 : r.catchall ? r.catchall && (e.additionalProperties = this.process(r.catchall, {
                            ...n,
                            path: [...n.path, `additionalProperties`]
                        })) : this.io === `output` && (e.additionalProperties = !1);
                        break
                    }
                    case `union`: {
                        let e = t;
                        e.anyOf = r.options.map((e, t) => this.process(e, {
                            ...n,
                            path: [...n.path, `anyOf`, t]
                        }));
                        break
                    }
                    case `intersection`: {
                        let e = t,
                            i = this.process(r.left, {
                                ...n,
                                path: [...n.path, `allOf`, 0]
                            }),
                            a = this.process(r.right, {
                                ...n,
                                path: [...n.path, `allOf`, 1]
                            }),
                            o = e => `allOf` in e && Object.keys(e).length === 1;
                        e.allOf = [...o(i) ? i.allOf : [i], ...o(a) ? a.allOf : [a]];
                        break
                    }
                    case `tuple`: {
                        let i = t;
                        i.type = `array`;
                        let a = r.items.map((e, t) => this.process(e, {
                            ...n,
                            path: [...n.path, `prefixItems`, t]
                        }));
                        if (this.target === `draft-2020-12` ? i.prefixItems = a : i.items = a, r.rest) {
                            let e = this.process(r.rest, {
                                ...n,
                                path: [...n.path, `items`]
                            });
                            this.target === `draft-2020-12` ? i.items = e : i.additionalItems = e
                        }
                        r.rest && (i.items = this.process(r.rest, {
                            ...n,
                            path: [...n.path, `items`]
                        }));
                        let {
                            minimum: o,
                            maximum: s
                        } = e._zod.bag;
                        typeof o == `number` && (i.minItems = o), typeof s == `number` && (i.maxItems = s);
                        break
                    }
                    case `record`: {
                        let e = t;
                        e.type = `object`, e.propertyNames = this.process(r.keyType, {
                            ...n,
                            path: [...n.path, `propertyNames`]
                        }), e.additionalProperties = this.process(r.valueType, {
                            ...n,
                            path: [...n.path, `additionalProperties`]
                        });
                        break
                    }
                    case `map`:
                        if (this.unrepresentable === `throw`) throw Error(`Map cannot be represented in JSON Schema`);
                        break;
                    case `set`:
                        if (this.unrepresentable === `throw`) throw Error(`Set cannot be represented in JSON Schema`);
                        break;
                    case `enum`: {
                        let e = t,
                            n = c(r.entries);
                        n.every(e => typeof e == `number`) && (e.type = `number`), n.every(e => typeof e == `string`) && (e.type = `string`), e.enum = n;
                        break
                    }
                    case `literal`: {
                        let e = t,
                            n = [];
                        for (let e of r.values)
                            if (e === void 0) {
                                if (this.unrepresentable === `throw`) throw Error("Literal `undefined` cannot be represented in JSON Schema")
                            } else if (typeof e == `bigint`) {
                            if (this.unrepresentable === `throw`) throw Error(`BigInt literals cannot be represented in JSON Schema`);
                            n.push(Number(e))
                        } else n.push(e);
                        if (n.length !== 0)
                            if (n.length === 1) {
                                let t = n[0];
                                e.type = t === null ? `null` : typeof t, e.const = t
                            } else n.every(e => typeof e == `number`) && (e.type = `number`), n.every(e => typeof e == `string`) && (e.type = `string`), n.every(e => typeof e == `boolean`) && (e.type = `string`), n.every(e => e === null) && (e.type = `null`), e.enum = n;
                        break
                    }
                    case `file`: {
                        let n = t,
                            r = {
                                type: `string`,
                                format: `binary`,
                                contentEncoding: `binary`
                            },
                            {
                                minimum: i,
                                maximum: a,
                                mime: o
                            } = e._zod.bag;
                        i !== void 0 && (r.minLength = i), a !== void 0 && (r.maxLength = a), o ? o.length === 1 ? (r.contentMediaType = o[0], Object.assign(n, r)) : n.anyOf = o.map(e => ({
                            ...r,
                            contentMediaType: e
                        })) : Object.assign(n, r);
                        break
                    }
                    case `transform`:
                        if (this.unrepresentable === `throw`) throw Error(`Transforms cannot be represented in JSON Schema`);
                        break;
                    case `nullable`:
                        t.anyOf = [this.process(r.innerType, n), {
                            type: `null`
                        }];
                        break;
                    case `nonoptional`:
                        this.process(r.innerType, n), o.ref = r.innerType;
                        break;
                    case `success`: {
                        let e = t;
                        e.type = `boolean`;
                        break
                    }
                    case `default`:
                        this.process(r.innerType, n), o.ref = r.innerType, t.default = JSON.parse(JSON.stringify(r.defaultValue));
                        break;
                    case `prefault`:
                        this.process(r.innerType, n), o.ref = r.innerType, this.io === `input` && (t._prefault = JSON.parse(JSON.stringify(r.defaultValue)));
                        break;
                    case `catch`: {
                        this.process(r.innerType, n), o.ref = r.innerType;
                        let e;
                        try {
                            e = r.catchValue(void 0)
                        } catch {
                            throw Error(`Dynamic catch values are not supported in JSON Schema`)
                        }
                        t.default = e;
                        break
                    }
                    case `nan`:
                        if (this.unrepresentable === `throw`) throw Error(`NaN cannot be represented in JSON Schema`);
                        break;
                    case `template_literal`: {
                        let n = t,
                            r = e._zod.pattern;
                        if (!r) throw Error(`Pattern not found in template literal`);
                        n.type = `string`, n.pattern = r.source;
                        break
                    }
                    case `pipe`: {
                        let e = this.io === `input` ? r.in._zod.def.type === `transform` ? r.out : r.in : r.out;
                        this.process(e, n), o.ref = e;
                        break
                    }
                    case `readonly`:
                        this.process(r.innerType, n), o.ref = r.innerType, t.readOnly = !0;
                        break;
                    case `promise`:
                        this.process(r.innerType, n), o.ref = r.innerType;
                        break;
                    case `optional`:
                        this.process(r.innerType, n), o.ref = r.innerType;
                        break;
                    case `lazy`: {
                        let t = e._zod.innerType;
                        this.process(t, n), o.ref = t;
                        break
                    }
                    case `custom`:
                        if (this.unrepresentable === `throw`) throw Error(`Custom types cannot be represented in JSON Schema`)
                }
            }
        }
        let l = this.metadataRegistry.get(e);
        return l && Object.assign(o.schema, l), this.io === `input` && N(e) && (delete o.schema.examples, delete o.schema.default), this.io === `input` && o.schema._prefault && ((n = o.schema).default ?? (n.default = o.schema._prefault)), delete o.schema._prefault, this.seen.get(e).schema
    }
    emit(e, t) {
        let n = {
                cycles: t?.cycles ?? `ref`,
                reused: t?.reused ?? `inline`,
                external: t?.external ?? void 0
            },
            r = this.seen.get(e);
        if (!r) throw Error(`Unprocessed schema. This is a bug in Zod.`);
        let i = e => {
                let t = this.target === `draft-2020-12` ? `$defs` : `definitions`;
                if (n.external) {
                    let r = n.external.registry.get(e[0])?.id,
                        i = n.external.uri ?? (e => e);
                    if (r) return {
                        ref: i(r)
                    };
                    let a = e[1].defId ?? e[1].schema.id ?? `schema${this.counter++}`;
                    return e[1].defId = a, {
                        defId: a,
                        ref: `${i(`__shared`)}#/${t}/${a}`
                    }
                }
                if (e[1] === r) return {
                    ref: `#`
                };
                let i = `#/${t}/`,
                    a = e[1].schema.id ?? `__schema${this.counter++}`;
                return {
                    defId: a,
                    ref: i + a
                }
            },
            a = e => {
                if (e[1].schema.$ref) return;
                let t = e[1],
                    {
                        ref: n,
                        defId: r
                    } = i(e);
                t.def = {
                    ...t.schema
                }, r && (t.defId = r);
                let a = t.schema;
                for (let e in a) delete a[e];
                a.$ref = n
            };
        if (n.cycles === `throw`)
            for (let e of this.seen.entries()) {
                let t = e[1];
                if (t.cycle) throw Error(`Cycle detected: #/${t.cycle?.join(`/`)}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)
            }
        for (let t of this.seen.entries()) {
            let r = t[1];
            if (e === t[0]) {
                a(t);
                continue
            }
            if (n.external) {
                let r = n.external.registry.get(t[0])?.id;
                if (e !== t[0] && r) {
                    a(t);
                    continue
                }
            }
            if (this.metadataRegistry.get(t[0])?.id) {
                a(t);
                continue
            }
            if (r.cycle) {
                a(t);
                continue
            }
            if (r.count > 1 && n.reused === `ref`) {
                a(t);
                continue
            }
        }
        let o = (e, t) => {
            let n = this.seen.get(e),
                r = n.def ?? n.schema,
                i = {
                    ...r
                };
            if (n.ref === null) return;
            let a = n.ref;
            if (n.ref = null, a) {
                o(a, t);
                let e = this.seen.get(a).schema;
                e.$ref && t.target === `draft-7` ? (r.allOf = r.allOf ?? [], r.allOf.push(e)) : (Object.assign(r, e), Object.assign(r, i))
            }
            n.isParent || this.override({
                zodSchema: e,
                jsonSchema: r,
                path: n.path ?? []
            })
        };
        for (let e of [...this.seen.entries()].reverse()) o(e[0], {
            target: this.target
        });
        let s = {};
        if (this.target === `draft-2020-12` ? s.$schema = `https://json-schema.org/draft/2020-12/schema` : this.target === `draft-7` ? s.$schema = `http://json-schema.org/draft-07/schema#` : console.warn(`Invalid target: ${this.target}`), n.external?.uri) {
            let t = n.external.registry.get(e)?.id;
            if (!t) throw Error("Schema is missing an `id` property");
            s.$id = n.external.uri(t)
        }
        Object.assign(s, r.def);
        let c = n.external?.defs ?? {};
        for (let e of this.seen.entries()) {
            let t = e[1];
            t.def && t.defId && (c[t.defId] = t.def)
        }
        n.external || Object.keys(c).length > 0 && (this.target === `draft-2020-12` ? s.$defs = c : s.definitions = c);
        try {
            return JSON.parse(JSON.stringify(s))
        } catch {
            throw Error(`Error converting schema to JSON.`)
        }
    }
};

function jr(e, t) {
    if (e instanceof On) {
        let n = new Ar(t),
            r = {};
        for (let t of e._idmap.entries()) {
            let [e, r] = t;
            n.process(r)
        }
        let i = {},
            a = {
                registry: e,
                uri: t?.uri,
                defs: r
            };
        for (let r of e._idmap.entries()) {
            let [e, o] = r;
            i[e] = n.emit(o, {
                ...t,
                external: a
            })
        }
        return Object.keys(r).length > 0 && (i.__shared = {
            [n.target === `draft-2020-12` ? `$defs` : `definitions`]: r
        }), {
            schemas: i
        }
    }
    let n = new Ar(t);
    return n.process(e), n.emit(e, t)
}

function N(e, t) {
    let n = t ?? {
        seen: new Set
    };
    if (n.seen.has(e)) return !1;
    n.seen.add(e);
    let r = e._zod.def;
    switch (r.type) {
        case `string`:
        case `number`:
        case `bigint`:
        case `boolean`:
        case `date`:
        case `symbol`:
        case `undefined`:
        case `null`:
        case `any`:
        case `unknown`:
        case `never`:
        case `void`:
        case `literal`:
        case `enum`:
        case `nan`:
        case `file`:
        case `template_literal`:
            return !1;
        case `array`:
            return N(r.element, n);
        case `object`:
            for (let e in r.shape)
                if (N(r.shape[e], n)) return !0;
            return !1;
        case `union`:
            for (let e of r.options)
                if (N(e, n)) return !0;
            return !1;
        case `intersection`:
            return N(r.left, n) || N(r.right, n);
        case `tuple`:
            for (let e of r.items)
                if (N(e, n)) return !0;
            return !!(r.rest && N(r.rest, n));
        case `record`:
            return N(r.keyType, n) || N(r.valueType, n);
        case `map`:
            return N(r.keyType, n) || N(r.valueType, n);
        case `set`:
            return N(r.valueType, n);
        case `promise`:
        case `optional`:
        case `nonoptional`:
        case `nullable`:
        case `readonly`:
            return N(r.innerType, n);
        case `lazy`:
            return N(r.getter(), n);
        case `default`:
            return N(r.innerType, n);
        case `prefault`:
            return N(r.innerType, n);
        case `custom`:
            return !1;
        case `transform`:
            return !0;
        case `pipe`:
            return N(r.in, n) || N(r.out, n);
        case `success`:
            return !1;
        case `catch`:
            return !1
    }
    throw Error(`Unknown schema type: ${r.type}`)
}
var Mr = i(`ZodISODateTime`, (e, t) => {
    At.init(e, t), F.init(e, t)
});

function Nr(e) {
    return $n(Mr, e)
}
var Pr = i(`ZodISODate`, (e, t) => {
    jt.init(e, t), F.init(e, t)
});

function Fr(e) {
    return er(Pr, e)
}
var Ir = i(`ZodISOTime`, (e, t) => {
    Mt.init(e, t), F.init(e, t)
});

function Lr(e) {
    return tr(Ir, e)
}
var Rr = i(`ZodISODuration`, (e, t) => {
    Nt.init(e, t), F.init(e, t)
});

function zr(e) {
    return nr(Rr, e)
}
var Br = (e, t) => {
    fe.init(e, t), e.name = `ZodError`, Object.defineProperties(e, {
        format: {
            value: t => he(e, t)
        },
        flatten: {
            value: t => me(e, t)
        },
        addIssue: {
            value: t => e.issues.push(t)
        },
        addIssues: {
            value: t => e.issues.push(...t)
        },
        isEmpty: {
            get() {
                return e.issues.length === 0
            }
        }
    })
};
i(`ZodError`, Br);
var Vr = i(`ZodError`, Br, {
        Parent: Error
    }),
    Hr = ge(Vr),
    Ur = _e(Vr),
    Wr = ve(Vr),
    Gr = be(Vr),
    P = i(`ZodType`, (e, t) => (k.init(e, t), e.def = t, Object.defineProperty(e, "_def", {
        value: t
    }), e.check = (...n) => e.clone({
        ...t,
        checks: [...t.checks ?? [], ...n.map(e => typeof e == `function` ? {
            _zod: {
                check: e,
                def: {
                    check: `custom`
                },
                onattach: []
            }
        } : e)]
    }), e.clone = (t, n) => S(e, t, n), e.brand = () => e, e.register = ((t, n) => (t.add(e, n), e)), e.parse = (t, n) => Hr(e, t, n, {
        callee: e.parse
    }), e.safeParse = (t, n) => Wr(e, t, n), e.parseAsync = async (t, n) => Ur(e, t, n, {
        callee: e.parseAsync
    }), e.safeParseAsync = async (t, n) => Gr(e, t, n), e.spa = e.safeParseAsync, e.refine = (t, n) => e.check(fa(t, n)), e.superRefine = t => e.check(pa(t)), e.overwrite = t => e.check(M(t)), e.optional = () => Ki(e), e.nullable = () => Ji(e), e.nullish = () => Ki(Ji(e)), e.nonoptional = t => ea(e, t), e.array = () => Di(e), e.or = t => Mi([e, t]), e.and = t => Ii(e, t), e.transform = t => ia(e, Wi(t)), e.default = t => Xi(e, t), e.prefault = t => Qi(e, t), e.catch = t => na(e, t), e.pipe = t => ia(e, t), e.readonly = () => oa(e), e.describe = t => {
        let n = e.clone();
        return j.add(n, {
            description: t
        }), n
    }, Object.defineProperty(e, "description", {
        get() {
            return j.get(e)?.description
        },
        configurable: !0
    }), e.meta = (...t) => {
        if (t.length === 0) return j.get(e);
        let n = e.clone();
        return j.add(n, t[0]), n
    }, e.isOptional = () => e.safeParse(void 0).success, e.isNullable = () => e.safeParse(null).success, e)),
    Kr = i(`_ZodString`, (e, t) => {
        vt.init(e, t), P.init(e, t);
        let n = e._zod.bag;
        e.format = n.format ?? null, e.minLength = n.minimum ?? null, e.maxLength = n.maximum ?? null, e.regex = (...t) => e.check(_r(...t)), e.includes = (...t) => e.check(br(...t)), e.startsWith = (...t) => e.check(xr(...t)), e.endsWith = (...t) => e.check(Sr(...t)), e.min = (...t) => e.check(hr(...t)), e.max = (...t) => e.check(mr(...t)), e.length = (...t) => e.check(gr(...t)), e.nonempty = (...t) => e.check(hr(1, ...t)), e.lowercase = t => e.check(vr(t)), e.uppercase = t => e.check(yr(t)), e.trim = () => e.check(wr()), e.normalize = (...t) => e.check(Cr(...t)), e.toLowerCase = () => e.check(Tr()), e.toUpperCase = () => e.check(Er())
    }),
    qr = i(`ZodString`, (e, t) => {
        vt.init(e, t), Kr.init(e, t), e.email = t => e.check(jn(Yr, t)), e.url = t => e.check(Ln(Qr, t)), e.jwt = t => e.check(Qn(pi, t)), e.emoji = t => e.check(Rn($r, t)), e.guid = t => e.check(Mn(Xr, t)), e.uuid = t => e.check(Nn(Zr, t)), e.uuidv4 = t => e.check(Pn(Zr, t)), e.uuidv6 = t => e.check(Fn(Zr, t)), e.uuidv7 = t => e.check(In(Zr, t)), e.nanoid = t => e.check(zn(ei, t)), e.guid = t => e.check(Mn(Xr, t)), e.cuid = t => e.check(Bn(ti, t)), e.cuid2 = t => e.check(Vn(ni, t)), e.ulid = t => e.check(Hn(ri, t)), e.base64 = t => e.check(Yn(ui, t)), e.base64url = t => e.check(Xn(di, t)), e.xid = t => e.check(Un(ii, t)), e.ksuid = t => e.check(Wn(ai, t)), e.ipv4 = t => e.check(Gn(oi, t)), e.ipv6 = t => e.check(Kn(si, t)), e.cidrv4 = t => e.check(qn(ci, t)), e.cidrv6 = t => e.check(Jn(li, t)), e.e164 = t => e.check(Zn(fi, t)), e.datetime = t => e.check(Nr(t)), e.date = t => e.check(Fr(t)), e.time = t => e.check(Lr(t)), e.duration = t => e.check(zr(t))
    });

function Jr(e) {
    return An(qr, e)
}
var F = i(`ZodStringFormat`, (e, t) => {
        A.init(e, t), Kr.init(e, t)
    }),
    Yr = i(`ZodEmail`, (e, t) => {
        xt.init(e, t), F.init(e, t)
    }),
    Xr = i(`ZodGUID`, (e, t) => {
        yt.init(e, t), F.init(e, t)
    }),
    Zr = i(`ZodUUID`, (e, t) => {
        bt.init(e, t), F.init(e, t)
    }),
    Qr = i(`ZodURL`, (e, t) => {
        St.init(e, t), F.init(e, t)
    }),
    $r = i(`ZodEmoji`, (e, t) => {
        Ct.init(e, t), F.init(e, t)
    }),
    ei = i(`ZodNanoID`, (e, t) => {
        wt.init(e, t), F.init(e, t)
    }),
    ti = i(`ZodCUID`, (e, t) => {
        Tt.init(e, t), F.init(e, t)
    }),
    ni = i(`ZodCUID2`, (e, t) => {
        Et.init(e, t), F.init(e, t)
    }),
    ri = i(`ZodULID`, (e, t) => {
        Dt.init(e, t), F.init(e, t)
    }),
    ii = i(`ZodXID`, (e, t) => {
        Ot.init(e, t), F.init(e, t)
    }),
    ai = i(`ZodKSUID`, (e, t) => {
        kt.init(e, t), F.init(e, t)
    }),
    oi = i(`ZodIPv4`, (e, t) => {
        Pt.init(e, t), F.init(e, t)
    }),
    si = i(`ZodIPv6`, (e, t) => {
        Ft.init(e, t), F.init(e, t)
    }),
    ci = i(`ZodCIDRv4`, (e, t) => {
        It.init(e, t), F.init(e, t)
    }),
    li = i(`ZodCIDRv6`, (e, t) => {
        Lt.init(e, t), F.init(e, t)
    }),
    ui = i(`ZodBase64`, (e, t) => {
        zt.init(e, t), F.init(e, t)
    }),
    di = i(`ZodBase64URL`, (e, t) => {
        Vt.init(e, t), F.init(e, t)
    }),
    fi = i(`ZodE164`, (e, t) => {
        Ht.init(e, t), F.init(e, t)
    }),
    pi = i(`ZodJWT`, (e, t) => {
        Wt.init(e, t), F.init(e, t)
    }),
    mi = i(`ZodNumber`, (e, t) => {
        Gt.init(e, t), P.init(e, t), e.gt = (t, n) => e.check(dr(t, n)), e.gte = (t, n) => e.check(fr(t, n)), e.min = (t, n) => e.check(fr(t, n)), e.lt = (t, n) => e.check(lr(t, n)), e.lte = (t, n) => e.check(ur(t, n)), e.max = (t, n) => e.check(ur(t, n)), e.int = t => e.check(_i(t)), e.safe = t => e.check(_i(t)), e.positive = t => e.check(dr(0, t)), e.nonnegative = t => e.check(fr(0, t)), e.negative = t => e.check(lr(0, t)), e.nonpositive = t => e.check(ur(0, t)), e.multipleOf = (t, n) => e.check(pr(t, n)), e.step = (t, n) => e.check(pr(t, n)), e.finite = () => e;
        let n = e._zod.bag;
        e.minValue = Math.max(n.minimum ?? -1 / 0, n.exclusiveMinimum ?? -1 / 0) ?? null, e.maxValue = Math.min(n.maximum ?? 1 / 0, n.exclusiveMaximum ?? 1 / 0) ?? null, e.isInt = (n.format ?? ``).includes(`int`) || Number.isSafeInteger(n.multipleOf ?? .5), e.isFinite = !0, e.format = n.format ?? null
    });

function hi(e) {
    return rr(mi, e)
}
var gi = i(`ZodNumberFormat`, (e, t) => {
    Kt.init(e, t), mi.init(e, t)
});

function _i(e) {
    return ir(gi, e)
}
var vi = i(`ZodBoolean`, (e, t) => {
    qt.init(e, t), P.init(e, t)
});

function yi(e) {
    return ar(vi, e)
}
var bi = i(`ZodNull`, (e, t) => {
    Jt.init(e, t), P.init(e, t)
});

function xi(e) {
    return or(bi, e)
}
var Si = i(`ZodUnknown`, (e, t) => {
    Yt.init(e, t), P.init(e, t)
});

function Ci() {
    return sr(Si)
}
var wi = i(`ZodNever`, (e, t) => {
    Xt.init(e, t), P.init(e, t)
});

function Ti(e) {
    return cr(wi, e)
}
var Ei = i(`ZodArray`, (e, t) => {
    Qt.init(e, t), P.init(e, t), e.element = t.element, e.min = (t, n) => e.check(hr(t, n)), e.nonempty = t => e.check(hr(1, t)), e.max = (t, n) => e.check(mr(t, n)), e.length = (t, n) => e.check(gr(t, n)), e.unwrap = () => e.element
});

function Di(e, t) {
    return Dr(Ei, e, t)
}
var Oi = i(`ZodObject`, (e, t) => {
    tn.init(e, t), P.init(e, t), m(e, `shape`, () => t.shape), e.keyof = () => Bi(Object.keys(e._zod.def.shape)), e.catchall = t => e.clone({
        ...e._zod.def,
        catchall: t
    }), e.passthrough = () => e.clone({
        ...e._zod.def,
        catchall: Ci()
    }), e.loose = () => e.clone({
        ...e._zod.def,
        catchall: Ci()
    }), e.strict = () => e.clone({
        ...e._zod.def,
        catchall: Ti()
    }), e.strip = () => e.clone({
        ...e._zod.def,
        catchall: void 0
    }), e.extend = t => ae(e, t), e.merge = t => oe(e, t), e.pick = t => re(e, t), e.omit = t => ie(e, t), e.partial = (...t) => se(Gi, e, t[0]), e.required = (...t) => ce($i, e, t[0])
});

function ki(e, t) {
    return new Oi({
        type: `object`,
        get shape() {
            return h(this, `shape`, {
                ...e
            }), this.shape
        },
        ...C(t)
    })
}

function Ai(e, t) {
    return new Oi({
        type: `object`,
        get shape() {
            return h(this, `shape`, {
                ...e
            }), this.shape
        },
        catchall: Ci(),
        ...C(t)
    })
}
var ji = i(`ZodUnion`, (e, t) => {
    rn.init(e, t), P.init(e, t), e.options = t.options
});

function Mi(e, t) {
    return new ji({
        type: `union`,
        options: e,
        ...C(t)
    })
}
var Ni = i(`ZodDiscriminatedUnion`, (e, t) => {
    ji.init(e, t), an.init(e, t)
});

function Pi(e, t, n) {
    return new Ni({
        type: `union`,
        options: t,
        discriminator: e,
        ...C(n)
    })
}
var Fi = i(`ZodIntersection`, (e, t) => {
    on.init(e, t), P.init(e, t)
});

function Ii(e, t) {
    return new Fi({
        type: `intersection`,
        left: e,
        right: t
    })
}
var Li = i(`ZodRecord`, (e, t) => {
    ln.init(e, t), P.init(e, t), e.keyType = t.keyType, e.valueType = t.valueType
});

function Ri(e, t, n) {
    return new Li({
        type: `record`,
        keyType: e,
        valueType: t,
        ...C(n)
    })
}
var zi = i(`ZodEnum`, (e, t) => {
    un.init(e, t), P.init(e, t), e.enum = t.entries, e.options = Object.values(t.entries);
    let n = new Set(Object.keys(t.entries));
    e.extract = (e, r) => {
        let i = {};
        for (let r of e)
            if (n.has(r)) i[r] = t.entries[r];
            else throw Error(`Key ${r} not found in enum`);
        return new zi({
            ...t,
            checks: [],
            ...C(r),
            entries: i
        })
    }, e.exclude = (e, r) => {
        let i = {
            ...t.entries
        };
        for (let t of e)
            if (n.has(t)) delete i[t];
            else throw Error(`Key ${t} not found in enum`);
        return new zi({
            ...t,
            checks: [],
            ...C(r),
            entries: i
        })
    }
});

function Bi(e, t) {
    return new zi({
        type: `enum`,
        entries: Array.isArray(e) ? Object.fromEntries(e.map(e => [e, e])) : e,
        ...C(t)
    })
}
var Vi = i(`ZodLiteral`, (e, t) => {
    dn.init(e, t), P.init(e, t), e.values = new Set(t.values), Object.defineProperty(e, "value", {
        get() {
            if (t.values.length > 1) throw Error("This schema contains multiple valid literal values. Use `.values` instead.");
            return t.values[0]
        }
    })
});

function Hi(e, t) {
    return new Vi({
        type: `literal`,
        values: Array.isArray(e) ? e : [e],
        ...C(t)
    })
}
var Ui = i(`ZodTransform`, (e, t) => {
    fn.init(e, t), P.init(e, t), e._zod.parse = (n, r) => {
        n.addIssue = r => {
            if (typeof r == `string`) n.issues.push(D(r, n.value, t));
            else {
                let t = r;
                t.fatal && (t.continue = !1), t.code ??= `custom`, t.input ??= n.value, t.inst ??= e, t.continue ??= !0, n.issues.push(D(t))
            }
        };
        let i = t.transform(n.value, n);
        return i instanceof Promise ? i.then(e => (n.value = e, n)) : (n.value = i, n)
    }
});

function Wi(e) {
    return new Ui({
        type: `transform`,
        transform: e
    })
}
var Gi = i(`ZodOptional`, (e, t) => {
    pn.init(e, t), P.init(e, t), e.unwrap = () => e._zod.def.innerType
});

function Ki(e) {
    return new Gi({
        type: `optional`,
        innerType: e
    })
}
var qi = i(`ZodNullable`, (e, t) => {
    mn.init(e, t), P.init(e, t), e.unwrap = () => e._zod.def.innerType
});

function Ji(e) {
    return new qi({
        type: `nullable`,
        innerType: e
    })
}
var Yi = i(`ZodDefault`, (e, t) => {
    hn.init(e, t), P.init(e, t), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap
});

function Xi(e, t) {
    return new Yi({
        type: `default`,
        innerType: e,
        get defaultValue() {
            return typeof t == `function` ? t() : t
        }
    })
}
var Zi = i(`ZodPrefault`, (e, t) => {
    _n.init(e, t), P.init(e, t), e.unwrap = () => e._zod.def.innerType
});

function Qi(e, t) {
    return new Zi({
        type: `prefault`,
        innerType: e,
        get defaultValue() {
            return typeof t == `function` ? t() : t
        }
    })
}
var $i = i(`ZodNonOptional`, (e, t) => {
    vn.init(e, t), P.init(e, t), e.unwrap = () => e._zod.def.innerType
});

function ea(e, t) {
    return new $i({
        type: `nonoptional`,
        innerType: e,
        ...C(t)
    })
}
var ta = i(`ZodCatch`, (e, t) => {
    bn.init(e, t), P.init(e, t), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap
});

function na(e, t) {
    return new ta({
        type: `catch`,
        innerType: e,
        catchValue: typeof t == `function` ? t : () => t
    })
}
var ra = i(`ZodPipe`, (e, t) => {
    xn.init(e, t), P.init(e, t), e.in = t.in, e.out = t.out
});

function ia(e, t) {
    return new ra({
        type: `pipe`,
        in: e,
        out: t
    })
}
var aa = i(`ZodReadonly`, (e, t) => {
    Cn.init(e, t), P.init(e, t)
});

function oa(e) {
    return new aa({
        type: `readonly`,
        innerType: e
    })
}
var sa = i(`ZodLazy`, (e, t) => {
    Tn.init(e, t), P.init(e, t), e.unwrap = () => e._zod.def.getter()
});

function ca(e) {
    return new sa({
        type: `lazy`,
        getter: e
    })
}
var la = i(`ZodCustom`, (e, t) => {
    En.init(e, t), P.init(e, t)
});

function ua(e) {
    let t = new O({
        check: `custom`
    });
    return t._zod.check = e, t
}

function da(e, t) {
    return Or(la, e ?? (() => !0), t)
}

function fa(e, t = {}) {
    return kr(la, e, t)
}

function pa(e) {
    let t = ua(n => (n.addIssue = e => {
        if (typeof e == `string`) n.issues.push(D(e, n.value, t._zod.def));
        else {
            let r = e;
            r.fatal && (r.continue = !1), r.code ??= `custom`, r.input ??= n.value, r.inst ??= t, r.continue ??= !t._zod.def.abort, n.issues.push(D(r))
        }
    }, e(n.value, n)));
    return t
}

function ma(e, t = {
    error: `Input not instance of ${e.name}`
}) {
    let n = new la({
        type: `custom`,
        check: `custom`,
        fn: t => t instanceof e,
        abort: !0,
        ...C(t)
    });
    return n._zod.bag.Class = e, n
}
var ha = class extends Error {
        constructor(e, t) {
            super(e), this.name = `ParseError`, this.type = t.type, this.field = t.field, this.value = t.value, this.line = t.line
        }
    },
    ga = 10,
    _a = 13,
    I = 32;

function va(e) {}

function ya(e) {
    if (typeof e == `function`) throw TypeError("`config` must be an object, got a function instead. Did you mean `createParser({onEvent: fn})`?");
    let {
        onEvent: t = va,
        onError: n = va,
        onRetry: r = va,
        onComment: i,
        maxBufferSize: a
    } = e, o = [], s = 0, c = !0, l, u = ``, d = 0, f, p = !1;

    function m(e) {
        if (p) throw Error("Cannot feed parser: it was terminated after exceeding the configured max buffer size. Call `reset()` to resume parsing.");
        if (c && (c = !1, e.charCodeAt(0) === 239 && e.charCodeAt(1) === 187 && e.charCodeAt(2) === 191 && (e = e.slice(3))), o.length === 0) {
            let t = g(e);
            t !== `` && (o.push(t), s = t.length), h();
            return
        }
        if (e.indexOf(`
`) === -1 && e.indexOf(`\r`) === -1) {
            o.push(e), s += e.length, h();
            return
        }
        o.push(e);
        let t = o.join(``);
        o.length = 0, s = 0;
        let n = g(t);
        n !== `` && (o.push(n), s = n.length), h()
    }

    function h() {
        a !== void 0 && (s + u.length <= a || (p = !0, o.length = 0, s = 0, l = void 0, u = ``, d = 0, f = void 0, n(new ha(`Buffered data exceeded max buffer size of ${a} characters`, {
            type: `max-buffer-size-exceeded`
        }))))
    }

    function g(e) {
        let n = 0;
        if (e.indexOf(`\r`) === -1) {
            let r = e.indexOf(`
`, n);
            for (; r !== -1;) {
                if (n === r) {
                    d > 0 && t({
                        id: l,
                        event: f,
                        data: u
                    }), l = void 0, u = ``, d = 0, f = void 0, n = r + 1, r = e.indexOf(`
`, n);
                    continue
                }
                let i = e.charCodeAt(n);
                if (ba(e, n, i)) {
                    let i = e.charCodeAt(n + 5) === I ? n + 6 : n + 5,
                        a = e.slice(i, r);
                    if (d === 0 && e.charCodeAt(r + 1) === ga) {
                        t({
                            id: l,
                            event: f,
                            data: a
                        }), l = void 0, u = ``, f = void 0, n = r + 2, r = e.indexOf(`
`, n);
                        continue
                    }
                    u = d === 0 ? a : `${u}
${a}`, d++
                } else xa(e, n, i) ? f = e.slice(e.charCodeAt(n + 6) === I ? n + 7 : n + 6, r) || void 0 : _(e, n, r);
                n = r + 1, r = e.indexOf(`
`, n)
            }
            return e.slice(n)
        }
        for (; n < e.length;) {
            let t = e.indexOf(`\r`, n),
                r = e.indexOf(`
`, n),
                i = -1;
            if (t !== -1 && r !== -1 ? i = t < r ? t : r : t === -1 ? r !== -1 && (i = r) : i = t === e.length - 1 ? -1 : t, i === -1) break;
            _(e, n, i), n = i + 1, e.charCodeAt(n - 1) === _a && e.charCodeAt(n) === ga && n++
        }
        return e.slice(n)
    }

    function _(e, t, n) {
        if (t === n) {
            y();
            return
        }
        let r = e.charCodeAt(t);
        if (ba(e, t, r)) {
            let r = e.charCodeAt(t + 5) === I ? t + 6 : t + 5,
                i = e.slice(r, n);
            u = d === 0 ? i : `${u}
${i}`, d++;
            return
        }
        if (xa(e, t, r)) {
            f = e.slice(e.charCodeAt(t + 6) === I ? t + 7 : t + 6, n) || void 0;
            return
        }
        if (r === 105 && e.charCodeAt(t + 1) === 100 && e.charCodeAt(t + 2) === 58) {
            let r = e.slice(e.charCodeAt(t + 3) === I ? t + 4 : t + 3, n);
            r.includes(`\0`) || (l = r);
            return
        }
        if (r === 58) {
            if (i) {
                let r = e.slice(t, n);
                i(r.slice(e.charCodeAt(t + 1) === I ? 2 : 1))
            }
            return
        }
        let a = e.slice(t, n),
            o = a.indexOf(`:`);
        if (o === -1) {
            v(a, ``, a);
            return
        }
        let s = a.slice(0, o),
            c = a.charCodeAt(o + 1) === I ? 2 : 1;
        v(s, a.slice(o + c), a)
    }

    function v(e, t, i) {
        switch (e) {
            case `event`:
                f = t || void 0;
                break;
            case `data`:
                u = d === 0 ? t : `${u}
${t}`, d++;
                break;
            case `id`:
                t.includes(`\0`) || (l = t);
                break;
            case `retry`:
                /^\d+$/.test(t) ? r(parseInt(t, 10)) : n(new ha(`Invalid \`retry\` value: "${t}"`, {
                    type: `invalid-retry`,
                    value: t,
                    line: i
                }));
                break;
            default:
                n(new ha(`Unknown field "${e.length>20?`${e.slice(0,20)}\u2026`:e}"`, {
                    type: `unknown-field`,
                    field: e,
                    value: t,
                    line: i
                }))
        }
    }

    function y() {
        d > 0 && t({
            id: l,
            event: f,
            data: u
        }), l = void 0, u = ``, d = 0, f = void 0
    }

    function b(e = {}) {
        if (e.consume && o.length > 0) {
            let e = o.join(``);
            _(e, 0, e.length)
        }
        c = !0, l = void 0, u = ``, d = 0, f = void 0, o.length = 0, s = 0, p = !1
    }
    return {
        feed: m,
        reset: b
    }
}

function ba(e, t, n) {
    return n === 100 && e.charCodeAt(t + 1) === 97 && e.charCodeAt(t + 2) === 116 && e.charCodeAt(t + 3) === 97 && e.charCodeAt(t + 4) === 58
}

function xa(e, t, n) {
    return n === 101 && e.charCodeAt(t + 1) === 118 && e.charCodeAt(t + 2) === 101 && e.charCodeAt(t + 3) === 110 && e.charCodeAt(t + 4) === 116 && e.charCodeAt(t + 5) === 58
}
var Sa = class extends TransformStream {
        constructor({
            onError: e,
            onRetry: t,
            onComment: n,
            maxBufferSize: r
        } = {}) {
            let i;
            super({
                start(a) {
                    i = ya({
                        onEvent: e => {
                            a.enqueue(e)
                        },
                        onError(t) {
                            typeof e == `function` && e(t), (e === `terminate` || t.type === `max-buffer-size-exceeded`) && a.error(t)
                        },
                        onRetry: t,
                        onComment: n,
                        maxBufferSize: r
                    })
                },
                transform(e) {
                    i.feed(e)
                }
            })
        }
    },
    Ca = `vercel.ai.error`,
    wa = Symbol.for(Ca),
    L = class e extends Error {
        constructor({
            name: e,
            message: t,
            cause: n
        }) {
            super(t), this[wa] = !0, this.name = e, this.cause = n
        }
        static isInstance(t) {
            return e.hasMarker(t, Ca)
        }
        static hasMarker(e, t) {
            let n = Symbol.for(t);
            return typeof e == `object` && !!e && n in e && typeof e[n] == `boolean` && e[n] === !0
        }
    },
    Ta = `AI_APICallError`,
    Ea = `vercel.ai.error.${Ta}`,
    Da = Symbol.for(Ea),
    Oa = class extends L {
        constructor({
            message: e,
            url: t,
            requestBodyValues: n,
            statusCode: r,
            responseHeaders: i,
            responseBody: a,
            cause: o,
            isRetryable: s = r != null && (r === 408 || r === 409 || r === 429 || r >= 500),
            data: c
        }) {
            super({
                name: Ta,
                message: e,
                cause: o
            }), this[Da] = !0, this.url = t, this.requestBodyValues = n, this.statusCode = r, this.responseHeaders = i, this.responseBody = a, this.isRetryable = s, this.data = c
        }
        static isInstance(e) {
            return L.hasMarker(e, Ea)
        }
    },
    ka = `AI_EmptyResponseBodyError`,
    Aa = `vercel.ai.error.${ka}`,
    ja = Symbol.for(Aa),
    Ma = class extends L {
        constructor({
            message: e = `Empty response body`
        } = {}) {
            super({
                name: ka,
                message: e
            }), this[ja] = !0
        }
        static isInstance(e) {
            return L.hasMarker(e, Aa)
        }
    };

function Na(e) {
    return e == null ? `unknown error` : typeof e == `string` ? e : e instanceof Error ? e.toString() : JSON.stringify(e)
}
var Pa = `AI_InvalidArgumentError`,
    Fa = `vercel.ai.error.${Pa}`,
    Ia = Symbol.for(Fa),
    La = class extends L {
        constructor({
            message: e,
            cause: t,
            argument: n
        }) {
            super({
                name: Pa,
                message: e,
                cause: t
            }), this[Ia] = !0, this.argument = n
        }
        static isInstance(e) {
            return L.hasMarker(e, Fa)
        }
    },
    Ra = `AI_JSONParseError`,
    za = `vercel.ai.error.${Ra}`,
    Ba = Symbol.for(za),
    Va = class extends L {
        constructor({
            text: e,
            cause: t
        }) {
            super({
                name: Ra,
                message: `JSON parsing failed: Text: ${e}.\nError message: ${Na(t)}`,
                cause: t
            }), this[Ba] = !0, this.text = e
        }
        static isInstance(e) {
            return L.hasMarker(e, za)
        }
    },
    Ha = `AI_TypeValidationError`,
    Ua = `vercel.ai.error.${Ha}`,
    Wa = Symbol.for(Ua),
    Ga = class e extends L {
        constructor({
            value: e,
            cause: t,
            context: n
        }) {
            let r = `Type validation failed`;
            if (n?.field && (r += ` for ${n.field}`), n?.entityName || n?.entityId) {
                r += ` (`;
                let e = [];
                n.entityName && e.push(n.entityName), n.entityId && e.push(`id: "${n.entityId}"`), r += e.join(`, `), r += `)`
            }
            super({
                name: Ha,
                message: `${r}: Value: ${JSON.stringify(e)}.\nError message: ${Na(t)}`,
                cause: t
            }), this[Wa] = !0, this.value = e, this.context = n
        }
        static isInstance(e) {
            return L.hasMarker(e, Ua)
        }
        static wrap({
            value: t,
            cause: n,
            context: r
        }) {
            return e.isInstance(n) && n.value === t && n.context?.field === r?.field && n.context?.entityName === r?.entityName && n.context?.entityId === r?.entityId ? n : new e({
                value: t,
                cause: n,
                context: r
            })
        }
    },
    Ka = `AI_UnsupportedFunctionalityError`,
    qa = `vercel.ai.error.${Ka}`,
    Ja = Symbol.for(qa),
    Ya = class extends L {
        constructor({
            functionality: e,
            message: t = `'${e}' functionality not supported.`
        }) {
            super({
                name: Ka,
                message: t
            }), this[Ja] = !0, this.functionality = e
        }
        static isInstance(e) {
            return L.hasMarker(e, qa)
        }
    };
new TextDecoder;
var {
    btoa: Xa,
    atob: Za
} = globalThis;

function R(e) {
    if (e == null) return {};
    let t = {};
    if (e instanceof Headers) e.forEach((e, n) => {
        t[n.toLowerCase()] = e
    });
    else {
        Array.isArray(e) || (e = Object.entries(e));
        for (let [n, r] of e) r != null && (t[n.toLowerCase()] = r)
    }
    return t
}
var z = ({
        prefix: e,
        size: t = 16,
        alphabet: n = `0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz`,
        separator: r = `-`
    } = {}) => {
        let i = () => {
            let e = n.length,
                r = Array(t);
            for (let i = 0; i < t; i++) r[i] = n[Math.random() * e | 0];
            return r.join(``)
        };
        if (e == null) return i;
        if (n.includes(r)) throw new La({
            argument: `separator`,
            message: `The separator "${r}" must not be part of the alphabet "${n}".`
        });
        return () => `${e}${r}${i()}`
    },
    Qa = z();

function $a(e) {
    return globalThis.Buffer?.isBuffer(e) ?? !1
}
var eo = /"(?:_|\\u005[Ff])(?:_|\\u005[Ff])(?:p|\\u0070)(?:r|\\u0072)(?:o|\\u006[Ff])(?:t|\\u0074)(?:o|\\u006[Ff])(?:_|\\u005[Ff])(?:_|\\u005[Ff])"\s*:/,
    to = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;

function no(e) {
    let t = JSON.parse(e);
    return typeof t != `object` || !t || eo.test(e) === !1 && to.test(e) === !1 ? t : ro(t)
}

function ro(e) {
    let t = [e];
    for (; t.length;) {
        let e = t;
        t = [];
        for (let n of e) {
            if (Object.prototype.hasOwnProperty.call(n, `__proto__`) || Object.prototype.hasOwnProperty.call(n, `constructor`) && n.constructor !== null && typeof n.constructor == `object` && Object.prototype.hasOwnProperty.call(n.constructor, `prototype`)) throw SyntaxError(`Object contains forbidden prototype property`);
            for (let e in n) {
                let r = n[e];
                r && typeof r == `object` && t.push(r)
            }
        }
    }
    return e
}

function io(e) {
    let {
        stackTraceLimit: t
    } = Error;
    try {
        Error.stackTraceLimit = 0
    } catch {
        return no(e)
    }
    try {
        return no(e)
    } finally {
        Error.stackTraceLimit = t
    }
}

function ao(e) {
    if (e.type === `object` || Array.isArray(e.type) && e.type.includes(`object`)) {
        let {
            additionalProperties: t
        } = e;
        e.additionalProperties = t != null && typeof t != `boolean` && B(t);
        let {
            properties: n
        } = e;
        if (n != null)
            for (let e of Object.keys(n)) n[e] = B(n[e])
    }
    e.items != null && (e.items = Array.isArray(e.items) ? e.items.map(B) : B(e.items)), e.anyOf != null && (e.anyOf = e.anyOf.map(B)), e.allOf != null && (e.allOf = e.allOf.map(B)), e.oneOf != null && (e.oneOf = e.oneOf.map(B));
    let {
        definitions: t
    } = e;
    if (t != null)
        for (let e of Object.keys(t)) t[e] = B(t[e]);
    return e
}

function B(e) {
    return typeof e == `boolean` ? e : ao(e)
}
var oo = Symbol(`Let zodToJsonSchema decide on which parser to use`),
    so = {
        name: void 0,
        $refStrategy: `root`,
        basePath: [`#`],
        effectStrategy: `input`,
        pipeStrategy: `all`,
        dateStrategy: `format:date-time`,
        mapStrategy: `entries`,
        removeAdditionalStrategy: `passthrough`,
        allowedAdditionalProperties: !0,
        rejectedAdditionalProperties: !1,
        definitionPath: `definitions`,
        strictUnions: !1,
        definitions: {},
        errorMessages: !1,
        patternStrategy: `escape`,
        applyRegexFlags: !1,
        emailStrategy: `format:email`,
        base64Strategy: `contentEncoding:base64`,
        nameStrategy: `ref`
    },
    co = e => typeof e == `string` ? {
        ...so,
        name: e
    } : {
        ...so,
        ...e
    };

function V() {
    return {}
}

function lo(e, t) {
    let n = {
        type: `array`
    };
    return e.type?._def && e.type?._def?.typeName !== `ZodAny` && (n.items = G(e.type._def, {
        ...t,
        currentPath: [...t.currentPath, `items`]
    })), e.minLength && (n.minItems = e.minLength.value), e.maxLength && (n.maxItems = e.maxLength.value), e.exactLength && (n.minItems = e.exactLength.value, n.maxItems = e.exactLength.value), n
}

function uo(e) {
    let t = {
        type: `integer`,
        format: `int64`
    };
    if (!e.checks) return t;
    for (let n of e.checks) switch (n.kind) {
        case `min`:
            n.inclusive ? t.minimum = n.value : t.exclusiveMinimum = n.value;
            break;
        case `max`:
            n.inclusive ? t.maximum = n.value : t.exclusiveMaximum = n.value;
            break;
        case `multipleOf`:
            t.multipleOf = n.value
    }
    return t
}

function fo() {
    return {
        type: `boolean`
    }
}

function po(e, t) {
    return G(e.type._def, t)
}
var mo = (e, t) => G(e.innerType._def, t);

function ho(e, t, n) {
    let r = n ?? t.dateStrategy;
    if (Array.isArray(r)) return {
        anyOf: r.map(n => ho(e, t, n))
    };
    switch (r) {
        case `string`:
        case `format:date-time`:
            return {
                type: `string`, format: `date-time`
            };
        case `format:date`:
            return {
                type: `string`, format: `date`
            };
        case `integer`:
            return go(e)
    }
}
var go = e => {
    let t = {
        type: `integer`,
        format: `unix-time`
    };
    for (let n of e.checks) switch (n.kind) {
        case `min`:
            t.minimum = n.value;
            break;
        case `max`:
            t.maximum = n.value
    }
    return t
};

function _o(e, t) {
    return {
        ...G(e.innerType._def, t),
        default: e.defaultValue()
    }
}

function vo(e, t) {
    return t.effectStrategy === `input` ? G(e.schema._def, t) : V()
}

function yo(e) {
    return {
        type: `string`,
        enum: Array.from(e.values)
    }
}
var bo = e => `type` in e && e.type === `string` ? !1 : `allOf` in e;

function xo(e, t) {
    let n = [G(e.left._def, {
            ...t,
            currentPath: [...t.currentPath, `allOf`, `0`]
        }), G(e.right._def, {
            ...t,
            currentPath: [...t.currentPath, `allOf`, `1`]
        })].filter(e => !!e),
        r = [];
    return n.forEach(e => {
        if (bo(e)) r.push(...e.allOf);
        else {
            let t = e;
            if (`additionalProperties` in e && e.additionalProperties === !1) {
                let {
                    additionalProperties: n,
                    ...r
                } = e;
                t = r
            }
            r.push(t)
        }
    }), r.length ? {
        allOf: r
    } : void 0
}

function So(e) {
    let t = typeof e.value;
    return t !== `bigint` && t !== `number` && t !== `boolean` && t !== `string` ? {
        type: Array.isArray(e.value) ? `array` : `object`
    } : {
        type: t === `bigint` ? `integer` : t,
        const: e.value
    }
}
var Co = void 0,
    H = {
        cuid: /^[cC][^\s-]{8,}$/,
        cuid2: /^[0-9a-z]+$/,
        ulid: /^[0-9A-HJKMNP-TV-Z]{26}$/,
        email: /^(?!\.)(?!.*\.\.)([a-zA-Z0-9_'+\-.]*)[a-zA-Z0-9_+-]@([a-zA-Z0-9][a-zA-Z0-9-]*\.)+[a-zA-Z]{2,}$/,
        emoji: () => (Co === void 0 && (Co = RegExp(`^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`, `u`)), Co),
        uuid: /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/,
        ipv4: /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
        ipv4Cidr: /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,
        ipv6: /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
        ipv6Cidr: /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
        base64: /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
        base64url: /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,
        nanoid: /^[a-zA-Z0-9_-]{21}$/,
        jwt: /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/
    };

function wo(e, t) {
    let n = {
        type: `string`
    };
    if (e.checks)
        for (let r of e.checks) switch (r.kind) {
            case `min`:
                n.minLength = typeof n.minLength == `number` ? Math.max(n.minLength, r.value) : r.value;
                break;
            case `max`:
                n.maxLength = typeof n.maxLength == `number` ? Math.min(n.maxLength, r.value) : r.value;
                break;
            case `email`:
                switch (t.emailStrategy) {
                    case `format:email`:
                        U(n, `email`, r.message, t);
                        break;
                    case `format:idn-email`:
                        U(n, `idn-email`, r.message, t);
                        break;
                    case `pattern:zod`:
                        W(n, H.email, r.message, t)
                }
                break;
            case `url`:
                U(n, `uri`, r.message, t);
                break;
            case `uuid`:
                U(n, `uuid`, r.message, t);
                break;
            case `regex`:
                W(n, r.regex, r.message, t);
                break;
            case `cuid`:
                W(n, H.cuid, r.message, t);
                break;
            case `cuid2`:
                W(n, H.cuid2, r.message, t);
                break;
            case `startsWith`:
                W(n, RegExp(`^${To(r.value,t)}`), r.message, t);
                break;
            case `endsWith`:
                W(n, RegExp(`${To(r.value,t)}$`), r.message, t);
                break;
            case `datetime`:
                U(n, `date-time`, r.message, t);
                break;
            case `date`:
                U(n, `date`, r.message, t);
                break;
            case `time`:
                U(n, `time`, r.message, t);
                break;
            case `duration`:
                U(n, `duration`, r.message, t);
                break;
            case `length`:
                n.minLength = typeof n.minLength == `number` ? Math.max(n.minLength, r.value) : r.value, n.maxLength = typeof n.maxLength == `number` ? Math.min(n.maxLength, r.value) : r.value;
                break;
            case `includes`:
                W(n, RegExp(To(r.value, t)), r.message, t);
                break;
            case `ip`:
                r.version !== `v6` && U(n, `ipv4`, r.message, t), r.version !== `v4` && U(n, `ipv6`, r.message, t);
                break;
            case `base64url`:
                W(n, H.base64url, r.message, t);
                break;
            case `jwt`:
                W(n, H.jwt, r.message, t);
                break;
            case `cidr`:
                r.version !== `v6` && W(n, H.ipv4Cidr, r.message, t), r.version !== `v4` && W(n, H.ipv6Cidr, r.message, t);
                break;
            case `emoji`:
                W(n, H.emoji(), r.message, t);
                break;
            case `ulid`:
                W(n, H.ulid, r.message, t);
                break;
            case `base64`:
                switch (t.base64Strategy) {
                    case `format:binary`:
                        U(n, `binary`, r.message, t);
                        break;
                    case `contentEncoding:base64`:
                        n.contentEncoding = `base64`;
                        break;
                    case `pattern:zod`:
                        W(n, H.base64, r.message, t)
                }
                break;
            case `nanoid`:
                W(n, H.nanoid, r.message, t)
        }
    return n
}

function To(e, t) {
    return t.patternStrategy === `escape` ? Do(e) : e
}
var Eo = new Set(`ABCDEFGHIJKLMNOPQRSTUVXYZabcdefghijklmnopqrstuvxyz0123456789`);

function Do(e) {
    let t = ``;
    for (let n = 0; n < e.length; n++) Eo.has(e[n]) || (t += `\\`), t += e[n];
    return t
}

function U(e, t, n, r) {
    e.format || e.anyOf?.some(e => e.format) ? (e.anyOf ||= [], e.format && (e.anyOf.push({
        format: e.format
    }), delete e.format), e.anyOf.push({
        format: t,
        ...n && r.errorMessages && {
            errorMessage: {
                format: n
            }
        }
    })) : e.format = t
}

function W(e, t, n, r) {
    e.pattern || e.allOf?.some(e => e.pattern) ? (e.allOf ||= [], e.pattern && (e.allOf.push({
        pattern: e.pattern
    }), delete e.pattern), e.allOf.push({
        pattern: Oo(t, r),
        ...n && r.errorMessages && {
            errorMessage: {
                pattern: n
            }
        }
    })) : e.pattern = Oo(t, r)
}

function Oo(e, t) {
    if (!t.applyRegexFlags || !e.flags) return e.source;
    let n = {
            i: e.flags.includes(`i`),
            m: e.flags.includes(`m`),
            s: e.flags.includes(`s`)
        },
        r = n.i ? e.source.toLowerCase() : e.source,
        i = ``,
        a = !1,
        o = !1,
        s = !1;
    for (let e = 0; e < r.length; e++) {
        if (a) {
            i += r[e], a = !1;
            continue
        }
        if (n.i) {
            if (o) {
                if (r[e].match(/[a-z]/)) {
                    s ? (i += r[e], i += `${r[e-2]}-${r[e]}`.toUpperCase(), s = !1) : r[e + 1] === `-` && r[e + 2]?.match(/[a-z]/) ? (i += r[e], s = !0) : i += `${r[e]}${r[e].toUpperCase()}`;
                    continue
                }
            } else if (r[e].match(/[a-z]/)) {
                i += `[${r[e]}${r[e].toUpperCase()}]`;
                continue
            }
        }
        if (n.m) {
            if (r[e] === `^`) {
                i += `(^|(?<=[\r
]))`;
                continue
            }
            if (r[e] === `$`) {
                i += `($|(?=[\r
]))`;
                continue
            }
        }
        if (n.s && r[e] === `.`) {
            i += o ? `${r[e]}\r\n` : `[${r[e]}\r\n]`;
            continue
        }
        i += r[e], r[e] === `\\` ? a = !0 : o && r[e] === `]` ? o = !1 : !o && r[e] === `[` && (o = !0)
    }
    try {
        new RegExp(i)
    } catch {
        return console.warn(`Could not convert regex pattern at ${t.currentPath.join(`/`)} to a flag-independent form! Falling back to the flag-ignorant source`), e.source
    }
    return i
}

function ko(e, t) {
    let n = {
        type: `object`,
        additionalProperties: G(e.valueType._def, {
            ...t,
            currentPath: [...t.currentPath, `additionalProperties`]
        }) ?? t.allowedAdditionalProperties
    };
    if (e.keyType?._def.typeName === `ZodString` && e.keyType._def.checks?.length) {
        let {
            type: r,
            ...i
        } = wo(e.keyType._def, t);
        return {
            ...n,
            propertyNames: i
        }
    }
    if (e.keyType?._def.typeName === `ZodEnum`) return {
        ...n,
        propertyNames: {
            enum: e.keyType._def.values
        }
    };
    if (e.keyType?._def.typeName === `ZodBranded` && e.keyType._def.type._def.typeName === `ZodString` && e.keyType._def.type._def.checks?.length) {
        let {
            type: r,
            ...i
        } = po(e.keyType._def, t);
        return {
            ...n,
            propertyNames: i
        }
    }
    return n
}

function Ao(e, t) {
    return t.mapStrategy === `record` ? ko(e, t) : {
        type: `array`,
        maxItems: 125,
        items: {
            type: `array`,
            items: [G(e.keyType._def, {
                ...t,
                currentPath: [...t.currentPath, `items`, `items`, `0`]
            }) || V(), G(e.valueType._def, {
                ...t,
                currentPath: [...t.currentPath, `items`, `items`, `1`]
            }) || V()],
            minItems: 2,
            maxItems: 2
        }
    }
}

function jo(e) {
    let t = e.values,
        n = Object.keys(e.values).filter(e => typeof t[t[e]] != `number`).map(e => t[e]),
        r = Array.from(new Set(n.map(e => typeof e)));
    return {
        type: r.length === 1 ? r[0] === `string` ? `string` : `number` : [`string`, `number`],
        enum: n
    }
}

function Mo() {
    return {
        not: V()
    }
}

function No() {
    return {
        type: `null`
    }
}
var Po = {
    ZodString: `string`,
    ZodNumber: `number`,
    ZodBigInt: `integer`,
    ZodBoolean: `boolean`,
    ZodNull: `null`
};

function Fo(e, t) {
    let n = e.options instanceof Map ? Array.from(e.options.values()) : e.options;
    if (n.every(e => e._def.typeName in Po && (!e._def.checks || !e._def.checks.length))) {
        let e = n.reduce((e, t) => {
            let n = Po[t._def.typeName];
            return n && !e.includes(n) ? [...e, n] : e
        }, []);
        return {
            type: e.length > 1 ? e : e[0]
        }
    }
    if (n.every(e => e._def.typeName === `ZodLiteral` && !e.description)) {
        let e = n.reduce((e, t) => {
            let n = typeof t._def.value;
            switch (n) {
                case `string`:
                case `number`:
                case `boolean`:
                    return [...e, n];
                case `bigint`:
                    return [...e, `integer`];
                case `object`:
                    if (t._def.value === null) return [...e, `null`];
                default:
                    return e
            }
        }, []);
        if (e.length === n.length) {
            let t = e.filter((e, t, n) => n.indexOf(e) === t);
            return {
                type: t.length > 1 ? t : t[0],
                enum: n.reduce((e, t) => e.includes(t._def.value) ? e : [...e, t._def.value], [])
            }
        }
    } else if (n.every(e => e._def.typeName === `ZodEnum`)) return {
        type: `string`,
        enum: n.reduce((e, t) => [...e, ...t._def.values.filter(t => !e.includes(t))], [])
    };
    return Io(e, t)
}
var Io = (e, t) => {
    let n = (e.options instanceof Map ? Array.from(e.options.values()) : e.options).map((e, n) => G(e._def, {
        ...t,
        currentPath: [...t.currentPath, `anyOf`, `${n}`]
    })).filter(e => !!e && (!t.strictUnions || typeof e == `object` && Object.keys(e).length > 0));
    return n.length ? {
        anyOf: n
    } : void 0
};

function Lo(e, t) {
    if ([`ZodString`, `ZodNumber`, `ZodBigInt`, `ZodBoolean`, `ZodNull`].includes(e.innerType._def.typeName) && (!e.innerType._def.checks || !e.innerType._def.checks.length)) return {
        type: [Po[e.innerType._def.typeName], `null`]
    };
    let n = G(e.innerType._def, {
        ...t,
        currentPath: [...t.currentPath, `anyOf`, `0`]
    });
    return n && {
        anyOf: [n, {
            type: `null`
        }]
    }
}

function Ro(e) {
    let t = {
        type: `number`
    };
    if (!e.checks) return t;
    for (let n of e.checks) switch (n.kind) {
        case `int`:
            t.type = `integer`;
            break;
        case `min`:
            n.inclusive ? t.minimum = n.value : t.exclusiveMinimum = n.value;
            break;
        case `max`:
            n.inclusive ? t.maximum = n.value : t.exclusiveMaximum = n.value;
            break;
        case `multipleOf`:
            t.multipleOf = n.value
    }
    return t
}

function zo(e, t) {
    let n = {
            type: `object`,
            properties: {}
        },
        r = [],
        i = e.shape();
    for (let e in i) {
        let a = i[e];
        if (a === void 0 || a._def === void 0) continue;
        let o = Vo(a),
            s = G(a._def, {
                ...t,
                currentPath: [...t.currentPath, `properties`, e],
                propertyPath: [...t.currentPath, `properties`, e]
            });
        s !== void 0 && (n.properties[e] = s, o || r.push(e))
    }
    r.length && (n.required = r);
    let a = Bo(e, t);
    return a !== void 0 && (n.additionalProperties = a), n
}

function Bo(e, t) {
    if (e.catchall._def.typeName !== `ZodNever`) return G(e.catchall._def, {
        ...t,
        currentPath: [...t.currentPath, `additionalProperties`]
    });
    switch (e.unknownKeys) {
        case `passthrough`:
            return t.allowedAdditionalProperties;
        case `strict`:
            return t.rejectedAdditionalProperties;
        case `strip`:
            return t.removeAdditionalStrategy === `strict` ? t.allowedAdditionalProperties : t.rejectedAdditionalProperties
    }
}

function Vo(e) {
    try {
        return e.isOptional()
    } catch {
        return !0
    }
}
var Ho = (e, t) => {
        if (t.currentPath.toString() === t.propertyPath?.toString()) return G(e.innerType._def, t);
        let n = G(e.innerType._def, {
            ...t,
            currentPath: [...t.currentPath, `anyOf`, `1`]
        });
        return n ? {
            anyOf: [{
                not: V()
            }, n]
        } : V()
    },
    Uo = (e, t) => {
        if (t.pipeStrategy === `input`) return G(e.in._def, t);
        if (t.pipeStrategy === `output`) return G(e.out._def, t);
        let n = G(e.in._def, {
            ...t,
            currentPath: [...t.currentPath, `allOf`, `0`]
        });
        return {
            allOf: [n, G(e.out._def, {
                ...t,
                currentPath: [...t.currentPath, `allOf`, n ? `1` : `0`]
            })].filter(e => e !== void 0)
        }
    };

function Wo(e, t) {
    return G(e.type._def, t)
}

function Go(e, t) {
    let n = {
        type: `array`,
        uniqueItems: !0,
        items: G(e.valueType._def, {
            ...t,
            currentPath: [...t.currentPath, `items`]
        })
    };
    return e.minSize && (n.minItems = e.minSize.value), e.maxSize && (n.maxItems = e.maxSize.value), n
}

function Ko(e, t) {
    return e.rest ? {
        type: `array`,
        minItems: e.items.length,
        items: e.items.map((e, n) => G(e._def, {
            ...t,
            currentPath: [...t.currentPath, `items`, `${n}`]
        })).reduce((e, t) => t === void 0 ? e : [...e, t], []),
        additionalItems: G(e.rest._def, {
            ...t,
            currentPath: [...t.currentPath, `additionalItems`]
        })
    } : {
        type: `array`,
        minItems: e.items.length,
        maxItems: e.items.length,
        items: e.items.map((e, n) => G(e._def, {
            ...t,
            currentPath: [...t.currentPath, `items`, `${n}`]
        })).reduce((e, t) => t === void 0 ? e : [...e, t], [])
    }
}

function qo() {
    return {
        not: V()
    }
}

function Jo() {
    return V()
}
var Yo = (e, t) => G(e.innerType._def, t),
    Xo = (e, t, n) => {
        switch (t) {
            case `ZodString`:
                return wo(e, n);
            case `ZodNumber`:
                return Ro(e);
            case `ZodObject`:
                return zo(e, n);
            case `ZodBigInt`:
                return uo(e);
            case `ZodBoolean`:
                return fo();
            case `ZodDate`:
                return ho(e, n);
            case `ZodUndefined`:
                return qo();
            case `ZodNull`:
                return No();
            case `ZodArray`:
                return lo(e, n);
            case `ZodUnion`:
            case `ZodDiscriminatedUnion`:
                return Fo(e, n);
            case `ZodIntersection`:
                return xo(e, n);
            case `ZodTuple`:
                return Ko(e, n);
            case `ZodRecord`:
                return ko(e, n);
            case `ZodLiteral`:
                return So(e);
            case `ZodEnum`:
                return yo(e);
            case `ZodNativeEnum`:
                return jo(e);
            case `ZodNullable`:
                return Lo(e, n);
            case `ZodOptional`:
                return Ho(e, n);
            case `ZodMap`:
                return Ao(e, n);
            case `ZodSet`:
                return Go(e, n);
            case `ZodLazy`:
                return () => e.getter()._def;
            case `ZodPromise`:
                return Wo(e, n);
            case `ZodNaN`:
            case `ZodNever`:
                return Mo();
            case `ZodEffects`:
                return vo(e, n);
            case `ZodAny`:
                return V();
            case `ZodUnknown`:
                return Jo();
            case `ZodDefault`:
                return _o(e, n);
            case `ZodBranded`:
                return po(e, n);
            case `ZodReadonly`:
                return Yo(e, n);
            case `ZodCatch`:
                return mo(e, n);
            case `ZodPipeline`:
                return Uo(e, n);
            case `ZodFunction`:
            case `ZodVoid`:
            case `ZodSymbol`:
                return;
            default:
                return (e => void 0)(t)
        }
    },
    Zo = (e, t) => {
        let n = 0;
        for (; n < e.length && n < t.length && e[n] === t[n]; n++);
        return [(e.length - n).toString(), ...t.slice(n)].join(`/`)
    };

function G(e, t, n = !1) {
    let r = t.seen.get(e);
    if (t.override) {
        let i = t.override?.(e, t, r, n);
        if (i !== oo) return i
    }
    if (r && !n) {
        let e = Qo(r, t);
        if (e !== void 0) return e
    }
    let i = {
        def: e,
        path: t.currentPath,
        jsonSchema: void 0
    };
    t.seen.set(e, i);
    let a = Xo(e, e.typeName, t),
        o = typeof a == `function` ? G(a(), t) : a;
    if (o && $o(e, t, o), t.postProcess) {
        let n = t.postProcess(o, e, t);
        return i.jsonSchema = o, n
    }
    return i.jsonSchema = o, o
}
var Qo = (e, t) => {
        switch (t.$refStrategy) {
            case `root`:
                return {
                    $ref: e.path.join(`/`)
                };
            case `relative`:
                return {
                    $ref: Zo(t.currentPath, e.path)
                };
            case `none`:
            case `seen`:
                return e.path.length < t.currentPath.length && e.path.every((e, n) => t.currentPath[n] === e) ? (console.warn(`Recursive reference detected at ${t.currentPath.join(`/`)}! Defaulting to any`), V()) : t.$refStrategy === `seen` ? V() : void 0
        }
    },
    $o = (e, t, n) => (e.description && (n.description = e.description), n),
    es = e => {
        let t = co(e),
            n = t.name === void 0 ? t.basePath : [...t.basePath, t.definitionPath, t.name];
        return {
            ...t,
            currentPath: n,
            propertyPath: void 0,
            seen: new Map(Object.entries(t.definitions).map(([e, n]) => [n._def, {
                def: n._def,
                path: [...t.basePath, t.definitionPath, e],
                jsonSchema: void 0
            }]))
        }
    },
    ts = (e, t) => {
        let n = es(t),
            r = typeof t == `object` && t.definitions ? Object.entries(t.definitions).reduce((e, [t, r]) => ({
                ...e,
                [t]: G(r._def, {
                    ...n,
                    currentPath: [...n.basePath, n.definitionPath, t]
                }, !0) ?? V()
            }), {}) : void 0,
            i = typeof t == `string` ? t : t?.nameStrategy === `title` ? void 0 : t?.name,
            a = G(e._def, i === void 0 ? n : {
                ...n,
                currentPath: [...n.basePath, n.definitionPath, i]
            }, !1) ?? V(),
            o = typeof t == `object` && t.name !== void 0 && t.nameStrategy === `title` ? t.name : void 0;
        o !== void 0 && (a.title = o);
        let s = i === void 0 ? r ? {
            ...a,
            [n.definitionPath]: r
        } : a : {
            $ref: [...n.$refStrategy === `relative` ? [] : n.basePath, n.definitionPath, i].join(`/`),
            [n.definitionPath]: {
                ...r,
                [i]: a
            }
        };
        return s.$schema = `http://json-schema.org/draft-07/schema#`, s
    },
    ns = Symbol.for(`vercel.ai.schema`);

function rs(e) {
    let t;
    return () => (t ??= e(), t)
}

function is(e, {
    validate: t
} = {}) {
    return {
        [ns]: !0,
        _type: void 0,
        get jsonSchema() {
            return typeof e == `function` && (e = e()), e
        },
        validate: t
    }
}

function as(e) {
    return typeof e == `object` && !!e && ns in e && e[ns] === !0 && `jsonSchema` in e && `validate` in e
}

function os(e) {
    return e == null ? is({
        type: `object`,
        properties: {},
        additionalProperties: !1
    }) : as(e) ? e : `~standard` in e ? e[`~standard`].vendor === `zod` ? fs(e) : ss(e) : e()
}

function ss(e) {
    return is(() => {
        if (!cs(e)) throw Error(`Standard schema vendor '${e[`~standard`].vendor}' does not support JSON Schema conversion.`);
        return ao(e[`~standard`].jsonSchema.input({
            target: `draft-07`
        }))
    }, {
        validate: async t => {
            let n = await e[`~standard`].validate(t);
            return `value` in n ? {
                success: !0,
                value: n.value
            } : {
                success: !1,
                error: new Ga({
                    value: t,
                    cause: n.issues
                })
            }
        }
    })
}

function cs(e) {
    return e[`~standard`].jsonSchema != null
}

function ls(e, t) {
    let n = t?.useReferences ?? !1;
    return is(() => ts(e, {
        $refStrategy: n ? `root` : `none`
    }), {
        validate: async t => {
            let n = await e.safeParseAsync(t);
            return n.success ? {
                success: !0,
                value: n.data
            } : {
                success: !1,
                error: n.error
            }
        }
    })
}

function us(e, t) {
    let n = t?.useReferences ?? !1;
    return is(() => ao(jr(e, {
        target: `draft-7`,
        io: `input`,
        reused: n ? `ref` : `inline`
    })), {
        validate: async t => {
            let n = await Gr(e, t);
            return n.success ? {
                success: !0,
                value: n.data
            } : {
                success: !1,
                error: n.error
            }
        }
    })
}

function ds(e) {
    return `_zod` in e
}

function fs(e, t) {
    return ds(e) ? us(e, t) : ls(e, t)
}
async function ps({
    value: e,
    schema: t,
    context: n
}) {
    let r = await ms({
        value: e,
        schema: t,
        context: n
    });
    if (!r.success) throw Ga.wrap({
        value: e,
        cause: r.error,
        context: n
    });
    return r.value
}
async function ms({
    value: e,
    schema: t,
    context: n
}) {
    let r = os(t);
    try {
        if (r.validate == null) return {
            success: !0,
            value: e,
            rawValue: e
        };
        let t = await r.validate(e);
        return t.success ? {
            success: !0,
            value: t.value,
            rawValue: e
        } : {
            success: !1,
            error: Ga.wrap({
                value: e,
                cause: t.error,
                context: n
            }),
            rawValue: e
        }
    } catch (t) {
        return {
            success: !1,
            error: Ga.wrap({
                value: e,
                cause: t,
                context: n
            }),
            rawValue: e
        }
    }
}
async function hs({
    text: e,
    schema: t
}) {
    try {
        let n = io(e);
        return t == null ? {
            success: !0,
            value: n,
            rawValue: n
        } : await ms({
            value: n,
            schema: t
        })
    } catch (t) {
        return {
            success: !1,
            error: Va.isInstance(t) ? t : new Va({
                text: e,
                cause: t
            }),
            rawValue: void 0
        }
    }
}

function gs({
    stream: e,
    schema: t
}) {
    return e.pipeThrough(new TextDecoderStream).pipeThrough(new Sa).pipeThrough(new TransformStream({
        async transform({
            data: e
        }, n) {
            e !== `[DONE]` && n.enqueue(await hs({
                text: e,
                schema: t
            }))
        }
    }))
}
async function K(e) {
    return typeof e == `function` && (e = e()), e
}
new TextDecoder;
var _s = `AI_InvalidArgumentError`,
    vs = `vercel.ai.error.${_s}`,
    ys = Symbol.for(vs),
    bs = class extends L {
        constructor({
            parameter: e,
            value: t,
            message: n
        }) {
            super({
                name: _s,
                message: `Invalid argument for parameter ${e}: ${n}`
            }), this[ys] = !0, this.parameter = e, this.value = t
        }
        static isInstance(e) {
            return L.hasMarker(e, vs)
        }
    },
    xs = `AI_UIMessageStreamError`,
    Ss = `vercel.ai.error.${xs}`,
    Cs = Symbol.for(Ss),
    q = class extends L {
        constructor({
            chunkType: e,
            chunkId: t,
            message: n
        }) {
            super({
                name: xs,
                message: n
            }), this[Cs] = !0, this.chunkType = e, this.chunkId = t
        }
        static isInstance(e) {
            return L.hasMarker(e, Ss)
        }
    };

function ws(e, t) {
    if (e === void 0 && t === void 0) return;
    if (e === void 0) return t;
    if (t === void 0) return e;
    let n = {
        ...e
    };
    for (let r in t)
        if (r !== `__proto__` && r !== `constructor` && r !== `prototype` && Object.prototype.hasOwnProperty.call(t, r)) {
            let i = t[r];
            if (i === void 0) continue;
            let a = r in e ? e[r] : void 0,
                o = typeof i == `object` && !!i && !Array.isArray(i) && !(i instanceof Date) && !(i instanceof RegExp),
                s = typeof a == `object` && !!a && !Array.isArray(a) && !(a instanceof Date) && !(a instanceof RegExp);
            n[r] = o && s ? ws(a, i) : i
        } return n
}
var J = {
        array: Di,
        boolean: yi,
        custom: da,
        discriminatedUnion: Pi,
        enum: Bi,
        instanceof: ma,
        lazy: ca,
        literal: Hi,
        looseObject: Ai,
        never: Ti,
        null: xi,
        number: hi,
        object: ki,
        record: Ri,
        string: Jr,
        union: Mi,
        unknown: Ci
    },
    Y = J.lazy(() => J.union([J.null(), J.string(), J.number(), J.boolean(), J.record(J.string(), Y.optional()), J.array(Y)])),
    X = J.record(J.string(), J.record(J.string(), Y.optional())),
    Ts = J.union([J.string(), J.instanceof(Uint8Array), J.instanceof(ArrayBuffer), J.custom($a, {
        message: `Must be a Buffer`
    })]),
    Es = J.record(J.string(), J.string()),
    Ds = J.object({
        type: J.literal(`text`),
        text: J.string(),
        providerOptions: X.optional()
    }),
    Os = J.object({
        type: J.literal(`image`),
        image: J.union([Ts, J.instanceof(URL), Es]),
        mediaType: J.string().optional(),
        providerOptions: X.optional()
    }),
    ks = J.discriminatedUnion(`type`, [J.object({
        type: J.literal(`data`),
        data: Ts
    }), J.object({
        type: J.literal(`url`),
        url: J.instanceof(URL)
    }), J.object({
        type: J.literal(`reference`),
        reference: Es
    }), J.object({
        type: J.literal(`text`),
        text: J.string()
    })]),
    As = J.discriminatedUnion(`type`, [J.object({
        type: J.literal(`data`),
        data: Ts
    }), J.object({
        type: J.literal(`url`),
        url: J.instanceof(URL)
    })]),
    js = J.object({
        type: J.literal(`file`),
        data: J.union([ks, Ts, J.instanceof(URL), Es]),
        filename: J.string().optional(),
        mediaType: J.string(),
        providerOptions: X.optional()
    }),
    Ms = J.object({
        type: J.literal(`reasoning`),
        text: J.string(),
        providerOptions: X.optional()
    }),
    Ns = J.object({
        type: J.literal(`custom`),
        kind: J.string().transform(e => e),
        providerOptions: X.optional()
    }),
    Ps = J.object({
        type: J.literal(`reasoning-file`),
        data: J.union([As, Ts, J.instanceof(URL)]),
        mediaType: J.string(),
        providerOptions: X.optional()
    }),
    Fs = J.object({
        type: J.literal(`tool-call`),
        toolCallId: J.string(),
        toolName: J.string(),
        input: J.unknown(),
        providerOptions: X.optional(),
        providerExecuted: J.boolean().optional()
    }),
    Is = J.discriminatedUnion(`type`, [J.object({
        type: J.literal(`text`),
        value: J.string(),
        providerOptions: X.optional()
    }), J.object({
        type: J.literal(`json`),
        value: Y,
        providerOptions: X.optional()
    }), J.object({
        type: J.literal(`execution-denied`),
        reason: J.string().optional(),
        providerOptions: X.optional()
    }), J.object({
        type: J.literal(`error-text`),
        value: J.string(),
        providerOptions: X.optional()
    }), J.object({
        type: J.literal(`error-json`),
        value: Y,
        providerOptions: X.optional()
    }), J.object({
        type: J.literal(`content`),
        value: J.array(J.union([J.object({
            type: J.literal(`text`),
            text: J.string(),
            providerOptions: X.optional()
        }), J.object({
            type: J.literal(`file`),
            data: ks,
            mediaType: J.string(),
            filename: J.string().optional(),
            providerOptions: X.optional()
        }), J.object({
            type: J.literal(`file-data`),
            data: J.string(),
            mediaType: J.string(),
            filename: J.string().optional(),
            providerOptions: X.optional()
        }), J.object({
            type: J.literal(`file-url`),
            url: J.string(),
            mediaType: J.string().optional(),
            providerOptions: X.optional()
        }), J.object({
            type: J.literal(`file-id`),
            fileId: J.union([J.string(), J.record(J.string(), J.string())]),
            providerOptions: X.optional()
        }), J.object({
            type: J.literal(`file-reference`),
            providerReference: J.record(J.string(), J.string()),
            providerOptions: X.optional()
        }), J.object({
            type: J.literal(`image-data`),
            data: J.string(),
            mediaType: J.string(),
            providerOptions: X.optional()
        }), J.object({
            type: J.literal(`image-url`),
            url: J.string(),
            providerOptions: X.optional()
        }), J.object({
            type: J.literal(`image-file-id`),
            fileId: J.union([J.string(), J.record(J.string(), J.string())]),
            providerOptions: X.optional()
        }), J.object({
            type: J.literal(`image-file-reference`),
            providerReference: J.record(J.string(), J.string()),
            providerOptions: X.optional()
        }), J.object({
            type: J.literal(`custom`),
            providerOptions: X.optional()
        })]))
    })]),
    Ls = J.object({
        type: J.literal(`tool-result`),
        toolCallId: J.string(),
        toolName: J.string(),
        output: Is,
        providerOptions: X.optional()
    }),
    Rs = J.object({
        type: J.literal(`tool-approval-request`),
        approvalId: J.string(),
        toolCallId: J.string(),
        reason: J.string().optional(),
        isAutomatic: J.boolean().optional(),
        signature: J.string().optional(),
        inputSchemaInput: J.unknown().optional()
    }),
    zs = J.object({
        type: J.literal(`tool-approval-response`),
        approvalId: J.string(),
        approved: J.boolean(),
        reason: J.string().optional()
    }),
    Bs = J.object({
        role: J.literal(`system`),
        content: J.string(),
        providerOptions: X.optional()
    }),
    Vs = J.object({
        role: J.literal(`user`),
        content: J.union([J.string(), J.array(J.union([Ds, Os, js]))]),
        providerOptions: X.optional()
    }),
    Hs = J.object({
        role: J.literal(`assistant`),
        content: J.union([J.string(), J.array(J.union([Ds, Ns, js, Ms, Ps, Fs, Ls, Rs]))]),
        providerOptions: X.optional()
    }),
    Us = J.object({
        role: J.literal(`tool`),
        content: J.array(J.union([Ls, zs])),
        providerOptions: X.optional()
    });
J.union([Bs, Vs, Hs, Us]);

function Ws(e) {
    let t = [`ROOT`],
        n = -1,
        r = null,
        i = 0;

    function a(e) {
        return e >= `0` && e <= `9` || e >= `A` && e <= `F` || e >= `a` && e <= `f`
    }

    function o(e, i, a) {
        switch (e) {
            case `"`:
                n = i, t.pop(), t.push(a), t.push(`INSIDE_STRING`);
                break;
            case `f`:
            case `t`:
            case `n`:
                n = i, r = i, t.pop(), t.push(a), t.push(`INSIDE_LITERAL`);
                break;
            case `-`:
                t.pop(), t.push(a), t.push(`INSIDE_NUMBER`);
                break;
            case `0`:
            case `1`:
            case `2`:
            case `3`:
            case `4`:
            case `5`:
            case `6`:
            case `7`:
            case `8`:
            case `9`:
                n = i, t.pop(), t.push(a), t.push(`INSIDE_NUMBER`);
                break;
            case `{`:
                n = i, t.pop(), t.push(a), t.push(`INSIDE_OBJECT_START`);
                break;
            case `[`:
                n = i, t.pop(), t.push(a), t.push(`INSIDE_ARRAY_START`)
        }
    }

    function s(e, r) {
        switch (e) {
            case `,`:
                t.pop(), t.push(`INSIDE_OBJECT_AFTER_COMMA`);
                break;
            case `}`:
                n = r, t.pop()
        }
    }

    function c(e, r) {
        switch (e) {
            case `,`:
                t.pop(), t.push(`INSIDE_ARRAY_AFTER_COMMA`);
                break;
            case `]`:
                n = r, t.pop()
        }
    }
    for (let l = 0; l < e.length; l++) {
        let u = e[l];
        switch (t[t.length - 1]) {
            case `ROOT`:
                o(u, l, `FINISH`);
                break;
            case `INSIDE_OBJECT_START`:
                switch (u) {
                    case `"`:
                        t.pop(), t.push(`INSIDE_OBJECT_KEY`);
                        break;
                    case `}`:
                        n = l, t.pop()
                }
                break;
            case `INSIDE_OBJECT_AFTER_COMMA`:
                u === `"` && (t.pop(), t.push(`INSIDE_OBJECT_KEY`));
                break;
            case `INSIDE_OBJECT_KEY`:
                u === `"` && (t.pop(), t.push(`INSIDE_OBJECT_AFTER_KEY`));
                break;
            case `INSIDE_OBJECT_AFTER_KEY`:
                u === `:` && (t.pop(), t.push(`INSIDE_OBJECT_BEFORE_VALUE`));
                break;
            case `INSIDE_OBJECT_BEFORE_VALUE`:
                o(u, l, `INSIDE_OBJECT_AFTER_VALUE`);
                break;
            case `INSIDE_OBJECT_AFTER_VALUE`:
                s(u, l);
                break;
            case `INSIDE_STRING`:
                switch (u) {
                    case `"`:
                        t.pop(), n = l;
                        break;
                    case `\\`:
                        t.push(`INSIDE_STRING_ESCAPE`);
                        break;
                    default:
                        n = l
                }
                break;
            case `INSIDE_ARRAY_START`:
                switch (u) {
                    case `]`:
                        n = l, t.pop();
                        break;
                    default:
                        n = l, o(u, l, `INSIDE_ARRAY_AFTER_VALUE`)
                }
                break;
            case `INSIDE_ARRAY_AFTER_VALUE`:
                switch (u) {
                    case `,`:
                        t.pop(), t.push(`INSIDE_ARRAY_AFTER_COMMA`);
                        break;
                    case `]`:
                        n = l, t.pop();
                        break;
                    default:
                        n = l
                }
                break;
            case `INSIDE_ARRAY_AFTER_COMMA`:
                o(u, l, `INSIDE_ARRAY_AFTER_VALUE`);
                break;
            case `INSIDE_STRING_ESCAPE`:
                t.pop(), u === `u` ? (i = 0, t.push(`INSIDE_STRING_UNICODE_ESCAPE`)) : n = l;
                break;
            case `INSIDE_STRING_UNICODE_ESCAPE`:
                a(u) && (i++, i === 4 && (t.pop(), n = l));
                break;
            case `INSIDE_NUMBER`:
                switch (u) {
                    case `0`:
                    case `1`:
                    case `2`:
                    case `3`:
                    case `4`:
                    case `5`:
                    case `6`:
                    case `7`:
                    case `8`:
                    case `9`:
                        n = l;
                        break;
                    case `e`:
                    case `E`:
                    case `-`:
                    case `.`:
                        break;
                    case `,`:
                        t.pop(), t[t.length - 1] === `INSIDE_ARRAY_AFTER_VALUE` && c(u, l), t[t.length - 1] === `INSIDE_OBJECT_AFTER_VALUE` && s(u, l);
                        break;
                    case `}`:
                        t.pop(), t[t.length - 1] === `INSIDE_OBJECT_AFTER_VALUE` && s(u, l);
                        break;
                    case `]`:
                        t.pop(), t[t.length - 1] === `INSIDE_ARRAY_AFTER_VALUE` && c(u, l);
                        break;
                    default:
                        t.pop()
                }
                break;
            case `INSIDE_LITERAL`: {
                let i = e.substring(r, l + 1);
                !`false`.startsWith(i) && !`true`.startsWith(i) && !`null`.startsWith(i) ? (t.pop(), t[t.length - 1] === `INSIDE_OBJECT_AFTER_VALUE` ? s(u, l) : t[t.length - 1] === `INSIDE_ARRAY_AFTER_VALUE` && c(u, l)) : n = l;
                break
            }
        }
    }
    let l = e.slice(0, n + 1);
    for (let n = t.length - 1; n >= 0; n--) switch (t[n]) {
        case `INSIDE_STRING`:
            l += `"`;
            break;
        case `INSIDE_OBJECT_KEY`:
        case `INSIDE_OBJECT_AFTER_KEY`:
        case `INSIDE_OBJECT_AFTER_COMMA`:
        case `INSIDE_OBJECT_START`:
        case `INSIDE_OBJECT_BEFORE_VALUE`:
        case `INSIDE_OBJECT_AFTER_VALUE`:
            l += `}`;
            break;
        case `INSIDE_ARRAY_START`:
        case `INSIDE_ARRAY_AFTER_COMMA`:
        case `INSIDE_ARRAY_AFTER_VALUE`:
            l += `]`;
            break;
        case `INSIDE_LITERAL`: {
            let t = e.substring(r, e.length);
            `true`.startsWith(t) ? l += `true`.slice(t.length) : `false`.startsWith(t) ? l += `false`.slice(t.length) : `null`.startsWith(t) && (l += `null`.slice(t.length))
        }
    }
    return l
}
async function Gs(e) {
    if (e === void 0) return {
        value: void 0,
        state: `undefined-input`
    };
    let t = await hs({
        text: e
    });
    return t.success ? {
        value: t.value,
        state: `successful-parse`
    } : (t = await hs({
        text: Ws(e)
    }), t.success ? {
        value: t.value,
        state: `repaired-parse`
    } : {
        value: void 0,
        state: `failed-parse`
    })
}
z({
    prefix: `steer`,
    size: 24
}), new TextEncoder, new TextEncoder, z({
    prefix: `aitxt`,
    size: 24
}), z({
    prefix: `call`,
    size: 24
}), TransformStream;
var Ks = J.object({
        source: J.discriminatedUnion(`sourceType`, [J.object({
            type: J.literal(`source`),
            sourceType: J.literal(`url`),
            id: J.string(),
            url: J.string(),
            title: J.string().optional(),
            providerMetadata: X.optional()
        }), J.object({
            type: J.literal(`source`),
            sourceType: J.literal(`document`),
            id: J.string(),
            mediaType: J.string(),
            title: J.string(),
            filename: J.string().optional(),
            providerMetadata: X.optional()
        })]),
        startIndex: J.number().int().nonnegative().optional(),
        endIndex: J.number().int().nonnegative().optional(),
        citedText: J.string().optional()
    }),
    qs = J.record(J.string(), Y.optional()),
    Js = rs(() => fs(J.union([J.looseObject({
        type: J.literal(`text-start`),
        id: J.string(),
        providerMetadata: X.optional()
    }), J.looseObject({
        type: J.literal(`text-delta`),
        id: J.string(),
        delta: J.string(),
        providerMetadata: X.optional()
    }), J.looseObject({
        type: J.literal(`text-end`),
        id: J.string(),
        citations: J.array(Ks).optional(),
        providerMetadata: X.optional()
    }), J.looseObject({
        type: J.literal(`error`),
        errorText: J.string()
    }), J.looseObject({
        type: J.literal(`tool-input-start`),
        toolCallId: J.string(),
        toolName: J.string(),
        inputEncoding: J.enum([`json`, `text`]).optional(),
        providerExecuted: J.boolean().optional(),
        providerMetadata: X.optional(),
        toolMetadata: qs.optional(),
        dynamic: J.boolean().optional(),
        title: J.string().optional()
    }), J.looseObject({
        type: J.literal(`tool-input-delta`),
        toolCallId: J.string(),
        inputTextDelta: J.string()
    }), J.looseObject({
        type: J.literal(`tool-input-available`),
        toolCallId: J.string(),
        toolName: J.string(),
        input: J.unknown(),
        providerExecuted: J.boolean().optional(),
        providerMetadata: X.optional(),
        toolMetadata: qs.optional(),
        dynamic: J.boolean().optional(),
        title: J.string().optional()
    }), J.looseObject({
        type: J.literal(`tool-input-error`),
        toolCallId: J.string(),
        toolName: J.string(),
        input: J.unknown(),
        providerExecuted: J.boolean().optional(),
        providerMetadata: X.optional(),
        toolMetadata: qs.optional(),
        dynamic: J.boolean().optional(),
        errorText: J.string(),
        title: J.string().optional()
    }), J.looseObject({
        type: J.literal(`tool-approval-request`),
        approvalId: J.string(),
        toolCallId: J.string(),
        approvalDescriptor: J.unknown().optional(),
        inputSchemaInput: J.unknown().optional(),
        reason: J.string().optional(),
        isAutomatic: J.boolean().optional(),
        signature: J.string().optional()
    }), J.looseObject({
        type: J.literal(`tool-approval-response`),
        approvalId: J.string(),
        approved: J.boolean(),
        reason: J.string().optional(),
        providerExecuted: J.boolean().optional(),
        providerMetadata: X.optional()
    }), J.looseObject({
        type: J.literal(`tool-output-available`),
        toolCallId: J.string(),
        output: J.unknown(),
        providerExecuted: J.boolean().optional(),
        providerMetadata: X.optional(),
        toolMetadata: qs.optional(),
        dynamic: J.boolean().optional(),
        preliminary: J.boolean().optional()
    }), J.looseObject({
        type: J.literal(`tool-output-error`),
        toolCallId: J.string(),
        errorText: J.string(),
        providerExecuted: J.boolean().optional(),
        providerMetadata: X.optional(),
        toolMetadata: qs.optional(),
        dynamic: J.boolean().optional()
    }), J.looseObject({
        type: J.literal(`tool-output-denied`),
        toolCallId: J.string()
    }), J.looseObject({
        type: J.literal(`reasoning-start`),
        id: J.string(),
        providerMetadata: X.optional()
    }), J.looseObject({
        type: J.literal(`reasoning-delta`),
        id: J.string(),
        delta: J.string(),
        providerMetadata: X.optional()
    }), J.looseObject({
        type: J.literal(`reasoning-end`),
        id: J.string(),
        providerMetadata: X.optional()
    }), J.looseObject({
        type: J.literal(`custom`),
        kind: J.string().transform(e => e),
        providerMetadata: X.optional()
    }), J.looseObject({
        type: J.literal(`source-url`),
        sourceId: J.string(),
        url: J.string(),
        title: J.string().optional(),
        providerMetadata: X.optional()
    }), J.looseObject({
        type: J.literal(`source-document`),
        sourceId: J.string(),
        mediaType: J.string(),
        title: J.string(),
        filename: J.string().optional(),
        providerMetadata: X.optional()
    }), J.looseObject({
        type: J.literal(`file`),
        url: J.string(),
        mediaType: J.string(),
        providerMetadata: X.optional()
    }), J.looseObject({
        type: J.literal(`reasoning-file`),
        url: J.string(),
        mediaType: J.string(),
        providerMetadata: X.optional()
    }), J.looseObject({
        type: J.custom(e => typeof e == `string` && e.startsWith(`data-`), {
            message: `Type must start with "data-"`
        }),
        id: J.string().optional(),
        data: J.unknown(),
        transient: J.boolean().optional()
    }), J.looseObject({
        type: J.literal(`start-step`)
    }), J.looseObject({
        type: J.literal(`finish-step`)
    }), J.looseObject({
        type: J.literal(`reset-step`)
    }), J.looseObject({
        type: J.literal(`start`),
        messageId: J.string().optional(),
        messageMetadata: J.unknown().optional()
    }), J.looseObject({
        type: J.literal(`finish`),
        finishReason: J.enum([`stop`, `length`, `content-filter`, `tool-calls`, `error`, `interrupted`, `other`]).optional(),
        messageMetadata: J.unknown().optional()
    }), J.looseObject({
        type: J.literal(`abort`),
        reason: J.string().optional()
    }), J.looseObject({
        type: J.literal(`message-metadata`),
        messageMetadata: J.unknown()
    })])));

function Ys(e) {
    return e.type.startsWith(`data-`)
}

function Z() {
    return Object.create(null)
}

function Xs(e) {
    return e.type.startsWith(`tool-`)
}

function Zs(e) {
    return e.type === `dynamic-tool`
}

function Q(e) {
    return Xs(e) || Zs(e)
}

function Qs(e) {
    return e.type.split(`-`).slice(1).join(`-`)
}

function $s({
    lastMessage: e,
    messageId: t
}) {
    let n = e?.role === `assistant` ? e : {
            id: t,
            metadata: void 0,
            role: `assistant`,
            parts: []
        },
        r = Z(),
        i = n.parts.findLastIndex(e => e.type === `step-start`),
        a = 0;
    for (let e of n.parts.slice(i + 1)) {
        if (!Q(e)) continue;
        let t = a;
        Xs(e) && a++, e.state === `input-streaming` && (r[e.toolCallId] = {
            text: e.rawInput ?? ``,
            inputEncoding: e.inputEncoding,
            index: t,
            toolName: e.type === `dynamic-tool` ? e.toolName : Qs(e),
            dynamic: e.type === `dynamic-tool`,
            title: e.title,
            toolMetadata: e.toolMetadata
        })
    }
    return {
        message: n,
        activeTextParts: Z(),
        activeReasoningParts: Z(),
        partialToolCalls: r
    }
}

function ec({
    stream: e,
    messageMetadataSchema: t,
    dataPartSchemas: n,
    runUpdateMessageJob: r,
    onError: i,
    onToolCall: a,
    onData: o,
    resetStateOnMessageIdChange: s = !1,
    resetStateOnFirstMessageStart: c = !1
}) {
    let l = !0;
    return e.pipeThrough(new TransformStream({
        async transform(e, u) {
            await r(async ({
                state: r,
                write: d
            }) => {
                function f() {
                    let e = r.message.parts,
                        t = e.length - 1;
                    for (; t >= 0 && e[t].type !== `step-start`;) t--;
                    return e.slice(t + 1)
                }

                function p() {
                    return f().filter(Q)
                }

                function m(e) {
                    let t = p().find(t => t.toolCallId === e);
                    if (t == null) {
                        let n = r.message.parts;
                        for (let r = n.length - 1; r >= 0; r--) {
                            let i = n[r];
                            if (Q(i) && i.toolCallId === e) {
                                t = i;
                                break
                            }
                        }
                    }
                    if (t == null) throw new q({
                        chunkType: `tool-invocation`,
                        chunkId: e,
                        message: `No tool invocation found for tool call ID "${e}".`
                    });
                    return t
                }

                function h(e) {
                    let t = r.message.parts.filter(Q).find(t => t.approval?.id === e);
                    if (t == null) throw new q({
                        chunkType: `tool-approval-response`,
                        chunkId: e,
                        message: `No tool invocation found for approval ID "${e}".`
                    });
                    return t
                }

                function g(e, t) {
                    let n = t ?? f().find(t => Xs(t) && t.toolCallId === e.toolCallId),
                        i = e,
                        a = n;
                    if (n != null) {
                        n.state = e.state, a.type = `tool-${e.toolName}`, a.input = i.input, a.output = i.output, a.errorText = i.errorText, a.rawInput = i.rawInput, i.inputEncoding == null ? delete a.inputEncoding : a.inputEncoding = i.inputEncoding, a.preliminary = i.preliminary, e.title !== void 0 && (a.title = e.title), e.toolMetadata !== void 0 && (a.toolMetadata = e.toolMetadata), a.providerExecuted = i.providerExecuted ?? n.providerExecuted;
                        let t = i.providerMetadata;
                        if (t != null)
                            if (e.state === `output-available` || e.state === `output-error`) {
                                let e = n;
                                e.resultProviderMetadata = t
                            } else n.callProviderMetadata = t
                    } else r.message.parts.push({
                        type: `tool-${e.toolName}`,
                        toolCallId: e.toolCallId,
                        state: e.state,
                        title: e.title,
                        ...e.toolMetadata === void 0 ? {} : {
                            toolMetadata: e.toolMetadata
                        },
                        input: i.input,
                        ...i.inputEncoding == null ? {} : {
                            inputEncoding: i.inputEncoding
                        },
                        output: i.output,
                        rawInput: i.rawInput,
                        errorText: i.errorText,
                        providerExecuted: i.providerExecuted,
                        preliminary: i.preliminary,
                        ...i.providerMetadata != null && (e.state === `output-available` || e.state === `output-error`) ? {
                            resultProviderMetadata: i.providerMetadata
                        } : {},
                        ...i.providerMetadata != null && e.state !== `output-available` && e.state !== `output-error` ? {
                            callProviderMetadata: i.providerMetadata
                        } : {}
                    })
                }

                function _(e, t) {
                    let n = t ?? f().find(t => t.type === `dynamic-tool` && t.toolCallId === e.toolCallId),
                        i = e,
                        a = n;
                    if (n != null) {
                        n.state = e.state, a.toolName = e.toolName, a.input = i.input, a.output = i.output, a.errorText = i.errorText, a.rawInput = i.rawInput, i.inputEncoding == null ? delete a.inputEncoding : a.inputEncoding = i.inputEncoding, a.preliminary = i.preliminary, e.title !== void 0 && (a.title = e.title), e.toolMetadata !== void 0 && (a.toolMetadata = e.toolMetadata), a.providerExecuted = i.providerExecuted ?? n.providerExecuted;
                        let t = i.providerMetadata;
                        if (t != null)
                            if (e.state === `output-available` || e.state === `output-error`) {
                                let e = n;
                                e.resultProviderMetadata = t
                            } else n.callProviderMetadata = t
                    } else r.message.parts.push({
                        type: `dynamic-tool`,
                        toolName: e.toolName,
                        toolCallId: e.toolCallId,
                        state: e.state,
                        input: i.input,
                        ...i.inputEncoding == null ? {} : {
                            inputEncoding: i.inputEncoding
                        },
                        output: i.output,
                        errorText: i.errorText,
                        preliminary: i.preliminary,
                        providerExecuted: i.providerExecuted,
                        title: e.title,
                        ...e.toolMetadata === void 0 ? {} : {
                            toolMetadata: e.toolMetadata
                        },
                        ...i.providerMetadata != null && (e.state === `output-available` || e.state === `output-error`) ? {
                            resultProviderMetadata: i.providerMetadata
                        } : {},
                        ...i.providerMetadata != null && e.state !== `output-available` && e.state !== `output-error` ? {
                            callProviderMetadata: i.providerMetadata
                        } : {}
                    })
                }
                async function v(e) {
                    if (e != null) {
                        let n = r.message.metadata == null ? e : ws(r.message.metadata, e);
                        t != null && await ps({
                            value: n,
                            schema: t,
                            context: {
                                field: `message.metadata`,
                                entityId: r.message.id
                            }
                        }), r.message.metadata = n
                    }
                }
                switch (e.type) {
                    case `text-start`: {
                        let t = {
                            type: `text`,
                            text: ``,
                            providerMetadata: e.providerMetadata,
                            state: `streaming`
                        };
                        r.activeTextParts[e.id] = t, r.message.parts.push(t), d();
                        break
                    }
                    case `text-delta`: {
                        let t = r.activeTextParts[e.id];
                        if (t == null) throw new q({
                            chunkType: `text-delta`,
                            chunkId: e.id,
                            message: `Received text-delta for missing text part with ID "${e.id}". Ensure a "text-start" chunk is sent before any "text-delta" chunks.`
                        });
                        t.text += e.delta, t.providerMetadata = e.providerMetadata ?? t.providerMetadata, d();
                        break
                    }
                    case `text-end`: {
                        let t = r.activeTextParts[e.id];
                        if (t == null) throw new q({
                            chunkType: `text-end`,
                            chunkId: e.id,
                            message: `Received text-end for missing text part with ID "${e.id}". Ensure a "text-start" chunk is sent before any "text-end" chunks.`
                        });
                        t.state = `done`, e.citations != null && (t.citations = e.citations), t.providerMetadata = e.providerMetadata ?? t.providerMetadata, delete r.activeTextParts[e.id], d();
                        break
                    }
                    case `custom`: {
                        let t = {
                            type: `custom`,
                            kind: e.kind,
                            providerMetadata: e.providerMetadata
                        };
                        r.message.parts.push(t), d();
                        break
                    }
                    case `reasoning-start`: {
                        let t = {
                            type: `reasoning`,
                            id: e.id,
                            text: ``,
                            providerMetadata: e.providerMetadata,
                            state: `streaming`
                        };
                        r.activeReasoningParts[e.id] = t, r.message.parts.push(t), d();
                        break
                    }
                    case `reasoning-delta`: {
                        let t = r.activeReasoningParts[e.id];
                        if (t == null) throw new q({
                            chunkType: `reasoning-delta`,
                            chunkId: e.id,
                            message: `Received reasoning-delta for missing reasoning part with ID "${e.id}". Ensure a "reasoning-start" chunk is sent before any "reasoning-delta" chunks.`
                        });
                        t.text += e.delta, t.providerMetadata = e.providerMetadata ?? t.providerMetadata, d();
                        break
                    }
                    case `reasoning-end`: {
                        let t = r.activeReasoningParts[e.id];
                        if (t == null) throw new q({
                            chunkType: `reasoning-end`,
                            chunkId: e.id,
                            message: `Received reasoning-end for missing reasoning part with ID "${e.id}". Ensure a "reasoning-start" chunk is sent before any "reasoning-end" chunks.`
                        });
                        t.providerMetadata = e.providerMetadata ?? t.providerMetadata, t.state = `done`, delete r.activeReasoningParts[e.id], d();
                        break
                    }
                    case `file`:
                    case `reasoning-file`:
                        r.message.parts.push({
                            type: e.type,
                            mediaType: e.mediaType,
                            url: e.url,
                            ...e.providerMetadata == null ? {} : {
                                providerMetadata: e.providerMetadata
                            }
                        }), d();
                        break;
                    case `source-url`:
                        r.message.parts.push({
                            type: `source-url`,
                            sourceId: e.sourceId,
                            url: e.url,
                            title: e.title,
                            providerMetadata: e.providerMetadata
                        }), d();
                        break;
                    case `source-document`:
                        r.message.parts.push({
                            type: `source-document`,
                            sourceId: e.sourceId,
                            mediaType: e.mediaType,
                            title: e.title,
                            filename: e.filename,
                            providerMetadata: e.providerMetadata
                        }), d();
                        break;
                    case `tool-input-start`: {
                        let t = f().filter(Xs);
                        r.partialToolCalls[e.toolCallId] = {
                            text: ``,
                            inputEncoding: e.inputEncoding,
                            toolName: e.toolName,
                            index: t.length,
                            dynamic: e.dynamic,
                            title: e.title,
                            toolMetadata: e.toolMetadata
                        }, e.dynamic ? _({
                            toolCallId: e.toolCallId,
                            toolName: e.toolName,
                            state: `input-streaming`,
                            inputEncoding: e.inputEncoding,
                            input: void 0,
                            providerExecuted: e.providerExecuted,
                            title: e.title,
                            toolMetadata: e.toolMetadata,
                            providerMetadata: e.providerMetadata
                        }) : g({
                            toolCallId: e.toolCallId,
                            toolName: e.toolName,
                            state: `input-streaming`,
                            inputEncoding: e.inputEncoding,
                            input: void 0,
                            providerExecuted: e.providerExecuted,
                            title: e.title,
                            toolMetadata: e.toolMetadata,
                            providerMetadata: e.providerMetadata
                        }), d();
                        break
                    }
                    case `tool-input-delta`: {
                        let t = r.partialToolCalls[e.toolCallId];
                        if (t == null) throw new q({
                            chunkType: `tool-input-delta`,
                            chunkId: e.toolCallId,
                            message: `Received tool-input-delta for missing tool call with ID "${e.toolCallId}". Ensure a "tool-input-start" chunk is sent before any "tool-input-delta" chunks.`
                        });
                        t.text += e.inputTextDelta;
                        let n = t.inputEncoding === `text` ? t.text : (await Gs(t.text)).value;
                        t.dynamic ? _({
                            toolCallId: e.toolCallId,
                            toolName: t.toolName,
                            state: `input-streaming`,
                            inputEncoding: t.inputEncoding,
                            input: n,
                            rawInput: t.text,
                            title: t.title,
                            toolMetadata: t.toolMetadata
                        }) : g({
                            toolCallId: e.toolCallId,
                            toolName: t.toolName,
                            state: `input-streaming`,
                            inputEncoding: t.inputEncoding,
                            input: n,
                            rawInput: t.text,
                            title: t.title,
                            toolMetadata: t.toolMetadata
                        }), d();
                        break
                    }
                    case `tool-input-available`:
                        e.dynamic ? _({
                            toolCallId: e.toolCallId,
                            toolName: e.toolName,
                            state: `input-available`,
                            input: e.input,
                            providerExecuted: e.providerExecuted,
                            providerMetadata: e.providerMetadata,
                            title: e.title,
                            toolMetadata: e.toolMetadata
                        }) : g({
                            toolCallId: e.toolCallId,
                            toolName: e.toolName,
                            state: `input-available`,
                            input: e.input,
                            providerExecuted: e.providerExecuted,
                            providerMetadata: e.providerMetadata,
                            title: e.title,
                            toolMetadata: e.toolMetadata
                        }), d(), a && !e.providerExecuted && await a({
                            toolCall: e
                        });
                        break;
                    case `tool-input-error`: {
                        let t = f().filter(Q).find(t => t.toolCallId === e.toolCallId);
                        (t == null ? e.dynamic : t.type === `dynamic-tool`) ? _({
                            toolCallId: e.toolCallId,
                            toolName: e.toolName,
                            state: `output-error`,
                            input: e.input,
                            errorText: e.errorText,
                            providerExecuted: e.providerExecuted,
                            providerMetadata: e.providerMetadata,
                            toolMetadata: e.toolMetadata
                        }): g({
                            toolCallId: e.toolCallId,
                            toolName: e.toolName,
                            state: `output-error`,
                            input: e.input,
                            errorText: e.errorText,
                            providerExecuted: e.providerExecuted,
                            providerMetadata: e.providerMetadata,
                            toolMetadata: e.toolMetadata
                        }), d();
                        break
                    }
                    case `tool-approval-request`: {
                        let t = m(e.toolCallId);
                        t.state = `approval-requested`, t.approval = {
                            id: e.approvalId,
                            ...e.approvalDescriptor == null ? {} : {
                                descriptor: e.approvalDescriptor
                            },
                            ...Object.prototype.hasOwnProperty.call(e, `inputSchemaInput`) ? {
                                inputSchemaInput: e.inputSchemaInput
                            } : {},
                            ...e.reason == null ? {} : {
                                requestReason: e.reason
                            },
                            ...e.isAutomatic === !0 ? {
                                isAutomatic: !0
                            } : {},
                            ...e.signature == null ? {} : {
                                signature: e.signature
                            }
                        }, d();
                        break
                    }
                    case `tool-approval-response`: {
                        let t = h(e.approvalId),
                            n = t.approval == null ? {
                                id: e.approvalId
                            } : t.approval;
                        t.state = `approval-responded`, t.approval = {
                            ...n,
                            id: e.approvalId,
                            approved: e.approved,
                            ...e.reason == null ? {} : {
                                reason: e.reason
                            }
                        }, e.providerExecuted != null && (t.providerExecuted = e.providerExecuted), e.providerMetadata != null && (t.callProviderMetadata = e.providerMetadata), d();
                        break
                    }
                    case `tool-output-denied`: {
                        let t = m(e.toolCallId);
                        t.state = `output-denied`, d();
                        break
                    }
                    case `tool-output-available`: {
                        let t = m(e.toolCallId);
                        t.type === `dynamic-tool` ? _({
                            toolCallId: e.toolCallId,
                            toolName: t.toolName,
                            state: `output-available`,
                            input: t.input,
                            output: e.output,
                            preliminary: e.preliminary,
                            providerExecuted: e.providerExecuted,
                            providerMetadata: e.providerMetadata,
                            title: t.title,
                            toolMetadata: e.toolMetadata ?? t.toolMetadata
                        }, t) : g({
                            toolCallId: e.toolCallId,
                            toolName: Qs(t),
                            state: `output-available`,
                            input: t.input,
                            output: e.output,
                            providerExecuted: e.providerExecuted,
                            preliminary: e.preliminary,
                            providerMetadata: e.providerMetadata,
                            title: t.title,
                            toolMetadata: e.toolMetadata ?? t.toolMetadata
                        }, t), d();
                        break
                    }
                    case `tool-output-error`: {
                        let t = m(e.toolCallId);
                        t.type === `dynamic-tool` ? _({
                            toolCallId: e.toolCallId,
                            toolName: t.toolName,
                            state: `output-error`,
                            input: t.input,
                            errorText: e.errorText,
                            providerExecuted: e.providerExecuted,
                            providerMetadata: e.providerMetadata,
                            title: t.title,
                            toolMetadata: e.toolMetadata ?? t.toolMetadata
                        }, t) : g({
                            toolCallId: e.toolCallId,
                            toolName: Qs(t),
                            state: `output-error`,
                            input: t.input,
                            rawInput: t.rawInput,
                            errorText: e.errorText,
                            providerExecuted: e.providerExecuted,
                            providerMetadata: e.providerMetadata,
                            title: t.title,
                            toolMetadata: e.toolMetadata ?? t.toolMetadata
                        }, t), d();
                        break
                    }
                    case `start-step`:
                        r.message.parts.push({
                            type: `step-start`
                        });
                        break;
                    case `finish-step`:
                        break;
                    case `reset-step`: {
                        let e = f();
                        r.activeTextParts = Z(), r.activeReasoningParts = Z(), r.partialToolCalls = Z(), e.length > 0 && (r.message.parts.splice(r.message.parts.length - e.length, e.length), d());
                        break
                    }
                    case `start`: {
                        let t = c && l || s && e.messageId != null && e.messageId !== r.message.id;
                        l = !1, t && Object.assign(r, $s({
                            lastMessage: void 0,
                            messageId: e.messageId ?? r.message.id
                        }), {
                            finishReason: void 0
                        }), e.messageId != null && (r.message.id = e.messageId), await v(e.messageMetadata), (t || e.messageId != null || e.messageMetadata != null) && d({
                            updateStatus: !1
                        });
                        break
                    }
                    case `finish`:
                        e.finishReason != null && (r.finishReason = e.finishReason), await v(e.messageMetadata), e.messageMetadata != null && d();
                        break;
                    case `message-metadata`:
                        await v(e.messageMetadata), e.messageMetadata != null && d();
                        break;
                    case `error`:
                        i?.(Error(e.errorText));
                        break;
                    default:
                        if (Ys(e)) {
                            if (n?.[e.type] != null) {
                                let t = r.message.parts.findIndex(t => `id` in t && `data` in t && t.id === e.id && t.type === e.type),
                                    i = t >= 0 ? t : r.message.parts.length;
                                await ps({
                                    value: e.data,
                                    schema: n[e.type],
                                    context: {
                                        field: `message.parts[${i}].data`,
                                        entityName: e.type,
                                        entityId: e.id
                                    }
                                })
                            }
                            let t = e;
                            if (t.transient) {
                                o?.(t);
                                break
                            }
                            let i = t.id == null ? void 0 : r.message.parts.find(e => t.type === e.type && t.id === e.id);
                            i == null ? r.message.parts.push(t) : i.data = t.data, o?.(t), d()
                        }
                }
                u.enqueue(e)
            })
        }
    }))
}
async function tc({
    stream: e,
    onError: t,
    abortSignal: n
}) {
    let r = e.getReader(),
        i = () => {
            r.cancel().catch(() => {})
        };
    n?.aborted ? i() : n?.addEventListener(`abort`, i, {
        once: !0
    });
    try {
        for (;;) {
            let {
                done: e
            } = await r.read();
            if (e) break
        }
    } catch (e) {
        t?.(e)
    } finally {
        n?.removeEventListener(`abort`, i), r.releaseLock()
    }
}

function nc() {
    let e, t;
    return {
        promise: new Promise((n, r) => {
            e = n, t = r
        }),
        resolve: e,
        reject: t
    }
}
z({
    prefix: `aitxt`,
    size: 24
}), z({
    prefix: `call`,
    size: 24
}), z({
    prefix: `aitxt`,
    size: 24
}), z({
    prefix: `call`,
    size: 24
}), J.record(J.string(), Y.optional()), J.record(J.string(), J.string()), z({
    prefix: `call`,
    size: 24
}), z({
    prefix: `call`,
    size: 24
}), new TextEncoder, z({
    prefix: `call`,
    size: 24
}), z({
    prefix: `aiobj`,
    size: 24
});
var {
    atob: rc
} = globalThis, ic = class {
    constructor() {
        this.queue = [], this.isProcessing = !1, this.idleWaiters = []
    }
    async processQueue() {
        if (!this.isProcessing) {
            this.isProcessing = !0;
            try {
                for (; this.queue.length > 0;) await this.queue[0](), this.queue.shift()
            } finally {
                this.isProcessing = !1;
                for (let e of this.idleWaiters.splice(0)) e()
            }
        }
    }
    async run(e) {
        return new Promise((t, n) => {
            this.queue.push(async () => {
                try {
                    await e(), t()
                } catch (e) {
                    n(e)
                }
            }), this.processQueue()
        })
    }
    async waitForIdle() {
        !this.isProcessing && this.queue.length === 0 || await new Promise(e => {
            this.idleWaiters.push(e)
        })
    }
};
z({
    prefix: `aiobj`,
    size: 24
}), z({
    prefix: `call`,
    size: 24
}), J.object({
    token: J.string().refine(e => e.trim().length > 0),
    url: J.string().refine(e => {
        try {
            let t = new URL(e);
            return (t.protocol === `ws:` || t.protocol === `wss:`) && t.hostname !== ``
        } catch {
            return !1
        }
    }),
    expiresAt: J.number().positive().max(2 ** 53 - 1).optional(),
    tools: J.array(J.object({
        type: J.literal(`function`),
        name: J.string().min(1),
        description: J.string().optional(),
        parameters: J.record(J.string(), J.unknown())
    })).optional()
}), z({
    prefix: `call`,
    size: 24
}), z({
    prefix: `call`,
    size: 24
}), z({
    prefix: `call`,
    size: 24
});
async function ac({
    response: e,
    url: t,
    fallbackMessage: n
}) {
    let r = await e.text();
    return new Oa({
        message: r || n,
        url: t,
        requestBodyValues: void 0,
        statusCode: e.status,
        responseBody: r
    })
}
async function oc(e) {
    if (e == null) return [];
    if (!globalThis.FileList || !(e instanceof globalThis.FileList)) throw new Ya({
        functionality: `FileList`,
        message: `FileList is not supported in the current environment`
    });
    return Promise.all(Array.from(e).map(async e => {
        let {
            name: t,
            type: n
        } = e;
        return {
            type: `file`,
            mediaType: n,
            filename: t,
            url: await new Promise((t, n) => {
                let r = new FileReader;
                r.onload = e => {
                    t(e.target?.result)
                }, r.onerror = e => n(e), r.readAsDataURL(e)
            })
        }
    }))
}

function sc(e, t) {
    let n = e.search(/[?#]/),
        r = n === -1 ? e : e.slice(0, n),
        i = n === -1 ? `` : e.slice(n);
    return `${r.endsWith(`/`)&&t.startsWith(`/`)?r.slice(0,-1):r}${t}${i}`
}
var cc = class {
        constructor({
            api: e = `/api/chat`,
            credentials: t,
            headers: n,
            body: r,
            fetch: i,
            prepareSendMessagesRequest: a,
            prepareReconnectToStreamRequest: o
        }) {
            this.api = e, this.credentials = t, this.headers = n, this.body = r, this.fetch = i, this.prepareSendMessagesRequest = a, this.prepareReconnectToStreamRequest = o
        }
        async sendMessages({
            abortSignal: e,
            ...t
        }) {
            let n = await K(this.body),
                r = await K(this.headers),
                i = await K(this.credentials),
                a = {
                    ...R(r),
                    ...R(t.headers)
                },
                o = await this.prepareSendMessagesRequest?.({
                    api: this.api,
                    id: t.chatId,
                    messages: t.messages,
                    body: {
                        ...n,
                        ...t.body
                    },
                    headers: a,
                    credentials: i,
                    requestMetadata: t.metadata,
                    trigger: t.trigger,
                    messageId: t.messageId
                }),
                s = o?.api ?? this.api,
                c = o?.headers === void 0 ? a : R(o.headers),
                l = o?.body === void 0 ? {
                    ...n,
                    ...t.body,
                    id: t.chatId,
                    messages: t.messages,
                    trigger: t.trigger,
                    messageId: t.messageId
                } : o.body,
                u = o?.credentials ?? i,
                d = await (this.fetch ?? globalThis.fetch)(s, {
                    method: `POST`,
                    headers: {
                        "content-type": `application/json`,
                        ...c
                    },
                    body: JSON.stringify(l),
                    credentials: u,
                    signal: e
                });
            if (!d.ok) throw await ac({
                response: d,
                url: s,
                fallbackMessage: `Failed to fetch the chat response.`
            });
            if (!d.body) throw new Ma({
                message: `The response body is empty.`
            });
            return this.processResponseStream(d.body)
        }
        async reconnectToStream(e) {
            let t = await K(this.body),
                n = await K(this.headers),
                r = await K(this.credentials),
                i = {
                    ...R(n),
                    ...R(e.headers)
                },
                a = await this.prepareReconnectToStreamRequest?.({
                    api: this.api,
                    id: e.chatId,
                    body: {
                        ...t,
                        ...e.body
                    },
                    headers: i,
                    credentials: r,
                    requestMetadata: e.metadata
                }),
                o = a?.api;
            if (o == null) {
                if (e.chatId === `.` || e.chatId === `..`) throw new bs({
                    parameter: `chatId`,
                    value: e.chatId,
                    message: `Chat IDs must not be "." or ".." when using the default reconnect URL.`
                });
                o = sc(this.api, `/${encodeURIComponent(e.chatId)}/stream`)
            }
            let s = a?.headers === void 0 ? i : R(a.headers),
                c = a?.credentials ?? r,
                l = await (this.fetch ?? globalThis.fetch)(o, {
                    method: `GET`,
                    headers: s,
                    credentials: c,
                    signal: e.abortSignal
                });
            if (l.status === 204) return null;
            if (!l.ok) throw await ac({
                response: l,
                url: o,
                fallbackMessage: `Failed to fetch the chat response.`
            });
            if (!l.body) throw new Ma({
                message: `The response body is empty.`
            });
            return this.processResponseStream(l.body)
        }
    },
    lc = class extends cc {
        constructor({
            resumeStreamIsReplay: e = !0,
            ...t
        } = {}) {
            super(t), this.resumeStreamIsReplay = e
        }
        processResponseStream(e) {
            return gs({
                stream: e,
                schema: Js
            }).pipeThrough(new TransformStream({
                async transform(e, t) {
                    if (!e.success) throw e.error;
                    t.enqueue(e.value)
                }
            }))
        }
    },
    uc = class {
        get id() {
            return this._id ??= this.generateId()
        }
        constructor({
            generateId: e = Qa,
            id: t,
            transport: n = new lc,
            messageMetadataSchema: r,
            dataPartSchemas: i,
            state: a,
            onError: o,
            onToolCall: s,
            onFinish: c,
            onData: l,
            sendAutomaticallyWhen: u
        }) {
            this.pendingMessagePreparations = new Set, this.interruptedMessageIds = new Set, this.activeResponse = void 0, this.activeResumeRequest = void 0, this.resumableStreamState = void 0, this.jobExecutor = new ic, this.activeStopCount = 0, this.stopGeneration = 0, this.sendMessage = async (e, t) => {
                if (e == null) {
                    let e = this.pendingApprovalMessageId;
                    if (e == null) {
                        e = this.lastMessage?.id;
                        for (let t = this.state.messages.length - 1; t >= 0; t--) {
                            let n = this.state.messages[t];
                            if (n.role === `assistant` && n.parts.some(e => Q(e) && e.state === `approval-responded`)) {
                                e = n.id;
                                break
                            }
                        }
                    }
                    let n = e != null && e === this.pendingApprovalMessageId ? this.state.messages.findIndex(t => t.id === e) : -1;
                    await this.makeRequestForToolApproval({
                        messageId: e,
                        messageIndex: n,
                        ...t
                    });
                    return
                }
                let n;
                if (`text` in e || `files` in e) {
                    let t = new AbortController;
                    this.pendingMessagePreparations.add(t);
                    let r;
                    try {
                        r = Array.isArray(e.files) ? e.files : await oc(e.files)
                    } finally {
                        this.pendingMessagePreparations.delete(t)
                    }
                    if (t.signal.aborted) return;
                    n = {
                        parts: [...r, ...`text` in e && e.text != null ? [{
                            type: `text`,
                            text: e.text
                        }] : []]
                    }
                } else n = e;
                if (e.messageId != null) {
                    let t = this.state.messages.findIndex(t => t.id === e.messageId);
                    if (t === -1) throw new bs({
                        parameter: `message.messageId`,
                        value: e.messageId,
                        message: `message with id ${e.messageId} not found`
                    });
                    if (this.state.messages[t].role !== `user`) throw new bs({
                        parameter: `message.messageId`,
                        value: e.messageId,
                        message: `message with id ${e.messageId} is not a user message`
                    });
                    this.state.messages = this.state.messages.slice(0, t + 1), this.state.replaceMessage(t, {
                        id: e.messageId,
                        ...n,
                        role: n.role ?? `user`,
                        metadata: e.metadata
                    })
                } else this.state.pushMessage({
                    ...n,
                    id: n.id ?? this.generateId(),
                    role: n.role ?? `user`,
                    metadata: e.metadata
                });
                await this.makeRequest({
                    trigger: `submit-message`,
                    messageId: e.messageId,
                    ...t
                })
            }, this.regenerate = async ({
                messageId: e,
                ...t
            } = {}) => {
                let n = e == null ? this.state.messages.length - 1 : this.state.messages.findIndex(t => t.id === e);
                if (n === -1) throw new bs({
                    parameter: `messageId`,
                    value: e,
                    message: `message ${e} not found`
                });
                this.state.messages = this.state.messages.slice(0, this.messages[n].role === `assistant` ? n : n + 1), await this.makeRequest({
                    trigger: `regenerate-message`,
                    messageId: e,
                    ...t
                })
            }, this.resumeStream = async (e = {}) => {
                await this.makeRequest({
                    trigger: `resume-stream`,
                    ...e
                })
            }, this[`~resumeStreamIfDisconnected`] = async ({
                shouldResume: e = () => !0
            } = {}) => {
                let t = this.activeResponse;
                this.resumableStreamState == null && t != null && (await t.completionPromise, this.resumableStreamState !== t.state) || this.resumableStreamState != null && e() && await this.resumeStream()
            }, this.clearError = () => {
                this.status === `error` && (this.state.error = void 0, this.setStatus({
                    status: `ready`
                }))
            }, this.addToolApprovalResponse = async ({
                id: e,
                approved: t,
                reason: n,
                options: r
            }) => this.jobExecutor.run(async () => {
                let i = this.state.messages,
                    a = r => Q(r) && r.state === `approval-requested` && r.approval.id === e ? {
                        ...r,
                        state: `approval-responded`,
                        approval: {
                            ...r.approval,
                            id: e,
                            approved: t,
                            reason: n
                        }
                    } : r,
                    o = i.findIndex(t => t.parts.some(t => Q(t) && t.state === `approval-requested` && t.approval.id === e));
                if (o !== -1) {
                    let e = i[o];
                    this.state.replaceMessage(o, {
                        ...e,
                        parts: e.parts.map(a)
                    }), this.pendingApprovalMessageId = e.id
                }
                if (this.activeResponse && (this.activeResponse.state.message.parts = this.activeResponse.state.message.parts.map(a)), o !== -1 && this.status !== `streaming` && this.status !== `submitted` && this.sendAutomaticallyWhen) {
                    let e = await this.shouldSendAutomatically(i[o].id);
                    e && this.runAutomaticRequest(() => {
                        let e = o === -1 ? this.lastMessage?.id : i[o].id;
                        return this.makeRequestForToolApproval({
                            messageId: e,
                            messageIndex: o,
                            ...r
                        })
                    }, e)
                }
            }), this.addToolOutput = async ({
                state: e,
                toolCallId: t,
                output: n,
                errorText: r,
                options: i
            }) => this.jobExecutor.run(async () => {
                let a = this.state.messages,
                    o = i => {
                        if (!Q(i) || i.toolCallId !== t) return i;
                        let {
                            approval: a,
                            ...o
                        } = i, s = a?.approved === !0 ? {
                            approval: {
                                ...a,
                                approved: a.approved
                            }
                        } : {};
                        return e === `output-error` ? {
                            ...o,
                            ...s,
                            state: e,
                            input: i.input,
                            output: void 0,
                            errorText: r
                        } : {
                            ...o,
                            ...s,
                            state: `output-available`,
                            input: i.input,
                            output: n,
                            errorText: void 0
                        }
                    },
                    s = a.findIndex(e => e.parts.some(e => Q(e) && e.toolCallId === t));
                if (s !== -1) {
                    let e = a[s];
                    this.state.replaceMessage(s, {
                        ...e,
                        parts: e.parts.map(o)
                    })
                }
                if (this.activeResponse && (this.activeResponse.state.message.parts = this.activeResponse.state.message.parts.map(o)), s !== -1 && this.status !== `streaming` && this.status !== `submitted` && this.sendAutomaticallyWhen) {
                    let e = await this.shouldSendAutomatically(a[s].id);
                    e && this.runAutomaticRequest(() => this.makeRequest({
                        trigger: `submit-message`,
                        messageId: a[s].id,
                        ...i
                    }), e)
                }
            }), this.addToolResult = this.addToolOutput, this.stop = async () => {
                this.activeStopCount++, this.stopGeneration++;
                try {
                    let e = this.activeResumeRequest,
                        t = this.activeResponse;
                    for (let e of this.pendingMessagePreparations) e.abort();
                    e?.abortController.abort(), t?.abortController.abort(), await Promise.all([e?.completionPromise, t?.completionPromise]), await this.jobExecutor.waitForIdle()
                } finally {
                    this.activeStopCount--
                }
            }, this.dispose = async () => {
                await this.stop(), this.transport.close?.()
            }, this._id = t, this.transport = n, this.generateId = e, this.messageMetadataSchema = r, this.dataPartSchemas = i, this.state = a, this.onError = o, this.onToolCall = s, this.onFinish = c, this.onData = l, this.sendAutomaticallyWhen = u
        }
        get status() {
            return this.state.status
        }
        setStatus({
            status: e,
            error: t
        }) {
            if (this.status === e) {
                this.error !== t && (this.state.error = t);
                return
            }
            this.state.status = e, this.state.error = t
        }
        get error() {
            return this.state.error
        }
        get messages() {
            return this.state.messages
        }
        get lastMessage() {
            return this.state.messages[this.state.messages.length - 1]
        }
        set messages(e) {
            this.state.messages = e
        }
        async shouldSendAutomatically(e = this.lastMessage?.id) {
            let t = e => e != null && this.interruptedMessageIds.has(e);
            return !this.sendAutomaticallyWhen || t(e) || t(this.lastMessage?.id) ? !1 : await this.sendAutomaticallyWhen({
                messages: this.state.messages
            }) && !t(e) && !t(this.lastMessage?.id)
        }
        async runAutomaticRequest(e, t) {
            let n = this.stopGeneration,
                r = this.activeStopCount > 0;
            (t ?? await this.shouldSendAutomatically()) && (r || n !== this.stopGeneration || this.activeStopCount > 0 || await e())
        }
        async makeRequestForToolApproval({
            messageId: e,
            messageIndex: t,
            ...n
        }) {
            let r = e != null && e === this.pendingApprovalMessageId;
            r && (this.pendingApprovalMessageId = void 0), await this.makeRequest({
                trigger: `submit-message`,
                messageId: e,
                ...n
            }), r && this.status === `error` && this.pendingApprovalMessageId == null && (this.pendingApprovalMessageId = this.state.messages[t]?.id ?? e)
        }
        async makeRequest(e) {
            let t = nc();
            try {
                await this.makeRequestImpl({
                    ...e,
                    completionPromise: t.promise
                })
            } finally {
                t.resolve()
            }
        }
        async makeRequestImpl({
            trigger: e,
            metadata: t,
            headers: n,
            body: r,
            messageId: i,
            completionPromise: a
        }) {
            e !== `resume-stream` && (this.resumableStreamState = void 0);
            let o = new AbortController,
                s = e === `resume-stream` ? {
                    abortController: o,
                    completionPromise: a
                } : void 0;
            s && (this.activeResumeRequest?.abortController.abort(), this.activeResumeRequest = s);
            let c = () => s == null || this.activeResumeRequest === s,
                l = () => {
                    this.activeResumeRequest === s && (this.activeResumeRequest = void 0)
                },
                u;
            if (e === `resume-stream`) try {
                let e = await this.transport.reconnectToStream({
                    chatId: this.id,
                    abortSignal: o.signal,
                    metadata: t,
                    headers: n,
                    body: r
                });
                if (o.signal.aborted || !c()) {
                    await e?.cancel().catch(() => {}), c() && (this.setStatus({
                        status: `ready`
                    }), this.resumableStreamState = void 0), l();
                    return
                }
                if (e == null) {
                    this.setStatus({
                        status: `ready`
                    }), this.resumableStreamState = void 0, l();
                    return
                }
                u = e
            } catch (e) {
                if (o.signal.aborted || e.name === `AbortError`) {
                    c() && (this.setStatus({
                        status: `ready`
                    }), this.resumableStreamState = void 0), l();
                    return
                }
                if (!c()) return;
                this.onError && e instanceof Error && this.onError(e), this.setStatus({
                    status: `error`,
                    error: e
                }), l();
                return
            }
            this.setStatus({
                status: `submitted`,
                error: void 0
            });
            let d = this.lastMessage,
                f = e === `submit-message` && i != null ? this.state.messages.findIndex(e => e.id === i) : this.state.messages.length - 1,
                p = f === -1 ? d : this.state.messages[f],
                m = p?.id,
                h = e === `resume-stream` && p?.role === `assistant` && p.parts.some(e => Q(e) && (e.state === `input-streaming` || e.state === `input-available` && e.providerExecuted || e.state === `approval-responded`)) ? this.state.snapshot(p) : void 0,
                g = f !== -1 && f < this.state.messages.length - 1 && p?.role === `assistant`,
                _ = !1,
                v = !1,
                y = !1,
                b;
            try {
                let s = {
                    state: e === `resume-stream` && this.resumableStreamState != null ? this.resumableStreamState : $s({
                        lastMessage: e === `resume-stream` ? h : e === `regenerate-message` ? void 0 : this.state.snapshot(p),
                        messageId: this.generateId()
                    }),
                    abortController: o,
                    completionPromise: a
                };
                b = s, s.abortController.signal.addEventListener(`abort`, () => {
                    _ = !0
                }), this.activeResponse = s;
                let l;
                if (l = e === `resume-stream` ? u : await this.transport.sendMessages({
                        chatId: this.id,
                        messages: this.state.messages,
                        abortSignal: s.abortController.signal,
                        metadata: t,
                        headers: n,
                        body: r,
                        trigger: e,
                        messageId: i
                    }), await tc({
                        stream: ec({
                            stream: l,
                            resetStateOnMessageIdChange: e === `resume-stream`,
                            resetStateOnFirstMessageStart: e === `resume-stream` && this.transport.resumeStreamIsReplay,
                            onToolCall: this.onToolCall,
                            onData: this.onData,
                            messageMetadataSchema: this.messageMetadataSchema,
                            dataPartSchemas: this.dataPartSchemas,
                            runUpdateMessageJob: e => this.jobExecutor.run(() => s.abortController.signal.aborted ? Promise.resolve() : e({
                                state: s.state,
                                write: ({
                                    updateStatus: e = !0
                                } = {}) => {
                                    if (s.abortController.signal.aborted) return;
                                    e && this.setStatus({
                                        status: `streaming`
                                    });
                                    let t = this.state.messages.findLastIndex(e => e.id === s.state.message.id);
                                    if (t !== -1) this.state.replaceMessage(t, s.state.message);
                                    else if (g) {
                                        let e = this.state.messages.findLastIndex(e => e.id === m);
                                        e === -1 ? this.state.pushMessage(s.state.message) : this.state.replaceMessage(e, s.state.message)
                                    } else this.state.pushMessage(s.state.message)
                                }
                            })),
                            onError: e => {
                                throw e
                            }
                        }),
                        abortSignal: s.abortController.signal,
                        onError: e => {
                            throw e
                        }
                    }), _) return c() && (this.setStatus({
                    status: `ready`
                }), this.resumableStreamState === s.state && (this.resumableStreamState = void 0)), null;
                c() && (this.setStatus({
                    status: `ready`
                }), this.resumableStreamState === s.state && (this.resumableStreamState = void 0))
            } catch (e) {
                if (_ || e.name === `AbortError`) return _ = !0, c() && (this.setStatus({
                    status: `ready`
                }), this.resumableStreamState === b?.state && (this.resumableStreamState = void 0)), null;
                if (!c()) return null;
                if (y = !0, e instanceof TypeError) {
                    let t = e.message.toLowerCase();
                    v = t.includes(`fetch`) || t.includes(`network`) || t === `load failed`
                }
                v ? this.resumableStreamState = b?.state : this.resumableStreamState === b?.state && (this.resumableStreamState = void 0), this.onError && e instanceof Error && this.onError(e), this.setStatus({
                    status: `error`,
                    error: e
                })
            } finally {
                try {
                    if (b) {
                        let {
                            message: e,
                            finishReason: t
                        } = b.state;
                        t === `interrupted` ? this.interruptedMessageIds.add(e.id) : !_ && !y && this.interruptedMessageIds.delete(e.id), this.onFinish?.({
                            message: b.state.message,
                            messages: this.state.messages,
                            isAbort: _,
                            isDisconnect: v,
                            isError: y,
                            finishReason: b.state.finishReason
                        })
                    }
                } finally {
                    this.activeResponse === b && (this.activeResponse = void 0), l()
                }
            }!_ && !y && b?.state.finishReason !== `interrupted` && await this.runAutomaticRequest(() => this.makeRequest({
                trigger: `submit-message`,
                messageId: this.lastMessage?.id,
                metadata: t,
                headers: n,
                body: r
            }))
        }
    },
    dc = t(((e, t) => {
        function n(e, t) {
            if (typeof e != `function`) throw TypeError(`Expected the first argument to be a \`function\`, got \`${typeof e}\`.`);
            let n, r = 0;
            return function(...i) {
                clearTimeout(n);
                let a = Date.now(),
                    o = t - (a - r);
                o <= 0 ? (r = a, e.apply(this, i)) : n = setTimeout(() => {
                    r = Date.now(), e.apply(this, i)
                }, o)
            }
        }
        t.exports = n
    })),
    $ = e(n(), 1),
    fc = e(dc(), 1);
r();

function pc(e, t) {
    return t == null ? e : (0, fc.default)(e, t)
}

function mc(e) {
    return Array.isArray(e) ? [...e] : typeof e == `object` && e && (Object.getPrototypeOf(e) === Object.prototype || Object.getPrototypeOf(e) === null) ? {
        ...e
    } : e
}
var hc = class {
        #e;
        #t;
        #n;
        #r;
        #i;
        #a;
        constructor(e = []) {
            this.#t = `ready`, this.#n = void 0, this.#r = new Set, this.#i = new Set, this.#a = new Set, this.pushMessage = e => {
                this.#e = this.#e.concat(e), this.#o()
            }, this.popMessage = () => {
                this.#e = this.#e.slice(0, -1), this.#o()
            }, this.replaceMessage = (e, t) => {
                this.#e = [...this.#e.slice(0, e), this.snapshot(t), ...this.#e.slice(e + 1)], this.#o()
            }, this.snapshot = e => {
                if (typeof e != `object` || !e || !(`parts` in e) || !Array.isArray(e.parts)) return e;
                let t = e,
                    n = {
                        ...t,
                        parts: t.parts.map(e => ({
                            ...e
                        }))
                    };
                return `metadata` in t && (n.metadata = mc(t.metadata)), n
            }, this[`~registerMessagesCallback`] = (e, t) => {
                let n = t ? pc(e, t) : e;
                return this.#r.add(n), () => {
                    this.#r.delete(n)
                }
            }, this[`~registerStatusCallback`] = e => (this.#i.add(e), () => {
                this.#i.delete(e)
            }), this[`~registerErrorCallback`] = e => (this.#a.add(e), () => {
                this.#a.delete(e)
            }), this.#o = () => {
                this.#r.forEach(e => e())
            }, this.#s = () => {
                this.#i.forEach(e => e())
            }, this.#c = () => {
                this.#a.forEach(e => e())
            }, this.#e = e
        }
        get status() {
            return this.#t
        }
        set status(e) {
            this.#t = e, this.#s()
        }
        get error() {
            return this.#n
        }
        set error(e) {
            this.#n = e, this.#c()
        }
        get messages() {
            return this.#e
        }
        set messages(e) {
            this.#e = [...e], this.#o()
        }
        #o;
        #s;
        #c
    },
    gc = class extends uc {
        #e;
        constructor({
            messages: e,
            ...t
        }) {
            let n = new hc(e);
            super({
                ...t,
                state: n
            }), this[`~registerMessagesCallback`] = (e, t) => this.#e[`~registerMessagesCallback`](e, t), this[`~registerStatusCallback`] = e => this.#e[`~registerStatusCallback`](e), this[`~registerErrorCallback`] = e => this.#e[`~registerErrorCallback`](e), this.#e = n
        }
    },
    _c = new WeakMap;

function vc({
    chat: e,
    state: t
}) {
    if (document.visibilityState !== `visible` || t.pendingVisibilityResume != null) return;
    let n = () => _c.get(e) === t && t.registrations.size > 0,
        r = () => {
            t.pendingVisibilityResume = void 0
        };
    t.pendingVisibilityResume = e[`~resumeStreamIfDisconnected`]({
        shouldResume: () => n() && document.visibilityState === `visible`
    }).then(r, r)
}

function yc({
    chat: e,
    registration: t
}) {
    let n = _c.get(e);
    if (n == null) {
        let t = {
            registrations: new Set
        };
        if (_c.set(e, t), n = t, typeof document < `u`) {
            let n = () => vc({
                chat: e,
                state: t
            });
            document.addEventListener(`visibilitychange`, n), t.cleanupVisibilityListener = () => {
                document.removeEventListener(`visibilitychange`, n)
            }
        }
    }
    let {
        registrations: r
    } = n, i = r.size === 0;
    return r.add(t), i && e.status !== `submitted` && e.status !== `streaming` && e.resumeStream(), () => {
        r.delete(t), r.size === 0 && (n.cleanupVisibilityListener?.(), _c.delete(e))
    }
}

function bc(e) {
    return {
        chat: e,
        messages: e.messages,
        status: e.status,
        error: e.error
    }
}

function xc(e, t) {
    return e.chat === t.chat && e.messages === t.messages && e.status === t.status && e.error === t.error
}

function Sc({
    throttle: e,
    experimental_throttle: t,
    resume: n = !1,
    ...r
} = {}) {
    let i = e ?? t,
        a = (0, $.useRef)({}),
        o = (0, $.useRef)({});
    `chat` in r || (o.current = {
        onToolCall: r.onToolCall,
        onData: r.onData,
        onFinish: r.onFinish,
        onError: r.onError,
        sendAutomaticallyWhen: r.sendAutomaticallyWhen,
        transport: r.transport
    });
    let s, c = () => o.current.transport ?? (s ??= new lc),
        l = {
            ...r,
            transport: {
                get resumeStreamIsReplay() {
                    return c().resumeStreamIsReplay
                },
                sendMessages: e => c().sendMessages(e),
                reconnectToStream: e => c().reconnectToStream(e)
            },
            onToolCall: e => o.current.onToolCall?.(e),
            onData: e => o.current.onData?.(e),
            onFinish: e => o.current.onFinish?.(e),
            onError: e => o.current.onError?.(e),
            sendAutomaticallyWhen: e => o.current.sendAutomaticallyWhen?.(e) ?? !1
        },
        u = `chat` in r ? r.chat : r.id,
        {
            chat: d,
            isExternallyManaged: f
        } = (0, $.useMemo)(() => ({
            chat: `chat` in r ? r.chat : new gc(l),
            isExternallyManaged: `chat` in r
        }), [u]);
    (0, $.useEffect)(() => {
        if (!f) return () => {
            d.stop()
        }
    }, [d, f]);
    let [p, m] = (0, $.useState)(() => bc(d));
    p.chat !== d && m(bc(d)), (0, $.useEffect)(() => {
        let e = !0,
            t = () => {
                if (!e) return;
                let t = bc(d);
                m(e => e.chat !== d || xc(e, t) ? e : t)
            },
            n = [d[`~registerMessagesCallback`](t, i), d[`~registerStatusCallback`](t), d[`~registerErrorCallback`](t)],
            r = bc(d);
        return m(e => xc(e, r) ? e : r), () => {
            e = !1, n.forEach(e => e())
        }
    }, [d, i]);
    let {
        messages: h,
        status: g,
        error: _
    } = p, v = (0, $.useCallback)(e => {
        typeof e == `function` && (e = e(d.messages)), d.messages = e
    }, [d]);
    return (0, $.useEffect)(() => {
        if (n) return yc({
            chat: d,
            registration: a.current
        })
    }, [n, d]), {
        get id() {
            return d.id
        },
        messages: h,
        setMessages: v,
        sendMessage: d.sendMessage,
        regenerate: d.regenerate,
        clearError: d.clearError,
        stop: d.stop,
        error: _,
        resumeStream: d.resumeStream,
        status: g,
        addToolResult: d.addToolOutput,
        addToolOutput: d.addToolOutput,
        addToolApprovalResponse: d.addToolApprovalResponse
    }
}
export {
    lc as n, Sc as t
};