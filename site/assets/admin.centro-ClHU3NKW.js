const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/admin.centro-BAuPn_8Z.js", "assets/jsx-runtime-BpzPEenQ.js", "assets/rolldown-runtime-Dd_uD5pT.js", "assets/link-7VJ9-hJf.js", "assets/useSelector-DZeiFFIE.js", "assets/useRouter-BKyEUoUu.js", "assets/use-profile-DHP0gbI3.js", "assets/dist-u0zabGr-.js", "assets/useQuery-DZX1ORc6.js", "assets/QueryClientProvider-CtCuCb3o.js", "assets/session-user-DFndHF35.js"]))) => i.map(i => d[i]);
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
    n as i,
    t as a
} from "./createServerFn-1WoW48TW.js";
import {
    n as o,
    t as s
} from "./lazyRouteComponent-CMmVYlGs.js";
import {
    t as c
} from "./useServerFn-DeGsIdPT.js";
import {
    t as l
} from "./auth-middleware-JDjVgB0Q.js";
import {
    t as u
} from "./useQuery-DZX1ORc6.js";
import {
    t as d
} from "./useMutation-CPeVjqYG.js";
import {
    n as f
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    t as p
} from "./preload-helper-Czpn1I53.js";
import {
    t as m
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as h
} from "./badge-check-BdEEfDA9.js";
import {
    t as g
} from "./bell-CDn1uUX_.js";
import {
    t as _
} from "./coins-6i-BgGAa.js";
import {
    t as ee
} from "./crown-BpKphD7A.js";
import {
    t as te
} from "./eye-C9KY8Gv7.js";
import {
    t as ne
} from "./refresh-cw-C8_ZnEoi.js";
import {
    t as re
} from "./trophy-BO1ZxXRs.js";
import {
    t as v
} from "./user-plus-CNNogsQi.js";
import {
    t as y
} from "./wallet-Cws1vQEr.js";
import {
    t as b
} from "./button-D_zBAAAP.js";
import {
    t as x
} from "./input-Dd2LDwMy.js";
import {
    t as S
} from "./switch-8LafqpRW.js";
import {
    _ as C,
    a as w,
    i as ie,
    r as ae,
    s as oe,
    t as se,
    v as ce
} from "./BarChart-Clp1nM9I.js";
var T = e(t(), 1),
    le = [`tiktok`, `instagram`, `whatsapp`, `telegram`, `google`, `facebook`, `youtube`, `referido`, `directo`, `otro`],
    E = {
        tiktok: `TikTok`,
        instagram: `Instagram`,
        whatsapp: `WhatsApp`,
        telegram: `Telegram`,
        google: `Google`,
        facebook: `Facebook`,
        youtube: `YouTube`,
        referido: `Enlace de referido`,
        directo: `Directo`,
        otro: `Otro sitio`
    };

function ue(e) {
    let t = (e ?? ``).toLowerCase().split(`:`)[0] ?? ``;
    return !t || t === `localhost` || /^\d+\.\d+\.\d+\.\d+$/.test(t) ? !1 : !/(^|[.-])preview--|lovableproject\.com$|\.lovable\.dev$|sandbox/.test(t)
}

function de(e) {
    return e.startsWith(`/`) && !e.startsWith(`/api/`) && !e.startsWith(`/admin/`) && !e.startsWith(`/lovable/`)
}
var fe = [`registro`, `compra`, `pago_manual`, `retiro_premio`, `campana`],
    D = {
        registro: {
            title: `Nuevo registro`,
            hint: `Cada persona que crea su cuenta.`
        },
        compra: {
            title: `Compra aprobada`,
            hint: `Pagos confirmados por Bold o en cripto.`
        },
        pago_manual: {
            title: `Pago manual o plan a mano`,
            hint: `Pagos aplicados y planes cambiados desde Administración.`
        },
        retiro_premio: {
            title: `Retiro o premio por pagar`,
            hint: `Retiros de masters y premios del Reto 10X.`
        },
        campana: {
            title: `Visita desde una campaña nueva`,
            hint: `La primera visita de cada campaña que aún no habías visto.`
        }
    },
    O = {
        gratis: `Gratis`,
        vip: `VIP`,
        prueba: `Prueba`,
        premium: `Premium`
    };
new Intl.DateTimeFormat(`en-CA`, {
    timeZone: `America/Bogota`,
    year: `numeric`,
    month: `2-digit`,
    day: `2-digit`
});
var pe = m(`shopping-bag`, [
        [`path`, {
            d: `M16 10a4 4 0 0 1-8 0`,
            key: `1ltviw`
        }],
        [`path`, {
            d: `M3.103 6.034h17.794`,
            key: `awc11p`
        }],
        [`path`, {
            d: `M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z`,
            key: `o988cm`
        }]
    ]),
    k = a({
        method: `GET`
    }).middleware([l]).handler(i(`f1c3adb70ea2003e3f6aea8e6960d8037f34c82f8b38f3f66764c3f11c9be67b`)),
    A = a({
        method: `GET`
    }).middleware([l]).handler(i(`bf1dfc64c8e485c6e047d347007be90a48da9896d442b37f0988456d0aea61ce`)),
    j = a({
        method: `POST`
    }).middleware([l]).handler(i(`0f443e6fe277fd28cf9a0f2b4b4a6e6bddee823958949ca9974593bcaaf534f8`)),
    M = n(),
    N = {
        background: `var(--card)`,
        border: `1px solid var(--border)`,
        borderRadius: 10,
        fontSize: 12,
        color: `var(--foreground)`
    },
    P = e => `${Number(e.slice(8,10))}/${Number(e.slice(5,7))}`,
    F = new Intl.NumberFormat(`es-CO`, {
        maximumFractionDigits: 1
    });

