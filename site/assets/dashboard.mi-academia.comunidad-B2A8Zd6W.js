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
    a as h,
    r as g
} from "./reseller.functions-DR8GlE0b.js";
import {
    t as _
} from "./createLucideIcon-BIMOWRte.js";
import {
    r as v
} from "./OwnerAcademyContext-f1Tcm-OK.js";
import {
    t as y
} from "./copy-lYOH-T7J.js";
import {
    n as b,
    t as x
} from "./SocialNetworkCard-DMc7jm2s.js";
import {
    t as ee
} from "./link-2-C0FlT99v.js";
import {
    t as S
} from "./loader-circle-Dqkxx04a.js";
import {
    t as C
} from "./message-circle-BQi9DCnG.js";
import {
    t as te
} from "./plus-BNl_c3MO.js";
import {
    t as w
} from "./refresh-cw-C8_ZnEoi.js";
import {
    t as ne
} from "./trash-2-CuubWxA9.js";
import {
    t as T
} from "./trophy-BO1ZxXRs.js";
import {
    t as E
} from "./NewWelcomes-EfyGJbVd.js";
import {
    t as re
} from "./users-bMEexXBR.js";
import {
    t as D
} from "./button-D_zBAAAP.js";
import {
    t as O
} from "./input-Dd2LDwMy.js";
import {
    l as ie,
    r as ae
} from "./academy-brand-DkAfnkpg.js";
import {
    n as oe
} from "./use-academy-overview-ooaDSXgJ.js";
import {
    t as k
} from "./dashboard.mi-academia.comunidad-DtUKOc80.js";
import {
    a as A,
    n as j,
    o as M,
    r as N,
    t as P
} from "./dialog-sXLqhDea.js";
import {
    n as se
} from "./StatCard-D2tzAnDU.js";
import {
    i as F,
    n as I,
    r as ce,
    t as L
} from "./tabs-BToSndFP.js";
import {
    t as R
} from "./use-entitlement-5Ezer2vJ.js";
import {
    o as z
} from "./PrizesPage-DC_6QjTR.js";
import {
    t as B
} from "./use-ui-colors-DhH1QVRS.js";
import {
    a as V,
    i as H
} from "./ui-colors-6Bmjm_VI.js";
import {
    t as U
} from "./PrizeClaims-C3cGKVHF.js";
import {
    a as W
} from "./bruno-tour-BKwzm-0E.js";
import {
    t as G
} from "./CommunityChat--gVlw9UR.js";
import {
    n as le,
    o as ue,
    t as de
} from "./messages.functions-Fv778MiB.js";
import {
    t as fe
} from "./Conversation-COJLvTaC.js";
import {
    n as K,
    t as pe
} from "./messages-B6yEr5V7.js";
import {
    t as me
} from "./MasterEarnings-CUIphluG.js";
import {
    t as he
} from "./use-academy-link-DH_T4yn9.js";
var ge = _(`hourglass`, [
        [`path`, {
            d: `M5 22h14`,
            key: `ehvnwv`
        }],
        [`path`, {
            d: `M5 2h14`,
            key: `pdyrp9`
        }],
        [`path`, {
            d: `M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22`,
            key: `1d314k`
        }],
        [`path`, {
            d: `M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2`,
            key: `1vvvr6`
        }]
    ]),
    q = e(t(), 1),
    J = n();

function Y({
    academy: e,
    student: t,
    name: n
}) {
    let i = d(),
        a = s(de),
        o = s(ue),
        c = l({
            queryKey: [`message-thread`, e, t],
            queryFn: () => a({
                data: {
                    academy: e,
                    student: t
                }
            }),
            refetchInterval: 3e4
        });
    (0, q.useEffect)(() => {
        c.dataUpdatedAt && i.invalidateQueries({
            queryKey: [`message-threads`, e]
        })
    }, [c.dataUpdatedAt, i, e]);
    let f = u({
        mutationFn: n => o({
            data: {
                academy: e,
                student: t,
                body: n
            }
        }),
        onSuccess: () => {
            i.invalidateQueries({
                queryKey: [`message-thread`, e, t]
            }), i.invalidateQueries({
                queryKey: [`message-threads`, e]
            })
        },
        onError: e => r.error(e.message)
    });
    return c.isPending ? (0, J.jsx)(`div`, {
        className: `h-40 animate-pulse rounded-xl bg-muted/40`
    }) : c.isError ? (0, J.jsx)(`p`, {
        role: `alert`,
        className: `text-sm text-destructive`,
        children: `No se pudo leer la conversación.`
    }) : (0, J.jsx)(fe, {
        lines: c.data,
        peer: n,
        sending: f.isPending,
        onSend: e => f.mutateAsync(e),
        empty: `Aquí empieza la conversación.`
    })
}

