import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t as r
} from "./link-7VJ9-hJf.js";
import {
    t as i
} from "./useNavigate-DZKTlhbu.js";
import {
    t as a
} from "./useServerFn-DeGsIdPT.js";
import {
    t as o
} from "./useQuery-DZX1ORc6.js";
import {
    n as s
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    i as c
} from "./i18n-2qSmU8WZ.js";
import {
    a as l
} from "./plans.functions-IsCUfBpa.js";
import {
    t as u
} from "./arrow-right-B_83Z31W.js";
import {
    t as d
} from "./chart-candlestick-DcDVROMP.js";
import {
    t as f
} from "./check-DUzLft2-.js";
import {
    t as p
} from "./coins-6i-BgGAa.js";
import {
    t as m
} from "./credit-card-DxsaiKFE.js";
import {
    t as h
} from "./crown-BpKphD7A.js";
import {
    t as g
} from "./gift-BcT830X8.js";
import {
    t as _
} from "./link-2-C0FlT99v.js";
import {
    t as v
} from "./lock-BRLSzuRK.js";
import {
    n as y,
    r as b
} from "./CreditExpiry-2dcpkx07.js";
import {
    t as x
} from "./radio-D81zWVUc.js";
import {
    t as S
} from "./trophy-BO1ZxXRs.js";
import {
    n as C,
    t as w
} from "./ReferralLadder-D9YPgkzs.js";
import {
    t as T
} from "./users-bMEexXBR.js";
import {
    n as E
} from "./use-academy-DGQGQ2iS.js";
import {
    n as D,
    o as O,
    r as ee,
    t as k
} from "./dialog-sXLqhDea.js";
import {
    n as A
} from "./StatCard-D2tzAnDU.js";
import {
    a as j,
    i as M,
    t as N
} from "./plans-DlBbzsZg.js";
import {
    t as P
} from "./use-entitlement-5Ezer2vJ.js";
import {
    t as F
} from "./use-ui-colors-DhH1QVRS.js";
import {
    a as I,
    i as L,
    o as R
} from "./ui-colors-6Bmjm_VI.js";
import {
    o as z
} from "./bold-eYQp-Fdd.js";
import {
    r as B
} from "./bold.functions-D-vZbMNi.js";
import {
    t as V
} from "./model-CcT6i-YR.js";
import {
    p as H
} from "./challenge.functions-BeLWlnZb.js";
import {
    n as U
} from "./MembershipPay-JTE3wdap.js";
import {
    t as W
} from "./VipCreditBalance-DnuD_e15.js";
import {
    t as G
} from "./BoldCheckout-DfOLw2ZL.js";
var K = e(t(), 1),
    q = n(),
    J = [`Reto 10X`, `Hasta 3 cuentas MT5`, `Vigía: avisos a tu Telegram y tu propia estrategia con IA`, `Contenido Premium del master`, `Asistencia TradeCampus 1 a 1 (soporte del equipo TradeCampus)`, `Grupo Premium, intensivos y grabaciones completas`, `Bruno · 20 preguntas al día y resumen nocturno`],
    Y = [{
        to: `/dashboard/graficos`,
        icon: d,
        title: `Analizar un gráfico con Bruno`,
        note: `Usa tus créditos en una lectura guiada`
    }, {
        to: `/dashboard/radar`,
        icon: b,
        title: `Ver el Radar y las señales`,
        note: `Lo que Vigía y tu master están viendo`
    }, {
        to: `/dashboard/comunidad`,
        icon: T,
        title: `Entrar al grupo Premium`,
        note: `El círculo privado de tu master`
    }, {
        to: `/dashboard/en-vivo`,
        icon: x,
        title: `Ir a los en vivos`,
        note: `Clases, intensivos y grabaciones`
    }, {
        to: `/dashboard/cuenta`,
        icon: _,
        title: `Conectar mis cuentas MT5`,
        note: `Hasta tres cuentas con tus límites`
    }];

