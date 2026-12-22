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
    c as l,
    m as u
} from "./locale-C6Q0WA3I.js";
import {
    a as d
} from "./i18n-2qSmU8WZ.js";
import {
    t as f
} from "./panel-B45SdA5N.js";
import {
    t as p
} from "./bot-BXu8SCN0.js";
import {
    a as m,
    i as h,
    n as g,
    o as _,
    r as v,
    s as y,
    t as b
} from "./select-DBx0do0-.js";
import {
    t as x
} from "./radio-D81zWVUc.js";
import {
    t as S
} from "./send-ISLLsZFH.js";
import {
    t as C
} from "./shield-check-D4pQgpzf.js";
import {
    t as w
} from "./trash-2-CuubWxA9.js";
import {
    t as T
} from "./trending-down-D_za7j3f.js";
import {
    t as E
} from "./trending-up-B1wNAzsB.js";
import {
    t as D
} from "./utils-B6KiDbIe.js";
import {
    t as O
} from "./button-D_zBAAAP.js";
import {
    t as k
} from "./input-Dd2LDwMy.js";
import {
    t as A
} from "./instrument-catalog-CUaH3y_X.js";
import {
    t as j
} from "./label-CV-cQwek.js";
import {
    t as M
} from "./textarea-CgVLPPN2.js";
import {
    c as N,
    r as P
} from "./push.functions-DNZ_Qd00.js";
var F = e(t(), 1),
    I = {
        activa: {
            label: u.sec42b1bb4e61,
            tone: `text-primary`
        },
        tp1: {
            label: u.s93952008c5b6,
            tone: `text-profit`
        },
        ganada: {
            label: u.s66638dfaea54,
            tone: `text-profit`
        },
        perdida: {
            label: u.s57983adb106d,
            tone: `text-loss`
        },
        cerrada: {
            label: `Cerrada manual`,
            tone: `text-foreground`
        },
        cancelada: {
            label: u.sf000bec5ac4c,
            tone: `text-muted-foreground`
        }
    },
    L = [`M1`, `M5`, `M15`, `M30`, `H1`, `H4`, `D1`],
    R = e => e === `activa` || e === `tp1`;

function z(e) {
    return e === `activa` ? [`tp1`, `ganada`, `perdida`, `cerrada`] : e === `tp1` ? [`ganada`, `perdida`, `cerrada`] : [`activa`]
}
var B = e => e.status === `ganada` || e.status === `tp1` ? 1 : e.status === `perdida` ? -1 : e.status === `cerrada` && e.result_value != null ? Math.sign(Number(e.result_value)) : 0;

function V(e) {
    let t = e.filter(e => B(e) > 0).length,
        n = e.filter(e => B(e) < 0).length,
        r = t + n;
    return {
        open: e.filter(e => R(e.status)).length,
        won: t,
        lost: n,
        winRate: r ? Math.round(t / r * 100) : null
    }
}

function H(e, t, n) {
    if (e == null || t == null || n == null) return null;
    let r = Math.abs(e - t);
    return r ? Math.round(Math.abs(n - e) / r * 10) / 10 : null
}