function _e({
    academy: e,
    student: t,
    name: n
}) {
    let [r, i] = (0, q.useState)(!1);
    return (0, J.jsxs)(J.Fragment, {
        children: [(0, J.jsxs)(D, {
            size: `sm`,
            variant: `outline`,
            onClick: () => i(!0),
            "aria-label": `Escribir a ${n}`,
            children: [(0, J.jsx)(C, {}), `Mensaje`]
        }), (0, J.jsx)(P, {
            open: r,
            onOpenChange: i,
            children: (0, J.jsxs)(j, {
                className: `sm:max-w-lg`,
                children: [(0, J.jsxs)(A, {
                    children: [(0, J.jsx)(M, {
                        children: n
                    }), (0, J.jsx)(N, {
                        children: `Conversación privada. Tu estudiante la ve en «Mensajes».`
                    })]
                }), r && (0, J.jsx)(Y, {
                    academy: e,
                    student: t,
                    name: n
                })]
            })
        })]
    })
}

function ve({
    academy: e
}) {
    let t = d(),
        n = s(le),
        r = l({
            queryKey: [`message-threads`, e],
            queryFn: () => n({
                data: {
                    academy: e
                }
            }),
            refetchInterval: 6e4
        }),
        [a, o] = (0, q.useState)(null);
    (0, q.useEffect)(() => {
        let n = i.channel(`threads-${e}-${crypto.randomUUID()}`).on(`postgres_changes`, {
            event: `INSERT`,
            schema: `public`,
            table: `community_messages`,
            filter: `academy_id=eq.${e}`
        }, () => {
            t.invalidateQueries({
                queryKey: [`message-threads`, e]
            }), t.invalidateQueries({
                queryKey: [`message-thread`, e]
            })
        }).subscribe();
        return () => {
            i.removeChannel(n)
        }
    }, [e, t]);
    let c = (r.data ?? []).reduce((e, t) => e + t.unread, 0);
    return (0, J.jsxs)(`section`, {
        className: `rounded-2xl border bg-card shadow-card`,
        "data-testid": `student-threads`,
        children: [(0, J.jsxs)(`header`, {
            className: `border-b p-5`,
            children: [(0, J.jsxs)(`h2`, {
                className: `flex items-center gap-2 font-semibold`,
                children: [(0, J.jsx)(C, {
                    className: `h-5 w-5 text-primary`
                }), `Mensajes con tus estudiantes`, c > 0 && (0, J.jsxs)(`span`, {
                    className: `rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground`,
                    children: [K(c), ` sin leer`]
                })]
            }), (0, J.jsx)(`p`, {
                className: `mt-1 text-sm text-muted-foreground`,
                children: `Cada conversación completa. Para escribirle a alguien nuevo usa «Mensaje» en su fila del resumen.`
            })]
        }), r.isPending ? (0, J.jsx)(`div`, {
            className: `m-5 h-20 animate-pulse rounded-xl bg-muted/40`
        }) : r.isError ? (0, J.jsx)(`p`, {
            className: `p-5 text-sm text-destructive`,
            children: `No se pudieron leer los mensajes.`
        }) : r.data.length ? (0, J.jsx)(`ul`, {
            className: `divide-y`,
            children: r.data.map(e => (0, J.jsx)(`li`, {
                children: (0, J.jsxs)(`button`, {
                    type: `button`,
                    onClick: () => o({
                        id: e.id,
                        name: e.name
                    }),
                    className: `grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-4 text-left hover:bg-secondary/50`,
                    children: [(0, J.jsxs)(`span`, {
                        className: `min-w-0`,
                        children: [(0, J.jsx)(`span`, {
                            className: `block truncate ${e.unread?`font-semibold`:`font-medium`}`,
                            children: e.name
                        }), (0, J.jsxs)(`span`, {
                            className: `block truncate text-sm text-muted-foreground`,
                            children: [e.mine ? `Tú: ` : ``, pe(e.last)]
                        })]
                    }), (0, J.jsxs)(`span`, {
                        className: `flex shrink-0 items-center gap-2 text-xs text-muted-foreground`,
                        children: [e.unread > 0 && (0, J.jsx)(`span`, {
                            className: `rounded-full bg-primary px-2 py-0.5 font-semibold text-primary-foreground`,
                            children: K(e.unread)
                        }), new Date(e.at).toLocaleDateString(`es-CO`, {
                            day: `2-digit`,
                            month: `2-digit`,
                            timeZone: `America/Bogota`
                        })]
                    })]
                })
            }, e.id))
        }) : (0, J.jsx)(`p`, {
            className: `p-5 text-sm text-muted-foreground`,
            children: `Todavía no has conversado con ningún estudiante.`
        }), (0, J.jsx)(P, {
            open: !!a,
            onOpenChange: e => !e && o(null),
            children: (0, J.jsxs)(j, {
                className: `sm:max-w-lg`,
                children: [(0, J.jsxs)(A, {
                    children: [(0, J.jsx)(M, {
                        children: a?.name
                    }), (0, J.jsx)(N, {
                        children: `Conversación privada. Tu estudiante la ve en «Mensajes».`
                    })]
                }), a && (0, J.jsx)(Y, {
                    academy: e,
                    student: a.id,
                    name: a.name
                })]
            })
        })]
    })
}

