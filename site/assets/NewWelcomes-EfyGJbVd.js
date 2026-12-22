import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    n as r,
    r as i
} from "./dist-u0zabGr-.js";
import {
    t as a
} from "./useServerFn-DeGsIdPT.js";
import {
    t as o
} from "./useQuery-DZX1ORc6.js";
import {
    t as s
} from "./useMutation-CPeVjqYG.js";
import {
    n as c
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    t as l,
    u
} from "./plans.functions-IsCUfBpa.js";
import {
    t as d
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as f
} from "./check-DUzLft2-.js";
import {
    t as p
} from "./clock-3-Dwv0pG3H.js";
import {
    t as m
} from "./message-circle-BQi9DCnG.js";
import {
    t as h
} from "./button-D_zBAAAP.js";
import {
    n as g
} from "./use-academy-DGQGQ2iS.js";
import {
    n as _,
    o as v,
    t as y
} from "./dialog-sXLqhDea.js";
import {
    t as b
} from "./CommunityChat--gVlw9UR.js";
var x = d(`user-round-plus`, [
        [`path`, {
            d: `M2 21a8 8 0 0 1 13.292-6`,
            key: `bjp14o`
        }],
        [`circle`, {
            cx: `10`,
            cy: `8`,
            r: `5`,
            key: `o932ke`
        }],
        [`path`, {
            d: `M19 16v6`,
            key: `tddt3s`
        }],
        [`path`, {
            d: `M22 19h-6`,
            key: `vcuq98`
        }]
    ]),
    S = e(t(), 1),
    C = n();

function w() {
    let e = a(u),
        t = a(l),
        n = c(),
        d = g().data?.owned?.id,
        w = o({
            queryKey: [`plan-welcomes`],
            queryFn: () => e(),
            enabled: !!d
        }),
        [T, E] = (0, S.useState)(null),
        D = s({
            mutationFn: e => t({
                data: {
                    id: e
                }
            }),
            onSuccess: () => void n.invalidateQueries({
                queryKey: [`plan-welcomes`]
            }),
            onError: e => r.error(e.message)
        });
    return (0, S.useEffect)(() => {
        if (!d) return;
        let e = i.channel(`welcomes-${d}-${crypto.randomUUID()}`).on(`postgres_changes`, {
            event: `INSERT`,
            schema: `public`,
            table: `plan_welcomes`,
            filter: `academy_id=eq.${d}`
        }, () => void n.invalidateQueries({
            queryKey: [`plan-welcomes`]
        })).on(`postgres_changes`, {
            event: `UPDATE`,
            schema: `public`,
            table: `plan_welcomes`,
            filter: `academy_id=eq.${d}`
        }, () => void n.invalidateQueries({
            queryKey: [`plan-welcomes`]
        })).subscribe();
        return () => {
            i.removeChannel(e)
        }
    }, [d, n]), (0, C.jsxs)(`section`, {
        className: `dash-card p-5 sm:p-6`,
        "data-testid": `new-welcomes`,
        children: [(0, C.jsxs)(`h2`, {
            className: `flex items-center gap-2 text-xl font-semibold`,
            children: [(0, C.jsx)(x, {
                className: `size-5 text-primary`
            }), `Nuevos por atender `, (0, C.jsx)(`span`, {
                className: `dash-chip ml-auto`,
                children: w.data?.length ?? 0
            })]
        }), (0, C.jsx)(`p`, {
            className: `mt-2 text-xs text-muted-foreground`,
            children: `Personas que llegaron sin enlace. Dales la bienvenida.`
        }), (0, C.jsx)(`ul`, {
            className: `mt-4 divide-y divide-border`,
            children: w.data?.map(e => (0, C.jsxs)(`li`, {
                className: `grid gap-3 py-4 sm:grid-cols-[minmax(0,1fr)_auto]`,
                children: [(0, C.jsxs)(`div`, {
                    children: [(0, C.jsxs)(`p`, {
                        className: `font-semibold`,
                        children: [e.name, e.city && (0, C.jsx)(`span`, {
                            className: `ml-2 text-xs font-normal text-muted-foreground`,
                            children: e.city
                        })]
                    }), (0, C.jsxs)(`p`, {
                        className: `mt-1 text-xs text-muted-foreground`,
                        children: [`Llegó por `, e.origin, ` · `, new Date(e.created_at).toLocaleDateString(`es-CO`)]
                    }), e.reminded_at && (0, C.jsxs)(`p`, {
                        className: `mt-2 flex items-center gap-1 text-xs text-warn`,
                        children: [(0, C.jsx)(p, {
                            size: 12
                        }), `Lleva más de 24 h esperando`]
                    })]
                }), (0, C.jsxs)(`div`, {
                    className: `flex flex-wrap gap-2`,
                    children: [(0, C.jsxs)(h, {
                        size: `sm`,
                        variant: `outline`,
                        onClick: () => E(e),
                        children: [(0, C.jsx)(m, {}), `Escribir`]
                    }), (0, C.jsxs)(h, {
                        size: `sm`,
                        disabled: D.isPending,
                        onClick: () => D.mutate(e.id),
                        children: [(0, C.jsx)(f, {}), `Atendido`]
                    })]
                })]
            }, e.id))
        }), !w.data?.length && (0, C.jsx)(`p`, {
            className: `mt-5 text-sm text-muted-foreground`,
            children: `No tienes bienvenidas pendientes.`
        }), w.isError && (0, C.jsx)(`p`, {
            role: `alert`,
            children: `No se pudo cargar la lista.`
        }), (0, C.jsx)(y, {
            open: !!T,
            onOpenChange: e => !e && E(null),
            children: (0, C.jsxs)(_, {
                children: [(0, C.jsxs)(v, {
                    children: [`Bienvenida · `, T?.name]
                }), T && (0, C.jsx)(b, {
                    academy: T.academy_id,
                    recipient: T.user_id,
                    name: `Chat con ${T.name}`
                })]
            })
        })]
    })
}
export {
    w as t
};