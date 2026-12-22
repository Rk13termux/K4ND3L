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
    n as a,
    t as o
} from "./createServerFn-1WoW48TW.js";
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
    c as f,
    m as p
} from "./locale-C6Q0WA3I.js";
import {
    a as m
} from "./i18n-2qSmU8WZ.js";
import {
    t as h
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as g
} from "./bell-CDn1uUX_.js";
import {
    t as _
} from "./check-DUzLft2-.js";
import {
    t as v
} from "./loader-circle-Dqkxx04a.js";
import {
    t as y
} from "./play-rWE5ZSzw.js";
import {
    t as b
} from "./refresh-cw-C8_ZnEoi.js";
import {
    t as x
} from "./send-ISLLsZFH.js";
import {
    t as S
} from "./square-CL1X8Hni.js";
import {
    t as C
} from "./volume-2-BBXT4cnv.js";
import {
    t as w
} from "./utils-B6KiDbIe.js";
import {
    t as T
} from "./button-D_zBAAAP.js";
import {
    t as E
} from "./textarea-CgVLPPN2.js";
var D = h(`clipboard`, [
        [`rect`, {
            width: `8`,
            height: `4`,
            x: `8`,
            y: `2`,
            rx: `1`,
            ry: `1`,
            key: `tgr4d6`
        }],
        [`path`, {
            d: `M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2`,
            key: `116196`
        }]
    ]),
    O = e(t(), 1),
    k = o({
        method: `POST`
    }).middleware([c]).handler(a(`990994d19d2f48597d402ea1127a285217fba91be538995f9961c66e538bd7a6`)),
    A = o({
        method: `POST`
    }).middleware([c]).handler(a(`16a75a3d3015a237ecac2db9d8c5afefa805eb87e7620b95722483358be37478`)),
    j = o({
        method: `POST`
    }).middleware([c]).handler(a(`e19eba30fd55ebc113ee16bbdb44ba39e4c224fc17ba6b7a8abed52d648b1155`)),
    M = o({
        method: `POST`
    }).middleware([c]).handler(a(`5f31d9313e9e10b9b93ab695dc47c2a6c93d18d271087edd1f491a64297823f0`)),
    N = [`cuenta_quemada`, `drawdown_fuerte`, `limite_diario`, `sobreapalancamiento`, `mt5_offline`, `inactivo`, `racha_perdidas`, `primera_operacion`, `replay_terminado`, `nuevo_estudiante`, `nuevo_lead`],
    P = {
        cuenta_quemada: p.s52a38c61e232,
        drawdown_fuerte: `Drawdown fuerte`,
        limite_diario: p.sde7d2a437924,
        sobreapalancamiento: `Sobreapalancamiento`,
        mt5_offline: p.sd8f897706604,
        inactivo: p.s81f5cdd2064c,
        racha_perdidas: p.sc3c23310b516,
        primera_operacion: p.s698916a9a9aa,
        replay_terminado: p.sca5c7aab937c,
        nuevo_estudiante: p.sd0ae2b56ac9e,
        nuevo_lead: p.sc13a845907bc
    };

function F(e, t, n = {}) {
    let r = t.trim().split(/\s+/)[0] || p.s4e46dc0969e6;
    return {
        cuenta_quemada: f(p.sd92502bff9ef, {
            v0: r
        }),
        drawdown_fuerte: f(p.secc96b048101, {
            v0: r
        }),
        limite_diario: f(p.s0a263736619a, {
            v0: r
        }),
        sobreapalancamiento: f(p.s1da3c60c472d, {
            v0: r
        }),
        mt5_offline: f(p.sca16eba488a3, {
            v0: r
        }),
        inactivo: f(p.s22dddf1375e9, {
            v0: r
        }),
        racha_perdidas: f(p.s630ec50ac39f, {
            v0: r,
            v1: Number(n.operaciones) || 3
        }),
        primera_operacion: f(p.sf2deb86b94e3, {
            v0: r
        }),
        replay_terminado: f(p.s2a4f5ee8eb74, {
            v0: r
        }),
        nuevo_estudiante: f(p.sc0e6e359299b, {
            v0: r
        }),
        nuevo_lead: f(p.s9a7527377678, {
            v0: r
        })
    } [e]
}
var I = n();

function L(e, t) {
    return {
        queryKey: [`community-coach`, e, ...t ? [t] : []]
    }
}

