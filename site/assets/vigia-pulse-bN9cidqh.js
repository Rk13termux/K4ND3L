import {
    l as e,
    n as t,
    p as n,
    r,
    u as i
} from "./types-BUT_bzqT.js";
var a = i({
        familia: n().catch(`Estrategia`),
        tf: e().int().positive().catch(60),
        lados: t(n()).catch([])
    }),
    o = i({
        simbolo: n(),
        nombre: n(),
        reglas: t(a).catch([]),
        precio: e().finite().nullable().catch(null),
        serie: t(e().finite()).catch([]),
        serie_tf: e().int().positive().catch(300)
    }),
    s = i({
        grupo: n(),
        broker: n().catch(``),
        instrumentos: t(o).catch([])
    }),
    c = i({
        id: n(),
        familia: n().catch(``),
        simbolo: n(),
        nombre: n(),
        tf: e().int().positive().catch(60),
        lado: n().catch(``),
        vela: e().nullable().catch(null),
        enviado: n().catch(``),
        texto: n().catch(``)
    });
i({
    externo: n().catch(``),
    ahora: n().catch(``),
    ultima_revision: n().nullable().catch(null),
    en_linea: r().catch(!1),
    telegram: r().catch(!1),
    graficos: e().int().nonnegative().catch(0),
    mercados: t(s).catch([]),
    avisos: t(c).catch([])
});

function l(e) {
    return e === 86400 ? `D1` : e >= 3600 && e % 3600 == 0 ? `H${e/3600}` : e >= 60 && e % 60 == 0 ? `M${e/60}` : `${e} s`
}

function u(e, t) {
    return !Number.isFinite(e) || e <= 0 ? 0 : e - Math.floor(t / 1e3) % e
}

function d(e, t) {
    return e.map((e, t) => ({
        notice: e,
        index: t
    })).filter(({
        notice: e
    }) => e.id.length > 0 && !t.has(e.id)).sort((e, t) => (Date.parse(e.notice.enviado) || 0) - (Date.parse(t.notice.enviado) || 0) || e.index - t.index).map(({
        notice: e
    }) => e)
}
var f = e => e.replaceAll(`&`, `&amp;`).replaceAll(`<`, `&lt;`).replaceAll(`>`, `&gt;`).replaceAll(`"`, `&quot;`).replaceAll(`'`, `&#039;`);

function p(e) {
    return e.split(/(<[^>]*>)/g).map(e => {
        if (!e.startsWith(`<`)) return f(e);
        let t = e.match(/^<(\/?)(b|i|code)\b[^>]*>$/i);
        return t ? `<${t[1]}${t[2]?.toLowerCase()}>` : ``
    }).join(``)
}
export {
    l as i, u as n, p as r, d as t
};