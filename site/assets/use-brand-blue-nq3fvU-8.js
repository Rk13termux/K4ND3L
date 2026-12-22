import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t as r
} from "./input-Dd2LDwMy.js";
var i = e => String.fromCodePoint(...[...e].map(e => 127462 + e.charCodeAt(0) - 65)),
    a = (e, t, n, r, a = r) => ({
        iso: e,
        name: t,
        dial: n,
        flag: i(e),
        min: r,
        max: a
    }),
    o = [a(`CO`, `Colombia`, `57`, 10), a(`MX`, `México`, `52`, 10), a(`EC`, `Ecuador`, `593`, 9), a(`PE`, `Perú`, `51`, 9), a(`VE`, `Venezuela`, `58`, 10), a(`CL`, `Chile`, `56`, 9), a(`AR`, `Argentina`, `54`, 10, 11), a(`BO`, `Bolivia`, `591`, 8), a(`PA`, `Panamá`, `507`, 8), a(`CR`, `Costa Rica`, `506`, 8), a(`GT`, `Guatemala`, `502`, 8), a(`HN`, `Honduras`, `504`, 8), a(`SV`, `El Salvador`, `503`, 8), a(`NI`, `Nicaragua`, `505`, 8), a(`DO`, `República Dominicana`, `1`, 10), a(`PR`, `Puerto Rico`, `1`, 10), a(`PY`, `Paraguay`, `595`, 9), a(`UY`, `Uruguay`, `598`, 8, 9), a(`BR`, `Brasil`, `55`, 10, 11), a(`US`, `Estados Unidos`, `1`, 10), a(`CA`, `Canadá`, `1`, 10), a(`ES`, `España`, `34`, 9), a(`PT`, `Portugal`, `351`, 9), a(`GB`, `Reino Unido`, `44`, 10), a(`FR`, `Francia`, `33`, 9), a(`DE`, `Alemania`, `49`, 10, 11), a(`IT`, `Italia`, `39`, 9, 10)];

function s(e) {
    return o.find(t => t.iso === e) ?? o[0]
}

function c(e, t) {
    let n = o.find(t => t.iso === e);
    if (!n) return null;
    let r = t.replace(/\D/g, ``);
    return t.trim().startsWith(`+`) && r.startsWith(n.dial) && (r = r.slice(n.dial.length)), r = r.replace(/^0+/, ``), r.length < n.min || r.length > n.max || e === `CO` && !r.startsWith(`3`) ? null : `+${n.dial}${r}`
}
var l = n();

function u({
    value: e,
    onChange: t,
    id: n = `phone`,
    disabled: i = !1
}) {
    let a = s(e.country);
    return (0, l.jsxs)(`div`, {
        className: `grid grid-cols-[auto_minmax(0,1fr)] gap-2`,
        children: [(0, l.jsxs)(`label`, {
            className: `relative flex h-10 shrink-0 items-center gap-1.5 rounded-md border bg-background px-3 text-sm`,
            children: [(0, l.jsx)(`span`, {
                "aria-hidden": `true`,
                children: a.flag
            }), (0, l.jsxs)(`span`, {
                className: `font-mono`,
                children: [`+`, a.dial]
            }), (0, l.jsx)(`select`, {
                "aria-label": `Código de país`,
                "data-testid": `phone-country`,
                disabled: i,
                value: e.country,
                onChange: n => t({
                    ...e,
                    country: n.target.value
                }),
                className: `absolute inset-0 cursor-pointer opacity-0`,
                children: o.map(e => (0, l.jsxs)(`option`, {
                    value: e.iso,
                    children: [e.flag, ` `, e.name, ` (+`, e.dial, `)`]
                }, e.iso))
            })]
        }), (0, l.jsx)(r, {
            id: n,
            name: n,
            type: `tel`,
            inputMode: `tel`,
            autoComplete: `tel-national`,
            disabled: i,
            placeholder: e.country === `CO` ? `300 123 4567` : `Número de celular`,
            value: e.number,
            onChange: n => t({
                ...e,
                number: n.target.value
            })
        })]
    })
}
var d = `tc-phone`;

function f(e) {
    try {
        localStorage.setItem(d, JSON.stringify(e))
    } catch {}
}

function p() {
    try {
        let e = JSON.parse(localStorage.getItem(d) ?? `null`);
        if (e && typeof e.country == `string` && typeof e.number == `string`) return e
    } catch {}
    return {
        country: `CO`,
        number: ``
    }
}
var m = e(t(), 1);

function h() {
    (0, m.useEffect)(() => {
        let e = document.documentElement;
        return e.classList.add(`brand-blue`), () => e.classList.remove(`brand-blue`)
    }, [])
}
export {
    c as a, p as i, u as n, f as r, h as t
};