function R(e) {
    let {
        locale: t
    } = m(), n = s(k);
    return l({
        queryKey: L(e, t).queryKey,
        queryFn: () => n({
            data: {
                academyId: e,
                locale: t
            }
        }),
        staleTime: 6e4,
        refetchInterval: 12e4,
        retry: 1
    })
}

function z({
    academyId: e,
    attentionOnly: t = !1
}) {
    let {
        _tx: n,
        _intl: r,
        number: i,
        locale: a
    } = m(), o = R(e);
    return o.isPending ? (0, I.jsx)(`section`, {
        className: `rounded-xl border bg-card p-5`,
        "aria-label": n(p.sf571f957f46c),
        children: (0, I.jsxs)(`div`, {
            className: `flex items-center gap-3 text-sm text-muted-foreground`,
            children: [(0, I.jsx)(v, {
                className: `h-4 w-4 animate-spin text-primary`
            }), n(p.sd153285e9d68)]
        })
    }) : o.isError || !o.data ? (0, I.jsxs)(`section`, {
        className: `rounded-xl border bg-card p-5`,
        children: [(0, I.jsx)(`p`, {
            className: `text-sm font-medium`,
            children: n(p.sa6a66692b892)
        }), (0, I.jsx)(T, {
            variant: `outline`,
            size: `sm`,
            className: `mt-3`,
            onClick: () => o.refetch(),
            children: n(p.sadec7b4f2351)
        })]
    }) : (0, I.jsx)(B, {
        academyId: e,
        data: o.data,
        attentionOnly: t
    })
}

function B({
    academyId: e,
    data: t,
    attentionOnly: n
}) {
    let {
        _tx: r,
        _intl: i,
        number: a,
        locale: o
    } = m(), [s, c] = (0, O.useState)(!1), l = t.events.filter(e => !e.atendido), u = (s ? t.events.filter(e => e.atendido) : l).slice(0, 12);
    return (0, I.jsxs)(`section`, {
        "aria-labelledby": n ? void 0 : `coach-title`,
        "aria-label": r(n ? p.s8d5d0f085ac2 : void 0),
        className: `space-y-5`,
        children: [r(!n && (0, I.jsx)(V, {
            academyId: e,
            data: t
        })), (0, I.jsxs)(`div`, {
            children: [(0, I.jsxs)(`div`, {
                className: `mb-4 flex flex-wrap items-center justify-between gap-3`,
                children: [(0, I.jsxs)(`h3`, {
                    className: `flex items-center gap-2 text-base font-semibold`,
                    children: [(0, I.jsx)(g, {
                        className: `h-4 w-4 text-primary`
                    }), r(p.saa813cd965c5), ` `, (0, I.jsx)(`span`, {
                        className: `rounded-full bg-primary/10 px-2 py-0.5 font-mono text-xs text-primary`,
                        children: r(l.length)
                    })]
                }), (0, I.jsxs)(`div`, {
                    className: `flex rounded-lg border p-0.5 text-xs`,
                    children: [(0, I.jsx)(`button`, {
                        className: w(`rounded-md px-3 py-1.5`, !s && `bg-primary text-primary-foreground`),
                        onClick: () => c(!1),
                        children: r(p.seaf186d9f370)
                    }), (0, I.jsx)(`button`, {
                        className: w(`rounded-md px-3 py-1.5`, s && `bg-primary text-primary-foreground`),
                        onClick: () => c(!0),
                        children: r(p.se6ba48fff17c)
                    })]
                })]
            }), r(u.length ? (0, I.jsx)(`div`, {
                className: `grid gap-3`,
                children: r(u.map(n => (0, I.jsx)(H, {
                    academyId: e,
                    event: n,
                    data: t
                }, n.id)))
            }) : (0, I.jsx)(`p`, {
                className: `border-t py-6 text-sm text-muted-foreground`,
                children: r(s ? p.s649e09dd2b97 : p.s39c2dac17872)
            })), (0, I.jsx)(`p`, {
                className: `mt-4 text-xs text-muted-foreground`,
                children: r(p.s002b186e1aa0)
            })]
        })]
    })
}

