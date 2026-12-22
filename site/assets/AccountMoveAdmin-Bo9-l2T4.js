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
    m as p,
    t as m
} from "./locale-C6Q0WA3I.js";
import {
    a as h,
    i as g
} from "./i18n-2qSmU8WZ.js";
import {
    c as _,
    l as v,
    r as y,
    s as b,
    t as x
} from "./copy-panel.functions-BX3rsNCj.js";
import {
    i as S,
    r as C,
    s as w
} from "./start-Bi3ojV1t.js";
import {
    t as T
} from "./panel-B45SdA5N.js";
import {
    t as ee
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as te
} from "./check-DUzLft2-.js";
import {
    i as E,
    n as D,
    o as O,
    s as k,
    t as A
} from "./select-DBx0do0-.js";
import {
    t as ne
} from "./clipboard-check-CC4MS1zt.js";
import {
    t as re
} from "./download-DxkM6OZh.js";
import {
    t as ie
} from "./external-link-BI4Brvv8.js";
import {
    t as ae
} from "./eye-C9KY8Gv7.js";
import {
    t as oe
} from "./pause-CzrYFA3C.js";
import {
    t as se
} from "./play-rWE5ZSzw.js";
import {
    t as ce
} from "./receipt-BCR9Ex_c.js";
import {
    t as le
} from "./save-DGlje8Z4.js";
import {
    t as ue
} from "./shield-alert-DV3FW_he.js";
import {
    t as j
} from "./trash-2-CuubWxA9.js";
import {
    t as M
} from "./triangle-alert-C8-780wK.js";
import {
    t as N
} from "./button-D_zBAAAP.js";
import {
    t as P
} from "./input-Dd2LDwMy.js";
import {
    t as de
} from "./switch-8LafqpRW.js";
import {
    t as F
} from "./copy-mUiKIENH.js";
import {
    n as fe,
    o as pe,
    r as me,
    t as he
} from "./dialog-sXLqhDea.js";
import {
    _ as ge,
    a as _e,
    b as ve,
    c as ye,
    d as be,
    f as xe,
    g as Se,
    h as Ce,
    i as we,
    n as Te,
    o as Ee,
    p as De,
    r as Oe,
    s as ke,
    t as Ae
} from "./CopyFee-3cRYvSYe.js";
import {
    t as I
} from "./textarea-CgVLPPN2.js";
import {
    n as L,
    r as R,
    t as z
} from "./ea-file.functions-Bn0XTF0h.js";
import {
    i as je,
    n as Me,
    t as B
} from "./strategy-requests.functions-D45FB1Po.js";
import {
    t as Ne
} from "./copy-receipt-f53VEW5h.js";
var V = ee(`arrow-right-left`, [
        [`path`, {
            d: `m16 3 4 4-4 4`,
            key: `1x1c3m`
        }],
        [`path`, {
            d: `M20 7H4`,
            key: `zbl0bi`
        }],
        [`path`, {
            d: `m8 21-4-4 4-4`,
            key: `h9nckh`
        }],
        [`path`, {
            d: `M4 17h16`,
            key: `g4d7ey`
        }]
    ]),
    H = e(t(), 1),
    U = n(),
    Pe = [`TRC20`, `BEP20`, `ERC20`, `Polygon`, `Arbitrum`, `Solana`, `TON`],
    W = {
        name: ``,
        kind: `crypto`,
        detail: ``,
        instructions: ``,
        position: 0,
        enabled: !0,
        network: null
    };

function Fe({
    methods: e
}) {
    let {
        locale: t
    } = g(), n = F(t), i = d(), a = s(Se), o = s(Oe), [c, l] = (0, H.useState)(W), f = () => {
        i.invalidateQueries({
            queryKey: [`copy-admin`]
        }), i.invalidateQueries({
            queryKey: [`membership-admin`]
        })
    }, p = u({
        mutationFn: async () => {
            if (c.kind === `crypto` && !c.network) throw Error(n.networkRequired);
            await a({
                data: c
            })
        },
        onSuccess: () => {
            l(W), r.success(n.saved), f()
        },
        onError: e => r.error(e.message)
    }), m = u({
        mutationFn: e => o({
            data: {
                id: e
            }
        }),
        onSuccess: f,
        onError: e => r.error(e.message)
    });
    return (0, U.jsxs)(`section`, {
        className: `dash-card p-6`,
        children: [(0, U.jsx)(`h2`, {
            className: `text-xl font-semibold`,
            children: n.paymentMethods
        }), (0, U.jsxs)(`form`, {
            className: `mt-5 grid gap-4 sm:grid-cols-2`,
            onSubmit: e => {
                e.preventDefault(), p.mutate()
            },
            children: [(0, U.jsxs)(`label`, {
                className: `grid gap-2 text-sm`,
                children: [n.paymentName, (0, U.jsx)(P, {
                    required: !0,
                    maxLength: 80,
                    value: c.name,
                    onChange: e => l({
                        ...c,
                        name: e.target.value
                    })
                })]
            }), (0, U.jsxs)(`label`, {
                className: `grid gap-2 text-sm`,
                children: [n.paymentKind, (0, U.jsxs)(A, {
                    value: c.kind,
                    onValueChange: e => l({
                        ...c,
                        kind: e
                    }),
                    children: [(0, U.jsx)(O, {
                        children: (0, U.jsx)(k, {})
                    }), (0, U.jsx)(D, {
                        children: [`crypto`, `bank`, `wallet`].map(e => (0, U.jsx)(E, {
                            value: e,
                            children: n[e]
                        }, e))
                    })]
                })]
            }), c.kind === `crypto` && (0, U.jsxs)(`label`, {
                className: `grid gap-2 text-sm`,
                children: [n.payNetwork, (0, U.jsxs)(A, {
                    value: c.network ?? ``,
                    onValueChange: e => l({
                        ...c,
                        network: e
                    }),
                    children: [(0, U.jsx)(O, {
                        "aria-label": n.payNetwork,
                        className: c.network ? `` : `border-warn`,
                        children: (0, U.jsx)(k, {
                            placeholder: n.networkRequired
                        })
                    }), (0, U.jsx)(D, {
                        children: Pe.map(e => (0, U.jsx)(E, {
                            value: e,
                            children: e
                        }, e))
                    })]
                })]
            }), c.kind === `crypto` && !c.id && (0, U.jsx)(`div`, {
                className: `flex items-end`,
                children: (0, U.jsx)(N, {
                    type: `button`,
                    variant: `outline`,
                    onClick: () => l({
                        ...c,
                        name: `USDT · KuCoin`,
                        kind: `crypto`,
                        network: c.network ?? `TRC20`
                    }),
                    children: n.presetKucoin
                })
            }), (0, U.jsxs)(`label`, {
                className: `grid gap-2 text-sm sm:col-span-2`,
                children: [c.kind === `crypto` ? n.payAddress : n.paymentDetail, (0, U.jsx)(I, {
                    required: !0,
                    maxLength: 500,
                    value: c.detail,
                    onChange: e => l({
                        ...c,
                        detail: e.target.value
                    })
                })]
            }), (0, U.jsxs)(`label`, {
                className: `grid gap-2 text-sm sm:col-span-2`,
                children: [n.paymentInstructions, (0, U.jsx)(I, {
                    maxLength: 1e3,
                    value: c.instructions,
                    onChange: e => l({
                        ...c,
                        instructions: e.target.value
                    })
                })]
            }), (0, U.jsxs)(`label`, {
                className: `flex items-center gap-3 text-sm`,
                children: [(0, U.jsx)(de, {
                    checked: c.enabled,
                    onCheckedChange: e => l({
                        ...c,
                        enabled: e
                    })
                }), n.running]
            }), (0, U.jsxs)(`div`, {
                className: `flex items-end gap-2`,
                children: [(0, U.jsxs)(N, {
                    type: `submit`,
                    disabled: p.isPending,
                    children: [(0, U.jsx)(le, {}), c.id ? n.save : n.addPaymentMethod]
                }), c.id && (0, U.jsx)(N, {
                    type: `button`,
                    variant: `ghost`,
                    onClick: () => l(W),
                    children: n.cancel
                })]
            })]
        }), (0, U.jsx)(`div`, {
            className: `mt-6 space-y-3`,
            children: e.map(e => (0, U.jsxs)(`div`, {
                className: `flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3`,
                children: [(0, U.jsxs)(`button`, {
                    type: `button`,
                    className: `min-w-0 text-left`,
                    onClick: () => l({
                        id: e.id,
                        name: e.name,
                        kind: e.kind,
                        detail: e.detail,
                        instructions: e.instructions,
                        position: e.position,
                        enabled: e.enabled,
                        network: e.network
                    }),
                    children: [(0, U.jsxs)(`p`, {
                        className: `font-medium`,
                        children: [e.name, ` · `, n[e.kind], e.network ? ` · ${e.network}` : ``]
                    }), (0, U.jsx)(`p`, {
                        className: `break-all text-xs text-muted-foreground`,
                        children: e.detail
                    })]
                }), (0, U.jsx)(N, {
                    type: `button`,
                    size: `icon`,
                    variant: `ghost`,
                    "aria-label": n.deletePaymentMethod,
                    disabled: m.isPending,
                    onClick: () => m.mutate(e.id),
                    children: (0, U.jsx)(j, {})
                })]
            }, e.id))
        })]
    })
}