function I({
    data: e,
    series: t,
    label: n
}) {
    let r = e.every(e => t.every(t => !Number(e[t.key])));
    return (0, M.jsx)(`div`, {
        className: `h-48 w-full`,
        role: `img`,
        "aria-label": n,
        children: r ? (0, M.jsx)(`p`, {
            className: `grid h-full place-items-center rounded-lg border border-dashed text-sm text-muted-foreground`,
            children: `Aún no hay datos en estos días.`
        }) : (0, M.jsx)(C, {
            width: `100%`,
            height: `100%`,
            children: (0, M.jsxs)(se, {
                data: e,
                margin: {
                    top: 6,
                    right: 4,
                    left: 0,
                    bottom: 0
                },
                children: [(0, M.jsx)(w, {
                    stroke: `var(--border)`,
                    strokeDasharray: `3 3`,
                    vertical: !1
                }), (0, M.jsx)(ie, {
                    dataKey: `day`,
                    tickFormatter: P,
                    tick: {
                        fontSize: 10,
                        fill: `var(--muted-foreground)`
                    },
                    tickLine: !1,
                    axisLine: !1,
                    interval: `preserveStartEnd`,
                    minTickGap: 18
                }), (0, M.jsx)(ae, {
                    tick: {
                        fontSize: 10,
                        fill: `var(--muted-foreground)`
                    },
                    tickLine: !1,
                    axisLine: !1,
                    allowDecimals: !1,
                    width: 38
                }), (0, M.jsx)(ce, {
                    cursor: {
                        fill: `var(--muted)`,
                        opacity: .4
                    },
                    contentStyle: N,
                    labelFormatter: e => P(String(e)),
                    formatter: (e, t) => [F.format(Number(e)), String(t)]
                }), t.map(e => (0, M.jsx)(oe, {
                    dataKey: e.key,
                    name: e.name,
                    fill: e.color,
                    radius: [3, 3, 0, 0],
                    maxBarSize: 18,
                    isAnimationActive: !1
                }, e.key))]
            })
        })
    })
}

function L({
    rows: e,
    color: t = `var(--primary)`,
    empty: n = `Aún no hay datos.`,
    unit: r = ``
}) {
    let i = Math.max(1, ...e.map(e => e.value));
    return e.length ? (0, M.jsx)(`ul`, {
        className: `grid gap-2.5`,
        children: e.map(e => (0, M.jsxs)(`li`, {
            className: `min-w-0`,
            children: [(0, M.jsxs)(`div`, {
                className: `grid grid-cols-[minmax(0,1fr)_auto] gap-2 text-sm`,
                children: [(0, M.jsxs)(`span`, {
                    className: `truncate`,
                    children: [e.label, e.hint && (0, M.jsx)(`span`, {
                        className: `ml-1.5 text-xs text-muted-foreground`,
                        children: e.hint
                    })]
                }), (0, M.jsxs)(`b`, {
                    className: `font-mono tabular-nums`,
                    children: [F.format(e.value), r]
                })]
            }), (0, M.jsx)(`div`, {
                className: `mt-1 h-1.5 overflow-hidden rounded-full bg-muted`,
                children: (0, M.jsx)(`div`, {
                    className: `h-full rounded-full`,
                    style: {
                        width: `${Math.max(2,e.value/i*100)}%`,
                        background: t
                    }
                })
            })]
        }, e.label))
    }) : (0, M.jsx)(`p`, {
        className: `rounded-lg border border-dashed p-4 text-center text-sm text-muted-foreground`,
        children: n
    })
}
var R = [`resumen`, `visitas`, `registros`, `creditos`, `compras`, `referidos`, `avisos`],
    z = {
        resumen: `Resumen`,
        visitas: `Visitas`,
        registros: `Registros`,
        creditos: `Créditos`,
        compras: `Compras`,
        referidos: `Referidos`,
        avisos: `Avisos`
    },
    B = new Intl.NumberFormat(`es-CO`, {
        maximumFractionDigits: 1
    }),
    V = new Intl.NumberFormat(`es-CO`, {
        style: `currency`,
        currency: `USD`,
        currencyDisplay: `code`,
        minimumFractionDigits: 2
    }),
    me = new Intl.NumberFormat(`es-CO`, {
        style: `currency`,
        currency: `COP`,
        currencyDisplay: `code`,
        maximumFractionDigits: 0
    }),
    H = new Intl.DateTimeFormat(`es-CO`, {
        timeZone: `America/Bogota`,
        day: `numeric`,
        month: `short`,
        year: `numeric`
    }),
    U = new Intl.DateTimeFormat(`es-CO`, {
        timeZone: `America/Bogota`,
        day: `numeric`,
        month: `short`,
        hour: `2-digit`,
        minute: `2-digit`
    }),
    he = new Intl.DisplayNames([`es`], {
        type: `region`
    }),
    W = e => {
        try {
            return /^[A-Z]{2}$/.test(e) ? he.of(e) ?? e : e
        } catch {
            return e
        }
    };

function G(e) {
    let t = [e.usd ? V.format(e.usd) : ``, e.cop ? me.format(e.cop) : ``].filter(Boolean);
    return t.length ? t.join(` + `) : V.format(0)
}
var ge = {
        gratis: `bg-muted text-muted-foreground`,
        vip: `bg-ai/15 text-ai`,
        prueba: `bg-primary/15 text-primary`,
        premium: `bg-gold/15 text-gold`
    },
    _e = {
        paid: {
            label: `Pagado`,
            cls: `bg-success/15 text-success`
        },
        pending: {
            label: `Pendiente`,
            cls: `bg-warn/15 text-warn`
        },
        error: {
            label: `Con error`,
            cls: `bg-loss/15 text-loss`
        },
        failed: {
            label: `Rechazado`,
            cls: `bg-loss/15 text-loss`
        },
        rejected: {
            label: `Rechazado`,
            cls: `bg-loss/15 text-loss`
        },
        expired: {
            label: `Vencido`,
            cls: `bg-muted text-muted-foreground`
        },
        canceled: {
            label: `Cancelado`,
            cls: `bg-muted text-muted-foreground`
        },
        cancelled: {
            label: `Cancelado`,
            cls: `bg-muted text-muted-foreground`
        },
        submitted: {
            label: `En revisión`,
            cls: `bg-warn/15 text-warn`
        },
        valid: {
            label: `Válido`,
            cls: `bg-success/15 text-success`
        },
        revoked: {
            label: `Anulado`,
            cls: `bg-loss/15 text-loss`
        }
    };

function K({
    children: e,
    cls: t
}) {
    return (0, M.jsx)(`span`, {
        className: `inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${t}`,
        children: e
    })
}

