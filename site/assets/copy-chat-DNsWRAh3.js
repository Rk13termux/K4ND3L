import {
    o as e,
    p as t,
    u as n
} from "./types-BUT_bzqT.js";
var r = `tc-copy-chat`,
    i = [`/copy`, `/`],
    a = [`nuevo`, `contactado`, `registrado`],
    o = (e = new Date) => e.toISOString().slice(0, 10);

function s(e, n, r) {
    try {
        let i = JSON.parse(e ?? `null`),
            a = typeof i?.session == `string` && t().uuid().safeParse(i.session).success ? i.session : r();
        return {
            day: n,
            count: i?.day === n && typeof i.count == `number` && Number.isFinite(i.count) ? Math.max(0, Math.floor(i.count)) : 0,
            session: a
        }
    } catch {
        return {
            day: n,
            count: 0,
            session: r()
        }
    }
}
var c = e => Math.max(0, 20 - e.count);
n({
    nombre: t().trim().min(2).max(120),
    contacto: t().trim().min(5).max(160).refine(e => /@/.test(e) || e.replace(/\D/g, ``).length >= 7, `contacto`),
    nota: t().trim().max(500).optional()
}), n({
    sessionId: t().uuid(),
    locale: e([`es`, `en`, `pt-BR`]).default(`es`),
    page: e(i).default(`/copy`)
});

function l(e) {
    let t = e.split(`
`),
        n = [];
    return {
        text: t.filter(e => {
            let t = e.trim();
            if (!t.startsWith(`>>`)) return !0;
            for (let e of t.slice(2).split(`|`)) {
                let t = e.trim().replace(/^[«"“]|[»"”]$/g, ``);
                t && t.length <= 60 && n.length < 3 && n.push(t)
            }
            return !1
        }).join(`
`).trimEnd(),
        chips: n
    }
}
export {
    s as a, c as i, a as n, l as o, o as r, r as t
};