function G() {
    let {
        _tx: e,
        _intl: t,
        number: n,
        locale: a
    } = h(), o = d(), c = s(z), m = s(L), g = l({
        queryKey: [`ea-file`],
        queryFn: () => c()
    }), [_, v] = (0, H.useState)(`2.10`), [y, b] = (0, H.useState)(null), [x, S] = (0, H.useState)(``), C = T(a).admin, w = u({
        mutationFn: async () => {
            if (y && y.size > 20971520) throw Error(p.s83410ec0426b);
            if (!y || !/^\d+(\.\d+){0,3}$/.test(_.trim())) throw Error(p.sf6a21af62323);
            let t = `Vigia_Tope_${_.trim()}.ex5`,
                n = await i.storage.from(`ea-files`).upload(t, y, {
                    upsert: !0,
                    contentType: `application/octet-stream`
                });
            if (n.error) throw Error(`${e(p.se4dab76a60b5)}: ${n.error.message}`);
            await m({
                data: {
                    path: t,
                    version: _.trim(),
                    notes: x.trim()
                }
            })
        },
        onSuccess: () => {
            r.success(e(p.s5494c97c1d1a)), b(null), S(``), o.invalidateQueries({
                queryKey: [`ea-file`]
            })
        },
        onError: t => r.error(e(t.message))
    });
    return (0, U.jsxs)(`div`, {
        className: `mt-6 rounded-xl border bg-card p-6 shadow-card`,
        children: [(0, U.jsx)(`p`, {
            className: `font-mono text-[11px] font-semibold uppercase tracking-widest text-primary`,
            children: C.advisors
        }), (0, U.jsx)(`h3`, {
            className: `mt-1 font-semibold`,
            children: e(p.sde1183495dc0)
        }), (0, U.jsx)(`p`, {
            className: `mt-1 text-xs text-muted-foreground`,
            children: C.advisorsHint
        }), (0, U.jsxs)(`p`, {
            className: `mt-1 text-sm text-muted-foreground`,
            children: [e(p.sf9194f515312), ` `, (0, U.jsx)(`b`, {
                className: `text-foreground`,
                children: e(g.data?.version ? `${g.data.version} · ${g.data.name}` : `—`)
            })]
        }), g.data?.notes && (0, U.jsxs)(`p`, {
            className: `mt-1 whitespace-pre-line text-xs text-muted-foreground`,
            children: [C.notesNow, ` `, g.data.notes]
        }), (0, U.jsxs)(`form`, {
            className: `mt-3 grid gap-2 sm:grid-cols-[120px_minmax(0,1fr)_auto] sm:items-center`,
            onSubmit: e => {
                e.preventDefault(), w.mutate()
            },
            children: [(0, U.jsx)(P, {
                "aria-label": e(p.sba11e9021481),
                value: _,
                onChange: e => v(e.target.value),
                placeholder: e(p.sf7a5459fb04e)
            }), (0, U.jsx)(P, {
                "aria-label": e(p.s9ce11a0e2411),
                type: `file`,
                accept: `.ex5`,
                onChange: e => b(e.target.files?.[0] ?? null)
            }), (0, U.jsx)(N, {
                type: `submit`,
                disabled: w.isPending,
                children: e(w.isPending ? p.s83681aa5b210 : p.s6bcbc6e0c547)
            }), (0, U.jsx)(I, {
                "aria-label": C.notes,
                placeholder: C.notes,
                value: x,
                maxLength: 600,
                onChange: e => S(e.target.value),
                className: `min-h-20 sm:col-span-3`
            })]
        }), (0, U.jsxs)(`div`, {
            className: `mt-5 space-y-4 border-t pt-4`,
            children: [(0, U.jsx)(K, {
                label: e(p.s02c5abdd116b),
                kind: `installer`,
                currentUrl: g.data?.installerUrl ?? null
            }), e([1, 2, 3].map(t => (0, U.jsx)(K, {
                label: e(f(p.s0631b5c21d5c, {
                    v0: t
                })),
                kind: `image`,
                step: t,
                currentUrl: g.data?.images[t - 1] ?? null
            }, t)))]
        })]
    })
}

function K({
    label: e,
    kind: t,
    step: n = 1,
    currentUrl: a
}) {
    let {
        _tx: o,
        _intl: c,
        number: l,
        locale: f
    } = h(), m = s(R), g = d(), [_, v] = (0, H.useState)(null), y = u({
        mutationFn: async () => {
            if (!_) throw Error(p.s6645214e880f);
            if (_.size > 20971520) throw Error(p.s83410ec0426b);
            let e = t === `installer` ? `bat` : {
                "image/png": `png`,
                "image/jpeg": `jpg`,
                "image/webp": `webp`
            } [_.type];
            if (!e || t === `installer` && _.name !== `Instalar_Vigia.bat`) throw Error(t === `installer` ? p.s5ae2f2bb0453 : p.s484f78c992ec);
            let r = `${t===`installer`?`Instalar_Vigia`:`ea_step_${n}`}_${crypto.randomUUID()}.${e}`,
                a = await i.storage.from(`ea-files`).upload(r, _, {
                    contentType: t === `installer` ? `application/octet-stream` : _.type
                });
            if (a.error) throw Error(`${o(p.se4dab76a60b5)}: ${a.error.message}`);
            await m({
                data: t === `installer` ? {
                    kind: t,
                    path: r
                } : {
                    kind: t,
                    path: r,
                    step: n
                }
            })
        },
        onSuccess: () => {
            r.success(o(p.s2883176376e3)), v(null), g.invalidateQueries({
                queryKey: [`ea-file`]
            }), g.invalidateQueries({
                queryKey: [`copy-files`]
            })
        },
        onError: e => r.error(o(e.message))
    });
    return (0, U.jsxs)(`form`, {
        onSubmit: e => {
            e.preventDefault(), y.mutate()
        },
        className: `space-y-2`,
        children: [(0, U.jsxs)(`p`, {
            className: `text-sm font-medium`,
            children: [o(e), ` `, (0, U.jsxs)(`span`, {
                className: `text-xs text-muted-foreground`,
                children: [`· `, o(a ? p.s8983a4409844 : p.s1ca15c221438)]
            })]
        }), o(t === p.s0e7629279488 && a && (0, U.jsx)(`img`, {
            src: a,
            alt: o(e),
            className: `aspect-video w-full max-w-sm rounded-md border object-contain`
        })), (0, U.jsxs)(`div`, {
            className: `flex flex-col gap-2 sm:flex-row`,
            children: [(0, U.jsx)(P, {
                "aria-label": o(e),
                type: `file`,
                accept: t === `installer` ? `.bat` : `image/png,image/jpeg,image/webp`,
                onChange: e => v(e.target.files?.[0] ?? null)
            }), (0, U.jsx)(N, {
                type: `submit`,
                disabled: !_ || y.isPending,
                children: o(y.isPending ? p.s83681aa5b210 : p.sa0b626d6e9f0)
            })]
        })]
    })
}

function q() {
    let {
        t: e,
        dateTime: t
    } = h(), n = e.strategyCreator, i = d(), a = s(Me), o = s(je), c = l({
        queryKey: [`admin-strategy-requests`],
        queryFn: () => a()
    }), u = s(B), f = l({
        queryKey: [`admin-strategy-creator-errors`],
        queryFn: () => u()
    }), p = n.errors;
    return (0, U.jsxs)(U.Fragment, {
        children: [(0, U.jsxs)(`section`, {
            className: `mt-6 rounded-2xl border border-[var(--card-glow-border)] bg-[var(--card-bg)] p-6 shadow-card`,
            children: [(0, U.jsxs)(`div`, {
                className: `flex items-center gap-3`,
                children: [(0, U.jsx)(ne, {
                    className: `h-5 w-5 text-[var(--c-violet)]`
                }), (0, U.jsxs)(`div`, {
                    children: [(0, U.jsx)(`h3`, {
                        className: `font-semibold`,
                        children: n.adminTitle
                    }), (0, U.jsx)(`p`, {
                        className: `mt-1 text-sm text-muted-foreground`,
                        children: n.adminSubtitle
                    })]
                })]
            }), (0, U.jsxs)(`div`, {
                className: `mt-4 space-y-3`,
                children: [(c.data ?? []).map(e => (0, U.jsx)(Ie, {
                    request: e,
                    busy: !1,
                    onSave: async (t, a) => {
                        await o({
                            data: {
                                id: e.id,
                                status: t,
                                note: a
                            }
                        }), r.success(n.saved), await i.invalidateQueries({
                            queryKey: [`admin-strategy-requests`]
                        })
                    }
                }, e.id)), c.data?.length === 0 && (0, U.jsx)(`p`, {
                    className: `text-sm text-muted-foreground`,
                    children: n.noRequests
                })]
            })]
        }), (0, U.jsxs)(`section`, {
            className: `mt-6 rounded-2xl border border-[var(--card-glow-border)] bg-[var(--card-bg)] p-6 shadow-card`,
            children: [(0, U.jsxs)(`div`, {
                className: `flex items-center gap-3`,
                children: [(0, U.jsx)(M, {
                    className: `h-5 w-5 text-gold`
                }), (0, U.jsxs)(`div`, {
                    children: [(0, U.jsx)(`h3`, {
                        className: `font-semibold`,
                        children: n.adminErrorsTitle
                    }), (0, U.jsx)(`p`, {
                        className: `mt-1 text-sm text-muted-foreground`,
                        children: n.adminErrorsSubtitle
                    })]
                })]
            }), (0, U.jsxs)(`div`, {
                className: `mt-4 space-y-2`,
                children: [(f.data ?? []).map(e => (0, U.jsxs)(`article`, {
                    className: `rounded-xl border border-border/70 bg-background/35 p-3 text-sm`,
                    children: [(0, U.jsxs)(`div`, {
                        className: `flex flex-wrap items-center justify-between gap-2`,
                        children: [(0, U.jsx)(`span`, {
                            className: `font-medium`,
                            children: p[e.cause] ?? e.cause
                        }), (0, U.jsx)(`span`, {
                            className: `text-xs text-muted-foreground`,
                            children: t(e.createdAt)
                        })]
                    }), (0, U.jsxs)(`p`, {
                        className: `mt-1 text-xs text-muted-foreground`,
                        children: [e.userName ?? e.userId, ` · `, n.attemptLabel, ` `, e.attempt, ` · `, e.messageCount, ` `, n.messagesLabel, ` · `, e.imageCount, ` `, n.imagesLabel, e.locale ? ` · ${e.locale}` : ``]
                    }), e.lastMessage && (0, U.jsx)(`p`, {
                        className: `mt-2 line-clamp-3 text-xs`,
                        children: e.lastMessage
                    }), e.detail && (0, U.jsx)(`p`, {
                        className: `mt-2 break-words font-mono text-[11px] text-muted-foreground`,
                        children: e.detail
                    })]
                }, e.id)), f.data?.length === 0 && (0, U.jsx)(`p`, {
                    className: `text-sm text-muted-foreground`,
                    children: n.adminErrorsEmpty
                })]
            })]
        })]
    })
}

