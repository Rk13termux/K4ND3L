import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t
} from "./link-7VJ9-hJf.js";
import {
    t as n
} from "./invita._code-BqE3NJ11.js";
var r = e();

function i() {
    let {
        code: e
    } = n.useParams();
    return (0, r.jsxs)(`main`, {
        className: `mx-auto grid min-h-dvh max-w-xl content-center gap-6 px-6 text-center`,
        children: [(0, r.jsx)(`span`, {
            className: `dash-label`,
            children: `TRADECAMPUS · UNA INVITACIÓN PARA TI`
        }), (0, r.jsx)(`h1`, {
            className: `text-4xl font-semibold`,
            children: `Tu trading, acompañado.`
        }), (0, r.jsx)(`p`, {
            className: `text-muted-foreground`,
            children: `Empieza con 7 días VIP y 80 créditos para analizar tus gráficos. Conecta tu cuenta MT5 y conoce a Bruno, tu compañero de gestión del riesgo.`
        }), (0, r.jsx)(t, {
            className: `rounded-xl bg-primary px-6 py-4 font-semibold text-primary-foreground`,
            to: `/auth`,
            search: {
                registro: !0,
                ref: e
            },
            children: `Aceptar invitación`
        }), (0, r.jsx)(`small`, {
            className: `text-muted-foreground`,
            children: `Herramientas de lectura y gestión del riesgo. No garantizan resultados.`
        })]
    })
}
export {
    i as component
};