function U() {
    let e = new Map;
    for (let t of A) {
        let n = `${t.broker===`Otros mercados`?`Deriv`:t.broker} · ${t.grupo}`;
        e.set(n, [...e.get(n) ?? [], t.nombre === `Oro` ? `XAUUSD` : t.nombre])
    }
    return [...[...e].map(([e, t]) => ({
        label: e,
        names: t
    })), {
        label: `Forex · Índices · Cripto`,
        names: [`EURUSD`, `GBPUSD`, `USDJPY`, `NAS100`, `US30`, `BTCUSD`]
    }]
}
var W = {
        es: {
            signal: `Señal`,
            buy: `COMPRA`,
            sell: `VENTA`,
            entry: `Entrada`,
            verified: `verificada con MT5`,
            result: `Resultado`,
            live: `EN VIVO`,
            test: `Las notificaciones funcionan en este dispositivo.`,
            status: {
                activa: `Abierta`,
                tp1: `TP1 alcanzado`,
                ganada: `TP2 alcanzado`,
                perdida: `SL`,
                cerrada: `Cerrada manual`,
                cancelada: `Cancelada`
            },
            closedVerified: `Cerrada`
        },
        en: {
            signal: `Signal`,
            buy: `BUY`,
            sell: `SELL`,
            entry: `Entry`,
            verified: `verified with MT5`,
            result: `Result`,
            live: `LIVE`,
            test: `Notifications work on this device.`,
            status: {
                activa: `Open`,
                tp1: `TP1 hit`,
                ganada: `TP2 hit`,
                perdida: `SL`,
                cerrada: `Closed manually`,
                cancelada: `Cancelled`
            },
            closedVerified: `Closed`
        },
        "pt-BR": {
            signal: `Sinal`,
            buy: `COMPRA`,
            sell: `VENDA`,
            entry: `Entrada`,
            verified: `verificada com MT5`,
            result: `Resultado`,
            live: `AO VIVO`,
            test: `As notificações funcionam neste dispositivo.`,
            status: {
                activa: `Aberta`,
                tp1: `TP1 atingido`,
                ganada: `TP2 atingido`,
                perdida: `SL`,
                cerrada: `Fechada manualmente`,
                cancelada: `Cancelada`
            },
            closedVerified: `Fechada`
        }
    },
    ee = e => W[e] ?? W.es,
    te = {
        es: `es-CO`,
        en: `en-US`,
        "pt-BR": `pt-BR`
    };

function G(e, t) {
    let n = ee(t);
    return e.status === `cerrada` && e.mt5_verified ? `${n.closedVerified} · ${n.verified}` : n.status[e.status] ?? e.status
}

function ne(e, t) {
    if (e.result_value == null || !e.result_unit) return ``;
    let n = Number(e.result_value),
        r = Math.abs(n).toLocaleString(te[t], {
            maximumFractionDigits: 2,
            minimumFractionDigits: e.result_unit === `USD` ? 2 : 0
        });
    return `${n>0?`+`:n<0?`−`:``}${r} ${e.result_unit}`
}
var K = n();

function q(e) {
    return o({
        queryKey: [`signals`, e],
        enabled: !!e,
        queryFn: async () => (await i.from(`academy_signals`).select(`*`).eq(`academy_id`, e).order(`created_at`, {
            ascending: !1
        }).limit(100)).data ?? []
    })
}

function J(e) {
    let t = c(),
        n = a(N);
    o({
        queryKey: [`signals-sync`, e],
        enabled: !!e,
        refetchInterval: 6e4,
        retry: !1,
        queryFn: async () => {
            let r = await n({
                data: {
                    academyId: e
                }
            });
            return r.closed && t.invalidateQueries({
                queryKey: [`signals`, e]
            }), r
        }
    })
}
var Y = e => e.trim() === `` ? null : Number(e),
    X = e => e == null ? `—` : Number(e).toLocaleString(`es-CO`, {
        maximumFractionDigits: 5
    });

