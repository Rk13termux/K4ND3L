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
    t as o
} from "./link-7VJ9-hJf.js";
import {
    t as s
} from "./useServerFn-DeGsIdPT.js";
import {
    t as c
} from "./auth-middleware-JDjVgB0Q.js";
import {
    t as l
} from "./useQuery-DZX1ORc6.js";
import {
    t as u
} from "./useMutation-CPeVjqYG.js";
import {
    n as d
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    t as f
} from "./copy-lYOH-T7J.js";
import {
    t as p
} from "./triangle-alert-C8-780wK.js";
import {
    t as m
} from "./trophy-BO1ZxXRs.js";
import {
    t as h
} from "./button-D_zBAAAP.js";
import {
    t as g
} from "./input-Dd2LDwMy.js";
import {
    a as _,
    i as v,
    n as y,
    o as b,
    r as x,
    t as S
} from "./dialog-sXLqhDea.js";
import {
    t as C
} from "./label-CV-cQwek.js";
import {
    n as w
} from "./StatCard-D2tzAnDU.js";
import {
    t as T
} from "./checkbox-KUCfBMDi.js";
import {
    t as E
} from "./use-ui-colors-DhH1QVRS.js";
import {
    a as D,
    o as O
} from "./ui-colors-6Bmjm_VI.js";
var k = e(t(), 1),
    A = a({
        method: `GET`
    }).middleware([c]).handler(i(`83c56d67cae0c6d6368312f5649c96789c7a575e96c1e23322471dec3ca839a0`)),
    j = a({
        method: `POST`
    }).middleware([c]).handler(i(`668569c57849b380284eb2e0fbea448405e4e04ece0b751a79fea0e130c318c6`)),
    M = a({
        method: `GET`
    }).middleware([c]).handler(i(`c97f2b27ccd28e4d9a9e44d2b8a8ae6e0d33a495d1a96cfc4df5c65a55058c08`)),
    N = a({
        method: `GET`
    }).middleware([c]).handler(i(`e0be5510e1822dd0c830b7cdb6e9f8f8c143b6e28c0a8f6191b00a0abfc2ab1c`)),
    P = a({
        method: `POST`
    }).middleware([c]).handler(i(`c696d8d4daa84b2df6c4a667c85fae3e1babcb9db84461bd190851ca3929feb6`)),
    F = a({
        method: `GET`
    }).middleware([c]).handler(i(`01f51db16ce9366192e61b5c11204844eca15ef25c9732b70bc0cbe3ec10ca27`)),
    I = [`TRC20`, `BEP20`, `ERC20`, `POLYGON`],
    L = {
        TRC20: `TRC20 (Tron)`,
        BEP20: `BEP20 (BNB Smart Chain)`,
        ERC20: `ERC20 (Ethereum)`,
        POLYGON: `Polygon`
    };

function R(e, t) {
    let n = t.trim();
    return e === `TRC20` ? /^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(n) : /^0x[0-9a-fA-F]{40}$/.test(n)
}

function z(e) {
    return R(e.network, e.address) ? e.address.trim() === e.repeat.trim() ? e.warned ? null : `sin_aviso` : `no_coincide` : `direccion_invalida`
}
var B = n(),
    V = {
        procesando: {
            label: `Procesando retiro`,
            cls: `border-warn/40 bg-warn/15 text-warn`
        },
        aprobado: {
            label: `Aprobado`,
            cls: `border-primary/40 bg-primary/15 text-primary`
        },
        enviado: {
            label: `Enviado`,
            cls: `border-success/40 bg-success/15 text-success`
        },
        rechazado: {
            label: `Rechazado`,
            cls: `border-destructive/40 bg-destructive/15 text-destructive`
        }
    };

