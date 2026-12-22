import {
    l as e,
    p as t,
    u as n
} from "./types-BUT_bzqT.js";
import {
    r,
    t as i
} from "./credit-packs-B-I6IIOO.js";
var a = t().regex(/^(premium|pack_[a-z0-9_]{1,12})$/),
    o = {
        credits_500: `Paquete Arranque`,
        credits_1000: `Paquete Trader`,
        credits_2500: `Paquete Pro`
    },
    s = (e, t = i) => {
        if (e === `premium`) return `Premium mensual`;
        let n = t.find(t => t.id === e);
        return n ? r(n) : o[e] ?? e
    };
n({
    id: t().min(1).max(200),
    type: t().min(1).max(80),
    data: n({
        payment_id: t().min(1).max(200),
        amount: n({
            currency: t().max(12),
            total: e().nonnegative()
        }),
        metadata: n({
            reference: t().min(1).max(60)
        }).passthrough()
    }).passthrough()
}).passthrough();
var c = e => new Intl.NumberFormat(`es-CO`, {
        style: `currency`,
        currency: `COP`,
        maximumFractionDigits: 0
    }).format(e),
    l = e => `${(e/100).toLocaleString(`es-CO`,{minimumFractionDigits:2,maximumFractionDigits:2})} USD`,
    u = e => Math.round(e * 100),
    d = e => e.currency === `USD` && e.amount_usd_cents != null ? l(e.amount_usd_cents) : e.amount_cop == null ? `—` : c(e.amount_cop),
    f = (e, t) => e == null || !t ? null : `${e.toLocaleString(`es-CO`,{maximumFractionDigits:2})} ${t}`,
    p = (e = Date.now()) => new Date(e - 18e6).toISOString().slice(0, 7);

function m(e, t = Date.now()) {
    let n = e.filter(e => t - Date.parse(e.created_at) < 18e5).sort((e, t) => Date.parse(t.created_at) - Date.parse(e.created_at)),
        r = n.find(e => e.status === `paid`),
        i = r ? a.safeParse(r.product) : null;
    return r && i?.success ? {
        state: `paid`,
        product: i.data,
        credits: r.credits ?? 0
    } : n.some(e => e.status === `pending`) ? {
        state: `waiting`
    } : null
}
export {
    l as a, p as i, f as n, m as o, s as r, u as s, d as t
};