function Z({
    s: e,
    onStatus: t,
    onDelete: n
}) {
    let {
        _tx: i,
        _intl: a,
        number: o,
        locale: s
    } = d(), c = f(s).signals, p = e.direction === `compra`, m = I[e.status] ?? I.activa, h = H(e.entry_price, e.stop_loss, e.take_profit_1), g = ne(e, s), [_, v] = (0, F.useState)(!1), [y, b] = (0, F.useState)(``), [x, S] = (0, F.useState)(`R`), A = Array.isArray(e.status_history) ? e.status_history : [], j = e => e ? new Date(e).toLocaleString(a, {
        day: `2-digit`,
        month: `short`,
        hour: `2-digit`,
        minute: `2-digit`
    }) : ``;
    return (0, K.jsxs)(`article`, {
        id: `s-${e.id}`,
        className: `min-w-0 scroll-mt-24 rounded-2xl border bg-card p-5 shadow-card target:border-primary`,
        children: [(0, K.jsxs)(`div`, {
            className: `flex flex-wrap items-start justify-between gap-2`,
            children: [(0, K.jsxs)(`div`, {
                className: `min-w-0`,
                children: [(0, K.jsxs)(`p`, {
                    className: `truncate text-lg font-semibold`,
                    children: [i(e.symbol), ` `, (0, K.jsx)(`span`, {
                        className: `font-mono text-xs text-muted-foreground`,
                        children: i(e.timeframe)
                    })]
                }), (0, K.jsxs)(`p`, {
                    className: D(`mt-1 inline-flex items-center gap-1 text-sm font-semibold`, p ? `text-profit` : `text-loss`),
                    children: [i(p ? (0, K.jsx)(E, {
                        className: `h-4 w-4`
                    }) : (0, K.jsx)(T, {
                        className: `h-4 w-4`
                    })), i(p ? u.se1fa565895ef : u.s3b19a7dfbff6)]
                })]
            }), (0, K.jsx)(`span`, {
                className: D(`rounded-full border px-2.5 py-1 text-xs font-semibold`, e.status === `cerrada` && e.result_value != null ? Number(e.result_value) >= 0 ? `text-profit` : `text-loss` : m.tone),
                children: G(e, s)
            })]
        }), (0, K.jsxs)(`dl`, {
            className: `mt-4 grid grid-cols-2 gap-3 font-mono text-sm sm:grid-cols-4`,
            children: [(0, K.jsxs)(`div`, {
                children: [(0, K.jsx)(`dt`, {
                    className: `text-[10px] uppercase text-muted-foreground`,
                    children: i(u.s73f83108cf33)
                }), (0, K.jsx)(`dd`, {
                    children: i(X(e.entry_price))
                })]
            }), (0, K.jsxs)(`div`, {
                children: [(0, K.jsx)(`dt`, {
                    className: `text-[10px] uppercase text-muted-foreground`,
                    children: `Stop loss`
                }), (0, K.jsx)(`dd`, {
                    className: `text-loss`,
                    children: i(X(e.stop_loss))
                })]
            }), (0, K.jsxs)(`div`, {
                children: [(0, K.jsx)(`dt`, {
                    className: `text-[10px] uppercase text-muted-foreground`,
                    children: i(u.s1aeccb40581e)
                }), (0, K.jsx)(`dd`, {
                    className: `text-profit`,
                    children: i(X(e.take_profit_1))
                })]
            }), (0, K.jsxs)(`div`, {
                children: [(0, K.jsx)(`dt`, {
                    className: `text-[10px] uppercase text-muted-foreground`,
                    children: i(u.s3295fae1951a)
                }), (0, K.jsx)(`dd`, {
                    className: `text-profit`,
                    children: i(X(e.take_profit_2))
                })]
            })]
        }), g && (0, K.jsxs)(`p`, {
            className: D(`mt-3 font-mono text-sm font-semibold`, Number(e.result_value) >= 0 ? `text-profit` : `text-loss`),
            children: [c.result, `: `, g]
        }), e.mt5_ticket != null && (0, K.jsxs)(`p`, {
            className: `mt-2 inline-flex items-center gap-1.5 rounded-full border border-primary/40 px-2.5 py-1 text-xs text-primary`,
            children: [(0, K.jsx)(C, {
                className: `h-3.5 w-3.5`
            }), e.mt5_verified ? c.verified : c.linked]
        }), i(e.notes && (0, K.jsx)(`p`, {
            className: `mt-3 text-sm leading-relaxed text-muted-foreground`,
            children: e.notes
        })), (0, K.jsxs)(`ol`, {
            "aria-label": c.history,
            className: `mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground`,
            children: [(A.length ? A : [{
                status: `activa`,
                at: e.created_at
            }]).map((e, t) => (0, K.jsxs)(`li`, {
                children: [(0, K.jsx)(`span`, {
                    className: `font-medium text-foreground`,
                    children: G({
                        status: e.status ?? `activa`,
                        mt5_verified: !1
                    }, s)
                }), ` · `, j(e.at)]
            }, t)), h ? (0, K.jsx)(`li`, {
                children: i(l(u.sb80d708ac0ef, {
                    v0: h
                }))
            }) : null]
        }), i((t || n) && (0, K.jsxs)(`div`, {
            className: `mt-4 flex flex-wrap gap-2`,
            children: [t && !_ && z(e.status).map(e => (0, K.jsx)(O, {
                size: `sm`,
                variant: `outline`,
                onClick: () => e === `cerrada` ? v(!0) : t(e),
                children: e === `activa` ? c.reopen : G({
                    status: e,
                    mt5_verified: !1
                }, s)
            }, e)), t && _ && (0, K.jsxs)(`form`, {
                className: `flex w-full flex-wrap items-end gap-2`,
                onSubmit: e => {
                    e.preventDefault();
                    let n = Number(y.replace(`,`, `.`));
                    if (y.trim() === `` || !Number.isFinite(n)) {
                        r.error(c.resultInvalid);
                        return
                    }
                    t(`cerrada`, {
                        value: n,
                        unit: x
                    }), v(!1), b(``)
                },
                children: [(0, K.jsxs)(`label`, {
                    className: `grid gap-1 text-xs`,
                    children: [c.resultLabel, (0, K.jsx)(k, {
                        className: `h-9 w-28 font-mono`,
                        inputMode: `decimal`,
                        value: y,
                        onChange: e => b(e.target.value),
                        placeholder: `+2`
                    })]
                }), (0, K.jsx)(`div`, {
                    role: `group`,
                    "aria-label": c.unit,
                    className: `flex rounded-md border p-0.5`,
                    children: [`R`, `USD`].map(e => (0, K.jsx)(O, {
                        type: `button`,
                        size: `sm`,
                        variant: x === e ? `default` : `ghost`,
                        "aria-pressed": x === e,
                        className: `h-8 px-3`,
                        onClick: () => S(e),
                        children: e
                    }, e))
                }), (0, K.jsx)(O, {
                    type: `submit`,
                    size: `sm`,
                    children: c.close
                }), (0, K.jsx)(O, {
                    type: `button`,
                    size: `sm`,
                    variant: `ghost`,
                    onClick: () => v(!1),
                    children: c.cancel
                })]
            }), i(n && (0, K.jsx)(O, {
                size: `sm`,
                variant: `ghost`,
                "aria-label": i(u.s724533c54525),
                onClick: n,
                children: (0, K.jsx)(w, {
                    className: `text-loss`
                })
            }))]
        }))]
    })
}

