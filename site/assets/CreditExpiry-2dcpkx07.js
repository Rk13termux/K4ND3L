import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    n as t,
    t as n
} from "./createServerFn-1WoW48TW.js";
import {
    t as r
} from "./link-7VJ9-hJf.js";
import {
    t as i
} from "./useServerFn-DeGsIdPT.js";
import {
    t as a
} from "./auth-middleware-JDjVgB0Q.js";
import {
    t as o
} from "./useQuery-DZX1ORc6.js";
import {
    t as s
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as c
} from "./coins-6i-BgGAa.js";
import {
    a as l
} from "./bruno-tour-BKwzm-0E.js";
var u = s(`radar`, [
        [`path`, {
            d: `M19.07 4.93A10 10 0 0 0 6.99 3.34`,
            key: `z3du51`
        }],
        [`path`, {
            d: `M4 6h.01`,
            key: `oypzma`
        }],
        [`path`, {
            d: `M2.29 9.62A10 10 0 1 0 21.31 8.35`,
            key: `qzzz0`
        }],
        [`path`, {
            d: `M16.24 7.76A6 6 0 1 0 8.23 16.67`,
            key: `1yjesh`
        }],
        [`path`, {
            d: `M12 18h.01`,
            key: `mhygvu`
        }],
        [`path`, {
            d: `M17.99 11.66A6 6 0 0 1 15.77 16.67`,
            key: `1u2y91`
        }],
        [`circle`, {
            cx: `12`,
            cy: `12`,
            r: `2`,
            key: `1c9p78`
        }],
        [`path`, {
            d: `m13.41 10.59 5.66-5.66`,
            key: `mhq4k0`
        }]
    ]),
    d = n({
        method: `GET`
    }).middleware([a]).handler(t(`cec358ccc455ba253d1a6528dc6a01b3c726b33822173d02a1e509be75c61365`));

function f(e, t, n) {
    let r = `${l(e,n)} ${e===1?`crédito`:`créditos`}`;
    if (!t || t.amount <= 0) return r;
    let i = new Intl.DateTimeFormat(`es-CO`, {
            day: `2-digit`,
            month: `2-digit`,
            timeZone: `America/Bogota`
        }).formatToParts(new Date(t.at)),
        a = e => i.find(t => t.type === e)?.value ?? ``;
    return `${r} · ${t.amount<e?`los próximos ${l(t.amount,n)} vencen`:`vencen`} el ${a(`day`).padStart(2,`0`)}/${a(`month`).padStart(2,`0`)}`
}
var p = e();

function m() {
    let e = i(d);
    return o({
        queryKey: [`wallet`],
        queryFn: () => e(),
        staleTime: 3e4,
        refetchOnWindowFocus: !0
    })
}

function h() {
    let e = m();
    if (!e.data) return null;
    let t = f(e.data.balance, e.data.next, `es`);
    return (0, p.jsxs)(r, {
        to: `/dashboard/suscripcion`,
        className: `dash-chip min-w-0 text-foreground`,
        title: t,
        "aria-label": t,
        "data-testid": `credit-chip`,
        children: [(0, p.jsx)(c, {
            className: `h-3.5 w-3.5 shrink-0 text-gold`
        }), (0, p.jsx)(`span`, {
            className: `truncate md:hidden`,
            children: l(e.data.balance, `es`)
        }), (0, p.jsx)(`span`, {
            className: `hidden truncate md:inline`,
            children: t
        })]
    })
}

function g() {
    let e = m();
    return e.data ? (0, p.jsxs)(`div`, {
        className: `rounded-xl border bg-muted/20 p-3 text-sm`,
        "data-testid": `credit-expiry`,
        children: [(0, p.jsx)(`p`, {
            className: `font-semibold`,
            children: f(e.data.balance, e.data.next, `es`)
        }), (0, p.jsx)(`p`, {
            className: `mt-1 text-xs text-muted-foreground`,
            children: e.data.neverExpires ? `Tus créditos no vencen.` : `Cada carga vence 30 días después de recibirla y se gastan primero los que vencen antes. Los créditos por amigos no pasan de 300 a la vez.`
        })]
    }) : null
}
export {
    g as n, u as r, h as t
};