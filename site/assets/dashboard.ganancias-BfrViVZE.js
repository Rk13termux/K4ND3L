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
} from "./coins-6i-BgGAa.js";
import {
    t as l
} from "./copy-lYOH-T7J.js";
import {
    t as u
} from "./triangle-alert-C8-780wK.js";
import {
    t as d
} from "./wallet-Cws1vQEr.js";
import {
    t as f
} from "./button-D_zBAAAP.js";
import {
    t as p
} from "./input-Dd2LDwMy.js";
import {
    a as m,
    i as h,
    n as g,
    o as _,
    r as v,
    t as y
} from "./dialog-sXLqhDea.js";
import {
    t as b
} from "./label-CV-cQwek.js";
import {
    a as x,
    i as S,
    r as C,
    t as w
} from "./PrizesPage-DC_6QjTR.js";
import {
    t as T
} from "./checkbox-KUCfBMDi.js";
import {
    a as E
} from "./bold-eYQp-Fdd.js";
import {
    a as D,
    n as O,
    t as k
} from "./earnings.functions-B0bNkfKo.js";
var A = e(t(), 1),
    j = 1e3;

function M(e) {
    let t = new Map;
    for (let n of e) {
        let e = t.get(n.month) ?? {
            cents: 0,
            sales: 0
        };
        e.cents += n.cents, e.sales += 1, t.set(n.month, e)
    }
    return [...t.entries()].map(([e, t]) => ({
        month: e,
        ...t
    })).sort((e, t) => e.month < t.month ? 1 : -1)
}

function N(e) {
    let t = new Map;
    for (let n of e) {
        let e = t.get(n.student) ?? {
            name: n.name,
            cents: 0,
            sales: 0
        };
        e.cents += n.cents, e.sales += 1, t.set(n.student, e)
    }
    return [...t.entries()].map(([e, t]) => ({
        student: e,
        ...t
    })).sort((e, t) => t.cents - e.cents || e.name.localeCompare(t.name))
}

function P(e) {
    let t = e.trim().replace(/\s/g, ``).replace(`,`, `.`);
    return /^\d+(\.\d{1,2})?$/.test(t) ? Math.round(Number(t) * 100) : null
}

function F(e, t) {
    return e == null || e <= 0 ? `monto` : e < 1e3 ? `minimo` : e > t ? `saldo` : null
}
var I = e => {
        let [t, n] = e.split(`-`).map(Number);
        return new Date(Date.UTC(t ?? 2e3, (n ?? 1) - 1, 15)).toLocaleDateString(`es-CO`, {
            month: `long`,
            year: `numeric`,
            timeZone: `UTC`
        })
    },
    L = n(),
    R = e => new Date(e).toLocaleDateString(`es-CO`, {
        day: `2-digit`,
        month: `2-digit`,
        year: `numeric`,
        timeZone: `America/Bogota`
    }),
    z = {
        direccion_invalida: `La dirección no corresponde a la red elegida. Revísala.`,
        no_coincide: `Las dos direcciones no son iguales.`,
        sin_aviso: `Confirma que revisaste la red.`,
        monto: `Escribe cuánto quieres retirar.`,
        minimo: `El retiro mínimo es de ${E(j)}.`,
        saldo: `Ese monto es mayor que tu saldo disponible.`,
        saldo_insuficiente: `Tu saldo disponible no alcanza.`,
        paquete_invalido: `Ese paquete ya no está disponible.`
    };