function Q({
    list: e
}) {
    let {
        _tx: t,
        _intl: n,
        number: r,
        locale: i
    } = d(), a = f(i).signals, o = V(e), s = [{
        l: a.open,
        v: String(o.open)
    }, {
        l: a.won,
        v: String(o.won)
    }, {
        l: a.lost,
        v: String(o.lost)
    }, {
        l: a.winRate,
        v: o.winRate == null ? `—` : `${o.winRate}%`
    }];
    return (0, K.jsx)(`div`, {
        className: `grid grid-cols-2 gap-3 sm:grid-cols-4`,
        children: t(s.map(e => (0, K.jsxs)(`div`, {
            className: `rounded-xl border bg-card p-4`,
            children: [(0, K.jsx)(`p`, {
                className: `text-xs text-muted-foreground`,
                children: e.l
            }), (0, K.jsx)(`p`, {
                className: `mt-1 font-mono text-2xl font-semibold`,
                children: t(e.v)
            })]
        }, e.l)))
    })
}
var $ = {
    symbol: `Boom 1000`,
    direction: `compra`,
    timeframe: `M5`,
    entry: ``,
    sl: ``,
    tp1: ``,
    tp2: ``,
    notes: ``
};

function re({
    academyId: e
}) {
    let {
        _tx: t,
        _intl: n,
        number: o,
        locale: p
    } = d(), C = c(), {
        data: w = []
    } = q(e), [T, E] = (0, F.useState)($), D = f(p).signals, A = a(P);
    J(e);
    let N = () => {
            C.invalidateQueries({
                queryKey: [`signals`, e]
            }), C.invalidateQueries({
                queryKey: [`academy-command`, e]
            })
        },
        I = s({
            mutationFn: async () => {
                let {
                    data: t,
                    error: n
                } = await i.from(`academy_signals`).insert({
                    academy_id: e,
                    symbol: T.symbol,
                    direction: T.direction,
                    timeframe: T.timeframe,
                    entry_price: Y(T.entry),
                    stop_loss: Y(T.sl),
                    take_profit_1: Y(T.tp1),
                    take_profit_2: Y(T.tp2),
                    notes: T.notes.trim() || null
                }).select(`id`).single();
                if (n) throw n;
                return A({
                    data: {
                        signalId: t.id,
                        event: `new`
                    }
                }).catch(() => null)
            },
            onSuccess: e => {
                E($), N(), r.success(e ? l(D.published, {
                    n: e.sent
                }) : t(u.s442ab55a7375))
            },
            onError: e => r.error(t(e.message))
        }),
        R = s({
            mutationFn: async ({
                id: e,
                status: t,
                result: n
            }) => {
                let {
                    error: r
                } = await i.from(`academy_signals`).update({
                    status: t,
                    result_value: n?.value ?? null,
                    result_unit: n?.unit ?? null
                }).eq(`id`, e);
                if (r) throw r;
                t !== `activa` && await A({
                    data: {
                        signalId: e,
                        event: `status`
                    }
                }).catch(() => null)
            },
            onSuccess: N,
            onError: e => r.error(t(e.message))
        }),
        z = s({
            mutationFn: async e => {
                let {
                    error: t
                } = await i.from(`academy_signals`).delete().eq(`id`, e);
                if (t) throw t
            },
            onSuccess: N,
            onError: e => r.error(t(e.message))
        }),
        B = e => t => E({
            ...T,
            [e]: t.target.value
        });
    return (0, K.jsxs)(`div`, {
        className: `grid grid-cols-1 gap-6 lg:grid-cols-5`,
        children: [(0, K.jsxs)(`form`, {
            className: `min-w-0 space-y-4 rounded-2xl border bg-card p-6 shadow-card lg:col-span-2`,
            onSubmit: e => {
                e.preventDefault(), I.mutate()
            },
            children: [(0, K.jsxs)(`p`, {
                className: `flex items-center gap-2 font-semibold`,
                children: [(0, K.jsx)(x, {
                    className: `h-4 w-4 text-primary`
                }), t(u.sbbe985ba18c4)]
            }), (0, K.jsxs)(`div`, {
                className: `grid grid-cols-2 gap-3`,
                children: [(0, K.jsxs)(`div`, {
                    className: `col-span-2 space-y-2`,
                    children: [(0, K.jsx)(j, {
                        children: t(u.s10140fb91e52)
                    }), (0, K.jsxs)(b, {
                        value: T.symbol,
                        onValueChange: e => E({
                            ...T,
                            symbol: e
                        }),
                        children: [(0, K.jsx)(_, {
                            children: (0, K.jsx)(y, {})
                        }), (0, K.jsx)(g, {
                            className: `max-h-80`,
                            children: U().map(e => (0, K.jsxs)(v, {
                                children: [(0, K.jsx)(m, {
                                    children: e.label
                                }), e.names.map(e => (0, K.jsx)(h, {
                                    value: e,
                                    children: e
                                }, e))]
                            }, e.label))
                        })]
                    })]
                }), (0, K.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, K.jsx)(j, {
                        children: t(u.s3fe7bc7be7b1)
                    }), (0, K.jsxs)(b, {
                        value: T.direction,
                        onValueChange: e => E({
                            ...T,
                            direction: e
                        }),
                        children: [(0, K.jsx)(_, {
                            children: (0, K.jsx)(y, {})
                        }), (0, K.jsxs)(g, {
                            children: [(0, K.jsx)(h, {
                                value: `compra`,
                                children: t(u.se1fa565895ef)
                            }), (0, K.jsx)(h, {
                                value: `venta`,
                                children: t(u.s3b19a7dfbff6)
                            })]
                        })]
                    })]
                }), (0, K.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, K.jsx)(j, {
                        children: t(u.s7eb60360cc00)
                    }), (0, K.jsxs)(b, {
                        value: T.timeframe,
                        onValueChange: e => E({
                            ...T,
                            timeframe: e
                        }),
                        children: [(0, K.jsx)(_, {
                            children: (0, K.jsx)(y, {})
                        }), (0, K.jsx)(g, {
                            children: t(L.map(e => (0, K.jsx)(h, {
                                value: e,
                                children: t(e)
                            }, e)))
                        })]
                    })]
                }), (0, K.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, K.jsx)(j, {
                        htmlFor: `sig-entry`,
                        children: t(u.s73f83108cf33)
                    }), (0, K.jsx)(k, {
                        inputMode: `decimal`,
                        type: `number`,
                        step: `any`,
                        value: T.entry,
                        id: `sig-entry`,
                        onChange: B(`entry`)
                    })]
                }), (0, K.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, K.jsx)(j, {
                        htmlFor: `sig-sl`,
                        children: `Stop loss`
                    }), (0, K.jsx)(k, {
                        inputMode: `decimal`,
                        type: `number`,
                        step: `any`,
                        value: T.sl,
                        id: `sig-sl`,
                        onChange: B(`sl`)
                    })]
                }), (0, K.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, K.jsx)(j, {
                        htmlFor: `sig-tp1`,
                        children: t(u.s70327540a653)
                    }), (0, K.jsx)(k, {
                        inputMode: `decimal`,
                        type: `number`,
                        step: `any`,
                        value: T.tp1,
                        id: `sig-tp1`,
                        onChange: B(`tp1`)
                    })]
                }), (0, K.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, K.jsx)(j, {
                        htmlFor: `sig-tp2`,
                        children: t(u.s7b70ce800669)
                    }), (0, K.jsx)(k, {
                        inputMode: `decimal`,
                        type: `number`,
                        step: `any`,
                        value: T.tp2,
                        id: `sig-tp2`,
                        onChange: B(`tp2`)
                    })]
                }), (0, K.jsxs)(`div`, {
                    className: `col-span-2 space-y-2`,
                    children: [(0, K.jsx)(j, {
                        htmlFor: `sig-notes`,
                        children: t(u.sbd864aaf883a)
                    }), (0, K.jsx)(M, {
                        rows: 3,
                        value: T.notes,
                        id: `sig-notes`,
                        onChange: B(`notes`),
                        placeholder: t(u.s97f0076670dd)
                    })]
                })]
            }), (0, K.jsxs)(O, {
                type: `submit`,
                className: `w-full bg-brand`,
                disabled: I.isPending,
                children: [(0, K.jsx)(S, {}), t(I.isPending ? u.secbf570d2ce7 : u.sf17384012ee1)]
            })]
        }), (0, K.jsxs)(`div`, {
            className: `min-w-0 space-y-4 lg:col-span-3`,
            children: [(0, K.jsx)(Q, {
                list: w
            }), t(w.length === 0 && (0, K.jsx)(`p`, {
                className: `rounded-2xl border border-dashed p-6 text-sm text-muted-foreground`,
                children: t(u.sdf278f34a356)
            })), t(w.map(e => (0, K.jsx)(Z, {
                s: e,
                onStatus: (t, n) => R.mutate({
                    id: e.id,
                    status: t,
                    ...n ? {
                        result: n
                    } : {}
                }),
                onDelete: () => z.mutate(e.id)
            }, e.id)))]
        })]
    })
}

