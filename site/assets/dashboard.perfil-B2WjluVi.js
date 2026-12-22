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
    d as l,
    m as u,
    n as d
} from "./locale-C6Q0WA3I.js";
import {
    a as f,
    i as p
} from "./i18n-2qSmU8WZ.js";
import {
    t as m
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as h
} from "./AppCard-TNUGV7Wh.js";
import {
    i as g,
    n as _,
    o as v,
    s as y,
    t as b
} from "./select-DBx0do0-.js";
import {
    t as x
} from "./graduation-cap-NhBMlRp3.js";
import {
    t as S
} from "./mic-DSCdmTtT.js";
import {
    t as C
} from "./send-ISLLsZFH.js";
import {
    t as w
} from "./utils-B6KiDbIe.js";
import {
    t as T
} from "./button-D_zBAAAP.js";
import {
    t as E
} from "./input-Dd2LDwMy.js";
import {
    t as D
} from "./switch-8LafqpRW.js";
import {
    n as O
} from "./use-academy-DGQGQ2iS.js";
import {
    t as k
} from "./use-profile-DHP0gbI3.js";
import {
    t as A
} from "./label-CV-cQwek.js";
import {
    n as j
} from "./StatCard-D2tzAnDU.js";
import {
    t as M
} from "./textarea-CgVLPPN2.js";
import {
    n as N
} from "./bruno-prefs-DorkLYAy.js";
import {
    n as P,
    r as F
} from "./bruno-talk.functions-DtBTPy0R.js";
import {
    t as I
} from "./bruno-BHTEPgcR.js";
import {
    n as L
} from "./MasterEarnings-CUIphluG.js";
var R = m(`user`, [
        [`path`, {
            d: `M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2`,
            key: `975kel`
        }],
        [`circle`, {
            cx: `12`,
            cy: `7`,
            r: `4`,
            key: `17ys0d`
        }]
    ]),
    z = e(t()),
    B = n();

function V({
    userId: e
}) {
    let {
        locale: t,
        fill: n
    } = p(), i = I(t).talk, {
        prefs: l,
        save: u
    } = N(e), d = a(P), f = a(F), m = c(), h = o({
        queryKey: [`bruno-talks`, e],
        queryFn: () => d(),
        staleTime: 3e4
    }), g = s({
        mutationFn: () => f(),
        onSuccess: () => {
            r.success(i.cleared), m.invalidateQueries({
                queryKey: [`bruno-talks`, e]
            })
        },
        onError: () => r.error(i.clearFail)
    });
    return (0, B.jsxs)(`div`, {
        className: `rounded-2xl border bg-card p-6 shadow-card`,
        "data-testid": `bruno-profile`,
        children: [(0, B.jsxs)(`p`, {
            className: `flex items-center gap-2 font-semibold`,
            children: [(0, B.jsx)(S, {
                className: `h-4 w-4 text-primary`
            }), i.profileTitle]
        }), (0, B.jsxs)(`div`, {
            className: `mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3`,
            children: [(0, B.jsxs)(`label`, {
                htmlFor: `bruno-mic-switch`,
                className: `min-w-0 text-sm`,
                children: [i.micLabel, (0, B.jsx)(`span`, {
                    className: `mt-1 block text-xs text-muted-foreground`,
                    children: i.micHelp
                })]
            }), (0, B.jsx)(D, {
                id: `bruno-mic-switch`,
                checked: !!l?.mic,
                onCheckedChange: e => u({
                    mic: e
                })
            })]
        }), (0, B.jsx)(`p`, {
            className: `mt-4 text-xs text-muted-foreground`,
            children: i.keep
        }), h.data && (0, B.jsxs)(`p`, {
            className: `mt-2 text-xs text-muted-foreground`,
            children: [n(i.today, {
                used: h.data.used,
                limit: h.data.limit
            }), ` · `, n(i.kept, {
                n: h.data.kept
            })]
        }), (0, B.jsx)(T, {
            type: `button`,
            variant: `outline`,
            size: `sm`,
            className: `mt-3`,
            disabled: g.isPending || !h.data?.kept,
            onClick: () => g.mutate(),
            children: i.clear
        })]
    })
}
var H = [u.sde039d3d04ee, u.sbb3bd9987798, u.s5dd25f42ad60],
    U = [`scalping`, u.s558647b675c4, `swing`, u.se4a7f804d44d];

