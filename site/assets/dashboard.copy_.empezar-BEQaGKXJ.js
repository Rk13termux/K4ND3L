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
} from "./link-7VJ9-hJf.js";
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
    n as ee
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    i as te
} from "./i18n-2qSmU8WZ.js";
import {
    t as ne
} from "./start-Bi3ojV1t.js";
import {
    t as c
} from "./arrow-left-C5iNi338.js";
import {
    t as l
} from "./arrow-right-B_83Z31W.js";
import {
    t as u
} from "./arrow-up-right-Cew82Fai.js";
import {
    t as d
} from "./check-DUzLft2-.js";
import {
    a as f,
    r as p,
    t as re
} from "./copy-start.functions-CoPcGJTT.js";
import {
    t as m
} from "./copy-lYOH-T7J.js";
import {
    t as h
} from "./LanguageSwitcher-1muvww4T.js";
import {
    t as ie
} from "./message-circle-BQi9DCnG.js";
import {
    n as ae,
    r as oe,
    t as se
} from "./CopyInstallation-CYW-sz1D.js";
import {
    t as ce
} from "./shield-check-D4pQgpzf.js";
import {
    t as g
} from "./x-Ca27jb9A.js";
import {
    t as _
} from "./button-D_zBAAAP.js";
import {
    t as v
} from "./input-Dd2LDwMy.js";
import {
    t as le
} from "./use-profile-DHP0gbI3.js";
import {
    t as y
} from "./Logo-DgDO-61x.js";
import {
    a as b,
    i as x,
    o as ue,
    r as de,
    s as fe,
    t as pe
} from "./copy-start-DUBzZVFC.js";
import {
    t as me
} from "./ea.functions-B4Ubh8Ew.js";
import {
    t as he
} from "./copy-invite-BJExMTtY.js";
import {
    t as ge
} from "./CopyRules-BLdNjSA6.js";
var S = e(t(), 1),
    C = n(),
    w = [`copy-start`],
    _e = `rounded-2xl border border-border bg-card p-5 sm:p-8`,
    T = `h-auto min-h-14 w-full whitespace-normal rounded-xl px-5 py-3 text-base`;