function q({
    status: e
}) {
    let t = _e[e] ?? {
        label: e,
        cls: `bg-muted text-muted-foreground`
    };
    return (0, M.jsx)(K, {
        cls: t.cls,
        children: t.label
    })
}

function J({
    on: e,
    yes: t,
    no: n
}) {
    return (0, M.jsx)(K, {
        cls: e ? `bg-success/15 text-success` : `bg-muted text-muted-foreground`,
        children: e ? t : n
    })
}

function Y({
    title: e,
    hint: t,
    children: n
}) {
    return (0, M.jsxs)(`section`, {
        className: `min-w-0 rounded-2xl border bg-card p-4 shadow-card sm:p-5`,
        "aria-label": e,
        children: [(0, M.jsx)(`h2`, {
            className: `text-sm font-semibold`,
            children: e
        }), t && (0, M.jsx)(`p`, {
            className: `mt-0.5 text-xs text-muted-foreground`,
            children: t
        }), (0, M.jsx)(`div`, {
            className: `mt-3`,
            children: n
        })]
    })
}

function X({
    icon: e,
    label: t,
    value: n,
    tone: r,
    onOpen: i
}) {
    return (0, M.jsxs)(`button`, {
        type: `button`,
        onClick: i,
        className: `min-w-0 rounded-2xl border bg-card p-3.5 text-left shadow-card transition-colors hover:border-primary/50 focus-visible:outline-2 focus-visible:outline-primary`,
        children: [(0, M.jsxs)(`span`, {
            className: `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 text-xs text-muted-foreground`,
            children: [(0, M.jsx)(`span`, {
                className: `truncate`,
                children: t
            }), e]
        }), (0, M.jsx)(`span`, {
            className: `mt-2 block break-words font-mono text-xl font-semibold tabular-nums ${r??``}`,
            children: n
        })]
    })
}
var Z = `h-10 min-w-0 rounded-md border bg-background px-2 text-sm`;

function Q({
    shown: e,
    total: t,
    onMore: n
}) {
    return e >= t ? null : (0, M.jsxs)(b, {
        variant: `outline`,
        size: `sm`,
        className: `mt-3 w-full`,
        onClick: n,
        children: [`Ver más (`, t - e, ` restantes)`]
    })
}

function ve({
    view: e,
    onView: t
}) {
    let n = c(k),
        r = u({
            queryKey: [`command-center`],
            queryFn: () => n(),
            staleTime: 3e4,
            refetchInterval: 6e4
        });
    return (0, M.jsxs)(`div`, {
        className: `mx-auto min-h-dvh w-full max-w-5xl px-3 pb-[calc(env(safe-area-inset-bottom)+1.5rem)] sm:px-6`,
        children: [(0, M.jsxs)(`header`, {
            className: `sticky top-0 z-20 -mx-3 border-b bg-background/95 px-3 pt-[calc(env(safe-area-inset-top)+0.75rem)] backdrop-blur-sm sm:-mx-6 sm:px-6`,
            children: [(0, M.jsxs)(`div`, {
                className: `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3`,
                children: [(0, M.jsxs)(`div`, {
                    className: `min-w-0`,
                    children: [(0, M.jsx)(`p`, {
                        className: `text-[11px] font-semibold uppercase tracking-widest text-gold`,
                        children: `TC Admin`
                    }), (0, M.jsx)(`h1`, {
                        className: `truncate text-lg font-bold leading-tight`,
                        children: `Centro de mando`
                    })]
                }), (0, M.jsxs)(b, {
                    variant: `outline`,
                    size: `sm`,
                    onClick: () => void r.refetch(),
                    disabled: r.isFetching,
                    "aria-label": `Actualizar datos`,
                    children: [(0, M.jsx)(ne, {
                        className: r.isFetching ? `animate-spin` : ``
                    }), `Actualizar`]
                })]
            }), (0, M.jsx)(`nav`, {
                className: `-mx-3 mt-3 flex gap-1.5 overflow-x-auto px-3 pb-2.5 sm:-mx-6 sm:px-6`,
                "aria-label": `Secciones del centro de mando`,
                children: R.map(n => (0, M.jsx)(`button`, {
                    type: `button`,
                    ref: n === e ? e => {
                        e?.scrollIntoView({
                            block: `nearest`,
                            inline: `center`
                        })
                    } : void 0,
                    onClick: () => t(n),
                    "aria-current": n === e ? `page` : void 0,
                    className: `shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium ${n===e?`border-primary bg-primary text-primary-foreground`:`bg-card text-muted-foreground hover:text-foreground`}`,
                    children: z[n]
                }, n))
            })]
        }), (0, M.jsx)(`main`, {
            className: `grid gap-4 pt-4`,
            children: e === `avisos` ? (0, M.jsx)(we, {}) : r.isPending ? (0, M.jsx)(`p`, {
                className: `py-16 text-center text-sm text-muted-foreground`,
                role: `status`,
                children: `Cargando el centro de mando…`
            }) : r.isError ? (0, M.jsxs)(`div`, {
                className: `rounded-2xl border bg-card p-6 text-center`,
                children: [(0, M.jsx)(`p`, {
                    role: `alert`,
                    className: `text-sm`,
                    children: r.error.message.includes(`solo_admin`) ? `Esta sección es solo para administradores.` : `No se pudieron cargar los datos.`
                }), (0, M.jsx)(b, {
                    variant: `outline`,
                    size: `sm`,
                    className: `mt-3`,
                    onClick: () => void r.refetch(),
                    children: `Reintentar`
                })]
            }) : (0, M.jsxs)(M.Fragment, {
                children: [e === `resumen` && (0, M.jsx)(ye, {
                    d: r.data,
                    onView: t
                }), e === `visitas` && (0, M.jsx)(be, {
                    d: r.data
                }), e === `registros` && (0, M.jsx)(xe, {
                    d: r.data
                }), e === `creditos` && (0, M.jsx)(Se, {
                    d: r.data
                }), e === `compras` && (0, M.jsx)(Ce, {
                    d: r.data
                }), e === `referidos` && (0, M.jsx)($, {
                    d: r.data
                })]
            })
        })]
    })
}