function W() {
    let {
        _tx: e,
        _intl: t,
        number: n,
        locale: a,
        setLocale: o,
        t: p
    } = f(), {
        data: m
    } = k(), x = c(), [S, w] = (0, z.useState)({
        full_name: ``,
        phone: ``,
        country: ``,
        city: ``,
        experience: ``,
        trading_style: ``,
        telegram_chat_id: ``,
        bio: ``
    });
    (0, z.useEffect)(() => {
        let e = m?.profile;
        e && w({
            full_name: e.full_name ?? ``,
            phone: e.phone ?? ``,
            country: e.country ?? ``,
            city: e.city ?? ``,
            experience: e.experience ?? ``,
            trading_style: e.trading_style ?? ``,
            telegram_chat_id: e.telegram_chat_id ?? ``,
            bio: e.bio ?? ``
        })
    }, [m]);
    let D = s({
            mutationFn: async () => {
                if (!m?.user) throw Error(p.auth.panelError);
                let e = e => e.trim() || null,
                    t = {
                        full_name: e(S.full_name),
                        phone: e(S.phone),
                        country: e(S.country),
                        city: e(S.city),
                        experience: e(S.experience),
                        trading_style: e(S.trading_style),
                        telegram_chat_id: e(S.telegram_chat_id),
                        bio: e(S.bio)
                    },
                    {
                        error: n
                    } = await i.from(`profiles`).update(t).eq(`id`, m.user.id);
                if (n) throw n
            },
            onSuccess: () => {
                r.success(e(u.sc36028424c73)), x.invalidateQueries({
                    queryKey: [`me`]
                })
            },
            onError: t => r.error(e(t.message))
        }),
        O = (S.full_name || m?.user.email || `?`).slice(0, 2).toUpperCase(),
        N = e => t => w({
            ...S,
            [e]: t.target.value
        });
    return (0, B.jsxs)(B.Fragment, {
        children: [(0, B.jsx)(j, {
            title: e(u.s0391b0a70fe3),
            subtitle: e(u.s0fb278c9fa18)
        }), (0, B.jsxs)(`form`, {
            onSubmit: e => {
                e.preventDefault(), D.mutate()
            },
            className: `grid gap-6 lg:grid-cols-3`,
            children: [(0, B.jsxs)(`div`, {
                className: `space-y-6`,
                children: [(0, B.jsxs)(`div`, {
                    className: `relative overflow-hidden rounded-2xl border bg-card p-6 text-center shadow-card`,
                    children: [(0, B.jsx)(`div`, {
                        className: `absolute inset-x-0 top-0 h-20 bg-brand opacity-80`
                    }), (0, B.jsx)(`div`, {
                        className: `relative mx-auto mt-6 flex h-20 w-20 items-center justify-center rounded-full border-4 border-card bg-secondary text-2xl font-bold`,
                        children: e(O)
                    }), (0, B.jsx)(`p`, {
                        className: `mt-3 truncate font-semibold`,
                        children: S.full_name || e(u.s4b9a18b3e746)
                    }), (0, B.jsx)(`p`, {
                        className: `truncate text-sm text-muted-foreground`,
                        children: m?.user.email
                    }), (0, B.jsx)(`p`, {
                        className: `mt-2 inline-block rounded-full bg-primary/15 px-3 py-1 text-xs text-primary`,
                        children: e(m?.isAdmin ? u.sd5aa170e8759 : u.sc5c7d5ee3d61)
                    })]
                }), (0, B.jsxs)(`div`, {
                    className: `rounded-2xl border bg-card p-6 shadow-card`,
                    children: [(0, B.jsxs)(`p`, {
                        className: `flex items-center gap-2 font-semibold`,
                        children: [(0, B.jsx)(C, {
                            className: `h-4 w-4 text-chart-3`
                        }), `Telegram`]
                    }), (0, B.jsx)(`p`, {
                        className: `mt-1 text-xs text-muted-foreground`,
                        children: e(u.s4a9b10d07be4)
                    }), (0, B.jsx)(E, {
                        className: `mt-3 font-mono`,
                        placeholder: e(u.sc473af815335),
                        value: S.telegram_chat_id,
                        onChange: N(`telegram_chat_id`)
                    })]
                }), (0, B.jsx)(K, {}), m?.user.id && (0, B.jsx)(V, {
                    userId: m.user.id
                })]
            }), (0, B.jsxs)(`div`, {
                className: `space-y-6 rounded-2xl border bg-card p-6 shadow-card lg:col-span-2`,
                children: [(0, B.jsxs)(`p`, {
                    className: `flex items-center gap-2 font-semibold`,
                    children: [(0, B.jsx)(R, {
                        className: `h-4 w-4 text-primary`
                    }), e(u.s2569b3648c22)]
                }), (0, B.jsxs)(`div`, {
                    className: `grid gap-4 sm:grid-cols-2`,
                    children: [(0, B.jsxs)(`div`, {
                        className: `space-y-2 sm:col-span-2`,
                        children: [(0, B.jsx)(A, {
                            children: e(u.scccece822900)
                        }), (0, B.jsx)(E, {
                            value: S.full_name,
                            onChange: N(`full_name`),
                            required: !0
                        })]
                    }), (0, B.jsxs)(`div`, {
                        className: `space-y-2`,
                        children: [(0, B.jsx)(A, {
                            children: e(u.sa4781bd250b3)
                        }), (0, B.jsx)(E, {
                            value: S.phone,
                            onChange: N(`phone`)
                        })]
                    }), (0, B.jsxs)(`div`, {
                        className: `space-y-2`,
                        children: [(0, B.jsx)(A, {
                            children: e(u.s98f00c3e0a0a)
                        }), (0, B.jsx)(E, {
                            value: m?.user.email ?? ``,
                            disabled: !0
                        })]
                    }), (0, B.jsxs)(`div`, {
                        className: `space-y-2`,
                        children: [(0, B.jsx)(A, {
                            children: e(u.s0c664fca6df0)
                        }), (0, B.jsx)(E, {
                            value: S.country,
                            onChange: N(`country`)
                        })]
                    }), (0, B.jsxs)(`div`, {
                        className: `space-y-2`,
                        children: [(0, B.jsx)(A, {
                            children: e(u.sc6fbe2dcbcfa)
                        }), (0, B.jsx)(E, {
                            value: S.city,
                            onChange: N(`city`)
                        })]
                    })]
                }), (0, B.jsxs)(`div`, {
                    children: [(0, B.jsx)(A, {
                        htmlFor: `profile-language`,
                        children: p.profileLocale.label
                    }), (0, B.jsxs)(b, {
                        value: a,
                        onValueChange: e => {
                            let t = l(e);
                            t && o(t)
                        },
                        children: [(0, B.jsx)(v, {
                            id: `profile-language`,
                            className: `mt-2 max-w-xs`,
                            "aria-label": p.profileLocale.label,
                            children: (0, B.jsx)(y, {})
                        }), (0, B.jsx)(_, {
                            children: d.map(e => (0, B.jsx)(g, {
                                value: e,
                                children: p.language.names[e]
                            }, e))
                        })]
                    })]
                }), (0, B.jsxs)(`div`, {
                    children: [(0, B.jsx)(A, {
                        children: e(u.s7a73b1389527)
                    }), (0, B.jsx)(G, {
                        items: H,
                        value: S.experience,
                        onChange: e => w({
                            ...S,
                            experience: e
                        })
                    })]
                }), (0, B.jsxs)(`div`, {
                    children: [(0, B.jsx)(A, {
                        children: e(u.s1eca024af727)
                    }), (0, B.jsx)(G, {
                        items: U,
                        value: S.trading_style,
                        onChange: e => w({
                            ...S,
                            trading_style: e
                        })
                    })]
                }), (0, B.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, B.jsx)(A, {
                        children: e(u.s9c744cf38543)
                    }), (0, B.jsx)(M, {
                        rows: 3,
                        value: S.bio,
                        onChange: N(`bio`)
                    })]
                }), (0, B.jsx)(T, {
                    type: `submit`,
                    className: `w-full bg-brand sm:w-auto`,
                    disabled: D.isPending,
                    children: e(u.s831d46b9be9c)
                })]
            })]
        }), (0, B.jsx)(h, {
            liveOnly: !0,
            className: `mt-6`
        }), (0, B.jsx)(L, {})]
    })
}