function ye({
    academy: e
}) {
    let {
        _tx: t,
        _intl: n,
        number: i,
        locale: a
    } = m(), {
        data: o = []
    } = l(oe(e.id)), c = Number(e.student_price) || 0;
    ae({
        students: o.length,
        studentPrice: c
    }), ie(c);
    let f = `${window.location.origin}/auth?registro=true&academia=${e.slug}`,
        _ = d(),
        v = he(e.id),
        b = s(g),
        x = s(h),
        [S, C] = (0, q.useState)({
            fullName: ``,
            email: ``,
            password: ``
        }),
        w = u({
            mutationFn: async () => {
                let e = await b({
                    data: S
                });
                if (!e.ok) throw Error(e.error)
            },
            onSuccess: () => {
                r.success(t(p.s65e3224e3e17)), C({
                    fullName: ``,
                    email: ``,
                    password: ``
                }), _.invalidateQueries({
                    queryKey: [`academy-roster`, e.id]
                }), _.invalidateQueries({
                    queryKey: [`academy-overview`, e.id]
                }), _.invalidateQueries({
                    queryKey: [`academy-command`, e.id]
                })
            },
            onError: e => r.error(t(e.message))
        }),
        T = u({
            mutationFn: async e => {
                let t = await x({
                    data: {
                        userId: e
                    }
                });
                if (!t.ok) throw Error(t.error)
            },
            onSuccess: () => {
                r.success(t(p.s1219b1ef93b9)), _.invalidateQueries({
                    queryKey: [`academy-roster`, e.id]
                }), _.invalidateQueries({
                    queryKey: [`academy-overview`, e.id]
                }), _.invalidateQueries({
                    queryKey: [`academy-command`, e.id]
                })
            },
            onError: e => r.error(t(e.message))
        }),
        E = (e, n) => {
            navigator.clipboard?.writeText(e).then(() => r.success(t(n)), () => r.error(t(`Copia a mano: ` + e)))
        };
    return (0, J.jsxs)(`div`, {
        className: `grid grid-cols-1 gap-6 lg:grid-cols-3`,
        children: [(0, J.jsxs)(`div`, {
            className: `min-w-0 space-y-4 lg:col-span-2`,
            children: [(0, J.jsx)(me, {}), (0, J.jsxs)(`div`, {
                className: `rounded-2xl border bg-card shadow-card`,
                children: [(0, J.jsx)(`div`, {
                    className: `flex flex-wrap items-center justify-between gap-2 border-b p-5`,
                    children: (0, J.jsx)(`p`, {
                        className: `font-semibold`,
                        children: t(p.s25f4b6417185)
                    })
                }), t(o.length === 0 ? (0, J.jsxs)(`p`, {
                    className: `p-6 text-sm text-muted-foreground`,
                    children: [t(p.s49cd7654b7f3), (0, J.jsx)(`span`, {
                        className: `font-mono text-primary`,
                        children: t(e.slug)
                    }), t(p.sbc6111f5e7b9)]
                }) : (0, J.jsx)(`ul`, {
                    className: `divide-y`,
                    children: t(o.map(r => (0, J.jsxs)(`li`, {
                        className: `flex min-w-0 flex-wrap items-center gap-3 p-4`,
                        children: [(0, J.jsx)(`span`, {
                            className: `grid h-9 w-9 shrink-0 place-items-center rounded-full bg-secondary text-xs font-bold`,
                            children: t((r.full_name || r.email || `?`).slice(0, 2).toUpperCase())
                        }), (0, J.jsxs)(`span`, {
                            className: `min-w-0 flex-1`,
                            children: [(0, J.jsx)(`span`, {
                                className: `block truncate font-medium`,
                                children: t(r.full_name || p.s4b9a18b3e746)
                            }), (0, J.jsx)(`span`, {
                                className: `block truncate text-xs text-muted-foreground`,
                                children: t(r.email)
                            })]
                        }), (0, J.jsx)(`span`, {
                            className: `shrink-0 text-xs text-muted-foreground`,
                            children: t([r.city, r.country].filter(Boolean).join(`, `) || `—`)
                        }), (0, J.jsx)(`span`, {
                            className: `shrink-0 font-mono text-[11px] text-muted-foreground`,
                            children: t(r.joined_at ? new Date(r.joined_at).toLocaleDateString(n) : ``)
                        }), t(r.user_id !== e.owner_id && (0, J.jsx)(D, {
                            size: `icon`,
                            variant: `ghost`,
                            "aria-label": t(`Quitar a ${r.full_name||r.email}`),
                            disabled: T.isPending,
                            onClick: () => {
                                confirm(t(p.s4c24aa0de605)) && T.mutate(r.user_id)
                            },
                            children: (0, J.jsx)(ne, {
                                className: `h-4 w-4 text-muted-foreground`
                            })
                        }))]
                    }, r.user_id)))
                }))]
            })]
        }), (0, J.jsxs)(`div`, {
            className: `space-y-4`,
            children: [(0, J.jsxs)(`form`, {
                onSubmit: e => {
                    e.preventDefault(), w.mutate()
                },
                className: `space-y-3 rounded-2xl border bg-card p-6 shadow-card`,
                children: [(0, J.jsxs)(`p`, {
                    className: `flex items-center gap-2 font-semibold`,
                    children: [(0, J.jsx)(te, {
                        className: `h-4 w-4 text-primary`
                    }), t(p.sf3aeb2526810)]
                }), (0, J.jsx)(O, {
                    placeholder: t(p.se68491e91c7c),
                    value: S.fullName,
                    onChange: e => C({
                        ...S,
                        fullName: e.target.value
                    })
                }), (0, J.jsx)(O, {
                    type: `email`,
                    required: !0,
                    placeholder: t(p.s98f00c3e0a0a),
                    value: S.email,
                    onChange: e => C({
                        ...S,
                        email: e.target.value
                    })
                }), (0, J.jsx)(O, {
                    type: `text`,
                    required: !0,
                    minLength: 8,
                    placeholder: t(p.se515ce705b41),
                    value: S.password,
                    onChange: e => C({
                        ...S,
                        password: e.target.value
                    })
                }), (0, J.jsx)(D, {
                    type: `submit`,
                    className: `w-full bg-brand`,
                    disabled: w.isPending,
                    children: t(w.isPending ? `Creando…` : p.sfd1a5360a09d)
                }), (0, J.jsx)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: t(p.sb98b01cead0f)
                })]
            }), (0, J.jsxs)(`div`, {
                className: `rounded-2xl border bg-card p-6 shadow-card`,
                children: [(0, J.jsxs)(`p`, {
                    className: `flex items-center gap-2 font-semibold`,
                    children: [(0, J.jsx)(ee, {
                        className: `h-4 w-4 text-primary`
                    }), t(p.s833c8806e805)]
                }), (0, J.jsx)(`p`, {
                    className: `mt-1 text-xs text-muted-foreground`,
                    children: t(p.s47135a63c447)
                }), (0, J.jsxs)(`div`, {
                    className: `mt-3 flex items-center gap-2 rounded-lg border bg-secondary/40 p-2`,
                    children: [(0, J.jsx)(`code`, {
                        className: `min-w-0 flex-1 break-all font-mono text-xs`,
                        children: t(e.slug)
                    }), (0, J.jsx)(D, {
                        size: `icon`,
                        variant: `ghost`,
                        "aria-label": t(p.s3b9435be5e4c),
                        onClick: () => E(e.slug, p.s1253388e9d9f),
                        children: (0, J.jsx)(y, {
                            className: `h-4 w-4`
                        })
                    })]
                }), (0, J.jsxs)(D, {
                    variant: `outline`,
                    className: `mt-3 w-full`,
                    disabled: v.isPending,
                    onClick: () => v.mutate(f),
                    children: [(0, J.jsx)(y, {
                        className: `mr-2 h-4 w-4`
                    }), t(p.sda2f1f18baa0)]
                })]
            })]
        })]
    })
}

