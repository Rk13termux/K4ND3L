import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t
} from "./useNavigate-DZKTlhbu.js";
import {
    t as n
} from "./use-entitlement-5Ezer2vJ.js";
import {
    n as r
} from "./MembershipPay-JTE3wdap.js";
import {
    t as i
} from "./BoldCheckout-DfOLw2ZL.js";
var a = e();

function o() {
    let e = n();
    return e.ready ? e.plans ? (0, a.jsxs)(`div`, {
        className: `space-y-5`,
        children: [(0, a.jsx)(`h1`, {
            className: `text-3xl font-semibold`,
            children: `Activar Premium`
        }), (0, a.jsx)(i, {}), (0, a.jsx)(r, {
            hideNoMethod: !0
        })]
    }) : (0, a.jsx)(t, {
        to: `/dashboard/suscripcion`,
        replace: !0
    }) : (0, a.jsx)(`div`, {
        className: `h-40 animate-pulse rounded-xl bg-muted/40`
    })
}
export {
    o as component
};