import {
    a as e,
    o as t,
    p as n,
    s as r,
    u as i
} from "./types-BUT_bzqT.js";
var a = `/dashboard/copy/empezar`,
    o = `tc-copy-start`,
    s = [`deriv`, `rules`, `mt5`, `hosting`],
    c = n().trim().regex(/^\d{4,20}$/),
    l = e(`step`, [i({
        step: r(`deriv`),
        choice: t([`nueva`, `existente`]),
        account: n().trim().max(40).regex(/^[A-Za-z0-9-]*$/).default(``)
    }), i({
        step: r(`mt5`),
        login: c,
        server: n().trim().min(3).max(80).regex(/^[\w .-]+$/)
    }), i({
        step: r(`hosting`),
        hosting: t([`tradecampus`, `vps`])
    })]),
    u = e => e.trim() || `____`,
    d = (e, t, n) => e.replace(`{code}`, t).replace(`{account}`, u(n)),
    f = (e, t, n) => e.replace(`{login}`, u(t)).replace(`{server}`, u(n));

function p(e, t) {
    let n = (e ?? ``).replace(/\D/g, ``);
    return `https://wa.me/${n.length>=7?n:``}?text=${encodeURIComponent(t)}`
}
export {
    f as a, d as i, a as n, p as o, s as r, l as s, o as t
};