function ye({
    d: e,
    onView: t
}) {
    let n = e.summary;
    return (0, M.jsxs)(M.Fragment, {
        children: [(0, M.jsxs)(`div`, {
            className: `grid grid-cols-2 gap-3 md:grid-cols-3`,
            "data-testid": `center-summary`,
            children: [(0, M.jsx)(X, {
                icon: (0, M.jsx)(te, {
                    className: `h-4 w-4 text-live`
                }),
                label: `Visitas hoy`,
                value: B.format(n.visitsToday),
                onOpen: () => t(`visitas`)
            }), (0, M.jsx)(X, {
                icon: (0, M.jsx)(v, {
                    className: `h-4 w-4 text-primary`
                }),
                label: `Registros hoy`,
                value: B.format(n.registrationsToday),
                onOpen: () => t(`registros`)
            }), (0, M.jsx)(X, {
                icon: (0, M.jsx)(pe, {
                    className: `h-4 w-4 text-success`
                }),
                label: `Compras hoy`,
                value: B.format(n.purchasesToday),
                onOpen: () => t(`compras`)
            }), (0, M.jsx)(X, {
                icon: (0, M.jsx)(y, {
                    className: `h-4 w-4 text-success`
                }),
                label: `Ingresos del mes`,
                value: G(n.incomeMonth),
                tone: `text-success`,
                onOpen: () => t(`compras`)
            }), (0, M.jsx)(X, {
                icon: (0, M.jsx)(ee, {
                    className: `h-4 w-4 text-gold`
                }),
                label: `Premium activos`,
                value: B.format(n.premium),
                tone: `text-gold`,
                onOpen: () => t(`registros`)
            }), (0, M.jsx)(X, {
                icon: (0, M.jsx)(re, {
                    className: `h-4 w-4 text-primary`
                }),
                label: `Cuentas del Reto activas`,
                value: B.format(n.reto),
                onOpen: () => t(`registros`)
            })]
        }), (0, M.jsx)(Y, {
            title: `Registros por día`,
            hint: `Últimos ${e.days} días · ${B.format(n.users)} cuentas en total`,
            children: (0, M.jsx)(I, {
                label: `Registros por día`,
                data: e.registrationsByDay,
                series: [{
                    key: `value`,
                    name: `Registros`,
                    color: `var(--primary)`
                }]
            })
        }), (0, M.jsx)(Y, {
            title: `Visitas por día`,
            hint: `Últimos ${e.days} días`,
            children: (0, M.jsx)(I, {
                label: `Visitas por día`,
                data: e.visits.byDay,
                series: [{
                    key: `visits`,
                    name: `Visitas`,
                    color: `var(--live)`
                }]
            })
        })]
    })
}

function be({
    d: e
}) {
    let t = e.visits,
        n = new Map(t.sources.map(e => [e.source, e])),
        r = le.map(e => ({
            label: E[e],
            value: n.get(e)?.visitors ?? 0
        })).filter(e => e.value > 0 || ![`otro`, `facebook`, `youtube`].includes(e.label.toLowerCase())).sort((e, t) => t.value - e.value);
    return (0, M.jsxs)(M.Fragment, {
        children: [t.total === 0 && (0, M.jsx)(`p`, {
            className: `rounded-2xl border border-warn/40 bg-warn/10 p-4 text-sm`,
            role: `status`,
            children: `Las visitas empiezan a contarse cuando se publique esta versión: todavía no hay ninguna guardada. La vista previa no cuenta visitas.`
        }), (0, M.jsx)(`div`, {
            className: `grid grid-cols-3 gap-3`,
            children: [
                [`Visitas`, t.total],
                [`Visitantes`, t.visitors],
                [`Con cuenta`, t.linked]
            ].map(([e, t]) => (0, M.jsxs)(`div`, {
                className: `min-w-0 rounded-2xl border bg-card p-3.5`,
                children: [(0, M.jsx)(`p`, {
                    className: `truncate text-xs text-muted-foreground`,
                    children: e
                }), (0, M.jsx)(`p`, {
                    className: `mt-1 font-mono text-xl font-semibold tabular-nums`,
                    children: B.format(Number(t))
                })]
            }, String(e)))
        }), (0, M.jsx)(Y, {
            title: `Visitas por día`,
            hint: `Últimos ${e.days} días, hora de Colombia`,
            children: (0, M.jsx)(I, {
                label: `Visitas y visitantes por día`,
                data: t.byDay,
                series: [{
                    key: `visits`,
                    name: `Visitas`,
                    color: `var(--live)`
                }, {
                    key: `visitors`,
                    name: `Visitantes`,
                    color: `var(--primary)`
                }]
            })
        }), (0, M.jsx)(Y, {
            title: `Embudo`,
            hint: `Visitantes → registros → verificados → compraron, en los últimos 30 días`,
            children: (0, M.jsx)(`ol`, {
                className: `grid gap-2`,
                "data-testid": `center-funnel`,
                children: t.funnel.map((e, n) => {
                    let r = Math.max(1, t.funnel[0]?.value ?? 1, ...t.funnel.map(e => e.value));
                    return (0, M.jsxs)(`li`, {
                        className: `min-w-0`,
                        children: [(0, M.jsxs)(`div`, {
                            className: `grid grid-cols-[minmax(0,1fr)_auto] gap-2 text-sm`,
                            children: [(0, M.jsxs)(`span`, {
                                children: [n + 1, `. `, e.label]
                            }), (0, M.jsxs)(`span`, {
                                className: `font-mono tabular-nums`,
                                children: [(0, M.jsx)(`b`, {
                                    children: B.format(e.value)
                                }), e.pct !== null && (0, M.jsxs)(`span`, {
                                    className: `ml-2 text-xs text-muted-foreground`,
                                    children: [e.pct, ` % del paso anterior`]
                                })]
                            })]
                        }), (0, M.jsx)(`div`, {
                            className: `mt-1 h-2 overflow-hidden rounded-full bg-muted`,
                            children: (0, M.jsx)(`div`, {
                                className: `h-full rounded-full bg-primary`,
                                style: {
                                    width: `${Math.max(2,e.value/r*100)}%`,
                                    opacity: 1 - n * .18
                                }
                            })
                        })]
                    }, e.label)
                })
            })
        }), (0, M.jsxs)(`div`, {
            className: `grid gap-4 md:grid-cols-2`,
            children: [(0, M.jsx)(Y, {
                title: `De dónde llegan`,
                hint: `Visitantes por fuente`,
                children: (0, M.jsx)(L, {
                    rows: r,
                    color: `var(--primary)`
                })
            }), (0, M.jsx)(Y, {
                title: `Campañas`,
                hint: `Enlaces con etiqueta de campaña`,
                children: (0, M.jsx)(L, {
                    rows: t.campaigns.map(e => ({
                        label: e.campaign,
                        value: e.visitors,
                        hint: e.source && e.source in E ? E[e.source] : ``
                    })),
                    color: `var(--gold)`,
                    empty: `Aún no llegó nadie desde un enlace de campaña.`
                })
            }), (0, M.jsx)(Y, {
                title: `Países`,
                hint: `Visitantes`,
                children: (0, M.jsx)(L, {
                    rows: t.countries.map(e => ({
                        label: W(e.country),
                        value: e.visitors
                    })),
                    color: `var(--live)`
                })
            }), (0, M.jsx)(Y, {
                title: `Ciudades`,
                hint: `Visitantes`,
                children: (0, M.jsx)(L, {
                    rows: t.cities.map(e => ({
                        label: e.city,
                        value: e.visitors,
                        hint: e.country ? W(e.country) : ``
                    })),
                    color: `var(--live)`
                })
            })]
        })]
    })
}