function B({
    open: e,
    available: t,
    onClose: n
}) {
    let a = i(D),
        c = s(),
        [l, d] = (0, A.useState)(``),
        [w, O] = (0, A.useState)(`TRC20`),
        [k, j] = (0, A.useState)(``),
        [M, N] = (0, A.useState)(``),
        [I, R] = (0, A.useState)(!1),
        B = P(l),
        V = F(B, t),
        H = V ?? x({
            network: w,
            address: k,
            repeat: M,
            warned: I
        }),
        U = o({
            mutationFn: () => a({
                data: {
                    cents: B ?? 0,
                    network: w,
                    address: k.trim(),
                    repeat: M.trim()
                }
            }),
            onSuccess: e => {
                if (!e.ok) {
                    r.error(z[e.code ?? ``] ?? `No se pudo enviar tu retiro.`);
                    return
                }
                r.success(`Retiro enviado. Está en proceso.`), c.invalidateQueries({
                    queryKey: [`earnings`]
                }), d(``), j(``), N(``), R(!1), n()
            },
            onError: e => r.error(e.message)
        });
    return (0, L.jsx)(y, {
        open: e,
        onOpenChange: e => {
            e || n()
        },
        children: (0, L.jsxs)(g, {
            className: `max-h-[92dvh] overflow-y-auto sm:max-w-md`,
            "data-testid": `withdraw-dialog`,
            children: [(0, L.jsxs)(m, {
                children: [(0, L.jsx)(_, {
                    children: `Retirar en cripto`
                }), (0, L.jsxs)(v, {
                    children: [`Disponible: `, E(t), `. Se paga en USDT a la billetera que escribas. El administrador aprueba y envía.`]
                })]
            }), (0, L.jsxs)(`form`, {
                className: `space-y-4`,
                onSubmit: e => {
                    e.preventDefault(), H || U.mutate()
                },
                children: [(0, L.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, L.jsx)(b, {
                        htmlFor: `withdraw-amount`,
                        children: `Monto en USD`
                    }), (0, L.jsxs)(`div`, {
                        className: `grid grid-cols-[minmax(0,1fr)_auto] gap-2`,
                        children: [(0, L.jsx)(p, {
                            id: `withdraw-amount`,
                            inputMode: `decimal`,
                            className: `font-mono`,
                            value: l,
                            onChange: e => d(e.target.value),
                            placeholder: `0,00`
                        }), (0, L.jsx)(f, {
                            type: `button`,
                            variant: `outline`,
                            onClick: () => d((t / 100).toFixed(2).replace(`.`, `,`)),
                            children: `Todo`
                        })]
                    }), l && V && (0, L.jsx)(`p`, {
                        role: `alert`,
                        className: `text-sm text-destructive`,
                        children: z[V]
                    })]
                }), (0, L.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, L.jsx)(b, {
                        children: `Moneda`
                    }), (0, L.jsx)(`p`, {
                        className: `rounded-md border bg-muted/30 px-3 py-2 text-sm font-semibold`,
                        children: `USDT`
                    })]
                }), (0, L.jsxs)(`fieldset`, {
                    className: `space-y-2`,
                    children: [(0, L.jsx)(`legend`, {
                        className: `text-sm font-medium`,
                        children: `Red`
                    }), (0, L.jsx)(`div`, {
                        className: `grid grid-cols-2 gap-2`,
                        role: `radiogroup`,
                        "aria-label": `Red`,
                        children: C.map(e => (0, L.jsx)(`button`, {
                            type: `button`,
                            role: `radio`,
                            "aria-checked": w === e,
                            onClick: () => O(e),
                            className: `min-h-11 rounded-lg border px-3 py-2 text-left text-sm ${w===e?`border-primary bg-primary/10 font-semibold`:`text-muted-foreground`}`,
                            children: S[e]
                        }, e))
                    })]
                }), (0, L.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, L.jsx)(b, {
                        htmlFor: `withdraw-address`,
                        children: `Dirección de tu billetera`
                    }), (0, L.jsx)(p, {
                        id: `withdraw-address`,
                        className: `font-mono text-xs`,
                        autoComplete: `off`,
                        spellCheck: !1,
                        value: k,
                        onChange: e => j(e.target.value),
                        placeholder: w === `TRC20` ? `T…` : `0x…`
                    })]
                }), (0, L.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, L.jsx)(b, {
                        htmlFor: `withdraw-repeat`,
                        children: `Escríbela otra vez para confirmar`
                    }), (0, L.jsx)(p, {
                        id: `withdraw-repeat`,
                        className: `font-mono text-xs`,
                        autoComplete: `off`,
                        spellCheck: !1,
                        onPaste: e => e.preventDefault(),
                        value: M,
                        onChange: e => N(e.target.value)
                    }), k && M && !V && H && H !== `sin_aviso` && (0, L.jsx)(`p`, {
                        role: `alert`,
                        className: `text-sm text-destructive`,
                        children: z[H]
                    })]
                }), (0, L.jsxs)(`label`, {
                    className: `grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-lg border border-warn/40 bg-warn/10 p-3 text-sm`,
                    children: [(0, L.jsx)(T, {
                        checked: I,
                        onCheckedChange: e => R(e === !0),
                        "aria-label": `Confirmo la red y la dirección`,
                        className: `mt-0.5`
                    }), (0, L.jsxs)(`span`, {
                        children: [(0, L.jsx)(u, {
                            className: `mr-1 inline h-4 w-4 text-warn`
                        }), `Si la red no es la de tu billetera, el dinero se pierde y no se puede recuperar. Confirmo que mi billetera recibe USDT por `, S[w], `.`]
                    })]
                }), (0, L.jsxs)(h, {
                    children: [(0, L.jsx)(f, {
                        type: `button`,
                        variant: `outline`,
                        onClick: n,
                        children: `Cancelar`
                    }), (0, L.jsx)(f, {
                        type: `submit`,
                        disabled: !!H || U.isPending,
                        children: `Enviar retiro`
                    })]
                })]
            })]
        })
    })
}

