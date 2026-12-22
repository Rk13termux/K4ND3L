import {
    f as e,
    o as t,
    p as n,
    u as r
} from "./types-BUT_bzqT.js";
var i = [`gris`, `morado`, `dorado`, `verde`, `azul`, `cian`, `rosa`],
    a = {
        gris: `Gris suave`,
        morado: `Morado suave`,
        dorado: `Dorado suave`,
        verde: `Verde suave`,
        azul: `Azul suave`,
        cian: `Cian suave`,
        rosa: `Rosa suave`
    },
    o = t(i),
    s = {
        plans: {
            gratis: `gris`,
            vip: `morado`,
            premium: `dorado`
        },
        sizes: {
            200: `azul`,
            500: `morado`,
            1e3: `dorado`
        }
    };
r({
    plans: r({
        gratis: o,
        vip: o,
        premium: o
    }),
    sizes: e(n().regex(/^\d{1,7}$/), o)
});
var c = (e, t) => e.sizes[String(Math.round(t))] ?? `gris`,
    l = e => `${Math.round(e).toLocaleString(`es-CO`)} USD`,
    u = (e, t) => t === `premium` ? e.plans.premium : t === `vip` ? e.plans.vip : e.plans.gratis;
export {
    c as a, u as i, i as n, l as o, a as r, o as s, s as t
};