function xe({
    d: e
}) {
    let [t, n] = (0, T.useState)(``), [r, i] = (0, T.useState)(`todos`), [a, o] = (0, T.useState)(`todas`), [s, c] = (0, T.useState)(``), [l, u] = (0, T.useState)(``), [d, f] = (0, T.useState)(40), p = (0, T.useMemo)(() => [...new Set(e.users.map(e => e.academy))].sort((e, t) => e.localeCompare(t, `es`)), [e.users]), m = t.trim().toLocaleLowerCase(`es`), h = e.users.filter(e => (!m || `${e.name} ${e.email} ${e.inviter??``}`.toLocaleLowerCase(`es`).includes(m)) && (r === `todos` || e.plan === r) && (a === `todas` || e.academy === a) && (!s || e.created.slice(0, 10) >= s) && (!l || e.created.slice(0, 10) <= l));
    return (0, M.jsxs)(Y, {
        title: `Registros`,
        hint: `${B.format(h.length)} de ${B.format(e.users.length)} cuentas`,
        children: [(0, M.jsxs)(`div`, {
            className: `grid gap-2 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_repeat(4,minmax(0,1fr))]`,
            children: [(0, M.jsx)(x, {
                "aria-label": `Buscar por nombre, correo o quien invitó`,
                placeholder: `Buscar nombre, correo o quien invitó`,
                value: t,
                onChange: e => {
                    n(e.target.value), f(40)
                }
            }), (0, M.jsxs)(`select`, {
                "aria-label": `Filtrar por plan`,
                className: Z,
                value: r,
                onChange: e => i(e.target.value),
                children: [(0, M.jsx)(`option`, {
                    value: `todos`,
                    children: `Todos los planes`
                }), Object.keys(O).map(e => (0, M.jsx)(`option`, {
                    value: e,
                    children: O[e]
                }, e))]
            }), (0, M.jsxs)(`select`, {
                "aria-label": `Filtrar por academia`,
                className: Z,
                value: a,
                onChange: e => o(e.target.value),
                children: [(0, M.jsx)(`option`, {
                    value: `todas`,
                    children: `Todas las academias`
                }), p.map(e => (0, M.jsx)(`option`, {
                    value: e,
                    children: e
                }, e))]
            }), (0, M.jsxs)(`label`, {
                className: `grid min-w-0 gap-0.5 text-[11px] text-muted-foreground`,
                children: [`Desde`, (0, M.jsx)(`input`, {
                    type: `date`,
                    className: Z,
                    value: s,
                    onChange: e => c(e.target.value)
                })]
            }), (0, M.jsxs)(`label`, {
                className: `grid min-w-0 gap-0.5 text-[11px] text-muted-foreground`,
                children: [`Hasta`, (0, M.jsx)(`input`, {
                    type: `date`,
                    className: Z,
                    value: l,
                    onChange: e => u(e.target.value)
                })]
            })]
        }), (0, M.jsx)(`ul`, {
            className: `mt-3 divide-y`,
            "data-testid": `center-users`,
            children: h.slice(0, d).map(e => (0, M.jsxs)(`li`, {
                className: `grid min-w-0 gap-1.5 py-3`,
                children: [(0, M.jsxs)(`div`, {
                    className: `grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2`,
                    children: [(0, M.jsxs)(`div`, {
                        className: `min-w-0`,
                        children: [(0, M.jsx)(`p`, {
                            className: `truncate text-sm font-semibold`,
                            children: e.name
                        }), (0, M.jsx)(`p`, {
                            className: `truncate text-xs text-muted-foreground`,
                            children: e.email
                        })]
                    }), (0, M.jsxs)(K, {
                        cls: ge[e.plan],
                        children: [O[e.plan], e.days !== null && ` · ${e.days} d`]
                    })]
                }), (0, M.jsxs)(`div`, {
                    className: `flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground`,
                    children: [(0, M.jsx)(`span`, {
                        children: H.format(new Date(e.created))
                    }), (0, M.jsx)(`span`, {
                        className: `min-w-0 truncate`,
                        children: e.academy
                    }), e.role !== `Estudiante` && (0, M.jsx)(`span`, {
                        children: e.role
                    }), (0, M.jsx)(`span`, {
                        children: e.inviter ? `Invitó: ${e.inviter}` : `Sin invitación`
                    }), (0, M.jsx)(J, {
                        on: e.verified,
                        yes: `Verificado`,
                        no: `Sin verificar`
                    }), (0, M.jsxs)(`span`, {
                        className: `inline-flex items-center gap-1 font-mono tabular-nums text-foreground`,
                        children: [(0, M.jsx)(_, {
                            className: `h-3.5 w-3.5 text-gold`
                        }), B.format(e.credits)]
                    })]
                })]
            }, e.id))
        }), !h.length && (0, M.jsx)(`p`, {
            className: `mt-3 text-sm text-muted-foreground`,
            children: `Ninguna cuenta coincide con esos filtros.`
        }), (0, M.jsx)(Q, {
            shown: d,
            total: h.length,
            onMore: () => f(e => e + 40)
        })]
    })
}