function X() {
    let e = a(B),
        t = s(),
        [n, i] = (0, K.useState)(!1),
        [c, l] = (0, K.useState)(!0);
    (0, K.useEffect)(() => {
        i(new URLSearchParams(window.location.search).get(`bold`) === `1`)
    }, []);
    let d = o({
            queryKey: [`bold-catalog`, `return`],
            queryFn: () => e(),
            enabled: n && c,
            refetchInterval: e => e.state.data && z(e.state.data.orders)?.state === `paid` ? !1 : 3e3
        }),
        m = d.data ? z(d.data.orders) : null,
        g = m?.state === `paid` ? m : null;
    (0, K.useEffect)(() => {
        g && (t.invalidateQueries({
            queryKey: [`plan`]
        }), t.invalidateQueries({
            queryKey: [`membership`]
        }), t.invalidateQueries({
            queryKey: [`bold-catalog`],
            exact: !0
        }))
    }, [g?.product, t]);
    let _ = () => {
        l(!1);
        let e = new URL(window.location.href);
        e.searchParams.delete(`bold`), window.history.replaceState(window.history.state, ``, e)
    };
    if (!n || !c) return null;
    if (!g) return m?.state === `waiting` ? (0, q.jsxs)(`p`, {
        className: `pay-waiting`,
        role: `status`,
        "data-testid": `pay-waiting`,
        children: [(0, q.jsx)(`span`, {}), `Estamos confirmando tu pago con Bold. Esto tarda unos segundos…`]
    }) : null;
    let v = g.product === `premium`;
    return (0, q.jsx)(k, {
        open: !0,
        onOpenChange: e => {
            e || _()
        },
        children: (0, q.jsxs)(D, {
            className: `pay-welcome`,
            "data-testid": `pay-welcome`,
            children: [(0, q.jsx)(`span`, {
                className: `pay-welcome-badge`,
                children: v ? (0, q.jsx)(h, {
                    size: 26
                }) : (0, q.jsx)(p, {
                    size: 26
                })
            }), (0, q.jsx)(O, {
                className: `pay-welcome-title`,
                children: v ? `¡Felicitaciones! Ya eres Premium` : `¡Listo! Tus créditos ya están en tu cuenta`
            }), (0, q.jsx)(ee, {
                className: `pay-welcome-sub`,
                children: v ? `Tu pago quedó confirmado: 30 días de Premium y ${g.credits.toLocaleString(`es-CO`)} créditos.` : `Tu pago quedó confirmado: sumaste ${g.credits.toLocaleString(`es-CO`)} créditos. Ahora tienes ${d.data.balance.toLocaleString(`es-CO`)}.`
            }), v && (0, q.jsxs)(q.Fragment, {
                children: [(0, q.jsx)(`h3`, {
                    className: `pay-welcome-label`,
                    children: `Lo que desbloqueaste`
                }), (0, q.jsx)(`ul`, {
                    className: `pay-welcome-list`,
                    children: J.map(e => (0, q.jsxs)(`li`, {
                        children: [(0, q.jsx)(f, {
                            size: 14
                        }), e]
                    }, e))
                })]
            }), (0, q.jsx)(`h3`, {
                className: `pay-welcome-label`,
                children: `¿Qué quieres hacer primero?`
            }), (0, q.jsx)(`div`, {
                className: `pay-welcome-first`,
                children: (v ? Y : Y.slice(0, 2)).map(e => (0, q.jsxs)(r, {
                    to: e.to,
                    onClick: () => l(!1),
                    children: [(0, q.jsx)(e.icon, {
                        size: 20
                    }), (0, q.jsxs)(`span`, {
                        children: [(0, q.jsx)(`b`, {
                            children: e.title
                        }), (0, q.jsx)(`small`, {
                            children: e.note
                        })]
                    }), (0, q.jsx)(u, {
                        size: 16
                    })]
                }, e.to))
            }), (0, q.jsx)(`button`, {
                type: `button`,
                className: `pay-welcome-later`,
                onClick: _,
                children: `Seguir aquí`
            })]
        })
    })
}