function V({
    open: e,
    data: t,
    onClose: n
}) {
    let a = i(k),
        c = s(),
        l = o({
            mutationFn: e => a({
                data: {
                    product: e
                }
            }),
            onSuccess: e => {
                if (!e.ok) {
                    r.error(z[e.code ?? ``] ?? `No se pudo completar la compra.`);
                    return
                }
                r.success(`Listo: ${e.credits.toLocaleString(`es-CO`)} créditos cargados a tu cuenta.`);
                for (let e of [`earnings`, `wallet`, `plan`, `challenge-home`]) c.invalidateQueries({
                    queryKey: [e]
                });
                n()
            },
            onError: e => r.error(e.message)
        });
    return (0, L.jsx)(y, {
        open: e,
        onOpenChange: e => {
            e || n()
        },
        children: (0, L.jsxs)(g, {
            className: `sm:max-w-md`,
            "data-testid": `buy-credits-dialog`,
            children: [(0, L.jsxs)(m, {
                children: [(0, L.jsx)(_, {
                    children: `Comprar créditos para mí`
                }), (0, L.jsxs)(v, {
                    children: [`Se descuenta de tu saldo disponible (`, E(t.balance.available), `), sin pasar por Bold.`]
                })]
            }), (0, L.jsx)(`ul`, {
                className: `space-y-2`,
                children: t.packs.map(e => {
                    let n = t.balance.available >= e.cents;
                    return (0, L.jsxs)(`li`, {
                        className: `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-lg border p-3`,
                        children: [(0, L.jsxs)(`div`, {
                            className: `min-w-0`,
                            children: [(0, L.jsxs)(`p`, {
                                className: `font-semibold`,
                                children: [`Paquete `, e.name]
                            }), (0, L.jsxs)(`p`, {
                                className: `text-sm text-muted-foreground`,
                                children: [e.credits.toLocaleString(`es-CO`), ` créditos · `, E(e.cents)]
                            }), !n && (0, L.jsxs)(`p`, {
                                className: `text-xs text-warn`,
                                children: [`Te faltan `, E(e.cents - t.balance.available)]
                            })]
                        }), (0, L.jsx)(f, {
                            size: `sm`,
                            disabled: !n || l.isPending,
                            onClick: () => l.mutate(e.id),
                            children: `Comprar`
                        })]
                    }, e.id)
                })
            })]
        })
    })
}

