import {
    l as e,
    n as t,
    p as n,
    u as r
} from "./types-BUT_bzqT.js";
import {
    s as i
} from "./ui-colors-6Bmjm_VI.js";
var a = [{
        id: `pack_arranque`,
        name: `Arranque`,
        credits: 500,
        cents: 799,
        color: `verde`
    }, {
        id: `pack_trader`,
        name: `Trader`,
        credits: 1e3,
        cents: 1399,
        color: `azul`
    }, {
        id: `pack_pro`,
        name: `Pro`,
        credits: 2e3,
        cents: 2599,
        color: `morado`
    }, {
        id: `pack_elite`,
        name: `Élite`,
        credits: 3500,
        cents: 4199,
        color: `dorado`
    }],
    o = r({
        id: n().regex(/^pack_[a-z0-9_]{1,12}$/),
        name: n().trim().min(1).max(30),
        credits: e().int().positive().max(1e6),
        cents: e().int().positive().max(1e6),
        color: i
    });
r({
    premium: e().int().positive().max(1e6),
    packs: t(o).min(1).max(8).refine(e => new Set(e.map(e => e.id)).size === e.length, `paquete_repetido`)
});
var s = e => `Paquete ${e.name}`,
    c = e => e.toLocaleString(`es-CO`),
    l = e => `${(e/100).toLocaleString(`es-CO`,{minimumFractionDigits:2,maximumFractionDigits:2})} USD`;

function u(e, t) {
    if (!(t > 0) || !e.length) return null;
    let n = e.filter(e => e.credits >= t).sort((e, t) => e.credits - t.credits || e.cents - t.cents)[0];
    if (n) return {
        pack: n,
        spare: n.credits - t,
        stillMissing: 0
    };
    let r = [...e].sort((e, t) => t.credits - e.credits || e.cents - t.cents)[0];
    return {
        pack: r,
        spare: 0,
        stillMissing: t - r.credits
    }
}

function d(e, t, n) {
    let r = Math.max(0, t - n),
        i = u(e, r);
    if (!i) return null;
    let a = `Te faltan ${c(r)} créditos`,
        o = l(i.pack.cents),
        d = i.stillMissing > 0 ? `${a} · el ${s(i.pack)} suma ${c(i.pack.credits)} y aún te faltarían ${c(i.stillMissing)} · ${o}` : i.spare > 0 ? `${a} · el ${s(i.pack)} te alcanza y te sobran ${c(i.spare)} · ${o}` : `${a} · el ${s(i.pack)} te alcanza justo · ${o}`;
    return {
        missing: r,
        ...i,
        text: d
    }
}
export {
    d as n, s as r, a as t
};