function X(e) {
    return e === `premium` || e === `activa` ? `premium` : e === `vip` || e === `prueba` ? `vip` : `gratis`
}
var be = {
        gratis: `Gratis`,
        vip: `VIP`,
        premium: `Premium`
    },
    xe = {
        en_curso: `en curso`,
        nivel_1: `nivel 1`,
        nivel_2: `nivel 2`,
        no_aprobado: `no aprobada`
    };

function Z(e, t) {
    return e ? Math.max(0, Math.ceil((Date.parse(e) - t) / 864e5)) : null
}

function Q(e, t) {
    return e.filter(e => t === `todos` ? !0 : t === `ganadores` ? e.winner : t === `retiros` ? e.pendingClaim : t === `con_cuenta` ? e.accounts.some(e => e.open) : X(e.level) === t)
}
var Se = [{
    key: `todos`,
    label: `Todos`
}, {
    key: `ganadores`,
    label: `Ganadores`
}, {
    key: `retiros`,
    label: `Retiros pendientes`
}, {
    key: `con_cuenta`,
    label: `Con cuenta 10X`
}, {
    key: `premium`,
    label: `Premium`
}, {
    key: `vip`,
    label: `VIP`
}, {
    key: `gratis`,
    label: `Gratis`
}];

function Ce({
    academy: e
}) {
    let t = s(z),
        n = B(),
        r = l({
            queryKey: [`community-summary`, e],
            queryFn: () => t({
                data: {
                    academy: e
                }
            }),
            staleTime: 3e4
        }),
        [i, a] = (0, q.useState)(`todos`),
        o = Q(r.data ?? [], i),
        c = Date.now();
    return (0, J.jsxs)(`section`, {
        className: `rounded-2xl border bg-card shadow-card`,
        "data-testid": `community-summary`,
        children: [(0, J.jsxs)(`header`, {
            className: `space-y-3 border-b p-5`,
            children: [(0, J.jsx)(`p`, {
                className: `font-semibold`,
                children: `Resumen de tus estudiantes`
            }), (0, J.jsx)(`div`, {
                className: `flex flex-wrap gap-2`,
                role: `group`,
                "aria-label": `Filtrar estudiantes`,
                children: Se.map(e => (0, J.jsxs)(`button`, {
                    type: `button`,
                    "aria-pressed": i === e.key,
                    onClick: () => a(e.key),
                    className: `min-h-9 rounded-full border px-3 text-sm ${i===e.key?`border-primary bg-primary/15 font-semibold text-primary`:`text-muted-foreground`}`,
                    children: [e.label, r.data && e.key !== `todos` ? ` · ${Q(r.data,e.key).length}` : ``]
                }, e.key))
            })]
        }), r.isPending ? (0, J.jsx)(`div`, {
            className: `m-5 h-24 animate-pulse rounded-xl bg-muted/40`
        }) : r.isError ? (0, J.jsx)(`p`, {
            className: `p-5 text-sm text-destructive`,
            children: `No se pudo leer tu comunidad.`
        }) : o.length ? (0, J.jsx)(`ul`, {
            className: `divide-y`,
            children: o.map(t => {
                let r = X(t.level),
                    i = Z(t.until, c);
                return (0, J.jsxs)(`li`, {
                    className: `grid gap-2 p-4 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)] sm:items-center`,
                    "data-testid": `student-summary-row`,
                    children: [(0, J.jsxs)(`div`, {
                        className: `min-w-0`,
                        children: [(0, J.jsxs)(`div`, {
                            className: `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2`,
                            children: [(0, J.jsx)(`p`, {
                                className: `truncate font-medium`,
                                children: t.name
                            }), (0, J.jsx)(_e, {
                                academy: e,
                                student: t.id,
                                name: t.name
                            })]
                        }), (0, J.jsxs)(`p`, {
                            className: `mt-1 flex flex-wrap items-center gap-2 text-xs`,
                            children: [(0, J.jsx)(`span`, {
                                className: `tone-badge font-semibold`,
                                "data-tone": H(n, r),
                                children: be[r]
                            }), (0, J.jsx)(`span`, {
                                className: `text-muted-foreground`,
                                children: i == null ? `sin vencimiento` : i === 0 ? `vence hoy` : `vence en ${i} ${i===1?`día`:`días`}`
                            }), (0, J.jsxs)(`span`, {
                                className: `font-mono`,
                                children: [W(t.credits, `es`), ` créditos`]
                            })]
                        })]
                    }), (0, J.jsxs)(`div`, {
                        className: `flex min-w-0 flex-wrap items-center gap-2 text-xs`,
                        children: [t.accounts.length ? t.accounts.map(e => (0, J.jsxs)(`span`, {
                            className: `tone-badge`,
                            "data-tone": V(n, e.size),
                            children: [(0, J.jsx)(`b`, {
                                children: e.size.toLocaleString(`es-CO`)
                            }), (0, J.jsxs)(`span`, {
                                className: e.pct >= 0 ? `text-profit` : `text-loss`,
                                children: [e.pct >= 0 ? `+` : `−`, Math.abs(e.pct).toLocaleString(`es-CO`, {
                                    maximumFractionDigits: 1
                                }), ` %`]
                            }), (0, J.jsx)(`span`, {
                                className: `text-muted-foreground`,
                                children: xe[e.status]
                            })]
                        }, e.number)) : (0, J.jsx)(`span`, {
                            className: `text-muted-foreground`,
                            children: `Sin cuenta 10X`
                        }), t.winner && (0, J.jsxs)(`span`, {
                            className: `inline-flex items-center gap-1 rounded-full border border-gold/40 bg-gold/10 px-2 py-0.5 font-semibold text-gold`,
                            children: [(0, J.jsx)(T, {
                                className: `h-3.5 w-3.5`
                            }), `Ganó premio`]
                        }), t.pendingClaim && (0, J.jsxs)(`span`, {
                            className: `inline-flex items-center gap-1 rounded-full border border-warn/40 bg-warn/15 px-2 py-0.5 font-semibold text-warn`,
                            children: [(0, J.jsx)(ge, {
                                className: `h-3.5 w-3.5`
                            }), `Retiro pendiente`]
                        })]
                    })]
                }, t.id)
            })
        }) : (0, J.jsx)(`p`, {
            className: `p-5 text-sm text-muted-foreground`,
            children: `Ningún estudiante con ese filtro.`
        })]
    })
}
var we = o({
        method: `POST`
    }).middleware([c]).handler(a(`1a9ff8d8cbfcc42a786ae7c78624257297b2f01cb7221b0c3c8b315cbd8d4c4c`)),
    Te = o({
        method: `POST`
    }).middleware([c]).handler(a(`049abba7c768d164d277d429b49d0ca3514319cbc2db86fa9986116c9aa6d4ca`)),
    Ee = o({
        method: `POST`
    }).middleware([c]).handler(a(`bf1a6820bb438f9febb33244608585d7d0110af6bfddd3cc216807b94160254e`)),
    $ = {
        ok: p.s6c642a824e1e,
        pendiente: p.s10cad2458695,
        sin_conectar: p.sae6953969699,
        sin_clave: p.s7ea32d359081,
        error: p.sdded1e28c28a,
        pronto: p.s10f2c1663f0b
    },
    De = {
        telegram: {
            placeholder: `@micanal`,
            help: p.s40b258fadba0
        },
        youtube: {
            placeholder: `https://youtube.com/@micanal`,
            help: p.s5bd22b88f27b
        }
    };