function V({
    academyId: e,
    data: t
}) {
    let {
        _tx: n,
        _intl: a,
        number: o,
        locale: c
    } = m(), l = d(), f = s(k), [h, g] = (0, O.useState)(!1), [_, x] = (0, O.useState)(!1), w = (0, O.useRef)(null), E = u({
        mutationFn: () => f({
            data: {
                academyId: e,
                regenerate: !0,
                locale: c
            }
        }),
        onSuccess: t => {
            l.setQueryData(L(e, c).queryKey, t), r.success(n(p.sfe86c62b5f63))
        },
        onError: e => r.error(n(e.message))
    });
    return (0, O.useEffect)(() => () => {
        w.current?.pause(), window.speechSynthesis?.cancel()
    }, []), (0, I.jsxs)(`div`, {
        className: `dash-ai-card overflow-hidden rounded-xl border border-primary/25 bg-card shadow-card`,
        children: [(0, I.jsxs)(`div`, {
            className: `flex flex-wrap items-start justify-between gap-4 border-b border-primary/15 bg-primary/5 p-5`,
            children: [(0, I.jsxs)(`div`, {
                className: `flex min-w-0 items-center gap-3`,
                children: [(0, I.jsx)(`span`, {
                    className: `grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground`,
                    children: (0, I.jsx)(C, {
                        className: `h-5 w-5`
                    })
                }), (0, I.jsxs)(`div`, {
                    children: [(0, I.jsx)(`h2`, {
                        id: `coach-title`,
                        className: `font-semibold`,
                        children: n(p.s3863a0fb5218)
                    }), (0, I.jsx)(`p`, {
                        className: `text-xs text-muted-foreground`,
                        children: n(p.s899c37508313)
                    })]
                })]
            }), (0, I.jsxs)(`div`, {
                className: `flex gap-2`,
                children: [(0, I.jsxs)(T, {
                    size: `sm`,
                    onClick: async () => {
                        if (t.summary) {
                            if (h) {
                                w.current?.pause(), window.speechSynthesis?.cancel(), g(!1);
                                return
                            }
                            x(!0);
                            try {
                                let {
                                    data: e
                                } = await i.auth.getSession(), n = e.session?.access_token;
                                if (!n) throw Error(p.s44d090b0c951);
                                let r = await fetch(`/api/chart-voice`, {
                                    method: `POST`,
                                    headers: {
                                        Authorization: `Bearer ${n}`,
                                        "Content-Type": `application/json`
                                    },
                                    body: JSON.stringify({
                                        text: t.summary,
                                        locale: c
                                    })
                                });
                                if (!r.ok) throw Error(p.sdc1aaa7d28bc);
                                let a = URL.createObjectURL(await r.blob());
                                w.current?.pause();
                                let o = new Audio(a);
                                w.current = o, o.onended = () => {
                                    g(!1), URL.revokeObjectURL(a)
                                }, o.onerror = () => {
                                    g(!1), URL.revokeObjectURL(a)
                                }, await o.play(), g(!0)
                            } catch {
                                if (`speechSynthesis` in window) {
                                    let e = new SpeechSynthesisUtterance(t.summary);
                                    e.lang = a, e.onend = () => g(!1), window.speechSynthesis.speak(e), g(!0)
                                } else r.error(n(p.se6c10d60dce9))
                            } finally {
                                x(!1)
                            }
                        }
                    },
                    disabled: !t.summary || _ || E.isPending,
                    children: [n(_ ? (0, I.jsx)(v, {
                        className: `animate-spin`
                    }) : h ? (0, I.jsx)(S, {}) : (0, I.jsx)(y, {})), n(h ? p.sef187497c36a : p.scbdc077a9cc2)]
                }), (0, I.jsx)(T, {
                    size: `sm`,
                    variant: `outline`,
                    "aria-label": n(p.s9a1d6d551b68),
                    onClick: () => E.mutate(),
                    disabled: E.isPending,
                    children: (0, I.jsx)(b, {
                        className: E.isPending ? `animate-spin` : ``
                    })
                })]
            })]
        }), (0, I.jsxs)(`div`, {
            className: `p-5`,
            children: [(0, I.jsx)(`p`, {
                className: `text-sm leading-relaxed`,
                children: n(E.isPending ? p.sab1f9a8f421d : t.summary ?? p.sec9302ce848d)
            }), n(t.pausedReason && (0, I.jsx)(`p`, {
                className: `mt-3 text-xs text-muted-foreground`,
                children: n(p.sdd5a270604a0)
            })), (0, I.jsx)(`p`, {
                className: `mt-3 text-[10px] text-muted-foreground`,
                children: n(p.scc1e852a1e8f)
            })]
        })]
    })
}

