import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t
} from "./link-7VJ9-hJf.js";
import {
    t as n
} from "./useServerFn-DeGsIdPT.js";
import {
    t as r
} from "./useQuery-DZX1ORc6.js";
import {
    t as i
} from "./locale-C6Q0WA3I.js";
import {
    i as a
} from "./i18n-2qSmU8WZ.js";
import {
    i as o
} from "./copy-panel.functions-BX3rsNCj.js";
import {
    t as s
} from "./arrow-left-C5iNi338.js";
import {
    t as c
} from "./button-D_zBAAAP.js";
import {
    t as l
} from "./copy-mUiKIENH.js";
import {
    t as u
} from "./dashboard.pagar._invoiceId-CVF-vbpq.js";
import {
    n as d
} from "./CopyFee-3cRYvSYe.js";
import {
    t as f
} from "./copy-receipt-f53VEW5h.js";
import {
    t as p
} from "./CopyPay-CF21X2Qz.js";
var m = e();

function h() {
    let {
        invoiceId: e
    } = u.useParams(), {
        locale: h,
        fill: g
    } = a(), _ = l(h), v = i[h], y = n(o), b = r({
        queryKey: [`copy-panel`],
        queryFn: () => y(),
        refetchInterval: 5e3
    }), x = b.data?.invoices.find(t => t.id === e), S = b.data?.accounts.find(e => e.id === x?.account_id)?.login ?? ``, C = new Intl.NumberFormat(v, {
        style: `currency`,
        currency: `USD`
    });
    return (0, m.jsxs)(`div`, {
        className: `copy-step mx-auto w-full max-w-[720px] space-y-5`,
        children: [(0, m.jsx)(c, {
            asChild: !0,
            variant: `ghost`,
            className: `px-0`,
            children: (0, m.jsxs)(t, {
                to: `/dashboard/facturas`,
                children: [(0, m.jsx)(s, {}), _.payBack]
            })
        }), (0, m.jsxs)(`header`, {
            children: [(0, m.jsx)(`p`, {
                className: `dash-label`,
                children: `TradeCampus / COPY`
            }), (0, m.jsx)(`h1`, {
                className: `mt-2 text-3xl font-semibold`,
                children: _.payTitle
            }), x && (0, m.jsxs)(`p`, {
                className: `mt-2 text-muted-foreground`,
                children: [g(_.invoiceOpen, {
                    period: x.period,
                    amount: C.format(x.amount)
                }), S ? ` · MT5 ${S}` : ``]
            })]
        }), b.isPending ? (0, m.jsx)(`p`, {
            role: `status`,
            className: `text-muted-foreground`,
            children: _.loading
        }) : b.error ? (0, m.jsx)(`p`, {
            role: `alert`,
            className: `text-loss`,
            children: b.error.message
        }) : x ? (0, m.jsxs)(`section`, {
            className: `dash-card space-y-5 p-5 sm:p-7`,
            children: [(0, m.jsx)(`div`, {
                className: `border-b border-border pb-5`,
                children: (0, m.jsx)(d, {
                    invoice: x
                })
            }), (0, m.jsx)(p, {
                invoice: x,
                methods: b.data.paymentMethods,
                onReceipt: () => void f(x, _, v, S)
            })]
        }) : (0, m.jsx)(`p`, {
            className: `text-muted-foreground`,
            children: _.payNotFound
        })]
    })
}
export {
    h as component
};