import {
    m as e
} from "./locale-C6Q0WA3I.js";
e.sf1a87869f9cd, e.s2c5a36b99975, e.sd6f6b6d36c5c;
var t = 14.99,
    n = e => `https://tradecampus.app/invita/${encodeURIComponent(e)}`,
    r = e => `Estoy usando TradeCampus para practicar y operar con mi cuenta Deriv; tiene un asistente, Bruno, que te acompaña y te ayuda a cuidar el riesgo. Te comparto 7 días VIP gratis: tradecampus.app/invita/${e}`;

function i(e, t = 30, n = 300) {
    let r = Math.max(0, Math.floor(e));
    return r ? `Ya sumaste ${r*t} días VIP con ${r} ${r===1?`amigo`:`amigos`}. Recibes ${n} créditos cada mes VIP, no todos de una vez; los no usados vencen.` : `Comparte tu camino. Cada amigo suma ${t} días VIP. Recibes ${n} créditos por mes VIP, sin acumular.`
}

function a(e, t = Date.now()) {
    let n = e => e ? Date.parse(e) : 0,
        r = (e, n) => ({
            until: e,
            kind: n,
            days: Math.max(1, Math.ceil((e - t) / 864e5))
        });
    if (e.level === `premium`) return n(e.paidUntil) > t ? r(n(e.paidUntil), `pago`) : n(e.boldGraceUntil) > t ? r(n(e.boldGraceUntil), `gracia`) : null;
    if (e.level !== `vip`) return null;
    let i = n(e.trialUntil),
        a = n(e.vip?.until);
    return i > t && i >= a ? r(i, `prueba`) : a > t ? r(a, `amigos`) : i > t ? r(i, `prueba`) : null
}

function o(e) {
    if (!e) return ``;
    let t = new Date(e.until).toLocaleDateString(`es-CO`, {
            day: `numeric`,
            month: `short`,
            timeZone: `America/Bogota`
        }),
        n = `${e.days} ${e.days===1?`día`:`días`}`;
    return e.kind === `prueba` ? `prueba gratis hasta el ${t} · ${n}` : e.kind === `gracia` ? `días de gracia hasta el ${t} · ${n}` : `vence el ${t} · ${n}`
}
export {
    o as a, a as i, i as n, n as o, r, t
};