function Oe({
    academyId: e,
    card: t
}) {
    let {
        _tx: n,
        _intl: i,
        number: a,
        locale: o
    } = m(), c = d(), l = s(Te), [h, g] = (0, q.useState)(t.handle ?? ``), _ = t.red, v = u({
        mutationFn: () => l({
            data: {
                academyId: e,
                red: _,
                handle: h
            }
        }),
        onSuccess: () => {
            c.invalidateQueries({
                queryKey: [`social`, e]
            }), r.success(n(p.sb9c76b9e825e))
        },
        onError: e => r.error(n(e.message))
    }), y = De[_];
    return y ? (0, J.jsxs)(`form`, {
        className: `mt-2 space-y-1 border-t border-border pt-2`,
        onSubmit: e => {
            e.preventDefault(), v.mutate()
        },
        children: [(0, J.jsxs)(`div`, {
            className: `grid grid-cols-[minmax(0,1fr)_auto] gap-2`,
            children: [(0, J.jsx)(O, {
                "aria-label": n(f(p.s042635f356a7, {
                    v0: _
                })),
                value: h,
                placeholder: n(y.placeholder),
                onChange: e => g(e.target.value),
                className: `h-9`
            }), (0, J.jsx)(D, {
                size: `sm`,
                type: `submit`,
                disabled: v.isPending,
                children: n(v.isPending ? (0, J.jsx)(S, {
                    className: `animate-spin`
                }) : p.sa0b626d6e9f0)
            })]
        }), (0, J.jsx)(`p`, {
            className: `text-[11px] text-muted-foreground`,
            children: n(y.help)
        })]
    }) : null
}