function Z() {
    let e = F(),
        t = a(H),
        n = o({
            queryKey: [`challenge-offers`],
            queryFn: () => t({
                data: {}
            }),
            staleTime: 3e4
        }),
        i = n.data?.offers ?? [];
    if (!i.length) return null;
    let s = n.data?.accounts.filter(e => !e.closed && !e.internal).length ?? 0;
    return (0, q.jsxs)(`section`, {
        id: `reto`,
        className: `mt-6 rounded-xl border bg-card p-5`,
        "data-testid": `challenge-sizes`,
        children: [(0, q.jsxs)(`div`, {
            className: `grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3`,
            children: [(0, q.jsx)(S, {
                className: `mt-0.5 h-6 w-6 shrink-0 text-primary`
            }), (0, q.jsxs)(`div`, {
                className: `min-w-0`,
                children: [(0, q.jsx)(`h2`, {
                    className: `text-lg font-semibold`,
                    children: `Cuentas del Reto 10X`
                }), (0, q.jsxs)(`p`, {
                    className: `mt-1 text-sm text-muted-foreground`,
                    children: [s > 0 ? `Tienes ${s} ${s===1?`cuenta`:`cuentas`} en curso. Puedes abrir otra con tus créditos.` : `Abre una cuenta simulada con tus créditos.`, ` Tienes `, (n.data?.credits ?? 0).toLocaleString(`es-CO`), ` créditos.`]
                })]
            })]
        }), (0, q.jsx)(`div`, {
            className: `mt-4 grid gap-3 sm:grid-cols-3`,
            children: i.map(t => (0, q.jsxs)(r, {
                to: `/dashboard/reto`,
                search: {
                    nueva: 1
                },
                "data-tone": I(e, t.rules.capital),
                className: `tone-card block rounded-xl p-4 transition-colors`,
                children: [(0, q.jsxs)(`span`, {
                    className: `tone-badge`,
                    children: [(0, q.jsx)(`span`, {
                        className: `tone-dot`
                    }), `Cuenta `, R(t.rules.capital)]
                }), (0, q.jsx)(`span`, {
                    className: `mt-3 block font-mono text-lg font-semibold`,
                    children: t.join.prize ? `Gratis · premio` : t.join.freeAccess ? `Acceso directo` : `${t.cost.toLocaleString(`es-CO`)} créditos`
                }), (0, q.jsxs)(`span`, {
                    className: `mt-1 block text-xs text-muted-foreground`,
                    children: [`Premio: `, t.prize || `Por definir`]
                }), (0, q.jsxs)(`span`, {
                    className: `mt-3 flex items-center gap-1 text-sm font-semibold`,
                    children: [`Abrir cuenta `, (0, q.jsx)(u, {
                        className: `h-4 w-4`
                    })]
                })]
            }, t.id))
        })]
    })
}
var Q = [`Gráficos con 30 indicadores sencillos`, `Análisis de gráficos con créditos`, `En vivos · solo lectura`],
    te = [`1 cuenta MT5`, `Análisis de tu cuenta: resumen, mejores y peores instrumentos`, `Tu mes`, `Estrategias de TradeCampus`, `Todos los indicadores`, `Tus gráficos y dibujos se guardan · Perfiles`],
    $ = [`Reto 10X`, `Varias cuentas MT5 (hasta 3)`, `Vigía: avisos a tu Telegram con las estrategias de TradeCampus`, `Crea tu propia estrategia con IA`, `Contenido Premium del master`, `Asistencia TradeCampus 1 a 1: soporte directo del equipo TradeCampus para resolver de inmediato tus dudas con la plataforma`, `Grupo Premium y señales del master`, `Intensivos + grabaciones completas`, `Copy del master, si lo abre`, `Bruno 20/día · resumen nocturno y semanal`];