function Ie({
    request: e,
    onSave: t
}) {
    let {
        t: n
    } = h(), i = n.strategyCreator, [a, o] = (0, H.useState)(e.status), [s, c] = (0, H.useState)(e.adminNote ?? ``), [l, u] = (0, H.useState)(!1), {
        dateTime: d
    } = h();
    return (0, U.jsxs)(`article`, {
        className: `rounded-xl border border-border/70 bg-background/35 p-4`,
        children: [(0, U.jsxs)(`div`, {
            className: `flex flex-wrap items-start justify-between gap-3`,
            children: [(0, U.jsxs)(`div`, {
                children: [(0, U.jsx)(`h4`, {
                    className: `font-medium`,
                    children: e.name
                }), (0, U.jsxs)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: [e.userName ?? e.userId, ` · `, d(e.createdAt)]
                })]
            }), (0, U.jsx)(`span`, {
                className: `dash-chip`,
                children: i.status[a]
            })]
        }), (0, U.jsxs)(`div`, {
            className: `mt-3 grid gap-2 text-xs text-muted-foreground sm:grid-cols-2`,
            children: [(0, U.jsxs)(`span`, {
                children: [i.symbol, `: `, (0, U.jsx)(`b`, {
                    className: `text-foreground`,
                    children: e.spec.symbol
                })]
            }), (0, U.jsxs)(`span`, {
                children: [i.timeframe, `: `, (0, U.jsx)(`b`, {
                    className: `text-foreground`,
                    children: e.spec.timeframe
                })]
            })]
        }), (0, U.jsx)(`p`, {
            className: `mt-2 text-sm`,
            children: e.spec.entry_rules.join(` · `)
        }), (0, U.jsxs)(`div`, {
            className: `mt-2 grid gap-1 text-xs text-muted-foreground sm:grid-cols-2`,
            children: [(0, U.jsxs)(`span`, {
                children: [i.stop, `: `, (0, U.jsx)(`b`, {
                    className: `text-foreground`,
                    children: e.spec.stop
                })]
            }), (0, U.jsxs)(`span`, {
                children: [i.target, `: `, (0, U.jsx)(`b`, {
                    className: `text-foreground`,
                    children: e.spec.exit
                })]
            }), e.spec.filters && (0, U.jsxs)(`span`, {
                children: [i.filters, `: `, (0, U.jsx)(`b`, {
                    className: `text-foreground`,
                    children: e.spec.filters
                })]
            }), e.spec.risk && (0, U.jsxs)(`span`, {
                children: [i.risk, `: `, (0, U.jsx)(`b`, {
                    className: `text-foreground`,
                    children: e.spec.risk
                })]
            }), e.spec.schedule && (0, U.jsxs)(`span`, {
                children: [i.schedule, `: `, (0, U.jsx)(`b`, {
                    className: `text-foreground`,
                    children: e.spec.schedule
                })]
            })]
        }), e.images.length > 0 && (0, U.jsx)(`div`, {
            className: `mt-3 flex flex-wrap gap-2`,
            children: e.images.map(e => e.url ? (0, U.jsxs)(`a`, {
                href: e.url,
                target: `_blank`,
                rel: `noreferrer`,
                className: `inline-flex items-center gap-1 rounded-lg border border-border px-2 py-1 text-xs text-primary`,
                children: [(0, U.jsx)(ie, {
                    className: `h-3 w-3`
                }), i.viewImage]
            }, e.path) : null)
        }), (0, U.jsxs)(`details`, {
            className: `mt-3`,
            children: [(0, U.jsx)(`summary`, {
                className: `cursor-pointer text-xs text-primary`,
                children: i.viewConversation
            }), (0, U.jsx)(`div`, {
                className: `mt-2 max-h-56 space-y-2 overflow-auto rounded-lg bg-muted/20 p-3 text-xs`,
                children: e.conversation.map((e, t) => (0, U.jsxs)(`p`, {
                    children: [(0, U.jsxs)(`b`, {
                        children: [e.role === `user` ? i.user : `Vigía`, `:`]
                    }), ` `, e.content]
                }, t))
            })]
        }), (0, U.jsxs)(`div`, {
            className: `mt-3 grid gap-2 sm:grid-cols-[180px_1fr_auto]`,
            children: [(0, U.jsx)(`select`, {
                "aria-label": i.statusLabel,
                value: a,
                onChange: e => o(e.target.value),
                className: `min-h-10 rounded-md border border-input bg-background px-3 text-sm`,
                children: [`pendiente`, `en_revision`, `lista`, `rechazada`].map(e => (0, U.jsx)(`option`, {
                    value: e,
                    children: i.status[e]
                }, e))
            }), (0, U.jsx)(I, {
                "aria-label": i.note,
                value: s,
                onChange: e => c(e.target.value),
                placeholder: i.notePlaceholder,
                className: `min-h-10`
            }), (0, U.jsx)(N, {
                disabled: l,
                onClick: async () => {
                    u(!0);
                    try {
                        await t(a, s)
                    } catch (e) {
                        r.error(e.message)
                    } finally {
                        u(!1)
                    }
                },
                children: i.saveReview
            })]
        })]
    })
}

function Le({
    current: e,
    accounts: t,
    profiles: n,
    copiers: i,
    isAdmin: a
}) {
    let [o, c] = (0, H.useState)(null), [l, f] = (0, H.useState)(!1), p = s(ve), m = d(), h = u({
        mutationFn: () => p({
            data: {
                account: o,
                oldFollows: !0,
                oldFee: 0
            }
        }),
        onSuccess: () => {
            r.success(`Cuenta maestra cambiada`), c(null), f(!1);
            for (let e of [`copy-admin`, `copy-control`, `copy-panel`, `copy-access`]) m.invalidateQueries({
                queryKey: [e]
            })
        },
        onError: e => r.error(e.message)
    }), g = t.find(t => t.id === e), _ = t.find(e => e.id === o);
    return (0, U.jsxs)(`div`, {
        className: `mt-5 border-t border-border pt-5`,
        children: [(0, U.jsxs)(`label`, {
            className: `grid gap-2 text-sm`,
            children: [`Cuenta maestra del copy`, (0, U.jsxs)(A, {
                disabled: !a || h.isPending,
                value: o ?? e ?? `none`,
                onValueChange: e => {
                    c(e), f(!1)
                },
                children: [(0, U.jsx)(O, {
                    "aria-label": `Cuenta maestra del copy`,
                    children: (0, U.jsx)(k, {})
                }), (0, U.jsxs)(D, {
                    children: [!e && (0, U.jsx)(E, {
                        value: `none`,
                        disabled: !0,
                        children: `Sin maestra`
                    }), t.filter(t => t.id === e || !i.includes(t.id)).map(e => (0, U.jsxs)(E, {
                        value: e.id,
                        children: [e.login, ` · `, e.server, ` · `, n.find(t => t.id === e.user_id)?.full_name ?? `—`]
                    }, e.id))]
                })]
            })]
        }), (0, U.jsx)(`p`, {
            className: `mt-3 text-xs text-muted-foreground`,
            children: `Cambia solo cuando la nueva cuenta tenga el asesor Maestro instalado. Los porcentajes generales no cambian. Las posiciones anteriores y su historial se conservan; sus copias siguen hasta que la cuenta anterior las cierre.`
        }), o && o !== e && (0, U.jsxs)(U.Fragment, {
            children: [(0, U.jsx)(N, {
                className: `mt-3`,
                disabled: h.isPending,
                onClick: () => f(!0),
                children: `Revisar cambio de maestra`
            }), l && (0, U.jsxs)(`div`, {
                className: `mt-3 rounded-xl border border-border p-4 text-sm`,
                children: [(0, U.jsxs)(`p`, {
                    children: [`Nueva maestra: `, _?.login, ` · `, _?.server, `.`]
                }), (0, U.jsxs)(`p`, {
                    className: `mt-2`,
                    children: [`La `, g?.login, ` queda como seguidora propia del equipo con reparto 100/0, sin facturas y fuera de la liquidación del master. Los seguidores no necesitan reconfigurar nada.`]
                }), (0, U.jsx)(`p`, {
                    className: `mt-2 text-warn`,
                    children: `Si la nueva maestra aún no publica, no habrá copias nuevas.`
                }), (0, U.jsxs)(`div`, {
                    className: `mt-3 flex gap-2`,
                    children: [(0, U.jsx)(N, {
                        disabled: h.isPending,
                        onClick: () => h.mutate(),
                        children: `Confirmar cambio de maestra`
                    }), (0, U.jsx)(N, {
                        variant: `outline`,
                        onClick: () => f(!1),
                        children: `Cancelar`
                    })]
                })]
            })]
        }), !a && (0, U.jsx)(`p`, {
            className: `mt-2 text-xs text-muted-foreground`,
            children: `Solo Administración puede cambiar la maestra.`
        })]
    })
}

function Re() {
    let {
        locale: e
    } = g(), t = F(e), n = s(y), r = l({
        queryKey: [`copy-files`],
        queryFn: () => n()
    });
    return (0, U.jsxs)(`section`, {
        className: `dash-card space-y-6 p-6`,
        children: [(0, U.jsx)(`h2`, {
            className: `text-xl font-semibold`,
            children: t.files
        }), (0, U.jsx)(J, {
            kind: `master`,
            current: !!r.data?.master
        }), (0, U.jsx)(J, {
            kind: `copy`,
            current: !!r.data?.copy
        }), (0, U.jsx)(K, {
            label: `Instalar_Vigia.bat`,
            kind: `installer`,
            currentUrl: r.data?.installer ?? null
        }), [1, 2, 3, 4].map(e => (0, U.jsx)(K, {
            label: e === 4 ? t.vpsScreenshot : `${t.install} ${e}`,
            kind: `image`,
            step: e,
            currentUrl: r.data?.images[e - 1] ?? null
        }, e))]
    })
}