function ie({
    academyId: e,
    initial: t
}) {
    let {
        _tx: n,
        _intl: a,
        number: o,
        locale: l
    } = d(), f = c(), [m, h] = (0, F.useState)(t ?? ``);
    (0, F.useEffect)(() => h(t ?? ``), [t]);
    let g = s({
        mutationFn: async () => {
            let {
                error: t
            } = await i.from(`academies`).update({
                ai_instructions: m.trim().slice(0, 4e3) || null
            }).eq(`id`, e);
            if (t) throw t
        },
        onSuccess: () => {
            r.success(n(u.se6eda9baea40)), f.invalidateQueries({
                queryKey: [`academy`]
            })
        },
        onError: e => r.error(n(e.message))
    });
    return (0, K.jsxs)(`div`, {
        className: `dash-ai-card min-w-0 space-y-4 rounded-2xl border bg-card p-6 shadow-card`,
        children: [(0, K.jsxs)(`p`, {
            className: `flex items-center gap-2 font-semibold`,
            children: [(0, K.jsx)(p, {
                className: `glow-icon h-4 w-4 text-ai`
            }), n(u.sd7fbf16546c1)]
        }), (0, K.jsx)(`p`, {
            className: `text-sm text-muted-foreground`,
            children: n(u.s42c9c9a6ee5e)
        }), (0, K.jsx)(M, {
            rows: 10,
            maxLength: 4e3,
            value: m,
            onChange: e => h(e.target.value),
            placeholder: n(u.sd3f9e676d8f8)
        }), (0, K.jsxs)(`div`, {
            className: `flex items-center justify-between gap-3`,
            children: [(0, K.jsxs)(`span`, {
                className: `text-xs text-muted-foreground`,
                children: [n(m.length), `/4000`]
            }), (0, K.jsx)(O, {
                className: `bg-brand`,
                onClick: () => g.mutate(),
                disabled: g.isPending,
                children: n(g.isPending ? u.sd61b048b3109 : u.s93aa5545adcf)
            })]
        })]
    })
}
export {
    J as a, Q as i, re as n, q as o, Z as r, R as s, ie as t
};