function H({
    academyId: e,
    event: t,
    data: n
}) {
    let {
        _tx: i,
        _intl: a,
        number: o,
        locale: c
    } = m(), l = d(), h = s(A), g = s(M), y = t.tipo, b = n.settings.templates, S = t.datos.mensajes_i18n, C = S && typeof S == `object` && !Array.isArray(S) ? S[c] : null, w = i((typeof C == `string` ? C : typeof t.datos.mensaje_sugerido == `string` ? t.datos.mensaje_sugerido : b[y] || F(y, t.studentName, t.datos)).replaceAll(`{nombre}`, t.studentName.trim().split(/\s+/)[0] || `Hola`)), [k, j] = (0, O.useState)(w);
    (0, O.useEffect)(() => j(w), [w]);
    let N = u({
            mutationFn: () => h({
                data: {
                    academyId: e,
                    eventId: t.id,
                    attended: !t.atendido
                }
            }),
            onSuccess: () => l.invalidateQueries({
                queryKey: L(e).queryKey
            }),
            onError: e => r.error(i(e.message))
        }),
        R = u({
            mutationFn: () => g({
                data: {
                    academyId: e,
                    eventId: t.id,
                    message: k
                }
            }),
            onSuccess: () => r.success(i(p.s0ef1a55e2c55)),
            onError: e => r.error(i(e.message))
        }),
        z = t.phone?.replace(/\D/g, ``),
        B = z ? `https://wa.me/${z}?text=${encodeURIComponent(k)}` : null;
    return (0, I.jsxs)(`article`, {
        className: `rounded-xl border bg-card p-4`,
        "data-coach-event": y,
        children: [(0, I.jsxs)(`div`, {
            className: `flex flex-wrap items-start justify-between gap-2`,
            children: [(0, I.jsxs)(`div`, {
                children: [(0, I.jsx)(`p`, {
                    className: `text-sm font-semibold`,
                    children: t.studentName
                }), (0, I.jsxs)(`p`, {
                    className: `mt-0.5 text-xs text-primary`,
                    children: [i(P[y] ?? t.tipo), ` · `, i(new Date(t.createdAt).toLocaleDateString(a, {
                        day: p.scd3975cf1928,
                        month: p.sa0f4ea7d9149
                    }))]
                })]
            }), (0, I.jsxs)(T, {
                size: `sm`,
                variant: `ghost`,
                onClick: () => N.mutate(),
                disabled: N.isPending,
                children: [(0, I.jsx)(_, {}), i(t.atendido ? p.s3a7b783c8460 : p.s08b989e79070)]
            })]
        }), (0, I.jsx)(E, {
            "aria-label": i(f(p.sc0cb71bf6507, {
                v0: t.studentName
            })),
            className: `mt-3 min-h-24 text-sm`,
            maxLength: 1e3,
            value: k,
            onChange: e => j(e.target.value)
        }), (0, I.jsxs)(`div`, {
            className: `mt-3 flex flex-wrap gap-2`,
            children: [i(B ? (0, I.jsx)(T, {
                asChild: !0,
                size: `sm`,
                variant: `outline`,
                children: (0, I.jsxs)(`a`, {
                    href: B,
                    target: `_blank`,
                    rel: `noreferrer`,
                    children: [(0, I.jsx)(x, {}), `WhatsApp`]
                })
            }) : (0, I.jsx)(T, {
                size: `sm`,
                variant: `outline`,
                disabled: !0,
                title: i(p.se049fa9c146b),
                children: `WhatsApp`
            })), (0, I.jsxs)(T, {
                size: `sm`,
                variant: `outline`,
                disabled: !t.telegram || R.isPending || !k.trim(),
                title: i(t.telegram ? p.sc3d92d774416 : p.s997015e94139),
                onClick: () => R.mutate(),
                children: [i(R.isPending ? (0, I.jsx)(v, {
                    className: `animate-spin`
                }) : (0, I.jsx)(x, {})), i(t.telegram ? `Telegram` : p.s997015e94139)]
            }), (0, I.jsxs)(T, {
                size: `sm`,
                variant: `ghost`,
                onClick: async () => {
                    await navigator.clipboard.writeText(k), r.success(i(p.s6d209c791dcb))
                },
                children: [(0, I.jsx)(D, {}), i(p.s885410773340)]
            })]
        })]
    })
}
export {
    N as a, P as i, L as n, F as o, R as r, j as s, z as t
};