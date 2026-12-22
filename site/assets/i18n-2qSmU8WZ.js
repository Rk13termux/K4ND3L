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
    c as a,
    d as o,
    o as s,
    p as c,
    r as l,
    t as u,
    u as d
} from "./locale-C6Q0WA3I.js";
import {
    t as f
} from "./preload-helper-Czpn1I53.js";
var p = e(t(), 1);

function m(e, t) {
    let n = new Map(Object.entries(e).map(([e, n]) => [n, t[e] ?? n])),
        r = Object.entries(e).filter(([, e]) => /\{v\d+\}/.test(e)).map(([e, n]) => {
            let r = [],
                i = n.split(/(\{v\d+\})/).map(e => /^\{v\d+\}$/.test(e) ? (r.push(e.slice(1, -1)), `([\\s\\S]*?)`) : e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`));
            return {
                regex: RegExp(`^${i.join(``)}$`),
                names: r,
                text: t[e] ?? n
            }
        });

    function i(e, t = 0) {
        let o = n.get(e);
        if (o !== void 0) return o;
        if (t > 3) return e;
        let s = /^(\d{1,2}:\d{2}(?::\d{2})?\s+)(.+)$/.exec(e);
        if (s?.[1] && s[2]) return s[1] + i(s[2], t + 1);
        for (let n of r) {
            let r = n.regex.exec(e);
            if (r) return a(n.text, Object.fromEntries(n.names.map((e, n) => [e, i(r[n + 1] ?? ``, t + 1)])))
        }
        return e
    }
    return function(e) {
        return typeof e == `string` ? i(e) : e
    }
}

function h(e, t, n = {}) {
    let r = e instanceof Date ? e : new Date(e);
    return Number.isFinite(r.getTime()) ? new Intl.DateTimeFormat(u[t], n).format(r) : `—`
}

function g(e, t, n = `USD`, r = 2) {
    return new Intl.NumberFormat(u[t], {
        style: `currency`,
        currency: n,
        currencyDisplay: `code`,
        minimumFractionDigits: r,
        maximumFractionDigits: r
    }).format(e)
}
var _ = n(),
    v = {
        es: c
    },
    y = {
        en: () => f(() => import(`./en-9MGek0iX.js`).then(e => e.en), []),
        "pt-BR": () => f(() => import(`./pt-BR-D83nWPdu.js`).then(e => e.ptBR), [])
    },
    b = new Map;

function x(e) {
    if (v[e] || e === `es`) return Promise.resolve();
    let t = b.get(e);
    return t || (t = y[e]().then(t => {
        v[e] = t
    }).finally(() => b.delete(e)), b.set(e, t)), t
}
var S = {
    es: c,
    get en() {
        return v.en ?? c
    },
    get "pt-BR"() {
        return v[`pt-BR`] ?? c
    }
};
if (typeof document < `u`) {
    let e = o(document.documentElement.dataset.locale ?? null) ?? o(document.documentElement.lang || null);
    e && await x(e).catch(() => void 0)
}
var C = (0, p.createContext)(null);

function w(e) {
    try {
        localStorage.setItem(s, e)
    } catch {}
    document.cookie = `${l}=${encodeURIComponent(e)}; path=/; max-age=31536000; SameSite=Lax`, document.documentElement.dataset.locale = e
}

function T(e, t, n, r) {
    let i = u[e],
        o = (e, t = 2) => e.toLocaleString(i, {
            minimumFractionDigits: t,
            maximumFractionDigits: t
        });
    return {
        locale: e,
        preferred: t,
        translated: n,
        t: S[e],
        fill: a,
        setLocale: r,
        number: o,
        money: (e, t = {}) => `${t.sign?e>=0?`+`:`−`:``}${o(t.sign?Math.abs(e):e,t.digits??2)} USD`
    }
}

function E({
    detected: e,
    translated: t,
    onChange: n,
    children: a
}) {
    let [s, c] = (0, p.useState)(e), l = (0, p.useCallback)((e, t) => {
        x(e).then(() => {
            c(e), t?.()
        }, () => r.error(S.es.profileLocale.error))
    }, []);
    (0, p.useEffect)(() => l(e), [e, l]);
    let u = (0, p.useCallback)(e => {
        l(e, () => {
            w(e), n?.(e)
        }), i.auth.getSession().then(({
            data: t
        }) => {
            t.session && i.auth.updateUser({
                data: {
                    locale: e
                }
            }).then(({
                error: t
            }) => {
                t && r.error(S[e].profileLocale.error)
            })
        })
    }, [n, l]);
    (0, p.useEffect)(() => {
        let e = e => {
            if (d(window.location.pathname)) return;
            let t = o(typeof e?.locale == `string` ? e.locale : null);
            t && l(t, () => w(t))
        };
        i.auth.getSession().then(({
            data: t
        }) => e(t.session?.user.user_metadata));
        let {
            data: t
        } = i.auth.onAuthStateChange((t, n) => {
            t === `SIGNED_IN` && e(n?.user.user_metadata)
        });
        return () => t.subscription.unsubscribe()
    }, [l]);
    let f = (0, p.useMemo)(() => T(t ? s : `es`, s, t, u), [s, t, u]);
    return (0, _.jsx)(C.Provider, {
        value: f,
        children: a
    })
}
var D = T(`es`, `es`, !1, () => {});

function O() {
    return (0, p.useContext)(C) ?? D
}

function k() {
    let e = O(),
        t = (0, p.useMemo)(() => m(c.internal, e.t.internal), [e.t]);
    return {
        ...e,
        _tx: t,
        _intl: u[e.locale],
        number: (t, n = 2) => t == null ? `—` : e.number(t, n),
        dateTime: (t, n) => h(t, e.locale, n),
        currency: (t, n = `USD`, r = 2) => g(t, e.locale, n, r)
    }
}
export {
    k as a, O as i, E as n, x as r, S as t
};