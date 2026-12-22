import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    n as r,
    t as i
} from "./createServerFn-1WoW48TW.js";
import {
    i as a
} from "./i18n-2qSmU8WZ.js";
import {
    t as o
} from "./check-DUzLft2-.js";
import {
    t as s
} from "./circle-BuF_g_mK.js";
import {
    t as c
} from "./eye-off-BPJMWtys.js";
import {
    t as l
} from "./eye-C9KY8Gv7.js";
import {
    t as u
} from "./button-D_zBAAAP.js";
import {
    t as d
} from "./input-Dd2LDwMy.js";
import {
    t as f
} from "./label-CV-cQwek.js";
var p = e(t(), 1);

function m(e) {
    let t = /\p{Ll}/u.test(e),
        n = /\p{Lu}/u.test(e),
        r = /\d/.test(e),
        i = /[^\p{L}\d\s]/u.test(e),
        a = [t, n, r, i].filter(Boolean).length,
        o = [...e].length >= 8 && e.length <= 128,
        s = a >= 3,
        c = e.length > 0 && !/(.)\1\1/su.test(e),
        l = o && s && c;
    return {
        length: o,
        lower: t,
        upper: n,
        digit: r,
        special: i,
        kinds: a,
        kindsOk: s,
        noRepeat: c,
        ok: l,
        strength: l ? [...e].length >= 12 && a === 4 ? `fuerte` : `media` : `debil`
    }
}
var h = e => m(e).ok,
    g = i({
        method: `POST`
    }).handler(r(`ce111ea433463052a8061ede26b460ac70a21c5bc2b01de11a1161f35b566ea2`)),
    _ = n(),
    v = {
        es: {
            length: `Al menos 8 caracteres`,
            kinds: `Al menos 3 de estos 4:`,
            lower: `Letras minúsculas (a-z)`,
            upper: `Letras mayúsculas (A-Z)`,
            digit: `Números (0-9)`,
            special: `Caracteres especiales (por ejemplo !@#$%^&*)`,
            repeat: `No más de 2 caracteres idénticos seguidos`,
            strength: `Fuerza`,
            debil: `Débil`,
            media: `Media`,
            fuerte: `Fuerte`,
            show: `Mostrar contraseña`,
            hide: `Ocultar contraseña`,
            met: `cumplido`,
            pending: `pendiente`,
            rejected: `La contraseña no cumple las reglas de seguridad.`
        },
        en: {
            length: `At least 8 characters`,
            kinds: `At least 3 of these 4:`,
            lower: `Lowercase letters (a-z)`,
            upper: `Uppercase letters (A-Z)`,
            digit: `Numbers (0-9)`,
            special: `Special characters (for example !@#$%^&*)`,
            repeat: `No more than 2 identical characters in a row`,
            strength: `Strength`,
            debil: `Weak`,
            media: `Medium`,
            fuerte: `Strong`,
            show: `Show password`,
            hide: `Hide password`,
            met: `met`,
            pending: `pending`,
            rejected: `The password does not meet the security rules.`
        },
        "pt-BR": {
            length: `Pelo menos 8 caracteres`,
            kinds: `Pelo menos 3 destes 4:`,
            lower: `Letras minúsculas (a-z)`,
            upper: `Letras maiúsculas (A-Z)`,
            digit: `Números (0-9)`,
            special: `Caracteres especiais (por exemplo !@#$%^&*)`,
            repeat: `No máximo 2 caracteres idênticos seguidos`,
            strength: `Força`,
            debil: `Fraca`,
            media: `Média`,
            fuerte: `Forte`,
            show: `Mostrar senha`,
            hide: `Ocultar senha`,
            met: `cumprido`,
            pending: `pendente`,
            rejected: `A senha não cumpre as regras de segurança.`
        }
    },
    y = e => v[e === `en` || e === `pt-BR` ? e : `es`];