function ne() {
    let e = F(),
        t = a(l),
        n = o({
            queryKey: [`plan`],
            queryFn: () => t(),
            staleTime: 15e3
        });
    return (0, q.jsxs)(`section`, {
        className: `plans-page`,
        "data-testid": `plans-page`,
        children: [(0, q.jsxs)(`header`, {
            children: [(0, q.jsx)(`span`, {
                className: `dash-label`,
                children: `TU SIGUIENTE PASO`
            }), (0, q.jsx)(`h1`, {
                children: `Planes`
            }), (0, q.jsx)(`p`, {
                children: M(n.data ?? {
                    level: `gratis`,
                    trialUntil: null,
                    paidUntil: null
                })?.kind === `pago` ? `Tu Premium está activo. Si quieres más, suma créditos.` : `Elige cómo seguir con Bruno.`
            }), n.data && (0, q.jsxs)(`span`, {
                className: `plan-current`,
                "data-tone": L(e, n.data.level),
                children: [`Tu plan: `, n.data.level.toUpperCase(), ` · `, n.data.credits.toLocaleString(`es-CO`), ` créditos`, j(M(n.data)) && ` · ${j(M(n.data))}`]
            }), n.data && (0, q.jsxs)(q.Fragment, {
                children: [(0, q.jsx)(y, {}), (0, q.jsx)(W, {
                    wallet: n.data.creditWallet
                })]
            })]
        }), (0, q.jsxs)(`div`, {
            className: `plan-grid`,
            children: [(0, q.jsxs)(`article`, {
                className: `plan-option is-free`,
                "data-tone": e.plans.gratis,
                children: [(0, q.jsxs)(`div`, {
                    className: `plan-name`,
                    children: [(0, q.jsx)(d, {
                        size: 20
                    }), (0, q.jsx)(`h2`, {
                        children: `Gratis`
                    })]
                }), (0, q.jsxs)(`strong`, {
                    className: `plan-price`,
                    children: [`0 `, (0, q.jsx)(`small`, {
                        children: `USD`
                    })]
                }), (0, q.jsx)(`p`, {
                    children: `Empieza a tu ritmo`
                }), (0, q.jsx)(`ul`, {
                    children: Q.map(e => (0, q.jsxs)(`li`, {
                        children: [(0, q.jsx)(f, {}), e]
                    }, e))
                }), (0, q.jsxs)(`div`, {
                    className: `plan-locked`,
                    children: [(0, q.jsx)(v, {}), ` Sin cuenta MT5, sin indicadores TradeCampus y sin guardar tus gráficos`]
                }), (0, q.jsx)(`span`, {
                    className: `plan-note`,
                    children: `Sin pagar · sin amigos`
                })]
            }), (0, q.jsxs)(`article`, {
                className: `plan-option is-vip`,
                "data-tone": e.plans.vip,
                children: [(0, q.jsxs)(`div`, {
                    className: `plan-name`,
                    children: [(0, q.jsx)(g, {
                        size: 20
                    }), (0, q.jsx)(`h2`, {
                        children: `VIP`
                    })]
                }), (0, q.jsx)(`strong`, {
                    className: `plan-price`,
                    children: `Por amigos`
                }), (0, q.jsxs)(`span`, {
                    className: `plan-note`,
                    children: [`Cada amigo suma `, n.data?.steps[0] ?? 30, ` días VIP · `, n.data?.friendCredits ?? 300, ` créditos por mes, sin acumular`]
                }), (0, q.jsx)(`p`, {
                    children: `7 días gratis con 80 créditos al registrarte`
                }), (0, q.jsx)(`ul`, {
                    children: te.map(e => (0, q.jsxs)(`li`, {
                        children: [(0, q.jsx)(f, {}), e]
                    }, e))
                }), (0, q.jsxs)(`div`, {
                    className: `plan-locked`,
                    children: [(0, q.jsx)(v, {}), ` Vigía, contenido del master y Reto 10X`]
                }), (0, q.jsxs)(r, {
                    to: `/dashboard/referidos`,
                    className: `plan-cta is-outline`,
                    children: [`Invitar `, (0, q.jsx)(u, {
                        size: 15
                    })]
                })]
            }), (0, q.jsxs)(`article`, {
                className: `plan-option is-premium`,
                "data-tone": e.plans.premium,
                "data-edge": `azul`,
                children: [(0, q.jsx)(C, {}), (0, q.jsx)(`span`, {
                    className: `plan-all`,
                    children: `TODO INCLUIDO`
                }), (0, q.jsxs)(`div`, {
                    className: `plan-name`,
                    children: [(0, q.jsx)(h, {
                        size: 22
                    }), (0, q.jsx)(`h2`, {
                        children: `Premium`
                    })]
                }), (0, q.jsxs)(`strong`, {
                    className: `plan-price`,
                    children: [N.toLocaleString(`es-CO`), ` `, (0, q.jsx)(`small`, {
                        children: `USD / mes`
                    })]
                }), (0, q.jsx)(`p`, {
                    children: `Tu lugar en el círculo del master.`
                }), (0, q.jsx)(`ul`, {
                    children: $.slice(0, 6).map(e => (0, q.jsxs)(`li`, {
                        children: [(0, q.jsx)(f, {}), e]
                    }, e))
                }), (0, q.jsxs)(`details`, {
                    children: [(0, q.jsx)(`summary`, {
                        children: `Ver todo lo incluido`
                    }), (0, q.jsx)(`ul`, {
                        children: $.slice(6).map(e => (0, q.jsxs)(`li`, {
                            children: [(0, q.jsx)(f, {}), e]
                        }, e))
                    }), (0, q.jsx)(`small`, {
                        children: `Incluye todas las herramientas de VIP.`
                    })]
                }), M(n.data ?? {
                    level: `gratis`,
                    trialUntil: null,
                    paidUntil: null
                })?.kind === `pago` ? (0, q.jsxs)(q.Fragment, {
                    children: [(0, q.jsxs)(`span`, {
                        className: `plan-active`,
                        "data-testid": `plan-active`,
                        children: [(0, q.jsx)(f, {
                            size: 15
                        }), `Tu plan · `, j(M(n.data))]
                    }), (0, q.jsxs)(`a`, {
                        href: `#creditos`,
                        className: `plan-cta is-outline`,
                        children: [`Comprar más créditos `, (0, q.jsx)(u, {
                            size: 15
                        })]
                    })]
                }) : (0, q.jsxs)(q.Fragment, {
                    children: [(0, q.jsxs)(r, {
                        to: `/dashboard/premium`,
                        className: `plan-cta`,
                        children: [`Activar Premium `, (0, q.jsx)(u, {
                            size: 17
                        })]
                    }), (0, q.jsxs)(`div`, {
                        className: `plan-payment`,
                        children: [(0, q.jsxs)(`span`, {
                            children: [(0, q.jsx)(m, {
                                size: 13
                            }), `Tarjeta · Bold`]
                        }), (0, q.jsx)(`span`, {
                            children: `USDT`
                        })]
                    })]
                })]
            })]
        }), (0, q.jsx)(G, {}), (0, q.jsx)(Z, {}), (0, q.jsx)(X, {}), (0, q.jsx)(w, {
            steps: n.data?.steps ?? [30, 60, 90],
            credits: n.data?.friendCredits ?? 300,
            count: n.data?.vip.count ?? 0,
            link: !0
        }), (0, q.jsx)(`footer`, {
            children: `Herramientas de lectura y gestión del riesgo. No garantizan resultados.`
        }), n.isError && (0, q.jsx)(`p`, {
            role: `alert`,
            children: `No pude verificar tu plan. Intenta de nuevo.`
        })]
    })
}

function re() {
    let {
        locale: e
    } = c(), t = V(e).member, n = P(), r = E();
    return !n.ready || r.isPending ? (0, q.jsx)(`div`, {
        className: `h-40 animate-pulse rounded-xl bg-muted/40`
    }) : n.plans ? (0, q.jsx)(ne, {}) : r.data?.owned ? (0, q.jsx)(i, {
        to: `/dashboard/mi-academia/comunidad`,
        replace: !0
    }) : (0, q.jsxs)(`div`, {
        className: `space-y-6`,
        children: [(0, q.jsx)(A, {
            title: t.title,
            subtitle: t.subtitle
        }), (0, q.jsx)(y, {}), (0, q.jsx)(U, {}), (0, q.jsx)(G, {}), (0, q.jsx)(X, {})]
    })
}
export {
    re as component
};