function J({
    kind: e,
    current: t
}) {
    let {
        locale: n
    } = g(), a = F(n), o = s(b), c = d(), [l, f] = (0, H.useState)(null), [p, m] = (0, H.useState)(`1.0`), h = e === `copy` ? `Vigia_Copy` : `Vigia_Maestro`, _ = u({
        mutationFn: async () => {
            if (!l || l.name !== `${h}.ex5` || l.size === 0 || l.size > 20971520) throw Error(a.unavailable);
            let t = `${h}_${crypto.randomUUID()}.ex5`,
                n = await i.storage.from(`ea-files`).upload(t, l, {
                    contentType: `application/octet-stream`
                });
            if (n.error) throw Error(n.error.message);
            await o({
                data: {
                    kind: e,
                    path: t,
                    version: p
                }
            })
        },
        onSuccess: () => {
            r.success(a.saved), c.invalidateQueries({
                queryKey: [`copy-files`]
            }), f(null)
        },
        onError: e => r.error(e.message)
    });
    return (0, U.jsxs)(`form`, {
        onSubmit: e => {
            e.preventDefault(), _.mutate()
        },
        className: `space-y-3`,
        children: [(0, U.jsxs)(`h3`, {
            className: `font-medium`,
            children: [h, `.ex5 `, (0, U.jsxs)(`span`, {
                className: `text-xs text-muted-foreground`,
                children: [`· `, t ? a.running : a.unavailable]
            })]
        }), (0, U.jsxs)(`div`, {
            className: `grid gap-3 sm:grid-cols-[100px_1fr_auto]`,
            children: [(0, U.jsx)(P, {
                "aria-label": `${a.version} ${h}`,
                value: p,
                onChange: e => m(e.target.value)
            }), (0, U.jsx)(P, {
                type: `file`,
                "aria-label": `${a.files} ${h}`,
                accept: `.ex5`,
                onChange: e => f(e.target.files?.[0] ?? null)
            }), (0, U.jsx)(N, {
                disabled: !l || _.isPending,
                type: `submit`,
                children: a.upload
            })]
        })]
    })
}
var ze = e => {
    let t = e == null ? `` : String(e),
        n = /^[=+\-@\t\r]/.test(t) && typeof e != `number` ? `'${t}` : t;
    return /[",\n;]/.test(n) ? `"${n.replace(/"/g,`""`)}"` : n
};

function Be(e, t, n) {
    let r = t.map(e => [e.user, e.login, e.capital, e.balance, e.equity, e.hwm, e.gain, e.client, e.fee, `${e.clientPct}/${e.feePct}`, n(e.pay), e.lastPaid ? e.lastPaid.slice(0, 10) : ``].map(ze).join(`,`));
    return `\uFEFF${[e.map(ze).join(`,`),...r].join(`\r
`)}\r\n`
}
var Ve = {
    ok: `text-success`,
    pending: `text-foreground`,
    verification: `text-primary`,
    overdue: `text-warn`,
    blocked: `text-loss`
};

function He({
    onDetail: e
}) {
    let {
        locale: t
    } = g(), n = F(t), i = m[t], a = d(), o = s(Ee), c = s(De), f = l({
        queryKey: [`copy-control`],
        queryFn: () => o(),
        refetchInterval: 15e3
    }), [p, h] = (0, H.useState)(null), [_, v] = (0, H.useState)(``), [y, b] = (0, H.useState)(``), x = e => e == null ? `—` : new Intl.NumberFormat(i, {
        style: `currency`,
        currency: `USD`
    }).format(e), S = e => ({
        ok: n.payOk,
        pending: n.payPending,
        verification: n.payVerification,
        overdue: n.payOverdue,
        blocked: n.payBlocked
    })[e], C = u({
        mutationFn: e => c({
            data: e
        }),
        onSuccess: () => {
            r.success(n.saved), a.invalidateQueries({
                queryKey: [`copy-control`]
            }), a.invalidateQueries({
                queryKey: [`copy-panel`]
            })
        },
        onError: e => r.error(e.message)
    }), w = f.data?.rows ?? [], T = w.find(e => e.account_id === p), ee = [n.user, n.rcpAccount, n.ctlCapital, n.ctlBalance, n.equity, n.ctlHwm, n.ctlGain, n.ctlClient, n.ctlFee, n.split, n.ctlPay, n.ctlLastPay], te = () => {
        let e = URL.createObjectURL(new Blob([Be(ee, w, S)], {
                type: `text/csv;charset=utf-8`
            })),
            t = document.createElement(`a`);
        t.href = e, t.download = `copy-${f.data?.period??``}.csv`, t.click(), URL.revokeObjectURL(e)
    }, E = e => {
        h(e.account_id), v(e.own ? String(e.feePct) : ``), b(e.note)
    }, D = f.data?.totals;
    return (0, U.jsxs)(`section`, {
        className: `dash-card p-6`,
        children: [(0, U.jsxs)(`div`, {
            className: `flex flex-wrap items-center justify-between gap-4`,
            children: [(0, U.jsxs)(`div`, {
                children: [(0, U.jsx)(`h2`, {
                    className: `text-xl font-semibold`,
                    children: n.control
                }), (0, U.jsxs)(`p`, {
                    className: `mt-1 text-sm text-muted-foreground`,
                    children: [n.ctlTotals, ` · `, f.data?.period ?? `—`]
                })]
            }), (0, U.jsxs)(N, {
                variant: `outline`,
                disabled: !w.length,
                onClick: te,
                children: [(0, U.jsx)(re, {}), n.ctlCsv]
            })]
        }), f.error && (0, U.jsx)(`p`, {
            role: `alert`,
            className: `mt-4 text-loss`,
            children: f.error.message
        }), (0, U.jsx)(`dl`, {
            className: `mt-5 grid grid-cols-2 gap-4 lg:grid-cols-5`,
            children: [{
                label: n.ctlCapitalTotal,
                value: D?.capital,
                tone: ``
            }, {
                label: n.ctlGainTotal,
                value: D?.gain,
                tone: `text-profit`
            }, {
                label: n.ctlExpected,
                value: D?.expected,
                tone: ``
            }, {
                label: n.ctlCollected,
                value: D?.collected,
                tone: `text-success`
            }, {
                label: n.ctlPending,
                value: D?.pending,
                tone: D?.pending ? `text-warn` : ``
            }].map(e => (0, U.jsxs)(`div`, {
                className: `min-w-0 rounded-xl border border-border p-4`,
                children: [(0, U.jsx)(`dt`, {
                    className: `dash-label`,
                    children: e.label
                }), (0, U.jsx)(`dd`, {
                    className: `mt-2 break-all font-mono text-xl font-semibold sm:text-2xl ${e.tone}`,
                    children: x(e.value ?? null)
                })]
            }, e.label))
        }), (0, U.jsx)(`div`, {
            className: `mt-5 overflow-x-auto`,
            children: (0, U.jsxs)(`table`, {
                className: `w-full whitespace-nowrap text-left text-sm`,
                children: [(0, U.jsx)(`thead`, {
                    className: `dash-label`,
                    children: (0, U.jsx)(`tr`, {
                        children: [...ee, ``].map((e, t) => (0, U.jsx)(`th`, {
                            className: `px-3 py-3`,
                            children: e
                        }, t))
                    })
                }), (0, U.jsx)(`tbody`, {
                    children: w.map(e => (0, U.jsxs)(`tr`, {
                        className: `border-t border-border`,
                        children: [(0, U.jsx)(`td`, {
                            className: `px-3 py-4`,
                            children: e.user
                        }), (0, U.jsx)(`td`, {
                            className: `px-3 font-mono`,
                            children: e.login
                        }), (0, U.jsx)(`td`, {
                            className: `px-3 font-mono`,
                            children: x(e.capital)
                        }), (0, U.jsx)(`td`, {
                            className: `px-3 font-mono`,
                            children: x(e.balance)
                        }), (0, U.jsx)(`td`, {
                            className: `px-3 font-mono`,
                            children: x(e.equity)
                        }), (0, U.jsx)(`td`, {
                            className: `px-3 font-mono`,
                            children: x(e.hwm)
                        }), (0, U.jsx)(`td`, {
                            className: `px-3 font-mono ${e.gain?`text-profit`:``}`,
                            children: e.gain == null ? n.ctlNoHistory : x(e.gain)
                        }), (0, U.jsx)(`td`, {
                            className: `px-3 font-mono`,
                            children: x(e.client)
                        }), (0, U.jsx)(`td`, {
                            className: `px-3 font-mono`,
                            children: x(e.fee)
                        }), (0, U.jsxs)(`td`, {
                            className: `px-3 font-mono`,
                            children: [e.clientPct, ` / `, e.feePct, e.own && (0, U.jsx)(`span`, {
                                className: `ml-2 rounded border border-primary/50 px-1.5 py-0.5 font-sans text-xs text-primary`,
                                children: n.splitOwnTag
                            })]
                        }), (0, U.jsx)(`td`, {
                            className: `px-3 font-medium ${Ve[e.pay]}`,
                            children: S(e.pay)
                        }), (0, U.jsx)(`td`, {
                            className: `px-3`,
                            children: e.lastPaid ? new Intl.DateTimeFormat(i, {
                                dateStyle: `medium`
                            }).format(new Date(e.lastPaid)) : `—`
                        }), (0, U.jsx)(`td`, {
                            className: `px-3`,
                            children: (0, U.jsx)(N, {
                                size: `sm`,
                                variant: `outline`,
                                onClick: () => E(e),
                                children: n.ctlDetail
                            })
                        })]
                    }, e.account_id))
                })]
            })
        }), !w.length && (0, U.jsx)(`p`, {
            className: `py-5 text-muted-foreground`,
            children: f.isPending ? n.loading : n.empty
        }), (0, U.jsx)(`p`, {
            className: `mt-4 text-xs leading-relaxed text-muted-foreground`,
            children: n.ctlHelp
        }), (0, U.jsx)(he, {
            open: !!T,
            onOpenChange: e => {
                e || h(null)
            },
            children: (0, U.jsxs)(fe, {
                className: `max-h-[85vh] overflow-y-auto`,
                children: [(0, U.jsxs)(pe, {
                    children: [T?.user, ` · MT5 `, T?.login]
                }), (0, U.jsx)(me, {
                    children: n.ctlHelp
                }), T && (0, U.jsxs)(U.Fragment, {
                    children: [(0, U.jsx)(`dl`, {
                        className: `grid grid-cols-2 gap-3 text-sm`,
                        children: [
                            [n.ctlCapital, x(T.capital)],
                            [n.ctlBalance, x(T.balance)],
                            [n.equity, x(T.equity)],
                            [n.ctlHwm, x(T.hwm)],
                            [n.ctlGain, x(T.gain)],
                            [`${n.ctlClient} (${T.clientPct} %)`, x(T.client)],
                            [`${n.ctlFee} (${T.feePct} %)`, x(T.fee)],
                            [n.ctlPay, S(T.pay)]
                        ].map(([e, t]) => (0, U.jsxs)(`div`, {
                            className: `rounded-lg border border-border p-3`,
                            children: [(0, U.jsx)(`dt`, {
                                className: `text-xs text-muted-foreground`,
                                children: e
                            }), (0, U.jsx)(`dd`, {
                                className: `mt-1 font-mono`,
                                children: t
                            })]
                        }, e))
                    }), (0, U.jsxs)(`form`, {
                        className: `space-y-3 border-t border-border pt-4`,
                        onSubmit: e => {
                            e.preventDefault(), C.mutate({
                                account_id: T.account_id,
                                fee_pct: _.trim() === `` ? null : Number(_),
                                note: y
                            })
                        },
                        children: [(0, U.jsx)(`h3`, {
                            className: `font-semibold`,
                            children: n.splitOwn
                        }), (0, U.jsx)(`p`, {
                            className: `text-xs text-muted-foreground`,
                            children: f.data?.isAdmin ? n.splitOwnHelp : n.splitAdminOnly
                        }), (0, U.jsxs)(`label`, {
                            className: `grid gap-2 text-sm`,
                            children: [n.splitPlatform, (0, U.jsx)(P, {
                                type: `number`,
                                min: 0,
                                max: 100,
                                step: `0.5`,
                                disabled: !f.data?.isAdmin,
                                placeholder: `${n.splitGeneral} · ${f.data?.feePct??``}`,
                                value: _,
                                onChange: e => v(e.target.value)
                            })]
                        }), (0, U.jsxs)(`label`, {
                            className: `grid gap-2 text-sm`,
                            children: [n.splitNote, (0, U.jsx)(P, {
                                maxLength: 500,
                                disabled: !f.data?.isAdmin || _.trim() === ``,
                                value: y,
                                onChange: e => b(e.target.value)
                            })]
                        }), _.trim() !== `` && Number.isFinite(Number(_)) && (0, U.jsxs)(`p`, {
                            className: `text-sm`,
                            children: [n.ctlClient, `: `, (0, U.jsxs)(`span`, {
                                className: `font-mono`,
                                children: [100 - Number(_), ` %`]
                            }), ` · `, n.ctlFee, `: `, (0, U.jsxs)(`span`, {
                                className: `font-mono`,
                                children: [Number(_), ` %`]
                            })]
                        }), (0, U.jsxs)(`div`, {
                            className: `flex flex-wrap gap-2`,
                            children: [f.data?.isAdmin && (0, U.jsxs)(N, {
                                type: `submit`,
                                disabled: C.isPending || _.trim() !== `` && !(Number(_) >= 0 && Number(_) <= 100),
                                children: [(0, U.jsx)(le, {}), n.save]
                            }), (0, U.jsx)(N, {
                                type: `button`,
                                variant: `outline`,
                                onClick: () => {
                                    let t = T.account_id;
                                    h(null), e(t)
                                },
                                children: n.positions
                            })]
                        })]
                    })]
                })]
            })
        })]
    })
}

function Ue() {
    let {
        locale: e,
        fill: t
    } = g(), n = F(e), i = m[e], a = e => e == null ? `—` : new Intl.NumberFormat(i, {
        style: `currency`,
        currency: `USD`
    }).format(e), o = d(), c = s(_e), f = s(Ce), p = s(we), h = s(ye), y = s(x), b = s(_), T = s(v), ee = s(xe), ne = s(ke), re = s(ge), ie = s(be), j = l({
        queryKey: [`copy-admin`],
        queryFn: () => c(),
        refetchInterval: 5e3
    }), [M, ve] = (0, H.useState)(null), [Se, Ee] = (0, H.useState)(``), [De, Oe] = (0, H.useState)(null), [I, L] = (0, H.useState)(null), [R, z] = (0, H.useState)(1), [je, Me] = (0, H.useState)(``), [B, V] = (0, H.useState)(null), [Pe, W] = (0, H.useState)(``), G = () => {
        o.invalidateQueries({
            queryKey: [`copy-admin`]
        }), o.invalidateQueries({
            queryKey: [`copy-control`]
        }), o.invalidateQueries({
            queryKey: [`copy-start-admin`]
        }), o.invalidateQueries({
            queryKey: [`copy-panel`]
        }), o.invalidateQueries({
            queryKey: [`copy-access`]
        })
    }, K = u({
        mutationFn: async e => {
            if (e === `save`) {
                if (!M) return;
                await f({
                    data: M
                }), ve(null)
            } else if (e === `generate`) {
                let e = await p();
                e && typeof e == `object` && !Array.isArray(e) && Number(e.missing_history) > 0 && r.warning(`${e.missing_history} · ${n.empty}`)
            } else await h({
                data: {
                    id: e
                }
            })
        },
        onSuccess: () => {
            r.success(n.saved), G()
        },
        onError: e => r.error(e.message)
    }), q = u({
        mutationFn: e => y({
            data: e
        }),
        onSuccess: () => {
            r.success(n.saved), L(null), z(1), Me(``), G()
        },
        onError: e => r.error(e.message)
    }), Ie = u({
        mutationFn: e => b({
            data: e
        }),
        onSuccess: () => {
            r.success(n.saved), G()
        },
        onError: e => r.error(e.message)
    }), J = u({
        mutationFn: e => T({
            data: e
        }),
        onSuccess: () => {
            r.success(n.saved), G()
        },
        onError: e => r.error(e.message)
    }), ze = u({
        mutationFn: e => ee({
            data: e
        }),
        onSuccess: () => {
            r.success(n.saved), V(null), W(``), G()
        },
        onError: e => r.error(e.message)
    }), Be = u({
        mutationFn: async e => {
            let t = await ne({
                data: {
                    id: e
                }
            });
            window.open(t.url, `_blank`, `noopener`)
        },
        onError: e => r.error(e.message)
    }), Ve = u({
        mutationFn: e => ie({
            data: {
                id: e
            }
        }),
        onSuccess: e => {
            r.message(e.status === `paid` ? n.payPaid : e.reason && e.reason in n.txReasons ? n.txReasons[e.reason] : n.payVerification), G()
        },
        onError: e => r.error(e.message)
    }), Ue = u({
        mutationFn: e => re({
            data: e
        }),
        onSuccess: () => {
            r.success(n.saved), G()
        },
        onError: e => r.error(e.message)
    }), Y = !!j.data?.isAdmin, X = M ?? j.data?.config, Z = j.data?.states.find(e => e.account_id === X?.master_account), We = w(Z?.positions), Q = Z ? Math.max(0, Math.floor((Date.now() - Date.parse(Z.updated_at)) / 1e3)) : null;
    if (!X) return (0, U.jsx)(`section`, {
        className: `dash-card mt-6 p-6`,
        children: (0, U.jsx)(`p`, {
            role: j.error ? `alert` : void 0,
            className: `text-muted-foreground`,
            children: j.error?.message ?? n.loading
        })
    });
    let $ = (e, t) => ve({
            ...X,
            [e]: t
        }),
        Ge = j.data?.invoices.filter(e => !Se || e.period === Se) ?? [],
        Ke = (j.data?.settings ?? []).flatMap(e => {
            let t = j.data?.logs.filter(t => t.account_id === e.account_id && t.error && Date.now() - Date.parse(t.at) < 36e5) ?? [];
            return t.length >= 3 ? [{
                key: e.account_id,
                text: `${n.repeatedError} · ${j.data?.accounts.find(t=>t.id===e.account_id)?.login??`—`} · ${t[0]?.error}`
            }] : []
        });
    return (0, U.jsxs)(`div`, {
        className: `space-y-6`,
        children: [(0, U.jsx)(He, {
            onDetail: Oe
        }), (0, U.jsxs)(`section`, {
            className: `dash-card p-6`,
            children: [(0, U.jsxs)(`div`, {
                className: `flex flex-wrap items-center justify-between gap-4`,
                children: [(0, U.jsx)(`h2`, {
                    className: `text-xl font-semibold`,
                    children: n.master
                }), (0, U.jsxs)(`span`, {
                    className: `dash-chip ${Q!=null&&Q<60?`text-success`:`text-warn`}`,
                    children: [(0, U.jsx)(`span`, {
                        className: `h-2 w-2 rounded-full bg-current ${Q!=null&&Q<60?`pulse-dot`:``}`
                    }), Q == null ? n.none : t(n.heartbeat, {
                        s: Q
                    })]
                })]
            }), (0, U.jsx)(`div`, {
                className: `mt-6 grid grid-cols-3 gap-4`,
                children: [{
                    label: n.seq,
                    value: Z?.seq ?? `—`
                }, {
                    label: n.equity,
                    value: a(Z?.equity)
                }, {
                    label: n.positions,
                    value: Z ? We.length : `—`
                }].map(e => (0, U.jsxs)(`div`, {
                    children: [(0, U.jsx)(`p`, {
                        className: `dash-label`,
                        children: e.label
                    }), (0, U.jsx)(`p`, {
                        className: `mt-2 break-all font-mono text-2xl text-live sm:text-3xl`,
                        children: e.value
                    })]
                }, e.label))
            }), We.length > 0 && (0, U.jsx)(`div`, {
                className: `mt-4 flex flex-wrap gap-2`,
                children: We.map(e => (0, U.jsxs)(`span`, {
                    className: `dash-chip text-primary`,
                    children: [e.symbol, ` · `, e.side === `buy` ? n.buy : n.sell, ` · `, e.volume]
                }, e.ticket))
            }), (0, U.jsxs)(`p`, {
                className: `mt-4 text-sm text-muted-foreground`,
                children: [n.lastBeat, `: `, (0, U.jsx)(`span`, {
                    className: `font-mono text-foreground`,
                    children: Z ? new Date(Z.updated_at).toLocaleString(m[e], {
                        dateStyle: `medium`,
                        timeStyle: `medium`
                    }) : n.noBeat
                })]
            }), (0, U.jsx)(Le, {
                current: j.data?.config.master_account ?? null,
                accounts: j.data?.accounts ?? [],
                profiles: j.data?.profiles ?? [],
                copiers: j.data?.settings.map(e => e.account_id) ?? [],
                isAdmin: Y
            })]
        }), (0, U.jsxs)(`section`, {
            className: `dash-card p-6`,
            children: [(0, U.jsx)(`h2`, {
                className: `text-xl font-semibold`,
                children: n.copiers
            }), (0, U.jsx)(N, {
                asChild: !0,
                variant: `link`,
                className: `h-auto whitespace-normal px-0 text-left`,
                children: (0, U.jsx)(`a`, {
                    href: `https://partners.deriv.com`,
                    target: `_blank`,
                    rel: `noopener noreferrer`,
                    children: n.verifyPartner
                })
            }), (0, U.jsxs)(`div`, {
                className: `mt-4 flex flex-wrap gap-3`,
                children: [(0, U.jsxs)(N, {
                    variant: `outline`,
                    disabled: q.isPending,
                    onClick: () => {
                        z(1), L({
                            action: `pause`,
                            global: !0
                        })
                    },
                    children: [(0, U.jsx)(oe, {}), n.pauseAll]
                }), j.data?.config.paused_all && (0, U.jsx)(N, {
                    variant: `outline`,
                    onClick: () => q.mutate({
                        action: `resume`,
                        global: !0
                    }),
                    children: n.resumeGlobal
                }), (0, U.jsxs)(N, {
                    variant: `destructive`,
                    onClick: () => {
                        z(1), Me(``), L({
                            action: `close`,
                            global: !0
                        })
                    },
                    children: [(0, U.jsx)(ue, {}), n.closeAll]
                })]
            }), (0, U.jsx)(`div`, {
                className: `mt-5 overflow-x-auto`,
                children: (0, U.jsxs)(`table`, {
                    className: `w-full whitespace-nowrap text-left text-sm`,
                    children: [(0, U.jsx)(`thead`, {
                        className: `dash-label`,
                        children: (0, U.jsx)(`tr`, {
                            children: [n.user, n.account, n.referral, n.status, n.equity, n.copiedCount, n.lag, n.error, n.invoices, ``].map((e, t) => (0, U.jsx)(`th`, {
                                className: `px-3 py-3`,
                                children: e
                            }, t))
                        })
                    }), (0, U.jsx)(`tbody`, {
                        children: j.data?.settings.map(e => {
                            let t = j.data.accounts.find(t => t.id === e.account_id),
                                r = j.data.logs.filter(t => t.account_id === e.account_id),
                                o = new Map;
                            for (let e of r) e.action !== `skipped` && !o.has(e.master_ticket) && o.set(e.master_ticket, e);
                            let s = j.data.positions.filter(t => t.account_id === e.account_id && [...o.values()].some(e => e.copy_ticket === t.ticket && [`opened`, `modified`].includes(e.action))).length,
                                c = r.filter(e => e.slippage_points != null && e.action === `opened`),
                                l = c.length ? c.reduce((e, t) => e + Number(t.slippage_points), 0) / c.length : null,
                                u = j.data.invoices.find(t => t.account_id === e.account_id),
                                d = S({
                                    installed: !0,
                                    referralStatus: e.referral_status,
                                    paused: e.paused || j.data?.config.paused_all,
                                    pausedReason: e.paused_reason,
                                    unlinked: !!e.unlinked_at,
                                    overdue: j.data.invoices.some(t => t.account_id === e.account_id && t.status === `overdue`),
                                    masterAt: Z?.updated_at ?? null,
                                    syncAt: t?.last_sync ?? null
                                });
                            return (0, U.jsxs)(`tr`, {
                                className: `border-t border-border`,
                                children: [(0, U.jsx)(`td`, {
                                    className: `px-3 py-4`,
                                    children: j.data.profiles.find(t => t.id === e.user_id)?.full_name ?? `—`
                                }), (0, U.jsx)(`td`, {
                                    className: `px-3 font-mono`,
                                    children: t?.login ?? `—`
                                }), (0, U.jsxs)(`td`, {
                                    className: `px-3 py-3`,
                                    children: [(0, U.jsxs)(`p`, {
                                        className: `font-mono`,
                                        children: [`MT5 · `, t?.login ?? `—`]
                                    }), (0, U.jsx)(`p`, {
                                        className: e.referral_status === `confirmed` ? `text-success` : `text-warn`,
                                        children: e.referral_status === `confirmed` ? n.referralConfirmed : e.referral_status === `rejected` ? n.referralRejected : n.pending
                                    }), e.referral_requested_at && (0, U.jsx)(`p`, {
                                        className: `text-xs text-muted-foreground`,
                                        children: new Intl.DateTimeFormat(i, {
                                            dateStyle: `short`,
                                            timeStyle: `short`
                                        }).format(new Date(e.referral_requested_at))
                                    }), (0, U.jsxs)(`div`, {
                                        className: `mt-2 flex gap-2`,
                                        children: [(0, U.jsx)(N, {
                                            size: `sm`,
                                            variant: `outline`,
                                            disabled: J.isPending || e.referral_status === `confirmed`,
                                            onClick: () => J.mutate({
                                                account_id: e.account_id,
                                                status: `confirmed`
                                            }),
                                            children: n.confirm
                                        }), (0, U.jsx)(N, {
                                            size: `sm`,
                                            variant: `destructive`,
                                            disabled: J.isPending || e.referral_status === `rejected`,
                                            onClick: () => J.mutate({
                                                account_id: e.account_id,
                                                status: `rejected`
                                            }),
                                            children: n.reject
                                        })]
                                    })]
                                }), (0, U.jsxs)(`td`, {
                                    className: `px-3 ${d===`copying`?`text-success`:d===`overdue`||d===`stale`?`text-warn`:`text-muted-foreground`}`,
                                    children: [d === `copying` ? n.running : n[d], e.close_all && (0, U.jsxs)(`span`, {
                                        "data-testid": `copier-close-all-${e.account_id}`,
                                        className: `mt-1 block max-w-56 whitespace-normal text-xs text-warn`,
                                        children: [(0, U.jsxs)(`span`, {
                                            className: `dash-chip text-warn`,
                                            children: [(0, U.jsx)(ue, {
                                                className: `h-3.5 w-3.5`
                                            }), n.closeAllOn]
                                        }), (0, U.jsxs)(`span`, {
                                            className: `mt-1 block`,
                                            children: [n.closeAllHint, e.close_requested_at ? ` · ${new Intl.DateTimeFormat(i,{dateStyle:`short`,timeStyle:`short`}).format(new Date(e.close_requested_at))}` : ``]
                                        })]
                                    })]
                                }), (0, U.jsx)(`td`, {
                                    className: `px-3 font-mono`,
                                    children: a(t?.equity)
                                }), (0, U.jsxs)(`td`, {
                                    className: `px-3 font-mono`,
                                    children: [s, ` / `, Z ? We.length : `—`]
                                }), (0, U.jsx)(`td`, {
                                    className: `px-3 font-mono`,
                                    children: l == null ? `—` : new Intl.NumberFormat(i, {
                                        maximumFractionDigits: 2
                                    }).format(l)
                                }), (0, U.jsx)(`td`, {
                                    className: `max-w-48 whitespace-normal px-3 text-loss`,
                                    children: r.find(e => e.error)?.error ?? `—`
                                }), (0, U.jsx)(`td`, {
                                    className: `px-3`,
                                    children: u ? `${u.period} · ${a(u.amount)}` : `—`
                                }), (0, U.jsx)(`td`, {
                                    className: `px-3`,
                                    children: (0, U.jsxs)(`div`, {
                                        className: `flex items-center gap-2`,
                                        children: [(0, U.jsx)(N, {
                                            size: `sm`,
                                            variant: `outline`,
                                            disabled: q.isPending,
                                            onClick: () => q.mutate({
                                                account_id: e.account_id,
                                                action: e.paused || e.close_all ? `resume` : `pause`,
                                                global: !1
                                            }),
                                            children: e.paused || e.close_all ? n.resume : n.pause
                                        }), (0, U.jsx)(N, {
                                            size: `sm`,
                                            variant: `destructive`,
                                            onClick: () => {
                                                z(1), L({
                                                    account_id: e.account_id,
                                                    action: `close`,
                                                    global: !1
                                                })
                                            },
                                            children: n.close
                                        }), (0, U.jsx)(N, {
                                            size: `sm`,
                                            variant: `ghost`,
                                            onClick: () => Oe(e.account_id),
                                            children: n.detail
                                        }), (e.paused_reason === `operacion_manual` || e.paused_reason === `cierre_manual` || e.unlinked_at) && (0, U.jsxs)(N, {
                                            size: `sm`,
                                            onClick: () => Ue.mutate({
                                                account_id: e.account_id,
                                                allow: e.allow_manual,
                                                reactivate: !0
                                            }),
                                            children: [(0, U.jsx)(se, {}), n.reactivate]
                                        }), (0, U.jsxs)(`label`, {
                                            className: `grid gap-1 whitespace-normal text-xs`,
                                            children: [(0, U.jsx)(`span`, {
                                                className: `max-w-44`,
                                                children: n.belowMin
                                            }), (0, U.jsxs)(A, {
                                                value: C(e.below_min),
                                                disabled: Ie.isPending,
                                                onValueChange: t => Ie.mutate({
                                                    account_id: e.account_id,
                                                    below_min: t === `skip` ? `skip` : `min`
                                                }),
                                                children: [(0, U.jsx)(O, {
                                                    "data-testid": `copier-below-min-${e.account_id}`,
                                                    className: `h-8 w-40`,
                                                    children: (0, U.jsx)(k, {})
                                                }), (0, U.jsxs)(D, {
                                                    children: [(0, U.jsx)(E, {
                                                        value: `min`,
                                                        children: n.belowMinUse
                                                    }), (0, U.jsx)(E, {
                                                        value: `skip`,
                                                        children: n.belowMinSkip
                                                    })]
                                                })]
                                            })]
                                        }), (0, U.jsxs)(`label`, {
                                            className: `flex max-w-48 items-center gap-2 whitespace-normal text-xs`,
                                            children: [(0, U.jsx)(de, {
                                                checked: e.allow_manual,
                                                onCheckedChange: t => Ue.mutate({
                                                    account_id: e.account_id,
                                                    allow: t,
                                                    reactivate: !1
                                                })
                                            }), n.allowManual]
                                        })]
                                    })
                                })]
                            }, e.account_id)
                        })
                    })]
                })
            }), !j.data?.settings.length && (0, U.jsx)(`p`, {
                className: `py-5 text-muted-foreground`,
                children: n.empty
            })]
        }), (0, U.jsxs)(`section`, {
            className: `dash-card p-6`,
            children: [(0, U.jsx)(`h2`, {
                className: `text-xl font-semibold`,
                children: n.alerts
            }), (0, U.jsxs)(`div`, {
                className: `mt-4 space-y-3 text-sm text-warn`,
                children: [Q != null && Q > 120 && (0, U.jsxs)(`p`, {
                    children: [n.stale, ` · `, t(n.heartbeat, {
                        s: Q
                    })]
                }), j.data?.settings.filter(e => e.referral_requested_at && e.referral_status === `pending`).map(e => (0, U.jsxs)(`p`, {
                    children: [n.requestAlert, ` · MT5 `, j.data?.accounts.find(t => t.id === e.account_id)?.login ?? `—`]
                }, `referral-${e.account_id}`)), Ke.map(e => (0, U.jsx)(`p`, {
                    children: e.text
                }, e.key)), j.data?.invoices.filter(e => e.status === `overdue` || e.status === `blocked`).map(e => (0, U.jsxs)(`p`, {
                    children: [n.expiredInvoice, ` · `, j.data?.accounts.find(t => t.id === e.account_id)?.login, ` · `, e.period]
                }, e.id)), j.data?.invoices.filter(e => e.status === `verification`).map(e => (0, U.jsxs)(`p`, {
                    children: [n.proofPending, ` · `, j.data?.accounts.find(t => t.id === e.account_id)?.login, ` · `, e.period]
                }, `proof-${e.id}`)), j.data?.settings.filter(e => e.paused_reason === `operacion_manual`).map(e => (0, U.jsxs)(`p`, {
                    children: [n.manualPaused, ` · MT5 `, j.data?.accounts.find(t => t.id === e.account_id)?.login ?? `—`]
                }, `manual-${e.account_id}`)), j.data?.settings.filter(e => e.paused_reason === `cierre_manual`).map(e => (0, U.jsxs)(`p`, {
                    children: [e.unlinked_at ? n.manualCloseUnlinked : n.manualClosePaused, ` · MT5 `, j.data?.accounts.find(t => t.id === e.account_id)?.login ?? `—`]
                }, `close-${e.account_id}`)), !j.data?.settings.some(e => e.referral_requested_at && e.referral_status === `pending`) && !Ke.length && !j.data?.invoices.some(e => e.status === `overdue`) && (Q == null || Q <= 120) && (0, U.jsx)(`p`, {
                    className: `text-muted-foreground`,
                    children: n.empty
                })]
            })]
        }), (0, U.jsxs)(`section`, {
            className: `dash-card p-6`,
            children: [(0, U.jsxs)(`div`, {
                className: `flex flex-wrap items-center justify-between gap-4`,
                children: [(0, U.jsx)(`h2`, {
                    className: `text-xl font-semibold`,
                    children: n.invoices
                }), (0, U.jsxs)(N, {
                    variant: `outline`,
                    disabled: K.isPending,
                    onClick: () => K.mutate(`generate`),
                    children: [(0, U.jsx)(ce, {}), n.generate]
                })]
            }), (0, U.jsxs)(`label`, {
                className: `mt-4 block max-w-xs text-sm`,
                children: [n.filterMonth, (0, U.jsx)(P, {
                    type: `month`,
                    value: Se,
                    onChange: e => Ee(e.target.value),
                    className: `mt-2`
                })]
            }), (0, U.jsx)(`div`, {
                className: `mt-5 overflow-x-auto`,
                children: (0, U.jsxs)(`table`, {
                    className: `w-full whitespace-nowrap text-left text-sm`,
                    children: [(0, U.jsx)(`thead`, {
                        className: `dash-label`,
                        children: (0, U.jsx)(`tr`, {
                            children: [n.account, n.month, n.net, n.hwm, n.feeLabel, n.status, ``].map((e, t) => (0, U.jsx)(`th`, {
                                className: `px-3 py-3`,
                                children: e
                            }, t))
                        })
                    }), (0, U.jsx)(`tbody`, {
                        children: Ge.map(e => (0, U.jsxs)(`tr`, {
                            className: `border-t border-border`,
                            children: [(0, U.jsx)(`td`, {
                                className: `px-3 py-4`,
                                children: j.data?.accounts.find(t => t.id === e.account_id)?.login ?? `—`
                            }), (0, U.jsx)(`td`, {
                                className: `px-3`,
                                children: e.period
                            }), (0, U.jsx)(`td`, {
                                className: `min-w-72 max-w-md whitespace-normal px-3 py-4`,
                                children: (0, U.jsx)(Te, {
                                    invoice: e
                                })
                            }), (0, U.jsx)(`td`, {
                                className: `px-3 font-mono`,
                                children: a(e.hwm_before)
                            }), (0, U.jsx)(`td`, {
                                className: `px-3 font-mono`,
                                children: a(e.amount)
                            }), (0, U.jsxs)(`td`, {
                                className: `max-w-64 whitespace-normal px-3 py-3`,
                                children: [e.status === `paid` ? n.paid : e.status === `zero` ? n.zero : e.status === `overdue` ? n.overdue : e.status === `verification` ? n.verification : e.status === `blocked` ? n.blocked : n.pending, e.tx_hash && (0, U.jsxs)(`span`, {
                                    className: `mt-1 block break-all font-mono text-xs text-muted-foreground`,
                                    children: [e.network, ` · `, e.tx_hash]
                                }), e.status === `verification` && e.tx_hash && (0, U.jsxs)(`span`, {
                                    className: `mt-1 block text-xs ${e.verify_mode===`manual`?`text-warn`:`text-primary`}`,
                                    children: [e.verify_mode === `manual` ? n.manualReview : n.payAuto, e.verify_note && e.verify_note in n.txReasons ? ` · ${n.txReasons[e.verify_note]}` : ``]
                                })]
                            }), (0, U.jsx)(`td`, {
                                className: `px-3`,
                                children: (0, U.jsxs)(`div`, {
                                    className: `flex min-w-56 flex-wrap gap-2`,
                                    children: [e.proof_path && (0, U.jsxs)(N, {
                                        size: `sm`,
                                        variant: `ghost`,
                                        disabled: Be.isPending,
                                        onClick: () => Be.mutate(e.id),
                                        children: [(0, U.jsx)(ae, {}), n.viewProof]
                                    }), [`pending`, `overdue`, `blocked`].includes(e.status) && (0, U.jsxs)(N, {
                                        size: `sm`,
                                        variant: `outline`,
                                        disabled: K.isPending,
                                        onClick: () => K.mutate(e.id),
                                        children: [(0, U.jsx)(te, {}), n.settle]
                                    }), e.status === `paid` && (0, U.jsx)(N, {
                                        size: `sm`,
                                        variant: `ghost`,
                                        onClick: () => void Ne(e, n, i, j.data?.accounts.find(t => t.id === e.account_id)?.login ?? ``),
                                        children: n.downloadReceipt
                                    }), e.status === `verification` && e.tx_hash && (0, U.jsx)(N, {
                                        size: `sm`,
                                        variant: `outline`,
                                        disabled: Ve.isPending,
                                        onClick: () => Ve.mutate(e.id),
                                        children: n.payRecheck
                                    }), e.status === `verification` && (0, U.jsxs)(U.Fragment, {
                                        children: [(0, U.jsxs)(N, {
                                            size: `sm`,
                                            onClick: () => {
                                                W(``), V({
                                                    id: e.id,
                                                    approve: !0
                                                })
                                            },
                                            children: [(0, U.jsx)(te, {}), n.confirmPayment]
                                        }), (0, U.jsx)(N, {
                                            size: `sm`,
                                            variant: `destructive`,
                                            onClick: () => {
                                                W(``), V({
                                                    id: e.id,
                                                    approve: !1
                                                })
                                            },
                                            children: n.rejectPayment
                                        })]
                                    })]
                                })
                            })]
                        }, e.id))
                    })]
                })
            }), !Ge.length && (0, U.jsx)(`p`, {
                className: `py-5 text-muted-foreground`,
                children: n.empty
            })]
        }), (0, U.jsxs)(`section`, {
            className: `dash-card p-6`,
            children: [(0, U.jsx)(`h2`, {
                className: `text-xl font-semibold`,
                children: n.settings
            }), (0, U.jsxs)(`form`, {
                onSubmit: e => {
                    e.preventDefault(), K.mutate(`save`)
                },
                className: `mt-5 grid gap-5 sm:grid-cols-2`,
                children: [(0, U.jsxs)(`label`, {
                    className: `grid gap-2 text-sm`,
                    children: [n.partner, (0, U.jsx)(P, {
                        type: `url`,
                        value: X.partner_link,
                        onChange: e => $(`partner_link`, e.target.value)
                    })]
                }), [{
                    key: `partner_signup_link`,
                    label: n.partnerSignup
                }, {
                    key: `partner_code`,
                    label: n.partnerCode
                }, {
                    key: `support_chat_link`,
                    label: n.supportChat
                }].map(e => (0, U.jsxs)(`label`, {
                    className: `grid gap-2 text-sm`,
                    children: [e.label, (0, U.jsx)(P, {
                        type: e.key === `partner_code` ? `text` : `url`,
                        value: X[e.key],
                        onChange: t => $(e.key, t.target.value)
                    })]
                }, e.key)), (0, U.jsxs)(`label`, {
                    className: `grid gap-2 text-sm`,
                    children: [n.deposit, (0, U.jsx)(P, {
                        type: `number`,
                        min: 0,
                        value: X.min_deposit,
                        onChange: e => $(`min_deposit`, Number(e.target.value))
                    })]
                }), (0, U.jsxs)(`fieldset`, {
                    className: `grid gap-3 rounded-xl border border-border p-4 sm:col-span-2 sm:grid-cols-2`,
                    children: [(0, U.jsx)(`legend`, {
                        className: `px-2 text-sm font-semibold`,
                        children: n.split
                    }), (0, U.jsxs)(`label`, {
                        className: `grid gap-2 text-sm`,
                        children: [n.splitClient, (0, U.jsx)(P, {
                            type: `number`,
                            min: 0,
                            max: 100,
                            step: `0.5`,
                            disabled: !Y,
                            value: 100 - X.fee_pct,
                            onChange: e => $(`fee_pct`, Math.min(100, Math.max(0, 100 - Number(e.target.value))))
                        })]
                    }), (0, U.jsxs)(`label`, {
                        className: `grid gap-2 text-sm`,
                        children: [n.splitPlatform, (0, U.jsx)(P, {
                            type: `number`,
                            min: 0,
                            max: 100,
                            step: `0.5`,
                            disabled: !Y,
                            value: X.fee_pct,
                            onChange: e => $(`fee_pct`, Math.min(100, Math.max(0, Number(e.target.value))))
                        })]
                    }), (0, U.jsx)(`p`, {
                        className: `text-xs text-muted-foreground sm:col-span-2`,
                        children: Y ? n.splitHelp : n.splitAdminOnly
                    })]
                }), (0, U.jsxs)(`label`, {
                    className: `grid gap-2 text-sm`,
                    children: [n.supportPhone, (0, U.jsx)(P, {
                        value: X.support_whatsapp,
                        onChange: e => $(`support_whatsapp`, e.target.value)
                    })]
                }), (0, U.jsxs)(`label`, {
                    className: `grid gap-2 text-sm sm:col-span-2`,
                    children: [n.videoSetting, (0, U.jsx)(P, {
                        type: `url`,
                        value: X.onboarding_video_url,
                        onChange: e => $(`onboarding_video_url`, e.target.value),
                        placeholder: `https://…`
                    })]
                }), (0, U.jsxs)(`label`, {
                    className: `flex items-center gap-3 text-sm`,
                    children: [(0, U.jsx)(de, {
                        checked: X.modo_academia,
                        onCheckedChange: e => $(`modo_academia`, e)
                    }), n.academy]
                }), (0, U.jsxs)(N, {
                    type: `submit`,
                    disabled: !M || K.isPending,
                    children: [(0, U.jsx)(le, {}), n.save]
                })]
            })]
        }), Y && (0, U.jsx)(Fe, {
            methods: j.data?.methods ?? []
        }), (0, U.jsx)(`div`, {
            className: `border-y border-border py-5`,
            children: (0, U.jsx)(Ae, {
                feePct: X.fee_pct
            })
        }), (0, U.jsx)(`p`, {
            className: `text-xs text-muted-foreground`,
            children: n.reminderUnavailable
        }), (0, U.jsx)(`footer`, {
            className: `text-xs leading-relaxed text-muted-foreground`,
            children: n.risk
        }), Y && (0, U.jsx)(Re, {}), (0, U.jsx)(he, {
            open: !!I,
            onOpenChange: e => {
                e || L(null)
            },
            children: (0, U.jsxs)(fe, {
                children: [(0, U.jsx)(pe, {
                    children: I?.action === `pause` ? n.pauseAll : I?.global ? n.closeAll : n.closeTitle
                }), (0, U.jsx)(me, {
                    children: R === 2 ? n.double : n.closeText
                }), R === 2 && (0, U.jsx)(P, {
                    "aria-label": n.double,
                    value: je,
                    onChange: e => Me(e.target.value)
                }), (0, U.jsxs)(`div`, {
                    className: `flex justify-end gap-3`,
                    children: [(0, U.jsx)(N, {
                        variant: `outline`,
                        onClick: () => L(null),
                        children: n.cancel
                    }), (0, U.jsx)(N, {
                        variant: I?.action === `close` ? `destructive` : `default`,
                        disabled: q.isPending || R === 2 && je !== `CERRAR`,
                        onClick: () => {
                            if (I) {
                                if (I.action === `close` && I.global && R === 1) {
                                    z(2);
                                    return
                                }
                                q.mutate(I)
                            }
                        },
                        children: n.confirm
                    })]
                })]
            })
        }), (0, U.jsx)(he, {
            open: !!B,
            onOpenChange: e => {
                e || V(null)
            },
            children: (0, U.jsxs)(fe, {
                children: [(0, U.jsx)(pe, {
                    children: B?.approve ? n.confirmPayment : n.rejectPayment
                }), (0, U.jsx)(me, {
                    children: B?.approve ? n.proofPending : n.reviewNote
                }), !B?.approve && (0, U.jsx)(P, {
                    "aria-label": n.reviewNote,
                    value: Pe,
                    onChange: e => W(e.target.value)
                }), (0, U.jsxs)(`div`, {
                    className: `flex justify-end gap-3`,
                    children: [(0, U.jsx)(N, {
                        variant: `outline`,
                        onClick: () => V(null),
                        children: n.cancel
                    }), (0, U.jsx)(N, {
                        variant: B?.approve ? `default` : `destructive`,
                        disabled: ze.isPending || !B?.approve && Pe.trim().length < 2,
                        onClick: () => B && ze.mutate({
                            ...B,
                            note: Pe
                        }),
                        children: n.confirm
                    })]
                })]
            })
        }), (0, U.jsx)(he, {
            open: !!De,
            onOpenChange: e => {
                e || Oe(null)
            },
            children: (0, U.jsxs)(fe, {
                className: `max-h-[85vh] overflow-y-auto`,
                children: [(0, U.jsxs)(pe, {
                    children: [n.detail, ` · `, j.data?.accounts.find(e => e.id === De)?.login]
                }), (0, U.jsx)(`h3`, {
                    className: `font-semibold`,
                    children: n.positions
                }), j.data?.positions.filter(e => e.account_id === De).map(e => (0, U.jsxs)(`div`, {
                    className: `flex justify-between gap-3 border-b border-border py-2 text-sm`,
                    children: [(0, U.jsxs)(`span`, {
                        children: [e.symbol, ` · `, e.volume]
                    }), (0, U.jsx)(`span`, {
                        className: e.profit >= 0 ? `text-profit` : `text-loss`,
                        children: a(e.profit)
                    })]
                }, e.ticket)), (0, U.jsx)(`h3`, {
                    className: `font-semibold`,
                    children: n.error
                }), j.data?.logs.filter(e => e.account_id === De).slice(0, 20).map(e => (0, U.jsxs)(`p`, {
                    className: `break-words text-xs text-muted-foreground`,
                    children: [new Intl.DateTimeFormat(i, {
                        dateStyle: `short`,
                        timeStyle: `short`
                    }).format(new Date(e.at)), ` · `, e.symbol, ` · `, e.action, ` · `, e.error ?? `—`]
                }, e.id))]
            })
        })]
    })
}
var Y = {
        title: `Mover una cuenta MT5 a otro usuario`,
        sub: `Para cuentas que quedaron ligadas a la persona equivocada. Se mueven sus operaciones, sus topes, su fila de copiador, sus facturas y su solicitud de alojamiento.`,
        account: `Cuenta`,
        pick: `Elige la cuenta`,
        copier: `copia`,
        noOwner: `Sin nombre`,
        email: `Correo de la persona que la recibe`,
        name: `Nombre completo`,
        nameHelp: `Solo se usa si esa persona aún no tiene usuario: se le crea uno con este nombre.`,
        move: `Mover cuenta`,
        confirmTitle: `¿Mover esta cuenta?`,
        confirmText: `La cuenta {login} · {server} dejará de estar a nombre de {from} y pasará a {email}. El código del asesor de quien la tenía dejará de servir en esa cuenta.`,
        cancel: `Cancelar`,
        confirm: `Sí, mover`,
        done: `Cuenta movida.`,
        doneCreated: `Cuenta movida. Se creó el usuario: entra con Google o con «Olvidé mi contraseña».`,
        errors: {
            missing: `Esa cuenta ya no existe.`,
            master: `La cuenta maestra del copy no se puede mover.`,
            same: `Esa persona ya es la dueña de la cuenta.`,
            duplicate: `Esa persona ya tiene registrada esta misma cuenta.`,
            too_many: `Esa persona ya tiene 10 cuentas, el máximo.`,
            no_user: `No encontramos a esa persona.`,
            need_name: `Ese correo no tiene usuario todavía: escribe el nombre completo para crearlo.`,
            create_failed: `No se pudo crear el usuario con ese correo.`,
            failed: `No se pudo mover la cuenta. No cambió nada.`
        }
    },
    X = {
        title: `Move an MT5 account to another user`,
        sub: `For accounts linked to the wrong person. Its trades, limits, copier row, invoices and hosting request move with it.`,
        account: `Account`,
        pick: `Choose the account`,
        copier: `copying`,
        noOwner: `No name`,
        email: `E-mail of the person receiving it`,
        name: `Full name`,
        nameHelp: `Only used when that person has no user yet: one is created with this name.`,
        move: `Move account`,
        confirmTitle: `Move this account?`,
        confirmText: `Account {login} · {server} will stop belonging to {from} and will go to {email}. The advisor code of the previous owner will stop working on that account.`,
        cancel: `Cancel`,
        confirm: `Yes, move it`,
        done: `Account moved.`,
        doneCreated: `Account moved. The user was created: they sign in with Google or with “Forgot my password”.`,
        errors: {
            missing: `That account no longer exists.`,
            master: `The copy master account cannot be moved.`,
            same: `That person already owns the account.`,
            duplicate: `That person already has this same account.`,
            too_many: `That person already has 10 accounts, the maximum.`,
            no_user: `We could not find that person.`,
            need_name: `That e-mail has no user yet: type the full name to create it.`,
            create_failed: `The user could not be created with that e-mail.`,
            failed: `The account could not be moved. Nothing changed.`
        }
    },
    Z = {
        title: `Mover uma conta MT5 para outro usuário`,
        sub: `Para contas que ficaram ligadas à pessoa errada. As operações, os limites, a linha de copiador, as faturas e o pedido de hospedagem vão junto.`,
        account: `Conta`,
        pick: `Escolha a conta`,
        copier: `copia`,
        noOwner: `Sem nome`,
        email: `E-mail de quem recebe a conta`,
        name: `Nome completo`,
        nameHelp: `Só é usado se essa pessoa ainda não tem usuário: criamos um com este nome.`,
        move: `Mover conta`,
        confirmTitle: `Mover esta conta?`,
        confirmText: `A conta {login} · {server} deixará de estar em nome de {from} e passará para {email}. O código do assessor de quem a tinha deixará de funcionar nessa conta.`,
        cancel: `Cancelar`,
        confirm: `Sim, mover`,
        done: `Conta movida.`,
        doneCreated: `Conta movida. O usuário foi criado: ele entra com Google ou com «Esqueci minha senha».`,
        errors: {
            missing: `Essa conta não existe mais.`,
            master: `A conta mestre do copy não pode ser movida.`,
            same: `Essa pessoa já é a dona da conta.`,
            duplicate: `Essa pessoa já tem esta mesma conta.`,
            too_many: `Essa pessoa já tem 10 contas, o máximo.`,
            no_user: `Não encontramos essa pessoa.`,
            need_name: `Esse e-mail ainda não tem usuário: escreva o nome completo para criá-lo.`,
            create_failed: `Não foi possível criar o usuário com esse e-mail.`,
            failed: `Não foi possível mover a conta. Nada mudou.`
        }
    },
    We = e => e === `en` ? X : e === `pt-BR` ? Z : Y,
    Q = o({
        method: `GET`
    }).middleware([c]).handler(a(`c430f4e5e6371f5d3279ac2cf05f41d2a9db8ead18a0718a3fee1de5d14684f6`)),
    $ = o({
        method: `POST`
    }).middleware([c]).handler(a(`c605288c6a1485b3d5761e0ccc87c270719225426c7954d1e15a0f0dcc31ec34`)),
    Ge = [`account-move-list`];