function ke({
    academyId: e
}) {
    let {
        _tx: t,
        _intl: n,
        number: i,
        locale: a
    } = m(), o = d(), c = s(we), f = s(Ee), h = l({
        queryKey: [`social`, e],
        queryFn: () => c({
            data: {
                academyId: e
            }
        }),
        refetchInterval: 9e5
    }), g = u({
        mutationFn: () => f({
            data: {
                academyId: e
            }
        }),
        onSuccess: () => void o.invalidateQueries({
            queryKey: [`social`, e]
        }),
        onError: e => r.error(t(e.message))
    });
    return h.isLoading ? (0, J.jsx)(`p`, {
        className: `text-sm text-muted-foreground`,
        children: t(p.s0c5eda2b62a9)
    }) : h.error || !h.data ? (0, J.jsx)(`p`, {
        className: `text-sm text-destructive`,
        children: t(p.s724698289579)
    }) : (0, J.jsxs)(`div`, {
        className: `space-y-4`,
        children: [(0, J.jsxs)(`div`, {
            className: `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2`,
            children: [(0, J.jsx)(`p`, {
                className: `text-sm text-muted-foreground`,
                children: t(p.s9fa2cd1292d7)
            }), (0, J.jsxs)(D, {
                size: `sm`,
                variant: `outline`,
                onClick: () => g.mutate(),
                disabled: g.isPending,
                children: [t(g.isPending ? (0, J.jsx)(S, {
                    className: `animate-spin`
                }) : (0, J.jsx)(w, {})), t(p.s412040ca70d6)]
            })]
        }), (0, J.jsx)(`div`, {
            className: `grid gap-3 md:grid-cols-2 xl:grid-cols-3`,
            children: t(h.data.cards.map(n => (0, J.jsx)(b, {
                card: n,
                badge: (0, J.jsx)(`span`, {
                    className: `max-w-40 truncate rounded-full border px-2 py-0.5 text-[10px] ${n.state===`ok`?`border-success/40 text-success`:`border-primary/40 text-primary`}`,
                    title: t($[n.state]),
                    children: t($[n.state])
                }),
                footer: (0, J.jsxs)(J.Fragment, {
                    children: [t(n.note && (0, J.jsx)(`p`, {
                        className: `mt-2 text-[11px] text-muted-foreground`,
                        children: t(n.note)
                    })), t(n.state !== p.s2726bab396d8 && (0, J.jsx)(Oe, {
                        academyId: e,
                        card: n
                    }))]
                })
            }, n.red)))
        }), (0, J.jsx)(x, {
            ...h.data.platform,
            labels: {
                title: p.sd2b048109a80,
                students: p.s83668f599273,
                leads: `Leads`,
                activeToday: `Activos hoy`
            }
        })]
    })
}

