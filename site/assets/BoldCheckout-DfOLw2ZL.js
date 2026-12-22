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
} from "./coins-6i-BgGAa.js";
import {
    t as s
} from "./credit-card-DxsaiKFE.js";
import {
    t as c
} from "./lock-BRLSzuRK.js";
import {
    t as l
} from "./triangle-alert-C8-780wK.js";
import {
    t as u
} from "./button-D_zBAAAP.js";
import {
    r as d
} from "./credit-packs-B-I6IIOO.js";
import {
    a as f,
    r as p,
    t as m
} from "./bold-eYQp-Fdd.js";
import {
    r as h,
    t as g
} from "./bold.functions-D-vZbMNi.js";
import {
    t as _
} from "./VipCreditBalance-DnuD_e15.js";
var v = e(),
    y = {
        pending: `Pendiente`,
        paid: `Pagado`,
        rejected: `Rechazado`,
        cancelled: `Cancelado`
    },
    b = {
        faltan_llaves_bold: `Faltan las llaves de Bold`,
        sin_academia: `Tu cuenta necesita estar vinculada a una academia para activar Premium.`,
        bold_no_disponible: `Bold no está disponible en este momento. Intenta de nuevo.`,
        no_se_pudo_crear_la_orden: `No se pudo crear la compra. Intenta de nuevo.`,
        solo_premium: `Los paquetes de créditos son para Premium. Activa Premium primero.`,
        producto_invalido: `Ese paquete ya no está disponible.`,
        no_se_pudo_guardar_el_enlace: `No se pudo preparar el enlace de pago. Intenta de nuevo.`
    };

