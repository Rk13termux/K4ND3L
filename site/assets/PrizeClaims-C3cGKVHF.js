import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    n as r
} from "./dist-u0zabGr-.js";
import {
    t as i
} from "./useServerFn-DeGsIdPT.js";
import {
    t as a
} from "./useQuery-DZX1ORc6.js";
import {
    t as o
} from "./useMutation-CPeVjqYG.js";
import {
    n as s
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    t as c
} from "./button-D_zBAAAP.js";
import {
    t as l
} from "./input-Dd2LDwMy.js";
import {
    c as u,
    i as d,
    l as f,
    s as p,
    t as m
} from "./PrizesPage-DC_6QjTR.js";
var h = e(t(), 1),
    g = n(),
    _ = e => new Date(e).toLocaleDateString(`es-CO`, {
        day: `2-digit`,
        month: `2-digit`,
        year: `numeric`,
        timeZone: `America/Bogota`
    });

function v({
    claim: e,
    admin: t
}) {
    let n = i(f),
        a = s(),
        [u, p] = (0, h.useState)(``),
        [v, y] = (0, h.useState)(``),
        b = o({
            mutationFn: t => n({
                data: {
                    id: e.id,
                    action: t,
                    note: u,
                    hash: v
                }
            }),
            onSuccess: (e, t) => {
                if (!e.ok) {
                    r.error(t === `rechazar` ? `Escribe el motivo del rechazo.` : t === `enviar` ? `Pega el hash de la transacción.` : `No se pudo guardar.`);
                    return
                }
                r.success(t === `aprobar` ? `Retiro aprobado` : t === `enviar` ? `Marcado como enviado` : `Retiro rechazado`), a.invalidateQueries({
                    queryKey: [`prize-claims`]
                })
            },
            onError: e => r.error(e.message)
        });
    return (0, g.jsxs)(`li`, {
        className: `space-y-3 p-4`,
        "data-testid": `prize-claim-row`,
        children: [(0, g.jsxs)(`div`, {
            className: `grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3`,
            children: [(0, g.jsxs)(`div`, {
                className: `min-w-0`,
                children: [(0, g.jsx)(`p`, {
                    className: `truncate font-semibold`,
                    children: e.user
                }), e.email && (0, g.jsx)(`p`, {
                    className: `truncate text-xs text-muted-foreground`,
                    children: e.email
                }), (0, g.jsxs)(`p`, {
                    className: `mt-1 text-sm`,
                    children: [(0, g.jsx)(`span`, {
                        className: `font-mono`,
                        children: e.number
                    }), ` · cuenta `, e.size.toLocaleString(`es-CO`), ` USD · nivel `, e.level, ` · `, (0, g.jsxs)(`b`, {
                        children: [e.amount, ` USD`]
                    })]
                }), (0, g.jsxs)(`p`, {
                    className: `mt-1 text-sm text-muted-foreground`,
                    children: [`USDT · `, d[e.network], ` · `, _(e.at)]
                }), (0, g.jsx)(`p`, {
                    className: `mt-1 break-all font-mono text-xs`,
                    children: e.address
                }), e.hash && (0, g.jsxs)(`p`, {
                    className: `mt-1 break-all font-mono text-xs text-success`,
                    children: [`Hash: `, e.hash]
                }), e.reason && (0, g.jsxs)(`p`, {
                    className: `mt-1 text-sm text-destructive`,
                    children: [`Motivo: `, e.reason]
                })]
            }), (0, g.jsx)(m, {
                status: e.status
            })]
        }), t && e.status === `procesando` && (0, g.jsxs)(`div`, {
            className: `grid gap-2 sm:grid-cols-[auto_minmax(0,1fr)_auto]`,
            children: [(0, g.jsx)(c, {
                disabled: b.isPending,
                onClick: () => b.mutate(`aprobar`),
                children: `Aprobar`
            }), (0, g.jsx)(l, {
                "aria-label": `Motivo del rechazo`,
                placeholder: `Motivo del rechazo`,
                value: u,
                onChange: e => p(e.target.value)
            }), (0, g.jsx)(c, {
                variant: `outline`,
                disabled: b.isPending || u.trim().length < 3,
                onClick: () => b.mutate(`rechazar`),
                children: `Rechazar`
            })]
        }), t && e.status === `aprobado` && (0, g.jsxs)(`div`, {
            className: `grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]`,
            children: [(0, g.jsx)(l, {
                "aria-label": `Hash de la transacción`,
                className: `font-mono text-xs`,
                placeholder: `Pega el hash de la transacción`,
                value: v,
                onChange: e => y(e.target.value)
            }), (0, g.jsx)(c, {
                disabled: b.isPending || v.trim().length < 10,
                onClick: () => b.mutate(`enviar`),
                children: `Marcar como enviado`
            }), (0, g.jsx)(l, {
                "aria-label": `Motivo del rechazo`,
                placeholder: `Motivo del rechazo`,
                value: u,
                onChange: e => p(e.target.value)
            }), (0, g.jsx)(c, {
                variant: `outline`,
                disabled: b.isPending || u.trim().length < 3,
                onClick: () => b.mutate(`rechazar`),
                children: `Rechazar`
            })]
        })]
    })
}

function y({
    academy: e
}) {
    let t = !e,
        n = i(p),
        r = i(u),
        o = a({
            queryKey: [`prize-claims`, e ?? `admin`],
            queryFn: () => e ? r({
                data: {
                    academy: e
                }
            }) : n(),
            refetchInterval: 6e4
        }),
        s = (o.data ?? []).filter(e => e.status === `procesando` || e.status === `aprobado`).length;
    return (0, g.jsxs)(`section`, {
        className: `dash-card mt-6 p-0`,
        "data-testid": `prize-claims`,
        children: [(0, g.jsxs)(`header`, {
            className: `border-b p-5`,
            children: [(0, g.jsxs)(`h2`, {
                className: `text-xl font-semibold`,
                children: [`Premios 10X`, s > 0 && (0, g.jsxs)(`span`, {
                    className: `ml-2 rounded-full bg-warn/20 px-2 py-0.5 text-xs font-semibold text-warn`,
                    children: [s, ` por atender`]
                })]
            }), (0, g.jsx)(`p`, {
                className: `mt-1 text-sm text-muted-foreground`,
                children: t ? `Solicitudes de retiro. Aprueba, envía el USDT y pega el hash para que el estudiante lo vea.` : `Retiros de tu comunidad. Solo el administrador aprueba y marca como enviado.`
            })]
        }), o.isPending ? (0, g.jsx)(`div`, {
            className: `m-5 h-24 animate-pulse rounded-xl bg-muted/40`
        }) : o.isError ? (0, g.jsx)(`p`, {
            className: `p-5 text-sm text-destructive`,
            children: `No se pudieron leer los retiros.`
        }) : o.data.length ? (0, g.jsx)(`ul`, {
            className: `divide-y`,
            children: o.data.map(e => (0, g.jsx)(v, {
                claim: e,
                admin: t
            }, e.id))
        }) : (0, g.jsx)(`p`, {
            className: `p-5 text-sm text-muted-foreground`,
            children: `Todavía no hay solicitudes de retiro.`
        })]
    })
}
export {
    y as t
};