function E() {
    let {
        locale: e,
        fill: t
    } = te(), n = ne(e), h = ee(), g = le(), y = a(re), E = a(p), O = a(me), [k, A] = (0, S.useState)(!1), [j, M] = (0, S.useState)(null);
    (0, S.useEffect)(() => {
        let e = !0;
        return localStorage.removeItem(pe), he().then(async t => {
            t && await h.invalidateQueries({
                queryKey: [`copy-access`]
            }), e && A(!0)
        }), () => {
            e = !1
        }
    }, [h]);
    let N = o({
            queryKey: w,
            queryFn: () => y(),
            enabled: k,
            refetchInterval: 2e4
        }),
        P = o({
            queryKey: [`advisor-code`],
            queryFn: () => O(),
            enabled: k
        }),
        F = s({
            mutationFn: e => E({
                data: e
            }),
            onSuccess: async () => {
                await h.invalidateQueries({
                    queryKey: w
                }), h.invalidateQueries({
                    queryKey: [`copy-access`]
                })
            },
            onError: () => r.error(n.failed)
        }),
        [I, L] = (0, S.useState)(null),
        [R, z] = (0, S.useState)(``),
        [B, V] = (0, S.useState)(``),
        [H, U] = (0, S.useState)(``),
        W = N.data;
    if ((0, S.useEffect)(() => {
            W && (z(e => e || W.row?.deriv_account || ``), V(e => e || W.row?.mt5_login || W.account?.login || ``), U(e => e || W.row?.mt5_server || W.account?.server || ``))
        }, [W]), !W) return (0, C.jsx)(D, {
        t: n,
        children: (0, C.jsx)(`p`, {
            role: N.error ? `alert` : `status`,
            className: `py-16 text-center text-muted-foreground`,
            children: N.error ? n.failed : n.loading
        })
    });
    let G = W.progress.next ? de.indexOf(W.progress.next) : 4,
        K = Math.min(j ?? G, G),
        q = e => {
            M(e), window.scrollTo({
                top: 0
            })
        },
        ve = e => () => q(e + 1),
        J = async (e, t) => {
            try {
                await navigator.clipboard.writeText(e), r.success(t)
            } catch {
                r.error(n.failed)
            }
        }, Y = W.row, X = I === null ? Y?.deriv_choice === `existente` || Y?.deriv_choice !== `nueva` && null : I, Z = x(n.deriv.message, W.partnerCode, R), ye = b(n.hosting.waMessage, B, H), Q = !!Y?.deriv_done_at && I === null, $ = (e, t) => (0, C.jsxs)(`div`, {
            className: `mt-8 flex flex-wrap items-center justify-between gap-3`,
            children: [e > 0 ? (0, C.jsxs)(_, {
                variant: `ghost`,
                onClick: () => q(e - 1),
                children: [(0, C.jsx)(c, {}), n.back]
            }) : (0, C.jsx)(`span`, {}), t && (0, C.jsxs)(_, {
                size: `lg`,
                onClick: () => q(e + 1),
                children: [n.next, (0, C.jsx)(l, {})]
            })]
        });
    return (0, C.jsxs)(D, {
        t: n,
        children: [(0, C.jsx)(`p`, {
            className: `font-mono text-xs uppercase tracking-widest text-primary`,
            children: `TradeCampus / Copy`
        }), (0, C.jsx)(`h1`, {
            className: `mt-2 text-3xl font-semibold leading-tight sm:text-4xl`,
            children: n.title
        }), (0, C.jsx)(`p`, {
            className: `mt-2 text-muted-foreground`,
            children: n.sub
        }), (0, C.jsxs)(`nav`, {
            "aria-label": n.steps,
            className: `mt-6`,
            children: [(0, C.jsx)(`ol`, {
                className: `grid grid-cols-5 gap-2`,
                children: n.stepNames.map((e, t) => {
                    let n = t <= G,
                        r = t < G || t === 4 && W.progress.complete;
                    return (0, C.jsx)(`li`, {
                        className: `min-w-0`,
                        children: (0, C.jsxs)(`button`, {
                            type: `button`,
                            disabled: !n,
                            "aria-label": `${t+1}. ${e}`,
                            "aria-current": t === K ? `step` : void 0,
                            onClick: () => q(t),
                            className: `flex min-h-11 w-full flex-col justify-center gap-2 rounded-lg outline-hidden focus-visible:ring-2 focus-visible:ring-primary ${n?`cursor-pointer`:`cursor-default opacity-50`}`,
                            children: [(0, C.jsx)(`span`, {
                                className: `block h-1.5 w-full rounded-full ${t===K?`bg-primary`:r?`bg-profit`:`bg-muted`}`
                            }), (0, C.jsx)(`span`, {
                                className: `grid h-6 w-6 place-items-center rounded-full font-mono text-xs ${r?`bg-profit text-background`:t===K?`bg-primary text-primary-foreground`:`bg-muted text-muted-foreground`}`,
                                children: r ? (0, C.jsx)(d, {
                                    className: `h-3.5 w-3.5`
                                }) : t + 1
                            })]
                        })
                    }, e)
                })
            }), (0, C.jsxs)(`p`, {
                className: `mt-3 text-sm font-medium`,
                children: [t(n.stepOf, {
                    n: String(K + 1)
                }), ` · `, n.stepNames[K]]
            })]
        }), (0, C.jsxs)(`section`, {
            className: `${K===1&&!W.progress.done.rules?``:_e} mt-6`,
            "aria-live": `polite`,
            children: [K === 0 && (0, C.jsxs)(C.Fragment, {
                children: [(0, C.jsx)(`h2`, {
                    className: `text-2xl font-semibold`,
                    children: n.deriv.q
                }), Q ? (0, C.jsxs)(`div`, {
                    className: `mt-5 space-y-4`,
                    children: [(0, C.jsxs)(`p`, {
                        className: `flex items-start gap-3 rounded-xl border border-border p-4 text-sm`,
                        children: [(0, C.jsx)(d, {
                            className: `mt-0.5 h-5 w-5 shrink-0 text-profit`
                        }), Y?.deriv_choice === `nueva` ? n.deriv.doneNew : W.referral === `confirmed` ? n.deriv.confirmed : n.deriv.pending]
                    }), (0, C.jsx)(_, {
                        variant: `link`,
                        className: `px-0`,
                        onClick: () => L(Y?.deriv_choice === `existente`),
                        children: n.deriv.change
                    })]
                }) : (0, C.jsxs)(C.Fragment, {
                    children: [(0, C.jsxs)(`div`, {
                        className: `mt-5 grid gap-3 sm:grid-cols-2`,
                        children: [(0, C.jsx)(_, {
                            variant: X === !1 ? `default` : `outline`,
                            className: T,
                            "aria-pressed": X === !1,
                            onClick: () => L(!1),
                            children: n.deriv.no
                        }), (0, C.jsx)(_, {
                            variant: X === !0 ? `default` : `outline`,
                            className: T,
                            "aria-pressed": X === !0,
                            onClick: () => L(!0),
                            children: n.deriv.yes
                        })]
                    }), X === !1 && (0, C.jsxs)(`div`, {
                        className: `mt-6 space-y-4`,
                        children: [(0, C.jsx)(_, {
                            asChild: !0,
                            size: `lg`,
                            className: T,
                            children: (0, C.jsxs)(`a`, {
                                href: W.partnerLink,
                                target: `_blank`,
                                rel: `noopener noreferrer`,
                                children: [n.deriv.openNew, (0, C.jsx)(u, {
                                    className: `shrink-0`
                                })]
                            })
                        }), (0, C.jsx)(`p`, {
                            className: `text-sm text-muted-foreground`,
                            children: n.deriv.newNote
                        }), (0, C.jsx)(ae, {
                            url: W.partnerLink
                        }), (0, C.jsxs)(_, {
                            variant: `outline`,
                            className: T,
                            disabled: F.isPending,
                            onClick: () => F.mutate({
                                step: `deriv`,
                                choice: `nueva`,
                                account: ``
                            }, {
                                onSuccess: () => {
                                    L(null), q(1)
                                }
                            }),
                            children: [(0, C.jsx)(d, {}), n.deriv.opened]
                        })]
                    }), X === !0 && (0, C.jsxs)(`div`, {
                        className: `mt-6 space-y-4`,
                        children: [(0, C.jsxs)(`label`, {
                            className: `grid gap-1.5 text-sm font-medium`,
                            children: [n.deriv.accountLabel, (0, C.jsx)(v, {
                                value: R,
                                maxLength: 40,
                                autoComplete: `off`,
                                onChange: e => z(e.target.value.replace(/[^A-Za-z0-9-]/g, ``))
                            }), (0, C.jsx)(`span`, {
                                className: `text-xs font-normal text-muted-foreground`,
                                children: n.deriv.accountHelp
                            })]
                        }), (0, C.jsxs)(`div`, {
                            children: [(0, C.jsx)(`p`, {
                                className: `mb-2 text-sm font-medium`,
                                children: n.deriv.paste
                            }), (0, C.jsx)(`blockquote`, {
                                className: `rounded-r-lg border-l-2 border-primary bg-primary/5 p-4 text-base leading-relaxed`,
                                children: Z
                            })]
                        }), (0, C.jsxs)(`div`, {
                            className: `grid gap-3 sm:grid-cols-2`,
                            children: [(0, C.jsxs)(_, {
                                variant: `outline`,
                                className: T,
                                onClick: () => J(Z, n.deriv.copied),
                                children: [(0, C.jsx)(m, {}), n.deriv.copy]
                            }), (0, C.jsx)(_, {
                                asChild: !0,
                                variant: `outline`,
                                className: T,
                                children: (0, C.jsxs)(`a`, {
                                    href: `https://hub.deriv.com`,
                                    target: `_blank`,
                                    rel: `noopener noreferrer`,
                                    children: [n.deriv.openChat, (0, C.jsx)(u, {
                                        className: `shrink-0`
                                    })]
                                })
                            })]
                        }), (0, C.jsxs)(_, {
                            size: `lg`,
                            className: T,
                            disabled: F.isPending,
                            onClick: () => F.mutate({
                                step: `deriv`,
                                choice: `existente`,
                                account: R
                            }, {
                                onSuccess: () => {
                                    L(null), M(0)
                                }
                            }),
                            children: [(0, C.jsx)(d, {}), n.deriv.sent]
                        })]
                    })]
                }), $(0, Q)]
            }), K === 1 && (0, C.jsxs)(C.Fragment, {
                children: [W.progress.done.rules ? (0, C.jsxs)(`p`, {
                    className: `flex items-center gap-3 text-lg font-medium`,
                    children: [(0, C.jsx)(d, {
                        className: `h-6 w-6 text-profit`
                    }), n.rules.done]
                }) : (0, C.jsx)(ge, {
                    initialName: g.data?.profile?.full_name ?? ``,
                    onBack: () => q(0)
                }), W.progress.done.rules && $(1, !0)]
            }), K === 2 && (0, C.jsxs)(`form`, {
                onSubmit: e => {
                    e.preventDefault();
                    let t = fe.safeParse({
                        step: `mt5`,
                        login: B,
                        server: H
                    });
                    if (!t.success) {
                        r.error(n.mt5.invalid);
                        return
                    }
                    F.mutate(t.data, {
                        onSuccess: ve(2)
                    })
                },
                children: [(0, C.jsx)(`h2`, {
                    className: `text-2xl font-semibold`,
                    children: n.mt5.title
                }), (0, C.jsx)(`p`, {
                    className: `mt-2 text-muted-foreground`,
                    children: n.mt5.sub
                }), W.account?.connected && (0, C.jsxs)(`p`, {
                    className: `mt-4 flex items-center gap-2 text-sm text-profit`,
                    children: [(0, C.jsx)(d, {
                        className: `h-4 w-4`
                    }), t(n.mt5.connected, {
                        login: W.account.login
                    })]
                }), (0, C.jsxs)(`div`, {
                    className: `mt-6 grid gap-4 sm:grid-cols-2`,
                    children: [(0, C.jsxs)(`label`, {
                        className: `grid gap-1.5 text-sm font-medium`,
                        children: [n.mt5.login, (0, C.jsx)(v, {
                            value: B,
                            inputMode: `numeric`,
                            autoComplete: `off`,
                            maxLength: 20,
                            onChange: e => V(e.target.value.replace(/\D/g, ``)),
                            className: `h-12 font-mono text-base`
                        })]
                    }), (0, C.jsxs)(`label`, {
                        className: `grid gap-1.5 text-sm font-medium`,
                        children: [n.mt5.server, (0, C.jsx)(v, {
                            value: H,
                            autoComplete: `off`,
                            maxLength: 80,
                            placeholder: `Deriv-Server`,
                            onChange: e => U(e.target.value),
                            className: `h-12 font-mono text-base`
                        })]
                    })]
                }), (0, C.jsxs)(`p`, {
                    className: `mt-2 text-xs text-muted-foreground`,
                    children: [n.mt5.help, ` `, n.mt5.noPassword]
                }), (0, C.jsxs)(`div`, {
                    className: `mt-6`,
                    children: [(0, C.jsx)(`p`, {
                        className: `text-sm font-medium`,
                        children: n.mt5.code
                    }), (0, C.jsxs)(_, {
                        type: `button`,
                        variant: `outline`,
                        className: `mt-2 h-16 w-full justify-between font-mono text-2xl sm:max-w-sm`,
                        disabled: !P.data?.code,
                        onClick: () => P.data && J(P.data.code, n.mt5.copied),
                        children: [P.data?.code?.replace(/(\d{4})(\d{4})/, `$1 $2`) ?? `—`, (0, C.jsx)(m, {
                            className: `h-5 w-5`
                        })]
                    }), (0, C.jsx)(`p`, {
                        className: `mt-2 text-xs text-muted-foreground`,
                        children: n.mt5.codeHelp
                    })]
                }), (0, C.jsxs)(`div`, {
                    className: `mt-8 flex flex-wrap items-center justify-between gap-3`,
                    children: [(0, C.jsxs)(_, {
                        type: `button`,
                        variant: `ghost`,
                        onClick: () => q(1),
                        children: [(0, C.jsx)(c, {}), n.back]
                    }), (0, C.jsxs)(_, {
                        type: `submit`,
                        size: `lg`,
                        disabled: F.isPending,
                        children: [n.next, (0, C.jsx)(l, {})]
                    })]
                })]
            }), K === 3 && (0, C.jsxs)(C.Fragment, {
                children: [(0, C.jsx)(`h2`, {
                    className: `text-2xl font-semibold`,
                    children: n.hosting.title
                }), (0, C.jsx)(`p`, {
                    className: `mt-2 text-muted-foreground`,
                    children: n.hosting.sub
                }), (0, C.jsxs)(`div`, {
                    className: `mt-6 grid gap-4`,
                    children: [(0, C.jsxs)(`article`, {
                        className: `rounded-2xl border p-5 ${Y?.hosting===`tradecampus`?`border-primary bg-primary/5`:`border-border`}`,
                        children: [(0, C.jsxs)(`p`, {
                            className: `flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-primary`,
                            children: [(0, C.jsx)(f, {
                                className: `h-4 w-4`
                            }), n.hosting.recommended, Y?.hosting === `tradecampus` && (0, C.jsx)(`span`, {
                                className: `rounded-full bg-primary px-2 py-0.5 text-primary-foreground`,
                                children: n.hosting.chosen
                            })]
                        }), (0, C.jsx)(`h3`, {
                            className: `mt-2 text-lg font-semibold`,
                            children: n.hosting.aTitle
                        }), (0, C.jsx)(`p`, {
                            className: `mt-2 text-sm leading-relaxed text-muted-foreground`,
                            children: n.hosting.aText
                        }), (0, C.jsxs)(`p`, {
                            className: `mt-3 flex items-start gap-2 text-sm`,
                            children: [(0, C.jsx)(ce, {
                                className: `mt-0.5 h-4 w-4 shrink-0 text-primary`
                            }), n.hosting.aSafe]
                        }), Y?.hosting === `tradecampus` ? (0, C.jsxs)(`div`, {
                            className: `mt-4 space-y-3`,
                            children: [(0, C.jsx)(_, {
                                asChild: !0,
                                size: `lg`,
                                className: T,
                                children: (0, C.jsxs)(`a`, {
                                    href: ue(W.whatsapp, ye),
                                    target: `_blank`,
                                    rel: `noopener noreferrer`,
                                    children: [(0, C.jsx)(ie, {
                                        className: `shrink-0`
                                    }), n.hosting.aWhatsapp]
                                })
                            }), (0, C.jsx)(`p`, {
                                role: `status`,
                                className: `text-sm ${Y.hosting_status===`instalado`?`text-profit`:`text-warn`}`,
                                children: Y.hosting_status === `instalado` ? n.hosting.aInstalled : n.hosting.aPending
                            })]
                        }) : (0, C.jsx)(_, {
                            size: `lg`,
                            className: `${T} mt-4`,
                            disabled: F.isPending,
                            onClick: () => F.mutate({
                                step: `hosting`,
                                hosting: `tradecampus`
                            }),
                            children: n.hosting.aChoose
                        })]
                    }), (0, C.jsxs)(`article`, {
                        className: `rounded-2xl border p-5 ${Y?.hosting===`vps`?`border-primary bg-primary/5`:`border-border`}`,
                        children: [(0, C.jsxs)(`p`, {
                            className: `flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground`,
                            children: [(0, C.jsx)(oe, {
                                className: `h-4 w-4`
                            }), `VPS`, Y?.hosting === `vps` && (0, C.jsx)(`span`, {
                                className: `rounded-full bg-primary px-2 py-0.5 text-primary-foreground`,
                                children: n.hosting.chosen
                            })]
                        }), (0, C.jsx)(`h3`, {
                            className: `mt-2 text-lg font-semibold`,
                            children: n.hosting.bTitle
                        }), (0, C.jsx)(`p`, {
                            className: `mt-2 text-sm leading-relaxed text-muted-foreground`,
                            children: n.hosting.bText
                        }), Y?.hosting !== `vps` && (0, C.jsx)(_, {
                            variant: `outline`,
                            size: `lg`,
                            className: `${T} mt-4`,
                            disabled: F.isPending,
                            onClick: () => F.mutate({
                                step: `hosting`,
                                hosting: `vps`
                            }),
                            children: n.hosting.bChoose
                        })]
                    })]
                }), Y?.hosting === `vps` && (0, C.jsx)(`div`, {
                    className: `mt-8`,
                    children: (0, C.jsx)(se, {
                        guide: !0
                    })
                }), $(3, W.progress.done.hosting)]
            }), K === 4 && (0, C.jsxs)(C.Fragment, {
                children: [(0, C.jsxs)(`h2`, {
                    className: `flex items-center gap-3 text-2xl font-semibold`,
                    children: [(0, C.jsx)(`span`, {
                        className: `grid h-10 w-10 place-items-center rounded-full bg-profit text-background`,
                        children: (0, C.jsx)(d, {
                            className: `h-6 w-6`
                        })
                    }), n.done.title]
                }), (0, C.jsx)(`p`, {
                    className: `mt-3 text-muted-foreground`,
                    children: n.done.sub
                }), (0, C.jsx)(`ul`, {
                    className: `mt-5 grid gap-3 text-sm`,
                    children: [Y?.deriv_choice === `existente` ? W.referral === `confirmed` ? n.deriv.confirmed : n.deriv.pending : n.deriv.doneNew, n.done.rules, t(n.done.account, {
                        login: Y?.mt5_login || W.account?.login || `—`
                    }), Y?.hosting === `vps` ? n.done.hostVps : Y?.hosting_status === `instalado` ? n.hosting.aInstalled : Y?.hosting === `tradecampus` ? n.hosting.aPending : null].filter(e => !!e).map(e => (0, C.jsxs)(`li`, {
                        className: `flex items-start gap-3 rounded-xl border border-border p-4`,
                        children: [(0, C.jsx)(d, {
                            className: `mt-0.5 h-4 w-4 shrink-0 text-profit`
                        }), e]
                    }, e))
                }), (0, C.jsx)(`p`, {
                    className: `mt-5 text-sm text-muted-foreground`,
                    children: n.done.waiting
                }), (0, C.jsxs)(`div`, {
                    className: `mt-8 flex flex-wrap items-center justify-between gap-3`,
                    children: [(0, C.jsxs)(_, {
                        variant: `ghost`,
                        onClick: () => q(3),
                        children: [(0, C.jsx)(c, {}), n.back]
                    }), (0, C.jsx)(_, {
                        asChild: !0,
                        size: `lg`,
                        children: (0, C.jsxs)(i, {
                            to: `/dashboard`,
                            children: [n.toPanel, (0, C.jsx)(l, {})]
                        })
                    })]
                })]
            })]
        })]
    })
}

