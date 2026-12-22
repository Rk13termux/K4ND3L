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
    m as i
} from "./locale-C6Q0WA3I.js";
import {
    a
} from "./i18n-2qSmU8WZ.js";
import {
    a as o,
    l as s
} from "./plans.functions-IsCUfBpa.js";
import {
    t as c
} from "./check-DUzLft2-.js";
import {
    t as l
} from "./clock-3-Dwv0pG3H.js";
import {
    t as u
} from "./copy-lYOH-T7J.js";
import {
    t as d
} from "./gift-BcT830X8.js";
import {
    t as f
} from "./share-2-BgsV6FDD.js";
import {
    n as p,
    t as m
} from "./ReferralLadder-D9YPgkzs.js";
import {
    t as h
} from "./users-bMEexXBR.js";
import {
    t as g
} from "./button-D_zBAAAP.js";
import {
    t as _
} from "./input-Dd2LDwMy.js";
import {
    t as v
} from "./use-profile-DHP0gbI3.js";
import {
    n as y,
    r as b
} from "./StatCard-D2tzAnDU.js";
import {
    o as x,
    r as S
} from "./plans-DlBbzsZg.js";
import {
    t as C
} from "./use-entitlement-5Ezer2vJ.js";
import {
    t as w
} from "./VipCreditBalance-DnuD_e15.js";
var T = e();

function E() {
    let e = n(o),
        i = n(s),
        a = r({
            queryKey: [`plan`],
            queryFn: () => e(),
            staleTime: 15e3
        }),
        d = r({
            queryKey: [`plan-referrals`],
            queryFn: () => i(),
            refetchInterval: 3e4
        }),
        g = a.data?.code ?? ``,
        _ = x(g);
    return (0, T.jsxs)(`section`, {
        className: `plans-page invite-page`,
        "data-testid": `invite-page`,
        children: [(0, T.jsxs)(`header`, {
            children: [(0, T.jsx)(`span`, {
                className: `dash-label`,
                children: `CRECEMOS JUNTOS`
            }), (0, T.jsx)(`h1`, {
                children: `Invita y gana VIP`
            }), (0, T.jsxs)(`p`, {
                children: [`Comparte TradeCampus. Cada amigo que se registra suma `, a.data?.steps[0] ?? 30, ` días VIP. Recibes `, a.data?.friendCredits ?? 300, ` créditos por mes VIP, sin acumular ni adelantar meses.`]
            })]
        }), (0, T.jsxs)(`div`, {
            className: `invite-hero`,
            children: [(0, T.jsx)(p, {}), (0, T.jsx)(`span`, {
                className: `dash-label`,
                children: `TIEMPO VIP GANADO`
            }), (0, T.jsxs)(`strong`, {
                children: [a.data?.vip.days ?? 0, (0, T.jsx)(`small`, {
                    children: `días`
                })]
            }), (0, T.jsxs)(`p`, {
                children: [a.data?.vip.count ?? 0, ` amigos registrados`]
            }), a.data?.level === `premium` && a.data.vip.days > 0 && (0, T.jsx)(`span`, {
                className: `plan-current`,
                children: `VIP en pausa mientras tienes Premium`
            }), a.data?.level === `vip` && (0, T.jsxs)(`span`, {
                className: `plan-current`,
                children: [a.data.vip.left, ` días disponibles`]
            })]
        }), a.data && (0, T.jsx)(w, {
            wallet: a.data.creditWallet
        }), (0, T.jsx)(m, {
            steps: a.data?.steps ?? [30, 60, 90],
            credits: a.data?.friendCredits ?? 300,
            count: a.data?.vip.count ?? 0
        }), (0, T.jsxs)(`div`, {
            className: `invite-share`,
            children: [(0, T.jsx)(`p`, {
                children: `Tu enlace, tu comunidad`
            }), (0, T.jsx)(`div`, {
                className: `invite-link`,
                children: g ? _ : `Preparando tu enlace…`
            }), (0, T.jsxs)(`div`, {
                children: [(0, T.jsxs)(`a`, {
                    className: `plan-cta`,
                    "aria-disabled": !g,
                    href: g ? `https://wa.me/?text=${encodeURIComponent(S(g))}` : void 0,
                    target: `_blank`,
                    rel: `noopener noreferrer`,
                    children: [(0, T.jsx)(f, {
                        size: 16
                    }), `Compartir por WhatsApp`]
                }), (0, T.jsxs)(`button`, {
                    className: `plan-cta is-outline`,
                    type: `button`,
                    disabled: !g,
                    onClick: () => void navigator.clipboard.writeText(_).then(() => t.success(`Enlace copiado`)).catch(() => t.error(`No se pudo copiar`)),
                    children: [(0, T.jsx)(u, {
                        size: 16
                    }), `Copiar`]
                })]
            })]
        }), (0, T.jsxs)(`section`, {
            className: `invite-list`,
            children: [(0, T.jsxs)(`h2`, {
                children: [(0, T.jsx)(h, {
                    size: 18
                }), `Tus invitados`]
            }), d.data?.length ? (0, T.jsx)(`ul`, {
                children: d.data.map(e => (0, T.jsxs)(`li`, {
                    children: [(0, T.jsx)(`span`, {
                        className: `invite-avatar`,
                        children: e.name.slice(0, 1)
                    }), (0, T.jsx)(`b`, {
                        children: e.name
                    }), (0, T.jsxs)(`span`, {
                        className: e.status === `valid` ? `is-active` : ``,
                        children: [e.status === `valid` ? (0, T.jsx)(c, {
                            size: 14
                        }) : (0, T.jsx)(l, {
                            size: 14
                        }), ` `, e.status === `valid` ? `Se registró` : e.status === `pending` ? `Pendiente` : `No válido`]
                    })]
                }, e.id))
            }) : (0, T.jsx)(`p`, {
                children: `Aún no tienes invitados. Tu primer amigo abre el camino.`
            })]
        }), (0, T.jsx)(`footer`, {
            children: `Tu amigo cuenta al registrarse con tu enlace. El tiempo VIP se suma; el cupo de créditos se entrega mes a mes. Los créditos VIP no usados vencen y los comprados se conservan.`
        }), (a.isError || d.isError) && (0, T.jsx)(`p`, {
            role: `alert`,
            children: `No pude cargar tus invitados. Intenta de nuevo.`
        })]
    })
}

