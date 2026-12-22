import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    n as t
} from "./dist-u0zabGr-.js";
import {
    t as n
} from "./useServerFn-DeGsIdPT.js";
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
    t as o
} from "./locale-C6Q0WA3I.js";
import {
    i as s
} from "./i18n-2qSmU8WZ.js";
import {
    n as c
} from "./copy-panel.functions-BX3rsNCj.js";
import {
    t as l
} from "./start-Bi3ojV1t.js";
import {
    n as u,
    r as d,
    t as f
} from "./AccountMoveAdmin-Bo9-l2T4.js";
import {
    a as p,
    i as m,
    n as h
} from "./copy-start.functions-CoPcGJTT.js";
import {
    t as g
} from "./button-D_zBAAAP.js";
import {
    t as _
} from "./copy-mUiKIENH.js";
import {
    t as v
} from "./use-profile-DHP0gbI3.js";
import {
    t as y
} from "./MonthHome-BkS905Nh.js";
var b = e(),
    x = [`copy-start-admin`];

function S() {
    let {
        locale: e,
        fill: c
    } = s(), u = l(e).admin, d = a(), f = n(h), _ = n(m), v = r({
        queryKey: x,
        queryFn: () => f(),
        refetchInterval: 5e3
    }), y = i({
        mutationFn: e => _({
            data: e
        }),
        onSuccess: () => {
            t.success(u.saved), d.invalidateQueries({
                queryKey: x
            })
        },
        onError: e => t.error(e.message)
    });
    if (v.error) return null;
    let S = v.data ?? [],
        C = S.filter(e => e.hosting === `tradecampus` && e.hosting_status === `pendiente`).length,
        w = new Intl.DateTimeFormat(o[e], {
            dateStyle: `medium`,
            timeStyle: `short`
        });
    return (0, b.jsxs)(`section`, {
        className: `dash-card space-y-4 p-6`,
        children: [(0, b.jsxs)(`div`, {
            className: `flex flex-wrap items-start justify-between gap-3`,
            children: [(0, b.jsxs)(`div`, {
                className: `flex items-start gap-3`,
                children: [(0, b.jsx)(p, {
                    className: `mt-1 h-5 w-5 shrink-0 text-primary`
                }), (0, b.jsxs)(`div`, {
                    children: [(0, b.jsx)(`h2`, {
                        className: `text-xl font-semibold`,
                        children: u.title
                    }), (0, b.jsx)(`p`, {
                        className: `mt-1 text-sm text-muted-foreground`,
                        children: u.sub
                    })]
                })]
            }), C > 0 && (0, b.jsx)(`span`, {
                className: `rounded-full bg-warn/15 px-3 py-1 text-sm font-medium text-warn`,
                children: c(u.pendingCount, {
                    n: String(C)
                })
            })]
        }), v.isPending ? null : S.length === 0 ? (0, b.jsx)(`p`, {
            className: `text-sm text-muted-foreground`,
            children: u.empty
        }) : (0, b.jsx)(`ul`, {
            className: `divide-y divide-border`,
            children: S.map(e => (0, b.jsxs)(`li`, {
                className: `grid gap-3 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center`,
                children: [(0, b.jsxs)(`div`, {
                    className: `min-w-0 space-y-1 text-sm`,
                    children: [(0, b.jsxs)(`p`, {
                        className: `truncate text-base font-semibold`,
                        children: [e.name || u.noName, e.phone ? (0, b.jsx)(`span`, {
                            className: `ml-2 font-mono text-xs font-normal text-muted-foreground`,
                            children: e.phone
                        }) : null]
                    }), (0, b.jsxs)(`p`, {
                        className: `text-muted-foreground`,
                        children: [e.deriv_choice === `existente` ? u.derivExisting : e.deriv_choice === `nueva` ? u.derivNew : u.derivNone, e.deriv_account ? ` · ${u.derivAccount} ${e.deriv_account}` : ``]
                    }), e.mt5_login && (0, b.jsxs)(`p`, {
                        className: `break-all font-mono text-xs`,
                        children: [u.account, ` `, e.mt5_login, ` · `, e.mt5_server, e.code ? ` · ${u.code} ${e.code}` : ``]
                    }), (0, b.jsxs)(`p`, {
                        className: e.hosting_status === `pendiente` ? `text-warn` : e.hosting_status === `instalado` ? `text-profit` : `text-muted-foreground`,
                        children: [e.hosting === `vps` ? u.vps : e.hosting_status === `instalado` ? u.instalado : e.hosting_status === `pendiente` ? u.pendiente : u.none, e.hosting_requested_at ? ` · ${w.format(new Date(e.hosting_requested_at))}` : ``]
                    })]
                }), e.hosting === `tradecampus` && (0, b.jsx)(g, {
                    variant: e.hosting_status === `instalado` ? `ghost` : `default`,
                    disabled: y.isPending,
                    onClick: () => y.mutate({
                        user_id: e.user_id,
                        status: e.hosting_status === `instalado` ? `pendiente` : `instalado`
                    }),
                    children: e.hosting_status === `instalado` ? u.markPending : u.markInstalled
                })]
            }, e.user_id))
        })]
    })
}

function C() {
    let {
        data: e
    } = v(), {
        locale: t
    } = s(), i = _(t), a = n(c), o = r({
        queryKey: [`copy-access`],
        queryFn: () => a()
    });
    return o.isPending ? null : o.data?.copyManager ? (0, b.jsxs)(`div`, {
        className: `space-y-6`,
        children: [(0, b.jsx)(`h1`, {
            className: `text-3xl font-semibold`,
            children: i.admin
        }), (0, b.jsx)(y, {}), (0, b.jsx)(S, {}), (0, b.jsx)(u, {}), e?.isAdmin && (0, b.jsx)(f, {}), e?.isAdmin && (0, b.jsx)(d, {})]
    }) : (0, b.jsx)(`p`, {
        className: `text-muted-foreground`,
        children: i.unavailable
    })
}
export {
    C as component
};