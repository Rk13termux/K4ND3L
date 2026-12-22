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
} from "./link-7VJ9-hJf.js";
import {
    n as o
} from "./useNavigate-DZKTlhbu.js";
import {
    t as s
} from "./useServerFn-DeGsIdPT.js";
import {
    t as c
} from "./useQuery-DZX1ORc6.js";
import {
    t as l
} from "./useMutation-CPeVjqYG.js";
import {
    n as ee
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    t as u
} from "./queryOptions-Dfvzj6n2.js";
import {
    m as d,
    t as te
} from "./locale-C6Q0WA3I.js";
import {
    a as ne,
    i as f
} from "./i18n-2qSmU8WZ.js";
import {
    i as re,
    n as ie
} from "./copy-panel.functions-BX3rsNCj.js";
import {
    c as p,
    f as m,
    i as h,
    l as g,
    m as ae,
    o as _,
    p as v,
    r as y,
    u as b
} from "./types-BUT_bzqT.js";
import {
    i as oe,
    r as se,
    t as ce
} from "./start-Bi3ojV1t.js";
import {
    t as le
} from "./activity-128hMUg5.js";
import {
    t as x
} from "./arrow-up-right-Cew82Fai.js";
import {
    t as S
} from "./bell-CDn1uUX_.js";
import {
    t as ue
} from "./bot-BXu8SCN0.js";
import {
    i as C,
    n as w,
    o as T,
    s as E,
    t as D
} from "./select-DBx0do0-.js";
import {
    t as O
} from "./circle-play-YPA13Ixv.js";
import {
    t as de
} from "./download-DxkM6OZh.js";
import {
    t as fe
} from "./pause-CzrYFA3C.js";
import {
    t as pe
} from "./play-rWE5ZSzw.js";
import {
    t as me
} from "./receipt-BCR9Ex_c.js";
import {
    t as he
} from "./rocket-YZQ3V9ap.js";
import {
    t as ge
} from "./CopyInstallation-CYW-sz1D.js";
import {
    t as _e
} from "./shield-check-D4pQgpzf.js";
import {
    t as ve
} from "./wallet-Cws1vQEr.js";
import {
    t as k
} from "./button-D_zBAAAP.js";
import {
    t as ye
} from "./input-Dd2LDwMy.js";
import {
    r as A
} from "./ea-contract-D6vzSvH2.js";
import {
    r as j
} from "./trade-data-DSYZVJ4Y.js";
import {
    o as be,
    r as M
} from "./student-home-CKaCv9tv.js";
import {
    t as N
} from "./copy-mUiKIENH.js";
import {
    n as xe,
    o as Se,
    r as Ce,
    t as we
} from "./dialog-sXLqhDea.js";
import {
    u as P
} from "./courses-B2D2dhEz.js";
import {
    t as Te
} from "./checkbox-KUCfBMDi.js";
import {
    m as Ee,
    n as De,
    s as Oe,
    t as ke,
    u as Ae
} from "./CopyFee-3cRYvSYe.js";
import {
    t as je
} from "./slider-BGzSZC27.js";
import {
    t as Me
} from "./copy-receipt-f53VEW5h.js";
import {
    r as Ne
} from "./copy-start-DUBzZVFC.js";
import {
    t as Pe
} from "./vigia-pay.functions-CXsJSC6c.js";
import {
    i as F,
    t as I
} from "./strategy-catalog-DgmvfVXD.js";
var L = e(t(), 1);
b({
    period: v(),
    equity_start: h.number(),
    equity_end: h.number(),
    deposits: h.number(),
    withdrawals: h.number(),
    hwm_before: h.number(),
    base: h.number(),
    pct: h.number(),
    amount: h.number(),
    retained: h.number(),
    invoice_at: v(),
    due_at: v(),
    block_at: v(),
    missing_history: y(),
    capital: h.number().nullish(),
    hwm_adjusted: h.number().nullish(),
    hwm_after: h.number().nullish(),
    partial_base: h.number().nullish(),
    balance: h.number().nullish(),
    equity: h.number().nullish(),
    credit: h.number().nullish()
}), b({
    id: v(),
    name: v(),
    kind: _([`crypto`, `bank`, `wallet`]),
    detail: v(),
    instructions: v(),
    position: g(),
    enabled: y(),
    network: v().nullable().default(null)
}), b({
    id: v(),
    kind: _([`estimate`, `invoice_created`, `overdue`, `block_warning`, `blocked`, `manual_detected`, `manual_close`, `proof_verification`, `proof_rejected`, `paid`]),
    period: v(),
    payload: m(v(), ae([v(), g(), y(), p()])),
    created_at: v()
});

function Fe(e, t = Date.now()) {
    let n = Math.max(0, Date.parse(e) - t),
        r = Math.floor(n / 36e5);
    return {
        days: Math.floor(r / 24),
        hours: r % 24,
        complete: n === 0
    }
}

function Ie(e) {
    return u({
        queryKey: [`copy-account`, e],
        refetchInterval: 3e4,
        queryFn: async () => {
            if (!e) return null;
            let t = M(),
                n = new Date(Math.min(t.month.getTime(), t.week.getTime())).toISOString(),
                [r, a, o, s] = await Promise.all([i.from(`mt5_accounts`).select(`id,status,deleted_at,last_sync,balance,currency,user_id`).eq(`id`, e).single(), i.from(`account_snapshots`).select(`*`).eq(`account_id`, e).order(`taken_at`, {
                    ascending: !1
                }).limit(1), i.from(`open_positions`).select(`*`).eq(`account_id`, e).order(`updated_at`, {
                    ascending: !1
                }).limit(1e3), i.auth.getUser()]);
            if (r.error || a.error || o.error || s.error || !s.data.user) throw Error(`COPY unavailable`);
            let c = await i.from(`account_risk_settings`).select(`*`).eq(`account_id`, e).maybeSingle(),
                l = c.data ? c : await i.from(`risk_settings`).select(`*`).eq(`user_id`, s.data.user.id).maybeSingle();
            if (c.error || l.error) throw Error(`COPY unavailable`);
            let [ee, u] = await Promise.all([j(async (t, r) => {
                let a = await i.from(`trades`).select(`account_id,close_time,profit`).eq(`account_id`, e).gte(`close_time`, n).order(`close_time`).order(`deal_id`).order(`ticket`).range(t, r);
                if (a.error) throw a.error;
                return a.data ?? []
            }), j(async (t, r) => {
                let a = await i.from(`balance_operations`).select(`account_id,time,amount,kind`).eq(`account_id`, e).gte(`time`, n).order(`time`).order(`deal_id`).range(t, r);
                if (a.error) throw a.error;
                return a.data ?? []
            })]);
            return be({
                accounts: [r.data],
                snapshots: a.data,
                positions: o.data,
                trades: ee,
                balanceOperations: u,
                dailyLimitPct: l.data ? A(l.data).daily : null,
                referenceCapital: l.data?.reference_capital ?? null
            })
        }
    })
}