function D() {
    let e = C();
    return e.ready ? e.plans ? (0, T.jsx)(E, {}) : (0, T.jsx)(O, {}) : (0, T.jsx)(`div`, {
        className: `h-40 animate-pulse rounded-xl bg-muted/40`
    })
}

function O() {
    let {
        _tx: e,
        _intl: n,
        number: r,
        locale: o
    } = a(), {
        data: s
    } = v(), c = typeof window < `u` ? `${window.location.origin}/auth?ref=${s?.profile?.referral_code??``}` : ``;
    return (0, T.jsxs)(T.Fragment, {
        children: [(0, T.jsx)(y, {
            title: e(i.scd1e9bc5dacc),
            subtitle: e(i.s39fbf86d6bbf)
        }), (0, T.jsxs)(`div`, {
            className: `grid gap-4 md:grid-cols-2`,
            children: [(0, T.jsx)(b, {
                label: e(i.s73a34fc7fd4b),
                value: `0`,
                icon: h
            }), (0, T.jsx)(b, {
                label: e(i.se0307907233f),
                value: `$0`,
                icon: d,
                tone: `gold`
            })]
        }), (0, T.jsxs)(`div`, {
            className: `mt-6 rounded-xl border bg-card shadow-card p-6`,
            children: [(0, T.jsx)(`p`, {
                className: `font-semibold`,
                children: e(i.sbf3c7d084771)
            }), (0, T.jsxs)(`div`, {
                className: `mt-3 flex gap-2`,
                children: [(0, T.jsx)(_, {
                    readOnly: !0,
                    value: c,
                    className: `font-mono`
                }), (0, T.jsx)(g, {
                    onClick: () => {
                        navigator.clipboard.writeText(c), t.success(e(i.s0fad61e8af75))
                    },
                    children: (0, T.jsx)(u, {
                        className: `h-4 w-4`
                    })
                })]
            })]
        })]
    })
}
export {
    D as component
};