function Se({
    d: e
}) {
    let t = e.credits,
        [n, r] = (0, T.useState)(``),
        [i, a] = (0, T.useState)(30),
        [o, s] = (0, T.useState)(`personas`),
        c = n.trim().toLocaleLowerCase(`es`),
        l = t.people.filter(e => !c || e.name.toLocaleLowerCase(`es`).includes(c)),
        u = t.moves.filter(e => !c || e.name.toLocaleLowerCase(`es`).includes(c));
    return (0, M.jsxs)(M.Fragment, {
        children: [(0, M.jsxs)(`div`, {
            className: `grid gap-4 md:grid-cols-2`,
            children: [(0, M.jsx)(Y, {
                title: `En qué se gastaron`,
                hint: `Créditos gastados en los últimos ${e.days} días`,
                children: (0, M.jsx)(L, {
                    rows: t.byKind.map(e => ({
                        label: e.label,
                        value: e.value
                    })),
                    color: `var(--ai)`,
                    empty: `Nadie gastó créditos en estos días.`
                })
            }), (0, M.jsx)(Y, {
                title: `Créditos gastados por día`,
                children: (0, M.jsx)(I, {
                    label: `Créditos gastados por día`,
                    data: t.byDay,
                    series: [{
                        key: `value`,
                        name: `Créditos gastados`,
                        color: `var(--ai)`
                    }]
                })
            })]
        }), (0, M.jsxs)(Y, {
            title: `Créditos por persona`,
            hint: `Movimientos de los últimos ${e.days} días; el saldo es el de ahora`,
            children: [(0, M.jsxs)(`div`, {
                className: `grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]`,
                children: [(0, M.jsx)(x, {
                    "aria-label": `Buscar persona`,
                    placeholder: `Buscar por nombre`,
                    value: n,
                    onChange: e => {
                        r(e.target.value), a(30)
                    }
                }), (0, M.jsx)(`div`, {
                    className: `flex gap-1.5`,
                    children: [`personas`, `movimientos`].map(e => (0, M.jsx)(b, {
                        size: `sm`,
                        variant: o === e ? `default` : `outline`,
                        onClick: () => {
                            s(e), a(30)
                        },
                        children: e === `personas` ? `Por persona` : `Movimientos`
                    }, e))
                })]
            }), o === `personas` ? (0, M.jsx)(`ul`, {
                className: `mt-3 divide-y`,
                "data-testid": `center-credit-people`,
                children: l.slice(0, i).map(e => (0, M.jsxs)(`li`, {
                    className: `grid min-w-0 gap-1 py-3`,
                    children: [(0, M.jsxs)(`div`, {
                        className: `grid grid-cols-[minmax(0,1fr)_auto] gap-2`,
                        children: [(0, M.jsx)(`p`, {
                            className: `truncate text-sm font-semibold`,
                            children: e.name
                        }), (0, M.jsxs)(`span`, {
                            className: `font-mono text-sm tabular-nums`,
                            children: [`Saldo `, B.format(e.balance)]
                        })]
                    }), (0, M.jsxs)(`p`, {
                        className: `text-xs text-muted-foreground`,
                        children: [(0, M.jsxs)(`span`, {
                            className: `text-success`,
                            children: [`+`, B.format(e.loaded), ` recibidos`]
                        }), ` · `, (0, M.jsxs)(`span`, {
                            className: `text-loss`,
                            children: [`−`, B.format(e.spent), ` gastados`]
                        }), e.kinds.length > 0 && (0, M.jsxs)(M.Fragment, {
                            children: [` · `, e.kinds.map(e => `${e.label}: ${B.format(e.value)}`).join(` · `)]
                        })]
                    })]
                }, e.id))
            }) : (0, M.jsx)(`ul`, {
                className: `mt-3 divide-y`,
                "data-testid": `center-credit-moves`,
                children: u.slice(0, i).map(e => (0, M.jsxs)(`li`, {
                    className: `grid min-w-0 grid-cols-[minmax(0,1fr)_auto] gap-2 py-2.5`,
                    children: [(0, M.jsxs)(`div`, {
                        className: `min-w-0`,
                        children: [(0, M.jsx)(`p`, {
                            className: `truncate text-sm`,
                            children: e.name
                        }), (0, M.jsxs)(`p`, {
                            className: `truncate text-xs text-muted-foreground`,
                            children: [e.label, ` · `, U.format(new Date(e.at))]
                        })]
                    }), (0, M.jsxs)(`b`, {
                        className: `font-mono text-sm tabular-nums ${e.delta<0?`text-loss`:`text-success`}`,
                        children: [e.delta > 0 ? `+` : `−`, B.format(Math.abs(e.delta))]
                    })]
                }, e.id))
            }), !(o === `personas` ? l : u).length && (0, M.jsx)(`p`, {
                className: `mt-3 text-sm text-muted-foreground`,
                children: `Sin movimientos en estos días.`
            }), (0, M.jsx)(Q, {
                shown: i,
                total: (o === `personas` ? l : u).length,
                onMore: () => a(e => e + 30)
            })]
        })]
    })
}

