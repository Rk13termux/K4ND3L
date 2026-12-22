import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
var t = e();

function n({
    wallet: e
}) {
    let n = e.period,
        r = n.until ? new Date(n.until).toLocaleDateString(`es-CO`, {
            day: `numeric`,
            month: `long`,
            timeZone: `America/Bogota`
        }) : null;
    return (0, t.jsxs)(`div`, {
        className: `rounded-xl border bg-muted/20 p-3 text-sm`,
        "data-testid": `vip-credit-balance`,
        children: [(0, t.jsxs)(`p`, {
            children: [(0, t.jsxs)(`b`, {
                children: [e.vip.toLocaleString(`es-CO`), ` créditos por amigos`]
            }), ` · `, e.conserved.toLocaleString(`es-CO`), ` del resto de tu saldo`]
        }), (0, t.jsxs)(`p`, {
            className: `mt-1 text-xs text-muted-foreground`,
            children: [n.active && r ? `Mes VIP ${n.cycle} de ${n.cycles} · el saldo por amigos vuelve a 300 el ${r}.` : `Invita a un amigo para ganar un mes VIP y 300 créditos.`, ` Se suman a tu mismo saldo, sirven para el Reto y para análisis, y nunca pasan de 300 a la vez.`]
        })]
    })
}
export {
    n as t
};