import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t
} from "./link-7VJ9-hJf.js";
import {
    i as n
} from "./i18n-2qSmU8WZ.js";
import {
    t as r
} from "./lock-BRLSzuRK.js";
import {
    t as i
} from "./button-D_zBAAAP.js";
import {
    t as a
} from "./use-entitlement-5Ezer2vJ.js";
import {
    t as o
} from "./access-CDGqCeEK.js";
var s = e();

function c({
    compact: e = !1,
    className: c = ``
}) {
    let {
        locale: l,
        fill: u
    } = n(), d = o(l), f = a().plans ? `Desbloquea más con VIP o Premium` : u(d.cardTitle, {
        price: 3
    });
    return e ? (0, s.jsxs)(`div`, {
        "data-testid": `membership-card`,
        className: `grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-xl border border-primary/30 bg-primary/5 p-3 sm:flex ${c}`,
        children: [(0, s.jsx)(r, {
            className: `h-4 w-4 shrink-0 text-primary`,
            "aria-hidden": `true`
        }), (0, s.jsx)(`p`, {
            className: `min-w-0 text-sm font-semibold sm:flex-1`,
            children: f
        }), (0, s.jsx)(i, {
            asChild: !0,
            size: `sm`,
            className: `col-span-2 sm:col-span-1`,
            children: (0, s.jsx)(t, {
                to: `/dashboard/suscripcion`,
                children: d.cardCta
            })
        })]
    }) : (0, s.jsxs)(`section`, {
        "data-testid": `membership-card`,
        className: `mx-auto max-w-xl rounded-2xl border border-primary/30 bg-card p-6 text-center sm:p-8 ${c}`,
        children: [(0, s.jsx)(`span`, {
            className: `mx-auto grid h-12 w-12 place-items-center rounded-full bg-primary/10 text-primary`,
            children: (0, s.jsx)(r, {
                className: `h-5 w-5`,
                "aria-hidden": `true`
            })
        }), (0, s.jsx)(`h2`, {
            className: `mt-4 text-xl font-semibold sm:text-2xl`,
            children: f
        }), (0, s.jsx)(`p`, {
            className: `mt-3 text-sm text-muted-foreground`,
            children: d.cardText
        }), (0, s.jsx)(`p`, {
            className: `mt-2 text-sm text-muted-foreground`,
            children: d.cardKeeps
        }), (0, s.jsx)(i, {
            asChild: !0,
            className: `mt-5`,
            children: (0, s.jsx)(t, {
                to: `/dashboard/suscripcion`,
                children: d.cardCta
            })
        })]
    })
}
export {
    c as t
};