function G({
    items: e,
    value: t,
    onChange: n
}) {
    let {
        _tx: r,
        _intl: i,
        number: a,
        locale: o
    } = f();
    return (0, B.jsx)(`div`, {
        className: `mt-2 flex flex-wrap gap-2`,
        children: r(e.map(e => (0, B.jsx)(`button`, {
            type: `button`,
            onClick: () => n(e),
            className: w(`rounded-full border px-4 py-1.5 text-sm capitalize transition`, t === e ? `border-primary bg-primary/15 text-primary` : `hover:border-primary/40`),
            children: r(e)
        }, e)))
    })
}

function K() {
    let {
        _tx: e,
        _intl: t,
        number: n,
        locale: a
    } = f(), {
        data: o
    } = O(), l = c(), [d, p] = (0, z.useState)(``), m = s({
        mutationFn: async () => {
            let {
                error: e
            } = await i.rpc(`join_academy`, {
                _code: d.trim().toLowerCase()
            });
            if (e) throw Error(u.sae942ad568e5)
        },
        onSuccess: () => {
            p(``), r.success(e(u.s5b74681c2691)), l.invalidateQueries({
                queryKey: [`academy`]
            }), l.invalidateQueries({
                queryKey: [`me`]
            })
        },
        onError: t => r.error(e(t.message))
    });
    return (0, B.jsxs)(`div`, {
        className: `rounded-2xl border bg-card p-6 shadow-card`,
        children: [(0, B.jsxs)(`p`, {
            className: `flex items-center gap-2 font-semibold`,
            children: [(0, B.jsx)(x, {
                className: `h-4 w-4 text-primary`
            }), e(u.s4a85ea13e697)]
        }), e(o?.belongs ? (0, B.jsxs)(`p`, {
            className: `mt-1 text-sm text-muted-foreground`,
            children: [e(o.isOwner ? u.s42cfcbef38bb : u.sf346dc25d096), (0, B.jsx)(`span`, {
                className: `font-medium text-foreground`,
                children: o.belongs.name
            }), `.`]
        }) : (0, B.jsxs)(B.Fragment, {
            children: [(0, B.jsx)(`p`, {
                className: `mt-1 text-xs text-muted-foreground`,
                children: e(u.scaa839fc9f4f)
            }), (0, B.jsxs)(`div`, {
                className: `mt-3 flex gap-2`,
                children: [(0, B.jsx)(E, {
                    className: `font-mono`,
                    placeholder: e(u.sd6aacd341721),
                    value: d,
                    onChange: e => p(e.target.value)
                }), (0, B.jsx)(T, {
                    variant: `outline`,
                    onClick: () => m.mutate(),
                    disabled: m.isPending || !d.trim(),
                    children: e(u.sb2a200baafc3)
                })]
            })]
        }))]
    })
}
export {
    W as component
};