function D({
    t: e,
    children: t
}) {
    return (0, C.jsxs)(`div`, {
        className: `min-h-screen px-4 pb-16 sm:px-6`,
        children: [(0, C.jsxs)(`header`, {
            className: `mx-auto flex max-w-[720px] items-center justify-between gap-3 py-4`,
            children: [(0, C.jsx)(`span`, {
                className: `min-w-0 overflow-hidden`,
                children: (0, C.jsx)(y, {})
            }), (0, C.jsxs)(`div`, {
                className: `flex shrink-0 items-center gap-1 sm:gap-2`,
                children: [(0, C.jsx)(h, {
                    compact: !0
                }), (0, C.jsx)(_, {
                    asChild: !0,
                    variant: `ghost`,
                    size: `sm`,
                    children: (0, C.jsxs)(i, {
                        to: `/dashboard`,
                        "aria-label": e.exit,
                        children: [(0, C.jsx)(g, {
                            className: `sm:hidden`
                        }), (0, C.jsx)(`span`, {
                            className: `hidden sm:inline`,
                            children: e.exit
                        })]
                    })
                })]
            })]
        }), (0, C.jsx)(`main`, {
            className: `copy-step mx-auto max-w-[720px] pt-4`,
            children: t
        })]
    })
}
var O = E;
export {
    O as component
};