function x() {
    let e = n(h),
        x = n(g);
    a();
    let S = r({
            queryKey: [`bold-catalog`],
            queryFn: () => e(),
            refetchInterval: 15e3
        }),
        C = i({
            mutationFn: e => x({
                data: {
                    product: e
                }
            }),
            onSuccess: e => {
                if (!e.ok) {
                    t.error(b[e.code] ?? `No se pudo iniciar el pago`);
                    return
                }
                window.location.assign(e.url)
            },
            onError: () => t.error(`No se pudo iniciar el pago`)
        });
    if (S.isPending) return (0, v.jsx)(`div`, {
        className: `h-48 animate-pulse rounded-xl bg-muted/40`
    });
    if (S.isError || !S.data) return (0, v.jsx)(`p`, {
        role: `alert`,
        className: `text-sm text-muted-foreground`,
        children: `No se pudieron cargar los pagos con Bold.`
    });
    let w = S.data,
        T = Date.now(),
        E = w.membership?.paid_until ? Date.parse(w.membership.paid_until) : 0,
        D = w.membership?.bold_grace_until ? Date.parse(w.membership.bold_grace_until) : 0,
        O = E > T,
        k = !O && D > T,
        A = !O || E - T < 432e6;
    return (0, v.jsxs)(`section`, {
        className: `dash-card space-y-5 p-5`,
        "data-testid": `bold-checkout`,
        children: [(0, v.jsxs)(`div`, {
            className: `flex flex-wrap items-start justify-between gap-3`,
            children: [(0, v.jsxs)(`div`, {
                children: [(0, v.jsxs)(`h2`, {
                    className: `flex items-center gap-2 text-xl font-semibold`,
                    children: [(0, v.jsx)(s, {
                        className: `text-primary`
                    }), A ? `Pagos con Bold` : `Comprar más créditos`]
                }), (0, v.jsx)(`p`, {
                    className: `mt-1 text-sm text-muted-foreground`,
                    children: A ? `Tarjeta y métodos de Bold · precios en dólares (USD). Bold convierte a tu moneda al pagar.` : `Tu Premium está activo hasta el ${new Date(E).toLocaleDateString(`es-CO`,{day:`numeric`,month:`long`,timeZone:`America/Bogota`})}. Suma créditos para abrir más cuentas del Reto 10X o analizar más gráficos con Bruno. Precios en dólares (USD); Bold convierte a tu moneda al pagar.`
                })]
            }), (0, v.jsxs)(`span`, {
                className: `inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary`,
                children: [(0, v.jsx)(o, {
                    size: 14
                }), w.balance.toLocaleString(`es-CO`), ` créditos`]
            })]
        }), w.creditWallet && (0, v.jsx)(_, {
            wallet: w.creditWallet
        }), !w.configured && (0, v.jsxs)(`p`, {
            className: `flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-sm`,
            role: `status`,
            "data-testid": `bold-missing-keys`,
            children: [(0, v.jsx)(l, {
                className: `mt-0.5 shrink-0 text-amber-500`,
                size: 18
            }), (0, v.jsxs)(`span`, {
                children: [(0, v.jsx)(`b`, {
                    children: `Faltan las llaves de Bold.`
                }), ` Los botones se activarán cuando estén guardadas; todavía no se puede cobrar.`]
            })]
        }), A && (0, v.jsxs)(`article`, {
            className: `rounded-xl border border-primary/30 bg-primary/5 p-4`,
            "data-testid": `bold-premium`,
            children: [(0, v.jsxs)(`div`, {
                className: `flex flex-wrap items-center justify-between gap-3`,
                children: [(0, v.jsxs)(`div`, {
                    children: [(0, v.jsx)(`h3`, {
                        className: `font-semibold`,
                        children: `Premium mensual`
                    }), (0, v.jsx)(`p`, {
                        className: `text-sm text-muted-foreground`,
                        children: `30 días + 1.000 créditos del mes`
                    })]
                }), (0, v.jsx)(`strong`, {
                    className: `text-xl`,
                    children: f(w.catalog.premium)
                })]
            }), k && (0, v.jsxs)(`p`, {
                className: `mt-3 text-sm text-amber-500`,
                children: [`Estás en los 3 días de gracia, hasta `, new Date(D).toLocaleDateString(`es-CO`), `.`]
            }), (0, v.jsx)(u, {
                className: `mt-4 w-full sm:w-auto`,
                disabled: !w.configured || C.isPending,
                onClick: () => C.mutate(`premium`),
                children: C.isPending ? `Preparando…` : O ? `Renovar` : `Activar Premium`
            })]
        }), (0, v.jsxs)(`div`, {
            id: `creditos`,
            children: [A && (0, v.jsx)(`h3`, {
                className: `font-semibold`,
                children: `Comprar créditos`
            }), !w.premium && (0, v.jsxs)(`p`, {
                className: `mt-3 flex flex-wrap items-center gap-2 rounded-lg border border-border bg-muted/30 p-3 text-sm`,
                "data-testid": `packs-locked`,
                children: [(0, v.jsx)(c, {
                    size: 16,
                    className: `shrink-0 text-muted-foreground`
                }), (0, v.jsxs)(`span`, {
                    children: [`Los paquetes son para Premium ·`, ` `]
                }), (0, v.jsx)(`button`, {
                    type: `button`,
                    className: `font-semibold text-primary underline-offset-4 hover:underline disabled:opacity-50`,
                    disabled: !w.configured || C.isPending,
                    onClick: () => C.mutate(`premium`),
                    children: `Activar Premium`
                })]
            }), (0, v.jsx)(`div`, {
                className: `mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4`,
                children: w.catalog.packs.map(e => (0, v.jsxs)(`article`, {
                    className: `tone-card rounded-xl p-4 ${w.premium?``:`opacity-70`}`,
                    "data-tone": e.color,
                    children: [(0, v.jsx)(`h4`, {
                        className: `tone-text font-semibold`,
                        children: d(e)
                    }), (0, v.jsxs)(`p`, {
                        className: `mt-1 text-sm text-muted-foreground`,
                        children: [e.credits.toLocaleString(`es-CO`), ` créditos`]
                    }), (0, v.jsx)(`strong`, {
                        className: `mt-3 block`,
                        children: f(e.cents)
                    }), (0, v.jsx)(u, {
                        className: `mt-3 w-full`,
                        variant: `outline`,
                        "aria-label": `Comprar ${d(e)}`,
                        disabled: !w.configured || C.isPending || !w.premium,
                        onClick: () => C.mutate(e.id),
                        children: w.premium ? `Comprar` : (0, v.jsxs)(v.Fragment, {
                            children: [(0, v.jsx)(c, {}), `Solo Premium`]
                        })
                    })]
                }, e.id))
            })]
        }), w.orders.length > 0 && (0, v.jsxs)(`div`, {
            children: [(0, v.jsx)(`h3`, {
                className: `font-semibold`,
                children: `Tus compras recientes`
            }), (0, v.jsx)(`ul`, {
                className: `mt-2 divide-y text-sm`,
                children: w.orders.slice(0, 5).map(e => (0, v.jsxs)(`li`, {
                    className: `flex flex-wrap items-center justify-between gap-2 py-2`,
                    children: [(0, v.jsxs)(`span`, {
                        children: [p(e.product, w.catalog.packs), ` `, (0, v.jsxs)(`span`, {
                            className: `text-muted-foreground`,
                            children: [`· `, m(e)]
                        })]
                    }), (0, v.jsx)(`span`, {
                        className: e.status === `paid` ? `text-success` : `text-muted-foreground`,
                        children: y[e.status] ?? e.status
                    })]
                }, e.id))
            })]
        })]
    })
}
export {
    x as t
};