function H({
    status: e
}) {
    let t = V[e];
    return (0, B.jsx)(`span`, {
        className: `inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${t.cls}`,
        "data-testid": `claim-status`,
        children: t.label
    })
}
var U = {
    direccion_invalida: `La dirección no corresponde a la red elegida. Revísala.`,
    no_coincide: `Las dos direcciones no son iguales.`,
    sin_aviso: `Confirma que revisaste la red.`,
    ya_reclamado: `Este premio ya fue reclamado.`,
    sin_premio: `Esta cuenta no tiene un premio en dinero por reclamar.`
};

function W({
    prize: e,
    onClose: t
}) {
    let n = s(j),
        i = d(),
        [a, o] = (0, k.useState)(`TRC20`),
        [c, l] = (0, k.useState)(``),
        [f, m] = (0, k.useState)(``),
        [w, E] = (0, k.useState)(!1),
        D = z({
            network: a,
            address: c,
            repeat: f,
            warned: w
        }),
        O = u({
            mutationFn: () => n({
                data: {
                    account: e.account,
                    network: a,
                    address: c.trim(),
                    repeat: f.trim()
                }
            }),
            onSuccess: e => {
                if (!e.ok) {
                    r.error(U[e.code ?? ``] ?? `No se pudo enviar tu retiro.`);
                    return
                }
                r.success(`Retiro enviado. Está en proceso.`), i.invalidateQueries({
                    queryKey: [`my-prizes`]
                }), l(``), m(``), E(!1), t()
            },
            onError: e => r.error(e.message)
        });
    return (0, B.jsx)(S, {
        open: !!e,
        onOpenChange: e => {
            e || t()
        },
        children: (0, B.jsxs)(y, {
            className: `max-h-[92dvh] overflow-y-auto sm:max-w-md`,
            "data-testid": `claim-dialog`,
            children: [(0, B.jsxs)(_, {
                children: [(0, B.jsxs)(b, {
                    children: [`Reclamar `, e?.amount, ` USD`]
                }), (0, B.jsxs)(x, {
                    children: [`Cuenta `, e?.number, `. El retiro se paga en USDT a la billetera que escribas. Solo se puede reclamar una vez.`]
                })]
            }), (0, B.jsxs)(`form`, {
                className: `space-y-4`,
                onSubmit: e => {
                    e.preventDefault(), D || O.mutate()
                },
                children: [(0, B.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, B.jsx)(C, {
                        children: `Moneda`
                    }), (0, B.jsx)(`p`, {
                        className: `rounded-md border bg-muted/30 px-3 py-2 text-sm font-semibold`,
                        children: `USDT`
                    })]
                }), (0, B.jsxs)(`fieldset`, {
                    className: `space-y-2`,
                    children: [(0, B.jsx)(`legend`, {
                        className: `text-sm font-medium`,
                        children: `Red`
                    }), (0, B.jsx)(`div`, {
                        className: `grid grid-cols-2 gap-2`,
                        role: `radiogroup`,
                        "aria-label": `Red`,
                        children: I.map(e => (0, B.jsx)(`button`, {
                            type: `button`,
                            role: `radio`,
                            "aria-checked": a === e,
                            onClick: () => o(e),
                            className: `min-h-11 rounded-lg border px-3 py-2 text-left text-sm ${a===e?`border-primary bg-primary/10 font-semibold`:`text-muted-foreground`}`,
                            children: L[e]
                        }, e))
                    })]
                }), (0, B.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, B.jsx)(C, {
                        htmlFor: `claim-address`,
                        children: `Dirección de tu billetera`
                    }), (0, B.jsx)(g, {
                        id: `claim-address`,
                        className: `font-mono text-xs`,
                        autoComplete: `off`,
                        spellCheck: !1,
                        value: c,
                        onChange: e => l(e.target.value),
                        placeholder: a === `TRC20` ? `T…` : `0x…`
                    })]
                }), (0, B.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, B.jsx)(C, {
                        htmlFor: `claim-repeat`,
                        children: `Escríbela otra vez para confirmar`
                    }), (0, B.jsx)(g, {
                        id: `claim-repeat`,
                        className: `font-mono text-xs`,
                        autoComplete: `off`,
                        spellCheck: !1,
                        onPaste: e => e.preventDefault(),
                        value: f,
                        onChange: e => m(e.target.value)
                    }), c && f && D && D !== `sin_aviso` && (0, B.jsx)(`p`, {
                        role: `alert`,
                        className: `text-sm text-destructive`,
                        children: U[D]
                    })]
                }), (0, B.jsxs)(`label`, {
                    className: `grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-lg border border-warn/40 bg-warn/10 p-3 text-sm`,
                    children: [(0, B.jsx)(T, {
                        checked: w,
                        onCheckedChange: e => E(e === !0),
                        "aria-label": `Confirmo la red y la dirección`,
                        className: `mt-0.5`
                    }), (0, B.jsxs)(`span`, {
                        children: [(0, B.jsx)(p, {
                            className: `mr-1 inline h-4 w-4 text-warn`
                        }), `Si la red no es la de tu billetera, el dinero se pierde y no se puede recuperar. Confirmo que mi billetera recibe USDT por `, L[a], `.`]
                    })]
                }), (0, B.jsxs)(v, {
                    children: [(0, B.jsx)(h, {
                        type: `button`,
                        variant: `outline`,
                        onClick: t,
                        children: `Cancelar`
                    }), (0, B.jsx)(h, {
                        type: `submit`,
                        disabled: !!D || O.isPending,
                        children: `Enviar retiro`
                    })]
                })]
            })]
        })
    })
}

