import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    r
} from "./dist-u0zabGr-.js";
import {
    t as i
} from "./useQuery-DZX1ORc6.js";
import {
    c as a
} from "./locale-C6Q0WA3I.js";
import {
    a as o
} from "./i18n-2qSmU8WZ.js";
import {
    t as s
} from "./panel-B45SdA5N.js";
import {
    t as c
} from "./utils-B6KiDbIe.js";
import {
    r as l
} from "./ea-version-CIhU4HOX.js";
var u = e(t(), 1),
    d = n();

function f({
    className: e
}) {
    let {
        locale: t
    } = o(), n = s(t).sync, {
        data: f
    } = i({
        queryKey: [`mt5`],
        queryFn: async () => (await r.from(`mt5_accounts`).select(`*`).neq(`status`, `deleted`).order(`created_at`)).data ?? []
    }), [p, m] = (0, u.useState)(() => Date.now());
    if ((0, u.useEffect)(() => {
            let e = setInterval(() => m(Date.now()), 1e3);
            return () => clearInterval(e)
        }, []), !f?.length) return null;
    let h = f.map(e => e.last_sync).filter(e => !!e).sort().at(-1) ?? null,
        g = l(h, p),
        _ = g ? g.seconds < 90 ? a(n.s, {
            n: g.seconds
        }) : g.seconds < 5400 ? a(n.min, {
            n: Math.round(g.seconds / 60)
        }) : g.seconds < 172800 ? a(n.h, {
            n: Math.round(g.seconds / 3600)
        }) : a(n.d, {
            n: Math.round(g.seconds / 86400)
        }) : ``;
    return (0, d.jsxs)(`span`, {
        role: `status`,
        className: c(`inline-flex items-center gap-2 font-mono text-xs text-muted-foreground`, e),
        children: [(0, d.jsx)(`span`, {
            className: c(`h-2 w-2 shrink-0 rounded-full`, g?.live ? `bg-profit` : `bg-muted-foreground/50`),
            "aria-hidden": `true`
        }), (0, d.jsx)(`span`, {
            suppressHydrationWarning: !0,
            children: g ? a(n.ago, {
                t: _
            }) : n.none
        })]
    })
}
export {
    f as t
};