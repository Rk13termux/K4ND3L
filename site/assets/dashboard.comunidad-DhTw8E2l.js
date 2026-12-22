import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t
} from "./useNavigate-DZKTlhbu.js";
import {
    n
} from "./use-academy-DGQGQ2iS.js";
import {
    t as r
} from "./use-entitlement-5Ezer2vJ.js";
import {
    t as i
} from "./MembershipCard-Rg9HA03y.js";
import {
    t as a
} from "./CommunityChat--gVlw9UR.js";
var o = e();

function s() {
    let e = n(),
        s = r(),
        c = e.data?.belongs;
    return !s.ready || e.isPending ? (0, o.jsx)(`div`, {
        className: `h-40 animate-pulse rounded-xl bg-muted/40`
    }) : s.plans ? c ? (0, o.jsxs)(`div`, {
        className: `space-y-6`,
        children: [(0, o.jsx)(`h1`, {
            className: `text-3xl font-semibold`,
            children: `Mi comunidad`
        }), s.can(`master_group`) ? (0, o.jsx)(a, {
            academy: c.id,
            recipient: null
        }) : (0, o.jsxs)(`div`, {
            className: `space-y-2`,
            children: [(0, o.jsx)(`h2`, {
                className: `text-lg font-semibold`,
                children: `Grupo Premium`
            }), (0, o.jsx)(i, {
                compact: !0
            })]
        }), (0, o.jsx)(a, {
            academy: c.id,
            recipient: c.owner_id,
            name: `Chat con mi master`
        }), (0, o.jsxs)(`section`, {
            className: `space-y-2`,
            children: [(0, o.jsx)(`h2`, {
                className: `text-lg font-semibold`,
                children: `Asistencia TradeCampus 1 a 1`
            }), s.can(`assistance`) ? (0, o.jsxs)(`p`, {
                className: `text-sm text-muted-foreground`,
                children: [`Soporte directo del equipo TradeCampus para resolver de inmediato tus dudas con la plataforma. `, (0, o.jsx)(`a`, {
                    className: `font-semibold text-primary underline`,
                    href: `/copy#asistencia`,
                    children: `Elegir horario`
                })]
            }) : (0, o.jsx)(i, {
                compact: !0
            })]
        })]
    }) : (0, o.jsx)(`p`, {
        className: `text-sm text-muted-foreground`,
        children: `No tienes academia asignada.`
    }) : (0, o.jsx)(t, {
        to: `/dashboard`,
        replace: !0
    })
}
export {
    s as component
};