function Ce({
    d: e
}) {
    let t = e.purchases,
        n = e.summary,
        [r, i] = (0, T.useState)(`todos`),
        [a, o] = (0, T.useState)(30),
        s = t.rows.filter(e => r === `todos` || (r === `paid` ? !!e.paidAt : !e.paidAt)),
        c = t.byDay.some(e => e.cop > 0);
    return (0, M.jsxs)(M.Fragment, {
        children: [(0, M.jsxs)(`div`, {
            className: `grid grid-cols-2 gap-3`,
            children: [(0, M.jsxs)(`div`, {
                className: `min-w-0 rounded-2xl border bg-card p-3.5`,
                children: [(0, M.jsx)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: `Ingresos de hoy`
                }), (0, M.jsx)(`p`, {
                    className: `mt-1 break-words font-mono text-lg font-semibold tabular-nums text-success`,
                    children: G(n.incomeToday)
                }), (0, M.jsxs)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: [B.format(n.purchasesToday), ` compras`]
                })]
            }), (0, M.jsxs)(`div`, {
                className: `min-w-0 rounded-2xl border bg-card p-3.5`,
                children: [(0, M.jsx)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: `Ingresos del mes`
                }), (0, M.jsx)(`p`, {
                    className: `mt-1 break-words font-mono text-lg font-semibold tabular-nums text-success`,
                    children: G(n.incomeMonth)
                }), (0, M.jsx)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: `Pagos confirmados`
                })]
            })]
        }), (0, M.jsx)(Y, {
            title: `Ingresos por día`,
            hint: `Pagos confirmados en USD, últimos ${e.days} días${c?`; los pagos en COP van aparte en la lista`:``}`,
            children: (0, M.jsx)(I, {
                label: `Ingresos por día en dólares`,
                data: t.byDay,
                series: [{
                    key: `usd`,
                    name: `USD`,
                    color: `var(--success)`
                }]
            })
        }), (0, M.jsxs)(Y, {
            title: `Pagos`,
            hint: `Bold, manuales y cripto`,
            children: [(0, M.jsxs)(`select`, {
                "aria-label": `Filtrar pagos por estado`,
                className: Z,
                value: r,
                onChange: e => {
                    i(e.target.value), o(30)
                },
                children: [(0, M.jsx)(`option`, {
                    value: `todos`,
                    children: `Todos los estados`
                }), (0, M.jsx)(`option`, {
                    value: `paid`,
                    children: `Pagados`
                }), (0, M.jsx)(`option`, {
                    value: `open`,
                    children: `Sin pagar`
                })]
            }), (0, M.jsx)(`ul`, {
                className: `mt-3 divide-y`,
                "data-testid": `center-purchases`,
                children: s.slice(0, a).map(e => (0, M.jsxs)(`li`, {
                    className: `grid min-w-0 grid-cols-[minmax(0,1fr)_auto] gap-2 py-3`,
                    children: [(0, M.jsxs)(`div`, {
                        className: `min-w-0`,
                        children: [(0, M.jsx)(`p`, {
                            className: `truncate text-sm font-semibold`,
                            children: e.name
                        }), (0, M.jsxs)(`p`, {
                            className: `truncate text-xs text-muted-foreground`,
                            children: [e.product, ` · `, e.channel, ` · `, U.format(new Date(e.paidAt ?? e.at))]
                        })]
                    }), (0, M.jsxs)(`div`, {
                        className: `grid justify-items-end gap-1`,
                        children: [(0, M.jsx)(`b`, {
                            className: `font-mono text-sm tabular-nums`,
                            children: G(e)
                        }), (0, M.jsx)(q, {
                            status: e.paidAt ? `paid` : e.status
                        })]
                    })]
                }, `${e.channel}-${e.id}`))
            }), !s.length && (0, M.jsx)(`p`, {
                className: `mt-3 text-sm text-muted-foreground`,
                children: `No hay pagos con ese estado.`
            }), (0, M.jsx)(Q, {
                shown: a,
                total: s.length,
                onMore: () => o(e => e + 30)
            })]
        }), (0, M.jsx)(Y, {
            title: `Comisiones por líder`,
            hint: `20 % de las compras de su academia`,
            children: t.leaders.length ? (0, M.jsx)(`ul`, {
                className: `divide-y`,
                children: t.leaders.map(e => (0, M.jsxs)(`li`, {
                    className: `grid min-w-0 grid-cols-[minmax(0,1fr)_auto] gap-2 py-2.5`,
                    children: [(0, M.jsxs)(`div`, {
                        className: `min-w-0`,
                        children: [(0, M.jsx)(`p`, {
                            className: `truncate text-sm font-semibold`,
                            children: e.name
                        }), (0, M.jsxs)(`p`, {
                            className: `text-xs text-muted-foreground`,
                            children: [B.format(e.orders), ` compras · este mes `, G({
                                usd: e.monthUsd,
                                cop: e.monthCop
                            })]
                        })]
                    }), (0, M.jsx)(`b`, {
                        className: `font-mono text-sm tabular-nums text-gold`,
                        children: G(e)
                    })]
                }, e.name))
            }) : (0, M.jsx)(`p`, {
                className: `text-sm text-muted-foreground`,
                children: `Todavía no hay comisiones.`
            })
        })]
    })
}