function G() {
    let e = s(A),
        t = E(),
        n = l({
            queryKey: [`my-prizes`],
            queryFn: () => e(),
            refetchInterval: 6e4
        }),
        [i, a] = (0, k.useState)(null),
        c = e => navigator.clipboard?.writeText(e).then(() => r.success(`Hash copiado`), () => r.error(`No se pudo copiar`));
    return (0, B.jsxs)(`div`, {
        className: `space-y-6`,
        "data-testid": `prizes-page`,
        children: [(0, B.jsx)(w, {
            title: `Premios 10X`,
            subtitle: `Lo que ganaste en el Reto y el estado de cada retiro.`
        }), n.isPending ? (0, B.jsx)(`div`, {
            className: `h-40 animate-pulse rounded-xl bg-muted/40`
        }) : n.isError ? (0, B.jsx)(`p`, {
            className: `text-sm text-destructive`,
            children: `No se pudieron leer tus premios.`
        }) : n.data.prizes.length ? (0, B.jsx)(`ul`, {
            className: `grid gap-4 lg:grid-cols-2`,
            children: n.data.prizes.map(e => (0, B.jsxs)(`li`, {
                className: `tone-card rounded-xl p-5`,
                "data-tone": D(t, e.size),
                "data-testid": `prize-card`,
                children: [(0, B.jsxs)(`div`, {
                    className: `grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3`,
                    children: [(0, B.jsxs)(`div`, {
                        className: `min-w-0`,
                        children: [(0, B.jsxs)(`p`, {
                            className: `text-xs font-semibold uppercase tracking-widest text-muted-foreground`,
                            children: [`Nivel `, e.level, ` · cuenta `, O(e.size), ` · `, (0, B.jsx)(`span`, {
                                className: `font-mono`,
                                children: e.number
                            })]
                        }), (0, B.jsx)(`p`, {
                            className: `mt-1 text-2xl font-bold`,
                            children: e.kind === `dinero` ? `${e.amount} USD` : `Cuenta gratis`
                        }), (0, B.jsx)(`p`, {
                            className: `mt-1 text-sm text-muted-foreground`,
                            children: e.text
                        })]
                    }), e.claim ? (0, B.jsx)(H, {
                        status: e.claim.status
                    }) : e.kind === `cuenta` ? (0, B.jsx)(`span`, {
                        className: `rounded-full border px-2.5 py-0.5 text-xs font-semibold text-muted-foreground`,
                        children: e.used ? `Ya abierta` : `Disponible`
                    }) : null]
                }), e.kind === `cuenta` && !e.used && (0, B.jsx)(h, {
                    asChild: !0,
                    variant: `outline`,
                    className: `mt-4`,
                    children: (0, B.jsx)(o, {
                        to: `/dashboard/reto`,
                        search: {
                            nueva: 1
                        },
                        children: `Abrir mi cuenta gratis`
                    })
                }), e.kind === `dinero` && !e.claim && (0, B.jsx)(h, {
                    className: `mt-4`,
                    onClick: () => a(e),
                    "data-testid": `claim-button`,
                    children: `Reclamar`
                }), e.claim && (0, B.jsxs)(`dl`, {
                    className: `mt-4 grid gap-1.5 border-t pt-3 text-sm`,
                    children: [(0, B.jsxs)(`div`, {
                        className: `grid grid-cols-[auto_minmax(0,1fr)] gap-3`,
                        children: [(0, B.jsx)(`dt`, {
                            className: `text-muted-foreground`,
                            children: `Retiro`
                        }), (0, B.jsxs)(`dd`, {
                            children: [e.claim.amount, ` USDT · `, L[e.claim.network]]
                        })]
                    }), (0, B.jsxs)(`div`, {
                        className: `grid grid-cols-[auto_minmax(0,1fr)] gap-3`,
                        children: [(0, B.jsx)(`dt`, {
                            className: `text-muted-foreground`,
                            children: `Billetera`
                        }), (0, B.jsx)(`dd`, {
                            className: `break-all font-mono text-xs`,
                            children: e.claim.address
                        })]
                    }), e.claim.status === `enviado` && e.claim.hash && (0, B.jsxs)(`div`, {
                        className: `grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3`,
                        children: [(0, B.jsx)(`dt`, {
                            className: `text-muted-foreground`,
                            children: `Hash`
                        }), (0, B.jsx)(`dd`, {
                            className: `break-all font-mono text-xs`,
                            "data-testid": `claim-hash`,
                            children: e.claim.hash
                        }), (0, B.jsx)(h, {
                            size: `icon`,
                            variant: `ghost`,
                            "aria-label": `Copiar hash`,
                            onClick: () => void c(e.claim.hash),
                            children: (0, B.jsx)(f, {
                                className: `h-4 w-4`
                            })
                        })]
                    }), e.claim.status === `rechazado` && (0, B.jsxs)(`div`, {
                        className: `grid grid-cols-[auto_minmax(0,1fr)] gap-3`,
                        children: [(0, B.jsx)(`dt`, {
                            className: `text-muted-foreground`,
                            children: `Motivo`
                        }), (0, B.jsx)(`dd`, {
                            className: `text-destructive`,
                            children: e.claim.reason
                        })]
                    }), e.claim.status === `procesando` && (0, B.jsx)(`p`, {
                        className: `text-xs text-muted-foreground`,
                        children: `Revisamos tu solicitud y te avisamos cuando se apruebe y cuando se envíe.`
                    })]
                })]
            }, e.key))
        }) : (0, B.jsxs)(`div`, {
            className: `dash-card grid place-items-center gap-3 p-8 text-center`,
            children: [(0, B.jsx)(m, {
                className: `h-10 w-10 text-gold`
            }), (0, B.jsx)(`p`, {
                className: `font-semibold`,
                children: `Aún no tienes premios`
            }), (0, B.jsx)(`p`, {
                className: `max-w-md text-sm text-muted-foreground`,
                children: `Al llegar al nivel 1 ganas otra cuenta gratis; al nivel 2, el premio en dinero de tu cuenta.`
            }), (0, B.jsx)(h, {
                asChild: !0,
                children: (0, B.jsx)(o, {
                    to: `/dashboard/reto`,
                    children: `Ir al Reto 10X`
                })
            })]
        }), (0, B.jsx)(W, {
            prize: i,
            onClose: () => a(null)
        })]
    })
}
export {
    z as a, N as c, L as i, P as l, G as n, F as o, I as r, M as s, H as t
};