function H() {
    let e = i(O),
        t = a({
            queryKey: [`earnings`],
            queryFn: () => e(),
            refetchInterval: 6e4
        }),
        [n, o] = (0, A.useState)(null);
    if (t.isPending) return (0, L.jsx)(`div`, {
        className: `h-60 animate-pulse rounded-xl bg-muted/40`
    });
    if (t.isError) return (0, L.jsx)(`p`, {
        role: `alert`,
        className: `text-sm text-destructive`,
        children: `No se pudieron leer tus ganancias.`
    });
    let s = t.data,
        u = M(s.rows),
        p = N(s.rows);
    return (0, L.jsxs)(`section`, {
        className: `space-y-6`,
        "data-testid": `earnings-page`,
        children: [(0, L.jsxs)(`header`, {
            children: [(0, L.jsx)(`span`, {
                className: `dash-label`,
                children: `TU COMUNIDAD`
            }), (0, L.jsxs)(`h1`, {
                className: `mt-1 flex items-center gap-2 text-2xl font-semibold`,
                children: [(0, L.jsx)(d, {
                    className: `h-6 w-6 text-primary`
                }), `Mis ganancias`]
            }), (0, L.jsx)(`p`, {
                className: `mt-1 text-sm text-muted-foreground`,
                children: `Recibes el 20 % de cada compra de tus estudiantes: paquetes de créditos y Premium.`
            })]
        }), (0, L.jsxs)(`div`, {
            className: `dash-card grid gap-5 p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center`,
            children: [(0, L.jsxs)(`div`, {
                children: [(0, L.jsx)(`p`, {
                    className: `text-sm text-muted-foreground`,
                    children: `Saldo disponible`
                }), (0, L.jsx)(`p`, {
                    className: `font-mono text-4xl font-semibold text-profit`,
                    "data-testid": `earnings-available`,
                    children: E(s.balance.available)
                }), (0, L.jsxs)(`p`, {
                    className: `mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground`,
                    children: [(0, L.jsxs)(`span`, {
                        children: [`Ganado: `, (0, L.jsx)(`b`, {
                            className: `font-mono text-foreground`,
                            children: E(s.balance.earned)
                        })]
                    }), (0, L.jsxs)(`span`, {
                        children: [`En retiro: `, (0, L.jsx)(`b`, {
                            className: `font-mono text-foreground`,
                            children: E(s.balance.held)
                        })]
                    }), (0, L.jsxs)(`span`, {
                        children: [`Retirado: `, (0, L.jsx)(`b`, {
                            className: `font-mono text-foreground`,
                            children: E(s.balance.paid)
                        })]
                    }), (0, L.jsxs)(`span`, {
                        children: [`Usado en créditos: `, (0, L.jsx)(`b`, {
                            className: `font-mono text-foreground`,
                            children: E(s.balance.spent)
                        })]
                    })]
                })]
            }), (0, L.jsxs)(`div`, {
                className: `grid gap-2 sm:w-64`,
                children: [(0, L.jsxs)(f, {
                    onClick: () => o(`buy`),
                    disabled: s.balance.available <= 0,
                    children: [(0, L.jsx)(c, {}), `Comprar créditos para mí`]
                }), (0, L.jsxs)(f, {
                    variant: `outline`,
                    onClick: () => o(`withdraw`),
                    disabled: s.balance.available < j,
                    children: [(0, L.jsx)(d, {}), `Retirar en cripto`]
                }), s.balance.available < 1e3 && (0, L.jsxs)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: [`Retiro mínimo: `, E(1e3), `.`]
                })]
            })]
        }), (0, L.jsxs)(`div`, {
            className: `grid gap-6 lg:grid-cols-2`,
            children: [(0, L.jsxs)(`section`, {
                className: `dash-card p-0`,
                children: [(0, L.jsx)(`h2`, {
                    className: `border-b p-5 font-semibold`,
                    children: `Por mes`
                }), u.length ? (0, L.jsx)(`ul`, {
                    className: `divide-y`,
                    children: u.map(e => (0, L.jsxs)(`li`, {
                        className: `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-4`,
                        children: [(0, L.jsxs)(`span`, {
                            className: `min-w-0`,
                            children: [(0, L.jsx)(`span`, {
                                className: `block font-medium capitalize`,
                                children: I(e.month)
                            }), (0, L.jsxs)(`span`, {
                                className: `text-xs text-muted-foreground`,
                                children: [e.sales, ` `, e.sales === 1 ? `compra` : `compras`]
                            })]
                        }), (0, L.jsx)(`span`, {
                            className: `font-mono font-semibold text-profit`,
                            children: E(e.cents)
                        })]
                    }, e.month))
                }) : (0, L.jsx)(`p`, {
                    className: `p-5 text-sm text-muted-foreground`,
                    children: `Todavía no hay compras de tus estudiantes.`
                })]
            }), (0, L.jsxs)(`section`, {
                className: `dash-card p-0`,
                children: [(0, L.jsx)(`h2`, {
                    className: `border-b p-5 font-semibold`,
                    children: `Por estudiante`
                }), p.length ? (0, L.jsx)(`ul`, {
                    className: `divide-y`,
                    children: p.map(e => (0, L.jsxs)(`li`, {
                        className: `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-4`,
                        children: [(0, L.jsxs)(`span`, {
                            className: `min-w-0`,
                            children: [(0, L.jsx)(`span`, {
                                className: `block truncate font-medium`,
                                children: e.name
                            }), (0, L.jsxs)(`span`, {
                                className: `text-xs text-muted-foreground`,
                                children: [e.sales, ` `, e.sales === 1 ? `compra` : `compras`]
                            })]
                        }), (0, L.jsx)(`span`, {
                            className: `font-mono font-semibold text-profit`,
                            children: E(e.cents)
                        })]
                    }, e.student))
                }) : (0, L.jsx)(`p`, {
                    className: `p-5 text-sm text-muted-foreground`,
                    children: `Todavía no hay compras de tus estudiantes.`
                })]
            })]
        }), (0, L.jsxs)(`section`, {
            className: `dash-card p-0`,
            children: [(0, L.jsx)(`h2`, {
                className: `border-b p-5 font-semibold`,
                children: `Detalle de compras`
            }), s.rows.length ? (0, L.jsx)(`ul`, {
                className: `divide-y`,
                children: s.rows.slice(0, 100).map((e, t) => (0, L.jsxs)(`li`, {
                    className: `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-4 text-sm`,
                    children: [(0, L.jsxs)(`span`, {
                        className: `min-w-0`,
                        children: [(0, L.jsx)(`span`, {
                            className: `block truncate font-medium`,
                            children: e.name
                        }), (0, L.jsxs)(`span`, {
                            className: `text-xs text-muted-foreground`,
                            children: [e.product, ` · `, R(e.at)]
                        })]
                    }), (0, L.jsxs)(`span`, {
                        className: `font-mono text-profit`,
                        children: [`+`, E(e.cents)]
                    })]
                }, t))
            }) : (0, L.jsx)(`p`, {
                className: `p-5 text-sm text-muted-foreground`,
                children: `Sin compras todavía.`
            })]
        }), (s.withdrawals.length > 0 || s.buys.length > 0) && (0, L.jsxs)(`section`, {
            className: `dash-card p-0`,
            children: [(0, L.jsx)(`h2`, {
                className: `border-b p-5 font-semibold`,
                children: `Movimientos de tu saldo`
            }), (0, L.jsxs)(`ul`, {
                className: `divide-y`,
                children: [s.withdrawals.map(e => (0, L.jsxs)(`li`, {
                    className: `space-y-1 p-4 text-sm`,
                    "data-testid": `withdrawal-row`,
                    children: [(0, L.jsxs)(`div`, {
                        className: `grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3`,
                        children: [(0, L.jsxs)(`span`, {
                            children: [(0, L.jsx)(`b`, {
                                className: `font-mono`,
                                children: E(e.cents)
                            }), ` · USDT · `, S[e.network], ` · `, R(e.at)]
                        }), (0, L.jsx)(w, {
                            status: e.status
                        })]
                    }), (0, L.jsx)(`p`, {
                        className: `break-all font-mono text-xs text-muted-foreground`,
                        children: e.address
                    }), e.hash && (0, L.jsxs)(`p`, {
                        className: `flex items-start gap-2 break-all font-mono text-xs text-success`,
                        children: [`Hash: `, e.hash, (0, L.jsx)(`button`, {
                            type: `button`,
                            "aria-label": `Copiar hash`,
                            className: `shrink-0 text-muted-foreground hover:text-foreground`,
                            onClick: () => {
                                navigator.clipboard.writeText(e.hash ?? ``), r.success(`Hash copiado`)
                            },
                            children: (0, L.jsx)(l, {
                                className: `h-3.5 w-3.5`
                            })
                        })]
                    }), e.reason && (0, L.jsxs)(`p`, {
                        className: `text-destructive`,
                        children: [`Motivo: `, e.reason, `. El dinero volvió a tu saldo.`]
                    })]
                }, e.id)), s.buys.map(e => (0, L.jsxs)(`li`, {
                    className: `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-4 text-sm`,
                    children: [(0, L.jsxs)(`span`, {
                        children: [e.product, ` · `, e.credits.toLocaleString(`es-CO`), ` créditos · `, R(e.at)]
                    }), (0, L.jsxs)(`span`, {
                        className: `font-mono text-muted-foreground`,
                        children: [`−`, E(e.cents)]
                    })]
                }, e.id))]
            })]
        }), (0, L.jsx)(B, {
            open: n === `withdraw`,
            available: s.balance.available,
            onClose: () => o(null)
        }), (0, L.jsx)(V, {
            open: n === `buy`,
            data: s,
            onClose: () => o(null)
        })]
    })
}
var U = H;
export {
    U as component
};