function $({
    d: e
}) {
    let t = e.referrals,
        [n, r] = (0, T.useState)(30);
    return (0, M.jsxs)(M.Fragment, {
        children: [(0, M.jsx)(Y, {
            title: `Quiénes traen más gente`,
            hint: `Personas invitadas · verificadas · que compraron`,
            children: t.ranking.length ? (0, M.jsx)(`ol`, {
                className: `divide-y`,
                "data-testid": `center-referral-ranking`,
                children: t.ranking.map((e, t) => (0, M.jsxs)(`li`, {
                    className: `grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-2.5`,
                    children: [(0, M.jsx)(`span`, {
                        className: `grid h-7 w-7 place-items-center rounded-full text-xs font-bold ${t===0?`bg-gold/20 text-gold`:`bg-muted text-muted-foreground`}`,
                        children: t + 1
                    }), (0, M.jsx)(`p`, {
                        className: `truncate text-sm font-semibold`,
                        children: e.name
                    }), (0, M.jsxs)(`p`, {
                        className: `font-mono text-sm tabular-nums`,
                        children: [(0, M.jsx)(`b`, {
                            children: e.total
                        }), (0, M.jsxs)(`span`, {
                            className: `text-xs text-muted-foreground`,
                            children: [` · `, e.verified, ` verif. · `, e.bought, ` compra`, e.bought === 1 ? `` : `s`]
                        })]
                    })]
                }, e.name + t))
            }) : (0, M.jsx)(`p`, {
                className: `text-sm text-muted-foreground`,
                children: `Todavía nadie invitó a otra persona.`
            })
        }), (0, M.jsxs)(Y, {
            title: `Quién refirió a quién`,
            hint: `Cada fila es una persona que ya creó su cuenta con un enlace de invitación`,
            children: [(0, M.jsx)(`ul`, {
                className: `divide-y`,
                "data-testid": `center-referrals`,
                children: t.rows.slice(0, n).map((e, t) => (0, M.jsxs)(`li`, {
                    className: `grid min-w-0 gap-1.5 py-3`,
                    children: [(0, M.jsxs)(`p`, {
                        className: `min-w-0 truncate text-sm`,
                        children: [(0, M.jsx)(`b`, {
                            children: e.inviter
                        }), (0, M.jsx)(`span`, {
                            className: `text-muted-foreground`,
                            children: ` invitó a `
                        }), (0, M.jsx)(`b`, {
                            children: e.invitee
                        })]
                    }), (0, M.jsxs)(`div`, {
                        className: `flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground`,
                        children: [(0, M.jsx)(`span`, {
                            children: H.format(new Date(e.at))
                        }), (0, M.jsx)(K, {
                            cls: `bg-primary/15 text-primary`,
                            children: `Registrado`
                        }), (0, M.jsx)(J, {
                            on: e.verified,
                            yes: `Verificado`,
                            no: `Sin verificar`
                        }), (0, M.jsx)(J, {
                            on: e.bought,
                            yes: `Compró`,
                            no: `Sin compra`
                        }), e.status !== `valid` && (0, M.jsx)(q, {
                            status: e.status
                        })]
                    })]
                }, t))
            }), !t.rows.length && (0, M.jsx)(`p`, {
                className: `text-sm text-muted-foreground`,
                children: `Todavía no hay invitaciones registradas.`
            }), (0, M.jsx)(Q, {
                shown: n,
                total: t.rows.length,
                onMore: () => r(e => e + 30)
            })]
        })]
    })
}

function we() {
    let e = f(),
        t = c(A),
        n = c(j),
        i = u({
            queryKey: [`admin-notice-prefs`],
            queryFn: () => t()
        }),
        a = d({
            mutationFn: e => n({
                data: e
            }),
            onSuccess: t => {
                e.setQueryData([`admin-notice-prefs`], e => e && {
                    ...e,
                    prefs: t
                }), r.success(`Avisos guardados`)
            },
            onError: () => r.error(`No se pudo guardar. Inténtalo de nuevo.`)
        });
    if (i.isPending) return (0, M.jsx)(`p`, {
        className: `py-16 text-center text-sm text-muted-foreground`,
        role: `status`,
        children: `Cargando tus avisos…`
    });
    if (i.isError) return (0, M.jsxs)(`div`, {
        className: `rounded-2xl border bg-card p-6 text-center`,
        children: [(0, M.jsx)(`p`, {
            role: `alert`,
            className: `text-sm`,
            children: `No se pudieron cargar tus avisos.`
        }), (0, M.jsx)(b, {
            variant: `outline`,
            size: `sm`,
            className: `mt-3`,
            onClick: () => void i.refetch(),
            children: `Reintentar`
        })]
    });
    let {
        prefs: o,
        devices: s
    } = i.data;
    return (0, M.jsxs)(M.Fragment, {
        children: [s === 0 && (0, M.jsxs)(`p`, {
            className: `rounded-2xl border border-warn/40 bg-warn/10 p-4 text-sm`,
            role: `status`,
            children: [(0, M.jsx)(g, {
                className: `mr-1.5 inline h-4 w-4 text-warn`
            }), `Este usuario aún no tiene ningún celular con notificaciones activadas. Actívalas en `, (0, M.jsx)(`b`, {
                children: `Mi perfil → Notificaciones`
            }), ` desde el celular donde quieres recibirlas; sin eso los avisos solo se ven dentro del panel.`]
        }), (0, M.jsxs)(Y, {
            title: `Avisos a tu celular`,
            hint: `Elige cuáles llegan como notificación. Apagados siguen apareciendo dentro del panel.`,
            children: [(0, M.jsx)(`ul`, {
                className: `divide-y`,
                "data-testid": `center-notice-prefs`,
                children: fe.map(e => (0, M.jsxs)(`li`, {
                    className: `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3`,
                    children: [(0, M.jsxs)(`label`, {
                        htmlFor: `notice-${e}`,
                        className: `min-w-0`,
                        children: [(0, M.jsx)(`span`, {
                            className: `block text-sm font-semibold`,
                            children: D[e].title
                        }), (0, M.jsx)(`span`, {
                            className: `block text-xs text-muted-foreground`,
                            children: D[e].hint
                        })]
                    }), (0, M.jsx)(S, {
                        id: `notice-${e}`,
                        checked: o[e],
                        disabled: a.isPending,
                        onCheckedChange: t => a.mutate({
                            ...o,
                            [e]: t
                        })
                    })]
                }, e))
            }), s > 0 && (0, M.jsxs)(`p`, {
                className: `mt-3 flex items-center gap-1.5 text-xs text-muted-foreground`,
                children: [(0, M.jsx)(h, {
                    className: `h-3.5 w-3.5 text-success`
                }), s === 1 ? `1 dispositivo recibe tus avisos.` : `${s} dispositivos reciben tus avisos.`]
            })]
        })]
    })
}
var Te = o(`/_authenticated/admin/centro`)({
    validateSearch: e => {
        let t = R.find(t => t === e.vista);
        return t && t !== `resumen` ? {
            vista: t
        } : {}
    },
    head: () => ({
        meta: [{
            title: `TC Admin · Centro de mando`
        }, {
            name: `description`,
            content: `Visitas, registros, créditos, compras y referidos de TradeCampus, solo para administradores.`
        }, {
            property: `og:title`,
            content: `TC Admin · Centro de mando`
        }, {
            property: `og:description`,
            content: `Centro de mando de TradeCampus para administradores.`
        }, {
            property: `og:type`,
            content: `website`
        }, {
            name: `twitter:card`,
            content: `summary`
        }, {
            name: `robots`,
            content: `noindex`
        }]
    }),
    component: s(() => p(() => import(`./admin.centro-BAuPn_8Z.js`), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10])), `component`)
});
export {
    de as i, ve as n, ue as r, Te as t
};