function Le(e, t) {
    let n = e.filter(e => e.action === `closed` && !e.error && e.copy_ticket !== null).map(e => {
        let n = t.filter(t => t.position_id === e.copy_ticket),
            r = n.map(e => e.close_time).filter(e => !!e).sort();
        return {
            ...e,
            result: n.length ? n.reduce((e, t) => e + Number(t.profit), 0) : null,
            closeTime: r.at(-1) ?? null
        }
    });
    return {
        rows: n,
        total: n.reduce((e, t) => e + (t.result ?? 0), 0)
    }
}
var R = n();

function Re() {
    let {
        locale: e
    } = f(), t = N(e);
    return (0, R.jsx)(`div`, {
        className: `grid items-stretch gap-5 lg:grid-cols-3`,
        children: I.map((e, n) => (0, R.jsxs)(`article`, {
            className: `dash-card flex flex-col overflow-hidden`,
            children: [(0, R.jsx)(`div`, {
                className: `aspect-video`,
                children: (0, R.jsx)(F, {
                    title: t.strategyNames[n] ?? e,
                    slug: e
                })
            }), (0, R.jsxs)(`div`, {
                className: `space-y-4 p-6`,
                children: [(0, R.jsx)(`h2`, {
                    className: `text-xl font-semibold`,
                    children: t.strategyNames[n]
                }), (0, R.jsx)(`p`, {
                    className: `text-sm leading-relaxed text-muted-foreground`,
                    children: t.strategyDescriptions[n]
                })]
            })]
        }, e))
    })
}

function ze({
    notices: e
}) {
    let {
        locale: t,
        fill: n
    } = f(), r = N(t), i = te[t], a = e => new Intl.NumberFormat(i, {
        style: `currency`,
        currency: `USD`
    }).format(Number(e ?? 0));
    return e.length ? (0, R.jsx)(`div`, {
        className: `space-y-3`,
        children: e.map(e => {
            let t = e.payload && typeof e.payload == `object` && !Array.isArray(e.payload) ? e.payload : {},
                o = e.kind === `estimate` ? n(r.noticeEstimate, {
                    base: a(t.base),
                    amount: a(t.amount)
                }) : e.kind === `invoice_created` ? n(r.noticeInvoice, {
                    base: a(t.base),
                    retained: a(t.retained),
                    amount: a(t.amount)
                }) : e.kind === `overdue` ? r.noticeOverdue : e.kind === `block_warning` ? n(r.noticeBlockWarning, {
                    amount: a(t.amount)
                }) : e.kind === `blocked` ? n(r.noticeBlocked, {
                    amount: a(t.amount)
                }) : e.kind === `manual_detected` ? r.manualPaused : e.kind === `manual_close` ? t.unlinked === !0 ? r.manualCloseUnlinked : n(r.manualClosePaused, {
                    symbol: String(t.symbol ?? ``)
                }) : e.kind === `proof_verification` ? r.noticeVerification : e.kind === `proof_rejected` ? n(r.noticeRejected, {
                    note: String(t.note ?? ``)
                }) : r.noticePaid;
            return (0, R.jsxs)(`article`, {
                className: `flex gap-4 rounded-xl border border-border bg-background/30 p-4`,
                children: [(0, R.jsx)(S, {
                    className: `mt-1 h-5 w-5 shrink-0 text-primary`
                }), (0, R.jsxs)(`div`, {
                    children: [(0, R.jsx)(`p`, {
                        className: `text-sm leading-relaxed`,
                        children: o
                    }), (0, R.jsxs)(`p`, {
                        className: `mt-2 text-xs text-muted-foreground`,
                        children: [new Intl.DateTimeFormat(i, {
                            dateStyle: `medium`,
                            timeStyle: `short`
                        }).format(new Date(e.created_at)), /^\d{4}-\d{2}$/.test(e.period) ? ` · ${e.period}` : ``]
                    })]
                })]
            }, e.id)
        })
    }) : (0, R.jsx)(`p`, {
        className: `text-muted-foreground`,
        children: r.noNotices
    })
}

function Be({
    url: e
}) {
    let {
        locale: t
    } = f(), n = N(t), r = P(e);
    return (0, R.jsxs)(`section`, {
        className: `dash-card overflow-hidden`,
        children: [(0, R.jsx)(`div`, {
            className: `p-5 sm:p-6`,
            children: (0, R.jsxs)(`div`, {
                className: `flex items-center gap-3`,
                children: [(0, R.jsx)(O, {
                    className: `h-6 w-6 text-primary`
                }), (0, R.jsxs)(`div`, {
                    children: [(0, R.jsx)(`h2`, {
                        className: `text-xl font-semibold`,
                        children: n.welcomeVideo
                    }), (0, R.jsx)(`p`, {
                        className: `mt-1 text-sm text-muted-foreground`,
                        children: n.welcomeVideoSupport
                    })]
                })]
            })
        }), r?.kind === `iframe` ? (0, R.jsx)(`iframe`, {
            className: `aspect-video w-full border-t border-border`,
            src: r.src,
            title: n.welcomeVideo,
            allow: `accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture`,
            allowFullScreen: !0
        }) : r?.kind === `file` ? (0, R.jsx)(`video`, {
            className: `aspect-video w-full border-t border-border bg-background`,
            src: r.src,
            controls: !0,
            playsInline: !0,
            preload: `metadata`
        }) : (0, R.jsx)(`p`, {
            className: `border-t border-border p-5 text-sm text-muted-foreground`,
            children: n.videoPending
        })]
    })
}

