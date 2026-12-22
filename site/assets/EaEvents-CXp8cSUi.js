import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    n as t,
    r as n
} from "./dist-u0zabGr-.js";
import {
    t as r
} from "./useQuery-DZX1ORc6.js";
import {
    t as i
} from "./useMutation-CPeVjqYG.js";
import {
    n as a
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    c as o,
    m as s
} from "./locale-C6Q0WA3I.js";
import {
    a as c
} from "./i18n-2qSmU8WZ.js";
import {
    t as l
} from "./bell-CDn1uUX_.js";
import {
    t as u
} from "./check-DUzLft2-.js";
import {
    t as d
} from "./shield-alert-DV3FW_he.js";
import {
    t as f
} from "./button-D_zBAAAP.js";
var p = e(),
    m = {
        daily: `diario`,
        weekly: `semanal`,
        monthly: `mensual`,
        total: `total`
    };

function h() {
    let {
        _tx: e,
        _intl: h,
        number: g,
        locale: _
    } = c(), v = a(), {
        data: y = []
    } = r({
        queryKey: [`ea-events`],
        queryFn: async () => {
            let {
                data: e
            } = await n.auth.getUser();
            if (!e.user) return [];
            let t = await n.from(`ea_notifications`).select(`id,read_at,event_id`).eq(`recipient_id`, e.user.id).order(`created_at`, {
                ascending: !1
            }).limit(10);
            if (t.error) throw t.error;
            let r = (t.data ?? []).map(e => e.event_id);
            if (!r.length) return [];
            let i = await n.from(`ea_events`).select(`*`).in(`id`, r).order(`created_at`, {
                ascending: !1
            });
            if (i.error) throw i.error;
            return (i.data ?? []).map(e => ({
                ...e,
                notice: t.data?.find(t => t.event_id === e.id)
            }))
        }
    }), b = i({
        mutationFn: async e => {
            let t = await n.from(`ea_notifications`).update({
                read_at: new Date().toISOString()
            }).eq(`id`, e);
            if (t.error) throw t.error
        },
        onSuccess: () => v.invalidateQueries({
            queryKey: [`ea-events`]
        }),
        onError: () => t.error(e(s.s76bf8f6184c1))
    });
    return y.length ? (0, p.jsxs)(`section`, {
        "aria-label": e(s.s932916099220),
        className: `my-6 border-y border-gold/40 bg-gold/5 py-4`,
        children: [(0, p.jsxs)(`h3`, {
            className: `flex items-center gap-2 text-sm font-semibold`,
            children: [(0, p.jsx)(l, {
                className: `h-4 w-4 text-gold`
            }), e(s.s932916099220)]
        }), (0, p.jsx)(`ul`, {
            className: `mt-3 divide-y`,
            children: e(y.map(t => (0, p.jsxs)(`li`, {
                className: `flex items-start gap-3 py-3`,
                children: [(0, p.jsx)(d, {
                    className: `h-5 w-5 shrink-0 text-loss`
                }), (0, p.jsxs)(`div`, {
                    className: `min-w-0 flex-1`,
                    children: [(0, p.jsx)(`p`, {
                        className: `text-sm font-semibold`,
                        children: e(t.type === `limit_hit` ? o(s.s7be3a2ad3f47, {
                            v0: m[t.which_limit]
                        }) : s.sa95552ddddc2)
                    }), (0, p.jsxs)(`p`, {
                        className: `mt-1 text-xs text-muted-foreground`,
                        children: [e(s.sebb174ba626a), ` `, e(Number(t.loss).toLocaleString(h)), ` `, ` `, e(s.s06db5a79d151), ` `, e(Number(t.limit_value).toLocaleString(h)), ` · `, e(t.closed_positions), ` `, ` `, e(s.s172126da78ee)]
                    }), (0, p.jsx)(`p`, {
                        className: `mt-1 text-xs text-muted-foreground`,
                        children: e(new Date(t.event_time).toLocaleString(h))
                    })]
                }), e(t.notice && !t.notice.read_at && (0, p.jsx)(f, {
                    size: `icon`,
                    variant: `outline`,
                    title: e(s.s02e1d92e825c),
                    "aria-label": e(s.s02e1d92e825c),
                    onClick: () => b.mutate(t.notice?.id ?? ``),
                    children: (0, p.jsx)(u, {})
                }))]
            }, t.id)))
        })]
    }) : null
}
export {
    h as t
};