function Ke() {
    let {
        locale: e,
        fill: t
    } = g(), n = We(e), i = d(), a = s(Q), o = s($), c = l({
        queryKey: Ge,
        queryFn: () => a(),
        refetchInterval: 3e4
    }), [f, p] = (0, H.useState)(``), [m, h] = (0, H.useState)(``), [_, v] = (0, H.useState)(``), [y, b] = (0, H.useState)(!1), x = u({
        mutationFn: () => o({
            data: {
                account_id: f,
                email: m,
                full_name: _
            }
        }),
        onSuccess: e => {
            if (b(!1), !e.ok) {
                r.error(n.errors[e.error]), e.created && i.invalidateQueries({
                    queryKey: Ge
                });
                return
            }
            r.success(e.created ? n.doneCreated : n.done), p(``), h(``), v(``);
            for (let e of [Ge, [`copy-admin`],
                    [`copy-start-admin`],
                    [`copy-panel`],
                    [`copy-access`]
                ]) i.invalidateQueries({
                queryKey: e
            })
        },
        onError: () => {
            b(!1), r.error(n.errors.failed)
        }
    });
    if (c.error) return null;
    let S = c.data?.find(e => e.id === f);
    return (0, U.jsxs)(`section`, {
        className: `dash-card space-y-4 p-6`,
        children: [(0, U.jsxs)(`div`, {
            className: `flex items-start gap-3`,
            children: [(0, U.jsx)(V, {
                className: `mt-1 h-5 w-5 shrink-0 text-primary`
            }), (0, U.jsxs)(`div`, {
                children: [(0, U.jsx)(`h2`, {
                    className: `text-xl font-semibold`,
                    children: n.title
                }), (0, U.jsx)(`p`, {
                    className: `mt-1 text-sm text-muted-foreground`,
                    children: n.sub
                })]
            })]
        }), (0, U.jsxs)(`form`, {
            className: `grid gap-4 sm:grid-cols-2`,
            onSubmit: e => {
                e.preventDefault(), S && b(!0)
            },
            children: [(0, U.jsxs)(`label`, {
                className: `grid min-w-0 gap-2 text-sm sm:col-span-2`,
                children: [n.account, (0, U.jsxs)(A, {
                    value: f,
                    onValueChange: p,
                    children: [(0, U.jsx)(O, {
                        "aria-label": n.account,
                        children: (0, U.jsx)(k, {
                            placeholder: n.pick
                        })
                    }), (0, U.jsx)(D, {
                        children: c.data?.map(e => (0, U.jsxs)(E, {
                            value: e.id,
                            children: [e.login, ` · `, e.server, ` — `, e.owner || n.noOwner, e.email ? ` (${e.email})` : ``, e.copier ? ` · ${n.copier}` : ``]
                        }, e.id))
                    })]
                })]
            }), (0, U.jsxs)(`label`, {
                className: `grid gap-2 text-sm`,
                children: [n.email, (0, U.jsx)(P, {
                    type: `email`,
                    required: !0,
                    value: m,
                    onChange: e => h(e.target.value),
                    autoComplete: `off`
                })]
            }), (0, U.jsxs)(`label`, {
                className: `grid gap-2 text-sm`,
                children: [n.name, (0, U.jsx)(P, {
                    value: _,
                    maxLength: 80,
                    onChange: e => v(e.target.value),
                    autoComplete: `off`
                }), (0, U.jsx)(`span`, {
                    className: `text-xs text-muted-foreground`,
                    children: n.nameHelp
                })]
            }), (0, U.jsx)(`div`, {
                className: `sm:col-span-2`,
                children: (0, U.jsxs)(N, {
                    type: `submit`,
                    disabled: !S || !m.trim() || x.isPending,
                    children: [(0, U.jsx)(V, {}), n.move]
                })
            })]
        }), (0, U.jsx)(he, {
            open: y,
            onOpenChange: b,
            children: (0, U.jsxs)(fe, {
                children: [(0, U.jsx)(pe, {
                    children: n.confirmTitle
                }), (0, U.jsx)(me, {
                    children: S ? t(n.confirmText, {
                        login: S.login,
                        server: S.server,
                        from: S.owner || S.email || n.noOwner,
                        email: m.trim()
                    }) : ``
                }), (0, U.jsxs)(`div`, {
                    className: `flex justify-end gap-3`,
                    children: [(0, U.jsx)(N, {
                        variant: `outline`,
                        onClick: () => b(!1),
                        children: n.cancel
                    }), (0, U.jsx)(N, {
                        disabled: x.isPending,
                        onClick: () => x.mutate(),
                        children: n.confirm
                    })]
                })]
            })
        })]
    })
}
export {
    Fe as a, G as i, Ue as n, q as r, Ke as t
};