function Ae({
    academyId: e
}) {
    let {
        _tx: t,
        _intl: n,
        number: a,
        locale: o
    } = m(), s = d(), c = u({
        mutationFn: async t => {
            let {
                error: n
            } = await i.from(`academy_quiz_leads`).update({
                responded_at: new Date().toISOString()
            }).eq(`id`, t).eq(`academy_id`, e);
            if (n) throw n
        },
        onSuccess: () => {
            r.success(t(p.sc10f31c760bc)), s.invalidateQueries({
                queryKey: [`quiz-leads`, e]
            }), s.invalidateQueries({
                queryKey: [`academy-command`, e]
            })
        },
        onError: () => r.error(t(p.s134a12609cc9))
    }), {
        data: f = [],
        isLoading: h
    } = l({
        queryKey: [`quiz-leads`, e],
        queryFn: async () => {
            let {
                data: t,
                error: n
            } = await i.from(`academy_quiz_leads`).select(`id,name,whatsapp,created_at,responded_at`).eq(`academy_id`, e).order(`created_at`, {
                ascending: !1
            }).limit(100);
            if (n) throw n;
            return t
        }
    });
    return (0, J.jsxs)(`div`, {
        className: `rounded-2xl border bg-card p-5 shadow-card`,
        children: [(0, J.jsxs)(`div`, {
            className: `flex items-center gap-2`,
            children: [(0, J.jsx)(re, {
                className: `h-5 w-5 text-primary`
            }), (0, J.jsx)(`h2`, {
                className: `text-lg font-semibold`,
                children: t(p.s9b2445e6e4df)
            }), (0, J.jsxs)(`span`, {
                className: `ml-auto text-sm text-muted-foreground`,
                children: [t(f.length), ` `, ` `, t(p.s2f855c0d8bb7)]
            })]
        }), (0, J.jsx)(`p`, {
            className: `mt-1 text-sm text-muted-foreground`,
            children: t(p.s248a7b2f94ec)
        }), t(h ? (0, J.jsx)(`p`, {
            className: `mt-6 text-sm text-muted-foreground`,
            children: t(p.s6b416d9c401b)
        }) : f.length === 0 ? (0, J.jsx)(`p`, {
            className: `mt-6 rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground`,
            children: t(p.sf3461cb67c70)
        }) : (0, J.jsx)(`div`, {
            className: `mt-5 overflow-x-auto`,
            children: (0, J.jsxs)(`table`, {
                className: `w-full text-sm`,
                children: [(0, J.jsx)(`thead`, {
                    className: `text-left text-xs uppercase tracking-wider text-muted-foreground`,
                    children: (0, J.jsxs)(`tr`, {
                        children: [(0, J.jsx)(`th`, {
                            className: `py-2 pr-4`,
                            children: t(p.se68491e91c7c)
                        }), (0, J.jsx)(`th`, {
                            className: `py-2 pr-4`,
                            children: `WhatsApp`
                        }), (0, J.jsx)(`th`, {
                            className: `py-2 pr-4`,
                            children: t(p.sbcc476092dcf)
                        }), (0, J.jsx)(`th`, {})]
                    })
                }), (0, J.jsx)(`tbody`, {
                    children: t(f.map(e => (0, J.jsxs)(`tr`, {
                        className: `border-t`,
                        children: [(0, J.jsx)(`td`, {
                            className: `py-3 pr-4 font-medium`,
                            children: e.name
                        }), (0, J.jsx)(`td`, {
                            className: `py-3 pr-4 font-mono`,
                            children: t(e.whatsapp)
                        }), (0, J.jsx)(`td`, {
                            className: `py-3 pr-4 text-muted-foreground`,
                            children: t(new Date(e.created_at).toLocaleString(n, {
                                dateStyle: p.s20af41865769,
                                timeStyle: p.sa0f4ea7d9149
                            }))
                        }), (0, J.jsxs)(`td`, {
                            className: `py-3 text-right`,
                            children: [(0, J.jsx)(D, {
                                asChild: !0,
                                size: `sm`,
                                variant: `outline`,
                                children: (0, J.jsxs)(`a`, {
                                    href: `https://wa.me/${e.whatsapp.replace(/[^0-9]/g,``)}`,
                                    target: `_blank`,
                                    rel: `noreferrer`,
                                    children: [(0, J.jsx)(C, {}), ` `, ` `, t(p.sdca57d036e17)]
                                })
                            }), t(e.responded_at ? (0, J.jsx)(`span`, {
                                className: `mt-2 block text-xs text-muted-foreground`,
                                children: t(p.s2363933d6235)
                            }) : (0, J.jsx)(D, {
                                size: `sm`,
                                variant: `ghost`,
                                disabled: c.isPending,
                                onClick: () => c.mutate(e.id),
                                children: t(p.s0534ef6a7c87)
                            }))]
                        })]
                    }, e.id)))
                })]
            })
        }))]
    })
}