function z({
    view: e = `home`
}) {
    let {
        _tx: t
    } = ne(), {
        locale: n,
        fill: i
    } = f(), u = N(n), p = te[n], m = e => e == null ? `—` : new Intl.NumberFormat(p, {
        style: `currency`,
        currency: `USD`
    }).format(e), h = s(re), g = s(Ee), ae = s(Ae), _ = s(Pe), v = ee(), y = o(), b = s(ie), S = c({
        queryKey: [`copy-access`],
        queryFn: () => b(),
        refetchInterval: 15e3
    }), O = ce(n), A = c({
        queryKey: [`copy-panel`],
        queryFn: () => h(),
        refetchInterval: 5e3
    }), [j, be] = (0, L.useState)(``), [M, P] = (0, L.useState)(null), [F, I] = (0, L.useState)(null), [z, Ve] = (0, L.useState)(!1), B = A.data?.accounts.find(e => e.id === j) ?? A.data?.accounts.find(e => A.data?.settings.some(t => t.account_id === e.id)) ?? A.data?.accounts[0], V = A.data?.settings.find(e => e.account_id === B?.id), H = M && M.account_id === B?.id ? M : {
        account_id: B?.id ?? ``,
        mode: V?.mode === `fixed` ? `fixed` : `proportional`,
        multiplier: V?.multiplier ?? 1,
        fixed_lot: V?.fixed_lot ?? null,
        below_min: se(V?.below_min),
        max_lot: V?.max_lot ?? 5,
        paused: V?.paused ?? !1,
        close_all: V?.close_all ?? !1
    }, U = c(Ie(B?.id ?? ``)), W = l({
        mutationFn: e => g({
            data: e
        }),
        onSuccess: () => {
            P(null), r.success(u.saved), v.invalidateQueries({
                queryKey: [`copy-panel`]
            }), v.invalidateQueries({
                queryKey: [`copy-access`]
            })
        },
        onError: e => r.error(e.message)
    }), G = c({
        queryKey: [`copy-pay-media`],
        queryFn: () => _(),
        enabled: !!F
    }), He = l({
        mutationFn: e => {
            if (!F) throw Error(u.unavailable);
            return ae({
                data: {
                    id: F,
                    medio: e
                }
            })
        },
        onSuccess: e => {
            y({
                to: `/pago/$paymentId`,
                params: {
                    paymentId: e.id
                }
            })
        },
        onError: e => r.error(e.message)
    }), Ue = s(Oe), We = l({
        mutationFn: async e => {
            let t = await Ue({
                data: {
                    id: e
                }
            });
            window.open(t.url, `_blank`, `noopener`)
        },
        onError: e => r.error(e.message)
    }), K = A.data?.invoices.filter(e => e.account_id === B?.id) ?? [], q = oe({
        installed: !!V,
        referralStatus: V?.referral_status ?? `pending`,
        paused: !!V?.paused || !!A.data?.paused_all,
        pausedReason: V?.paused_reason ?? null,
        unlinked: !!V?.unlinked_at,
        overdue: K.some(e => [`overdue`, `blocked`].includes(e.status) || e.status === `verification` && Date.parse(e.due_at) <= Date.now()),
        masterAt: A.data?.master?.updated_at ?? null,
        syncAt: B?.last_sync ?? null
    }), Ge = B?.last_sync ? Math.max(0, Math.floor((Date.now() - Date.parse(B.last_sync)) / 1e3)) : 0, Ke = u[e === `home` ? `home` : e];
    if (A.isPending) return (0, R.jsx)(`p`, {
        className: `py-12 text-muted-foreground`,
        children: u.loading
    });
    if (A.error) return (0, R.jsx)(`p`, {
        role: `alert`,
        className: `py-12 text-loss`,
        children: A.error.message
    });
    let J = e => P({
            ...H,
            ...e
        }),
        qe = A.data?.positions.filter(e => e.account_id === B?.id) ?? [],
        Y = A.data?.logs.filter(e => e.account_id === B?.id) ?? [],
        X = new Map;
    for (let e of Y) !X.has(e.master_ticket) && e.action !== `skipped` && X.set(e.master_ticket, e);
    let Je = qe.flatMap(e => {
            let t = [...X.values()].find(t => t.copy_ticket === e.ticket && [`opened`, `modified`].includes(t.action));
            return t ? [{
                p: e,
                log: t,
                master: A.data?.master?.positions.find(e => e.ticket === t.master_ticket)
            }] : []
        }),
        Ye = A.data?.master?.positions.filter(e => !Je.some(t => t.log.master_ticket === e.ticket)) ?? [],
        Z = Le(Y, A.data?.trades.filter(e => e.account_id === B?.id) ?? []),
        Q = B?.id ? A.data?.billing[B.id] : null,
        Xe = Q ? Fe(Q.invoice_at) : null,
        Ze = q === `copying` ? i(u.copying, {
            s: Ge
        }) : u[q],
        Qe = e => e === `paid` ? u.paid : e === `zero` ? u.zero : e === `overdue` ? u.overdue : e === `verification` ? u.verification : e === `blocked` ? u.blocked : u.pending,
        $ = K.find(e => [`blocked`, `overdue`, `pending`, `verification`].includes(e.status)),
        $e = new Intl.NumberFormat(p, {
            maximumFractionDigits: 2
        });
    return (0, R.jsxs)(`div`, {
        className: `space-y-6`,
        children: [(0, R.jsxs)(`div`, {
            className: `flex flex-wrap items-center justify-between gap-4`,
            children: [(0, R.jsxs)(`div`, {
                children: [(0, R.jsx)(`p`, {
                    className: `dash-label`,
                    children: `TradeCampus / COPY`
                }), (0, R.jsx)(`h1`, {
                    className: `mt-2 text-3xl font-semibold`,
                    children: Ke
                }), e === `home` && (0, R.jsx)(`p`, {
                    className: `mt-2 max-w-2xl text-lg text-foreground/85`,
                    children: u.headline
                })]
            }), B && (0, R.jsxs)(D, {
                value: B.id,
                onValueChange: e => {
                    be(e), P(null)
                },
                children: [(0, R.jsx)(T, {
                    className: `w-full sm:w-64`,
                    children: (0, R.jsx)(E, {})
                }), (0, R.jsx)(w, {
                    children: A.data?.accounts.map(e => (0, R.jsxs)(C, {
                        value: e.id,
                        children: [e.login, ` · `, e.server]
                    }, e.id))
                })]
            })]
        }), e === `home` && S.data?.startNext && (0, R.jsxs)(`section`, {
            className: `flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/50 bg-primary/10 p-5 sm:p-6`,
            children: [(0, R.jsxs)(`div`, {
                className: `flex min-w-0 items-center gap-4`,
                children: [(0, R.jsx)(he, {
                    className: `h-8 w-8 shrink-0 text-primary`
                }), (0, R.jsx)(`p`, {
                    className: `min-w-0 text-lg font-semibold`,
                    children: i(O.missing, {
                        step: O.stepNames[Ne.indexOf(S.data.startNext)] ?? ``
                    })
                })]
            }), (0, R.jsx)(k, {
                asChild: !0,
                size: `lg`,
                children: (0, R.jsxs)(a, {
                    to: `/dashboard/copy/empezar`,
                    children: [O.missingCta, (0, R.jsx)(x, {})]
                })
            })]
        }), (e === `home` || e === `invoices`) && A.data && (0, R.jsx)(`section`, {
            className: `border-y border-border py-5`,
            children: (0, R.jsx)(ke, {
                feePct: A.data.fee_pct
            })
        }), e === `home` && Q && !Q.missing_history && (0, R.jsxs)(`section`, {
            className: `dash-card p-5 sm:p-7`,
            "aria-labelledby": `copy-month`,
            children: [(0, R.jsxs)(`div`, {
                className: `flex flex-wrap items-start justify-between gap-4`,
                children: [(0, R.jsxs)(`h2`, {
                    id: `copy-month`,
                    className: `text-xl font-semibold`,
                    children: [u.yourMonth, ` · `, Q.period]
                }), (0, R.jsxs)(`div`, {
                    className: `sm:text-right`,
                    children: [(0, R.jsx)(`p`, {
                        className: `dash-label`,
                        children: u.nextCut
                    }), (0, R.jsx)(`p`, {
                        className: `mt-1 font-mono text-live`,
                        children: new Intl.DateTimeFormat(p, {
                            dateStyle: `medium`,
                            timeStyle: `short`
                        }).format(new Date(Q.invoice_at))
                    }), Xe && (0, R.jsx)(`p`, {
                        className: `mt-1 text-sm text-muted-foreground`,
                        children: i(u.invoiceCountdown, {
                            days: Xe.days,
                            hours: Xe.hours
                        })
                    })]
                })]
            }), (0, R.jsx)(`dl`, {
                className: `mt-5 grid gap-4 sm:grid-cols-3`,
                children: [{
                    label: u.ctlCapital,
                    value: m(Q.capital),
                    tone: ``
                }, {
                    label: u.equity,
                    value: m(Q.equity ?? B?.equity),
                    tone: ``
                }, {
                    label: u.ctlGain,
                    value: m(Q.base),
                    tone: Q.base > 0 ? `text-profit` : ``
                }].map(e => (0, R.jsxs)(`div`, {
                    className: `min-w-0`,
                    children: [(0, R.jsx)(`dt`, {
                        className: `dash-label`,
                        children: e.label
                    }), (0, R.jsx)(`dd`, {
                        className: `mt-1 break-all font-mono text-2xl font-semibold ${e.tone}`,
                        children: e.value
                    })]
                }, e.label))
            }), (0, R.jsxs)(`div`, {
                className: `mt-5 grid gap-4 border-t border-border pt-5 sm:grid-cols-2`,
                children: [(0, R.jsxs)(`div`, {
                    className: `min-w-0 rounded-xl border border-success/40 bg-success/10 p-4`,
                    children: [(0, R.jsxs)(`p`, {
                        className: `text-sm`,
                        children: [u.youKeep, ` `, (0, R.jsxs)(`span`, {
                            className: `text-muted-foreground`,
                            children: [`(`, $e.format(100 - Q.pct), ` %)`]
                        })]
                    }), (0, R.jsx)(`p`, {
                        className: `mt-1 break-all font-mono text-3xl font-semibold text-profit`,
                        children: m(Q.base - Q.amount)
                    })]
                }), (0, R.jsxs)(`div`, {
                    className: `min-w-0 rounded-xl border border-border p-4`,
                    children: [(0, R.jsxs)(`p`, {
                        className: `text-sm`,
                        children: [u.tcFee, ` `, (0, R.jsxs)(`span`, {
                            className: `text-muted-foreground`,
                            children: [`(`, $e.format(Q.pct), ` %)`]
                        })]
                    }), (0, R.jsx)(`p`, {
                        className: `mt-1 break-all font-mono text-3xl font-semibold`,
                        children: m(Q.amount)
                    })]
                })]
            }), (0, R.jsx)(`p`, {
                className: `mt-4 text-xs leading-relaxed text-muted-foreground`,
                children: u.closedOnly
            }), $ && (0, R.jsxs)(`div`, {
                className: `mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/40 bg-primary/10 p-4`,
                children: [(0, R.jsxs)(`p`, {
                    className: `min-w-0 font-medium`,
                    children: [i(u.invoiceOpen, {
                        period: $.period,
                        amount: m($.amount)
                    }), ` · `, (0, R.jsx)(`span`, {
                        className: [`overdue`, `blocked`].includes($.status) ? `text-warn` : ``,
                        children: Qe($.status)
                    })]
                }), (0, R.jsx)(k, {
                    asChild: !0,
                    children: (0, R.jsx)(a, {
                        to: `/dashboard/pagar/$invoiceId`,
                        params: {
                            invoiceId: $.id
                        },
                        children: $.status === `verification` ? u.ctlDetail : u.pay
                    })
                })]
            })]
        }), (e === `home` || e === `positions`) && (0, R.jsxs)(`section`, {
            className: `dash-card flex flex-wrap items-center gap-4 p-6 ${q===`copying`?`text-success`:[`overdue`,`stale`,`manualPaused`,`manualClosePaused`,`unlinked`].includes(q)?`text-warn`:`text-muted-foreground`}`,
            children: [(0, R.jsx)(le, {
                className: `glow-icon h-8 w-8`
            }), (0, R.jsx)(`span`, {
                className: `h-2.5 w-2.5 rounded-full bg-current ${q===`copying`?`pulse-dot`:``}`
            }), (0, R.jsx)(`h2`, {
                className: `text-xl font-semibold sm:text-2xl`,
                children: Ze
            }), B && (0, R.jsxs)(`span`, {
                className: `font-mono`,
                children: [`MT5 · `, B.login]
            }), V?.close_all && (0, R.jsx)(`p`, {
                className: `w-full text-sm text-warn`,
                children: u.closing
            }), q === `manualPaused` && (0, R.jsx)(`p`, {
                className: `w-full text-sm leading-relaxed`,
                children: u.manualPaused
            }), [`manualClosePaused`, `unlinked`].includes(q) && (0, R.jsx)(`p`, {
                className: `w-full text-sm leading-relaxed`,
                children: q === `unlinked` ? u.manualCloseUnlinked : u.manualClosePaused
            })]
        }), e === `home` && (0, R.jsxs)(`p`, {
            className: `flex items-start gap-3 rounded-xl border border-border px-5 py-4 text-sm`,
            children: [(0, R.jsx)(_e, {
                className: `mt-0.5 h-5 w-5 shrink-0 text-primary`
            }), u.lossCapTeam]
        }), e === `home` && A.data?.show_onboarding_video && (0, R.jsx)(Be, {
            url: A.data.onboarding_video_url
        }), e === `home` && (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsxs)(`section`, {
                className: `dash-card p-6 sm:p-8`,
                children: [(0, R.jsxs)(`div`, {
                    className: `flex items-center justify-between`,
                    children: [(0, R.jsx)(`h2`, {
                        className: `text-xl font-semibold`,
                        children: u.account
                    }), (0, R.jsx)(ve, {
                        className: `h-6 w-6 text-primary`
                    })]
                }), (0, R.jsxs)(`div`, {
                    className: `mt-6 grid gap-6 sm:grid-cols-2`,
                    children: [(0, R.jsxs)(`div`, {
                        children: [(0, R.jsx)(`p`, {
                            className: `dash-label`,
                            children: u.balance
                        }), (0, R.jsx)(`p`, {
                            className: `mt-2 break-all font-mono text-4xl font-semibold sm:text-5xl`,
                            children: m(U.data?.balance ?? B?.balance)
                        })]
                    }), (0, R.jsxs)(`div`, {
                        children: [(0, R.jsx)(`p`, {
                            className: `dash-label`,
                            children: u.equity
                        }), (0, R.jsx)(`p`, {
                            className: `mt-2 break-all font-mono text-4xl font-semibold sm:text-5xl`,
                            children: m(U.data?.equity ?? B?.equity)
                        })]
                    })]
                }), (0, R.jsx)(`div`, {
                    className: `mt-7 grid grid-cols-2 gap-4 border-t border-border pt-5`,
                    children: [
                        [`today`, U.data?.today],
                        [`month`, U.data?.month]
                    ].map(([e, t]) => (0, R.jsxs)(`div`, {
                        children: [(0, R.jsx)(`p`, {
                            className: `dash-label`,
                            children: e === `today` ? u.today : u.month
                        }), (0, R.jsx)(`p`, {
                            className: `mt-2 font-mono text-xl ${typeof t==`number`?t>=0?`text-profit`:`text-loss`:`text-muted-foreground`}`,
                            children: m(typeof t == `number` ? t : null)
                        })]
                    }, String(e)))
                }), B?.last_sync && (0, R.jsxs)(`p`, {
                    className: `mt-4 text-xs text-muted-foreground`,
                    children: [u.lastSync, `: `, new Intl.DateTimeFormat(p, {
                        dateStyle: `medium`,
                        timeStyle: `medium`
                    }).format(new Date(B.last_sync))]
                }), U.error && (0, R.jsx)(`p`, {
                    className: `mt-3 text-sm text-loss`,
                    children: u.unavailable
                })]
            }), (0, R.jsx)(`div`, {
                className: `grid gap-3 sm:grid-cols-3`,
                children: [{
                    to: `/dashboard/posiciones`,
                    label: u.positions,
                    Icon: le
                }, {
                    to: `/dashboard/facturas`,
                    label: u.invoices,
                    Icon: me
                }, {
                    to: `/dashboard/instalacion`,
                    label: u.install,
                    Icon: de
                }].map(e => (0, R.jsx)(k, {
                    asChild: !0,
                    variant: `outline`,
                    className: `h-20 justify-start gap-4`,
                    children: (0, R.jsxs)(a, {
                        to: e.to,
                        children: [(0, R.jsx)(e.Icon, {
                            className: `glow-icon h-7 w-7 text-primary`
                        }), e.label, (0, R.jsx)(x, {
                            className: `ml-auto h-4 w-4`
                        })]
                    })
                }, e.to))
            })]
        }), (e === `positions` || e === `home`) && (0, R.jsxs)(R.Fragment, {
            children: [(0, R.jsxs)(`section`, {
                className: `dash-card min-w-0 p-5`,
                children: [(0, R.jsx)(`h2`, {
                    className: `text-xl font-semibold`,
                    children: u.copiedOpen
                }), (0, R.jsx)(`div`, {
                    className: `mt-4 overflow-x-auto`,
                    children: (0, R.jsxs)(`table`, {
                        className: `w-full whitespace-nowrap text-left text-sm`,
                        children: [(0, R.jsx)(`thead`, {
                            className: `dash-label`,
                            children: (0, R.jsx)(`tr`, {
                                children: [u.symbol, u.side, u.lot, u.masterLot, u.age, u.floating, u.status].map(e => (0, R.jsx)(`th`, {
                                    className: `px-3 py-3`,
                                    children: e
                                }, e))
                            })
                        }), (0, R.jsxs)(`tbody`, {
                            children: [Je.map(({
                                p: e,
                                log: t,
                                master: n
                            }) => (0, R.jsxs)(`tr`, {
                                className: `border-t border-border`,
                                children: [(0, R.jsx)(`td`, {
                                    className: `px-3 py-4 font-medium`,
                                    children: e.symbol
                                }), (0, R.jsx)(`td`, {
                                    className: `px-3`,
                                    children: e.side === `buy` ? u.buy : u.sell
                                }), (0, R.jsx)(`td`, {
                                    className: `px-3 font-mono`,
                                    children: e.volume
                                }), (0, R.jsx)(`td`, {
                                    className: `px-3 font-mono`,
                                    children: n?.volume ?? `—`
                                }), (0, R.jsx)(`td`, {
                                    className: `px-3 font-mono`,
                                    children: e.open_time ? `${Math.max(0,Math.floor((Date.now()-Date.parse(e.open_time))/6e4))} ${u.minutes}` : `—`
                                }), (0, R.jsx)(`td`, {
                                    className: `px-3 font-mono ${e.profit+e.swap>=0?`text-profit`:`text-loss`}`,
                                    children: m(e.profit + e.swap)
                                }), (0, R.jsx)(`td`, {
                                    className: `px-3 text-success`,
                                    children: [`opened`, `modified`].includes(t.action) ? u.running : `—`
                                })]
                            }, e.ticket)), Ye.map(e => (0, R.jsxs)(`tr`, {
                                className: `border-t border-border text-warn`,
                                children: [(0, R.jsx)(`td`, {
                                    className: `px-3 py-4`,
                                    children: e.symbol
                                }), (0, R.jsx)(`td`, {
                                    className: `px-3`,
                                    children: e.side === `buy` ? u.buy : u.sell
                                }), (0, R.jsx)(`td`, {
                                    className: `px-3`,
                                    children: `—`
                                }), (0, R.jsx)(`td`, {
                                    className: `px-3 font-mono`,
                                    children: e.volume
                                }), (0, R.jsx)(`td`, {
                                    className: `px-3`,
                                    children: `—`
                                }), (0, R.jsx)(`td`, {
                                    className: `px-3`,
                                    children: `—`
                                }), (0, R.jsxs)(`td`, {
                                    className: `max-w-72 whitespace-normal px-3`,
                                    children: [u.notCopied, ` · `, Y.find(t => t.master_ticket === e.ticket && t.action === `skipped`)?.error ?? u.noReason]
                                })]
                            }, `missing-${e.ticket}`))]
                        })]
                    })
                }), !Je.length && !Ye.length && (0, R.jsx)(`p`, {
                    className: `py-6 text-muted-foreground`,
                    children: u.empty
                })]
            }), e === `positions` && (0, R.jsxs)(`section`, {
                className: `dash-card min-w-0 p-5`,
                children: [(0, R.jsxs)(`div`, {
                    className: `flex flex-wrap items-center justify-between gap-3`,
                    children: [(0, R.jsx)(`h2`, {
                        className: `text-xl font-semibold`,
                        children: u.copiedClosed
                    }), (0, R.jsxs)(`p`, {
                        className: `font-mono text-lg`,
                        children: [u.total, `: `, (0, R.jsx)(`span`, {
                            className: Z.total >= 0 ? `text-profit` : `text-loss`,
                            children: m(Z.total)
                        })]
                    })]
                }), (0, R.jsx)(`div`, {
                    className: `mt-4 overflow-x-auto`,
                    children: (0, R.jsxs)(`table`, {
                        className: `w-full whitespace-nowrap text-left text-sm`,
                        children: [(0, R.jsx)(`thead`, {
                            className: `dash-label`,
                            children: (0, R.jsx)(`tr`, {
                                children: [u.symbol, u.lot, u.result, u.closedAt].map(e => (0, R.jsx)(`th`, {
                                    className: `px-3 py-3`,
                                    children: e
                                }, e))
                            })
                        }), (0, R.jsx)(`tbody`, {
                            children: Z.rows.map(e => (0, R.jsxs)(`tr`, {
                                className: `border-t border-border`,
                                children: [(0, R.jsx)(`td`, {
                                    className: `px-3 py-4`,
                                    children: e.symbol
                                }), (0, R.jsx)(`td`, {
                                    className: `px-3 font-mono`,
                                    children: e.volume
                                }), (0, R.jsx)(`td`, {
                                    className: `px-3 font-mono ${e.result==null?``:e.result>=0?`text-profit`:`text-loss`}`,
                                    children: m(e.result)
                                }), (0, R.jsx)(`td`, {
                                    className: `px-3`,
                                    children: e.closeTime ? new Intl.DateTimeFormat(p, {
                                        dateStyle: `medium`,
                                        timeStyle: `short`
                                    }).format(new Date(e.closeTime)) : `—`
                                })]
                            }, e.id))
                        })]
                    })
                }), !Z.rows.length && (0, R.jsx)(`p`, {
                    className: `py-6 text-muted-foreground`,
                    children: u.empty
                })]
            }), (0, R.jsxs)(`section`, {
                className: `dash-card p-5 sm:p-7`,
                children: [(0, R.jsx)(`h2`, {
                    className: `text-xl font-semibold`,
                    children: u.settings
                }), B ? (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsxs)(`div`, {
                        className: `mt-5 grid gap-6 sm:grid-cols-2`,
                        children: [(0, R.jsxs)(`label`, {
                            className: `grid gap-3 text-sm`,
                            children: [u.settings, (0, R.jsxs)(D, {
                                value: H.mode,
                                onValueChange: e => J({
                                    mode: e === `fixed` ? `fixed` : `proportional`,
                                    fixed_lot: e === `fixed` ? H.fixed_lot ?? .01 : null
                                }),
                                children: [(0, R.jsx)(T, {
                                    children: (0, R.jsx)(E, {})
                                }), (0, R.jsxs)(w, {
                                    children: [(0, R.jsx)(C, {
                                        value: `proportional`,
                                        children: u.proportional
                                    }), (0, R.jsx)(C, {
                                        value: `fixed`,
                                        children: u.fixed
                                    })]
                                })]
                            })]
                        }), H.mode === `fixed` ? (0, R.jsxs)(`label`, {
                            className: `grid gap-3 text-sm`,
                            children: [u.fixed, (0, R.jsx)(ye, {
                                type: `number`,
                                min: `0.01`,
                                max: `5`,
                                step: `0.01`,
                                value: H.fixed_lot ?? .01,
                                onChange: e => J({
                                    fixed_lot: Number(e.target.value)
                                })
                            })]
                        }) : (0, R.jsxs)(`label`, {
                            className: `grid gap-4 text-sm`,
                            children: [u.multiplier, ` · `, (0, R.jsxs)(`span`, {
                                className: `font-mono text-live`,
                                children: [H.multiplier.toFixed(2), `×`]
                            }), (0, R.jsx)(je, {
                                "aria-label": u.multiplier,
                                min: .5,
                                max: 2,
                                step: .05,
                                value: [H.multiplier],
                                onValueChange: e => J({
                                    multiplier: e[0] ?? 1
                                })
                            })]
                        }), (0, R.jsxs)(`label`, {
                            className: `grid gap-3 text-sm`,
                            children: [u.belowMin, (0, R.jsxs)(D, {
                                value: H.below_min,
                                onValueChange: e => J({
                                    below_min: e === `skip` ? `skip` : `min`
                                }),
                                children: [(0, R.jsx)(T, {
                                    "data-testid": `copy-below-min`,
                                    children: (0, R.jsx)(E, {})
                                }), (0, R.jsxs)(w, {
                                    children: [(0, R.jsx)(C, {
                                        value: `min`,
                                        children: u.belowMinUse
                                    }), (0, R.jsx)(C, {
                                        value: `skip`,
                                        children: u.belowMinSkip
                                    })]
                                })]
                            }), (0, R.jsx)(`span`, {
                                className: `text-xs leading-relaxed text-muted-foreground`,
                                children: u.belowMinHint
                            })]
                        })]
                    }), !V && (0, R.jsxs)(`label`, {
                        className: `mt-5 flex items-start gap-3 text-sm leading-relaxed`,
                        children: [(0, R.jsx)(Te, {
                            checked: z,
                            onCheckedChange: e => Ve(e === !0)
                        }), (0, R.jsxs)(`span`, {
                            children: [u.manualRule, ` · `, (0, R.jsx)(a, {
                                to: `/condiciones`,
                                className: `text-primary underline`,
                                children: u.acceptManualRule
                            })]
                        })]
                    }), (0, R.jsxs)(`div`, {
                        className: `mt-6 flex flex-wrap gap-3`,
                        children: [(0, R.jsx)(k, {
                            disabled: W.isPending || !M && !!V || !V && !z,
                            onClick: () => W.mutate(H),
                            children: V ? u.save : u.connect
                        }), V && (0, R.jsx)(R.Fragment, {
                            children: (0, R.jsxs)(k, {
                                variant: `outline`,
                                disabled: W.isPending || V.paused_reason === `operacion_manual` || V.paused_reason === `cierre_manual` || !!V.unlinked_at || A.data?.paused_all && !V.paused,
                                onClick: () => W.mutate({
                                    ...H,
                                    paused: !V.paused
                                }),
                                children: [V.paused ? (0, R.jsx)(pe, {}) : (0, R.jsx)(fe, {}), V.paused ? u.resume : u.pause]
                            })
                        }), (0, R.jsx)(k, {
                            asChild: !0,
                            variant: `link`,
                            children: (0, R.jsx)(a, {
                                to: `/dashboard/riesgo`,
                                children: u.riskLimits
                            })
                        })]
                    })]
                }) : (0, R.jsx)(`p`, {
                    className: `mt-4 text-muted-foreground`,
                    children: u.installFirst
                })]
            })]
        }), (e === `invoices` || e === `home`) && (0, R.jsxs)(`section`, {
            className: `dash-card p-5`,
            children: [(0, R.jsx)(`h2`, {
                className: `text-xl font-semibold`,
                children: e === `invoices` ? u.cutHistory : u.invoices
            }), (0, R.jsx)(`p`, {
                className: `mt-3 text-xs leading-relaxed text-muted-foreground`,
                children: u.invoiceBasis
            }), (0, R.jsx)(`div`, {
                className: `mt-4 overflow-x-auto`,
                children: (0, R.jsxs)(`table`, {
                    className: `w-full whitespace-nowrap text-left text-sm`,
                    children: [(0, R.jsx)(`thead`, {
                        className: `dash-label`,
                        children: (0, R.jsxs)(`tr`, {
                            children: [
                                [u.month, u.net, u.hwm, u.feeLabel, u.status, u.due].map(e => (0, R.jsx)(`th`, {
                                    className: `px-3 py-3`,
                                    children: e
                                }, e)), (0, R.jsx)(`th`, {})
                            ]
                        })
                    }), (0, R.jsx)(`tbody`, {
                        children: K.map(e => (0, R.jsxs)(`tr`, {
                            className: `border-t border-border`,
                            children: [(0, R.jsx)(`td`, {
                                className: `px-3 py-4`,
                                children: e.period
                            }), (0, R.jsx)(`td`, {
                                className: `min-w-72 max-w-md whitespace-normal px-3 py-4`,
                                children: (0, R.jsx)(De, {
                                    invoice: e
                                })
                            }), (0, R.jsx)(`td`, {
                                className: `px-3 font-mono`,
                                children: m(e.hwm_before)
                            }), (0, R.jsxs)(`td`, {
                                className: `px-3 font-mono`,
                                children: [m(e.amount), ` · `, e.pct, `%`]
                            }), (0, R.jsx)(`td`, {
                                className: `px-3 ${[`overdue`,`blocked`].includes(e.status)?`text-warn`:e.status===`paid`?`text-success`:``}`,
                                children: Qe(e.status)
                            }), (0, R.jsx)(`td`, {
                                className: `px-3`,
                                children: new Intl.DateTimeFormat(p, {
                                    dateStyle: `medium`
                                }).format(new Date(e.due_at))
                            }), (0, R.jsxs)(`td`, {
                                className: `px-3`,
                                children: [(0, R.jsxs)(`div`, {
                                    className: `flex flex-wrap gap-2`,
                                    children: [
                                        [`pending`, `overdue`, `blocked`].includes(e.status) && (0, R.jsxs)(R.Fragment, {
                                            children: [(0, R.jsx)(k, {
                                                asChild: !0,
                                                size: `sm`,
                                                children: (0, R.jsx)(a, {
                                                    to: `/dashboard/pagar/$invoiceId`,
                                                    params: {
                                                        invoiceId: e.id
                                                    },
                                                    children: u.pay
                                                })
                                            }), (0, R.jsx)(k, {
                                                size: `sm`,
                                                variant: `outline`,
                                                onClick: () => I(e.id),
                                                children: u.automaticCrypto
                                            })]
                                        }), e.status === `verification` && (0, R.jsx)(k, {
                                            asChild: !0,
                                            size: `sm`,
                                            variant: `outline`,
                                            children: (0, R.jsx)(a, {
                                                to: `/dashboard/pagar/$invoiceId`,
                                                params: {
                                                    invoiceId: e.id
                                                },
                                                children: u.verification
                                            })
                                        }), e.status === `paid` && (0, R.jsxs)(k, {
                                            size: `sm`,
                                            variant: `outline`,
                                            onClick: () => void Me(e, u, p, B?.login ?? ``),
                                            children: [(0, R.jsx)(de, {}), u.downloadReceipt]
                                        }), e.proof_path && (0, R.jsx)(k, {
                                            size: `sm`,
                                            variant: `ghost`,
                                            disabled: We.isPending,
                                            onClick: () => We.mutate(e.id),
                                            children: u.viewProof
                                        })
                                    ]
                                }), e.review_note && (0, R.jsx)(`p`, {
                                    className: `mt-2 max-w-64 whitespace-normal text-xs text-loss`,
                                    children: e.review_note
                                })]
                            })]
                        }, e.id))
                    })]
                })
            }), !K.length && (0, R.jsx)(`p`, {
                className: `py-5 text-muted-foreground`,
                children: u.empty
            })]
        }), e === `notices` && (0, R.jsx)(`section`, {
            className: `dash-card p-5 sm:p-7`,
            children: (0, R.jsx)(ze, {
                notices: A.data?.notices ?? []
            })
        }), (e === `install` || e === `home` && !V) && (0, R.jsx)(ge, {
            ...B ? {
                accountId: B.id
            } : {}
        }), e === `method` && (0, R.jsx)(Re, {}), e === `learn` && (0, R.jsx)(`section`, {
            className: `space-y-5`,
            children: !A.data?.modo_academia || !A.data.settings.length ? (0, R.jsx)(`p`, {
                className: `text-muted-foreground`,
                children: u.academyDisabled
            }) : (0, R.jsx)(`div`, {
                className: `grid gap-4 sm:grid-cols-2`,
                children: [{
                    to: `/dashboard/academia`,
                    label: u.learn
                }, {
                    to: `/dashboard/graficos`,
                    label: t(d.s9522a3dfd28d)
                }, {
                    to: `/dashboard/graficos`,
                    label: `Replay`,
                    search: {
                        replay: !0
                    }
                }, {
                    to: `/dashboard/graficos`,
                    label: t(d.s6dcad81786c9),
                    search: {
                        clase: !0
                    }
                }, {
                    to: `/dashboard/en-vivo`,
                    label: t(d.s7a981c2defc3)
                }, {
                    to: `/dashboard/radar`,
                    label: `Radar`
                }, {
                    to: `/dashboard/consejos`,
                    label: `Vigía coach`
                }, {
                    to: `/dashboard/estrategias`,
                    label: t(d.s73181e29cdc1)
                }].map(e => (0, R.jsx)(k, {
                    asChild: !0,
                    className: `h-20 justify-between`,
                    variant: `outline`,
                    children: (0, R.jsxs)(a, {
                        to: e.to,
                        search: `search` in e ? e.search : {},
                        children: [e.label, (0, R.jsx)(x, {})]
                    })
                }, e.label))
            })
        }), (e === `support` || e === `home`) && (0, R.jsxs)(`section`, {
            className: `dash-card flex flex-wrap items-center justify-between gap-4 p-6`,
            children: [(0, R.jsxs)(`div`, {
                children: [(0, R.jsx)(`h2`, {
                    className: `text-xl font-semibold`,
                    children: u.support
                }), !A.data?.support_whatsapp && (0, R.jsx)(`p`, {
                    className: `mt-2 text-sm text-muted-foreground`,
                    children: u.supportMissing
                })]
            }), (0, R.jsxs)(`div`, {
                className: `flex flex-wrap gap-3`,
                children: [(0, R.jsxs)(k, {
                    variant: `outline`,
                    onClick: () => window.dispatchEvent(new CustomEvent(`vigia:open-advisor`)),
                    children: [(0, R.jsx)(ue, {
                        className: `text-ai`
                    }), u.chat]
                }), A.data?.support_whatsapp && (0, R.jsx)(k, {
                    asChild: !0,
                    children: (0, R.jsxs)(`a`, {
                        target: `_blank`,
                        rel: `noopener noreferrer`,
                        href: `https://wa.me/${A.data.support_whatsapp.replace(/\D/g,``)}`,
                        children: [u.whatsapp, (0, R.jsx)(x, {})]
                    })
                })]
            })]
        }), (0, R.jsx)(`footer`, {
            className: `border-t border-border py-5 text-xs leading-relaxed text-muted-foreground`,
            children: u.risk
        }), (0, R.jsx)(we, {
            open: !!F,
            onOpenChange: e => {
                e || I(null)
            },
            children: (0, R.jsxs)(xe, {
                children: [(0, R.jsx)(Se, {
                    children: u.automaticCrypto
                }), (0, R.jsx)(Ce, {
                    children: u.paymentMethod
                }), G.data?.ok ? G.data.medios.map(e => (0, R.jsxs)(k, {
                    variant: `outline`,
                    disabled: He.isPending,
                    onClick: () => He.mutate(e.medio),
                    children: [e.nombre, ` · `, e.red]
                }, e.medio)) : (0, R.jsx)(`p`, {
                    className: `text-muted-foreground`,
                    children: G.isPending ? u.loading : u.unavailable
                })]
            })
        })]
    })
}
export {
    z as t
};