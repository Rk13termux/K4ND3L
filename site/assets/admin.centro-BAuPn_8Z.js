import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t
} from "./link-7VJ9-hJf.js";
import {
    n,
    t as r
} from "./admin.centro-ClHU3NKW.js";
import {
    t as i
} from "./use-profile-DHP0gbI3.js";
var a = e();

function o() {
    let {
        vista: e
    } = r.useSearch(), o = r.useNavigate(), s = i();
    return s.isPending ? (0, a.jsx)(`p`, {
        className: `grid min-h-dvh place-items-center text-sm text-muted-foreground`,
        role: `status`,
        children: `Cargando…`
    }) : s.data?.isAdmin ? (0, a.jsx)(n, {
        view: e ?? `resumen`,
        onView: e => void o({
            to: `.`,
            search: e === `resumen` ? {} : {
                vista: e
            },
            replace: !0
        })
    }) : (0, a.jsx)(`div`, {
        className: `grid min-h-dvh place-items-center p-6 text-center`,
        children: (0, a.jsxs)(`div`, {
            children: [(0, a.jsx)(`h1`, {
                className: `text-lg font-bold`,
                children: `Solo para administradores`
            }), (0, a.jsx)(`p`, {
                className: `mt-2 text-sm text-muted-foreground`,
                children: `Esta sección no está disponible para tu cuenta.`
            }), (0, a.jsx)(t, {
                to: `/dashboard`,
                className: `mt-4 inline-block text-sm font-semibold text-primary underline`,
                children: `Volver al panel`
            })]
        })
    })
}
export {
    o as component
};