function je() {
    let {
        _tx: e,
        _intl: t,
        number: n,
        locale: r
    } = m(), i = v(), a = R().plans, {
        vista: o
    } = k.useSearch(), s = k.useNavigate(), c = o ?? `estudiantes`;
    return (0, J.jsxs)(J.Fragment, {
        children: [a && (0, J.jsxs)(`div`, {
            className: `mb-6 space-y-6`,
            children: [(0, J.jsx)(E, {}), (0, J.jsx)(`section`, {
                className: `dash-card p-5 sm:p-6`,
                children: (0, J.jsx)(G, {
                    academy: i.id,
                    recipient: null
                })
            })]
        }), (0, J.jsx)(se, {
            title: e(p.s79c4487e632e),
            subtitle: e(p.s42cc88d03140)
        }), (0, J.jsxs)(L, {
            value: c,
            onValueChange: e => {
                (e === `estudiantes` || e === `leads` || e === `redes`) && s({
                    search: {
                        vista: e
                    }
                })
            },
            children: [(0, J.jsxs)(ce, {
                children: [(0, J.jsx)(F, {
                    value: `estudiantes`,
                    children: e(p.s83668f599273)
                }), (0, J.jsx)(F, {
                    value: `leads`,
                    children: e(p.sf12ee6d3aaf3)
                }), (0, J.jsx)(F, {
                    value: `redes`,
                    children: e(p.s2e4631d158ec)
                })]
            }), (0, J.jsxs)(I, {
                value: `estudiantes`,
                className: `mt-5 space-y-6`,
                children: [(0, J.jsx)(ve, {
                    academy: i.id
                }), (0, J.jsx)(Ce, {
                    academy: i.id
                }), (0, J.jsx)(U, {
                    academy: i.id
                }), (0, J.jsx)(ye, {
                    academy: i
                })]
            }), (0, J.jsx)(I, {
                value: `leads`,
                className: `mt-5`,
                children: (0, J.jsx)(Ae, {
                    academyId: i.id
                })
            }), (0, J.jsx)(I, {
                value: `redes`,
                className: `mt-5`,
                children: (0, J.jsx)(ke, {
                    academyId: i.id
                })
            })]
        })]
    })
}
export {
    je as component
};