function b({
    ok: e,
    children: t,
    sub: n,
    words: r
}) {
    return (0, _.jsxs)(`li`, {
        className: `grid grid-cols-[auto_minmax(0,1fr)] items-start gap-2 ${n?`pl-6`:``} ${e?`text-success`:`text-muted-foreground`}`,
        "data-met": e,
        children: [e ? (0, _.jsx)(o, {
            className: `mt-0.5 h-4 w-4 shrink-0`,
            "aria-hidden": !0
        }) : (0, _.jsx)(s, {
            className: `mt-0.5 h-4 w-4 shrink-0`,
            "aria-hidden": !0
        }), (0, _.jsxs)(`span`, {
            children: [t, (0, _.jsxs)(`span`, {
                className: `sr-only`,
                children: [` · `, e ? r.met : r.pending]
            })]
        })]
    })
}

function x({
    password: e,
    id: t
}) {
    let {
        locale: n
    } = a(), r = y(n), i = m(e), o = e ? i.strength === `fuerte` ? 3 : i.strength === `media` ? 2 : 1 : 0, s = o === 3 ? `bg-success` : o === 2 ? `bg-warn` : `bg-destructive`;
    return (0, _.jsxs)(`div`, {
        id: t,
        className: `space-y-2 rounded-lg border bg-muted/20 p-3 text-sm`,
        "data-testid": `password-checklist`,
        "aria-live": `polite`,
        children: [(0, _.jsxs)(`div`, {
            className: `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3`,
            children: [(0, _.jsx)(`div`, {
                className: `grid grid-cols-3 gap-1`,
                role: `img`,
                "aria-label": `${r.strength}: ${o?r[i.strength]:`—`}`,
                children: [1, 2, 3].map(e => (0, _.jsx)(`span`, {
                    className: `h-1.5 rounded-full ${o>=e?s:`bg-muted`}`
                }, e))
            }), (0, _.jsx)(`span`, {
                className: `text-xs font-semibold`,
                "data-testid": `password-strength`,
                children: o ? r[i.strength] : r.strength
            })]
        }), (0, _.jsxs)(`ul`, {
            className: `space-y-1.5`,
            children: [(0, _.jsx)(b, {
                ok: i.length,
                words: r,
                children: r.length
            }), (0, _.jsx)(b, {
                ok: i.kindsOk,
                words: r,
                children: r.kinds
            }), (0, _.jsx)(b, {
                ok: i.lower,
                sub: !0,
                words: r,
                children: r.lower
            }), (0, _.jsx)(b, {
                ok: i.upper,
                sub: !0,
                words: r,
                children: r.upper
            }), (0, _.jsx)(b, {
                ok: i.digit,
                sub: !0,
                words: r,
                children: r.digit
            }), (0, _.jsx)(b, {
                ok: i.special,
                sub: !0,
                words: r,
                children: r.special
            }), (0, _.jsx)(b, {
                ok: i.noRepeat,
                words: r,
                children: r.repeat
            })]
        })]
    })
}

function S({
    id: e,
    label: t,
    value: n,
    onChange: r,
    placeholder: i
}) {
    let {
        locale: o
    } = a(), s = y(o), [m, h] = (0, p.useState)(!1);
    return (0, _.jsxs)(`div`, {
        className: `space-y-2`,
        children: [(0, _.jsx)(f, {
            htmlFor: e,
            children: t
        }), (0, _.jsxs)(`div`, {
            className: `relative`,
            children: [(0, _.jsx)(d, {
                id: e,
                name: e,
                type: m ? `text` : `password`,
                required: !0,
                minLength: 8,
                maxLength: 128,
                autoComplete: `new-password`,
                value: n,
                onChange: e => r(e.target.value),
                placeholder: i,
                "aria-describedby": `${e}-rules`,
                className: `pr-12`
            }), (0, _.jsx)(u, {
                type: `button`,
                variant: `ghost`,
                size: `icon`,
                className: `absolute right-0 top-0 text-muted-foreground`,
                "aria-label": m ? s.hide : s.show,
                title: m ? s.hide : s.show,
                "aria-controls": e,
                "aria-pressed": m,
                onClick: () => h(e => !e),
                children: m ? (0, _.jsx)(c, {}) : (0, _.jsx)(l, {})
            })]
        }), (0, _.jsx)(x, {
            password: n,
            id: `${e}-rules`
        })]
    })
}
export {
    h as a, g as i, x as n, y as r, S as t
};