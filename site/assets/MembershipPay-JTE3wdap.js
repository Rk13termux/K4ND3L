const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/jspdf.es.min-BtWKl28X.js", "assets/rolldown-runtime-Dd_uD5pT.js", "assets/preload-helper-Czpn1I53.js", "assets/typeof-B5XbjTb1.js"]))) => i.map(i => d[i]);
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
    t as o
} from "./useServerFn-DeGsIdPT.js";
import {
    t as s
} from "./useQuery-DZX1ORc6.js";
import {
    t as c
} from "./useMutation-CPeVjqYG.js";
import {
    n as l
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    i as u
} from "./i18n-2qSmU8WZ.js";
import {
    t as d
} from "./preload-helper-Czpn1I53.js";
import {
    a as f,
    c as p,
    m
} from "./membership.functions-vWmhYACh.js";
import {
    t as h
} from "./copy-lYOH-T7J.js";
import {
    t as g
} from "./download-DxkM6OZh.js";
import {
    t as _
} from "./shield-check-D4pQgpzf.js";
import {
    t as v
} from "./button-D_zBAAAP.js";
import {
    t as y
} from "./input-Dd2LDwMy.js";
import {
    t as b
} from "./model-CcT6i-YR.js";
import {
    t as x
} from "./esm-kPXZEgxX.js";
var S = e(t(), 1),
    C = n(),
    w = [`application/pdf`, `image/png`, `image/jpeg`, `image/webp`];

function T(e = !0) {
    let t = o(f);
    return s({
        queryKey: [`membership`],
        queryFn: () => t(),
        enabled: e,
        refetchInterval: 6e4
    })
}
var E = {
    trial: `text-primary`,
    active: `text-success`,
    exempt: `text-success`,
    verification: `text-primary`,
    grace: `text-warn`,
    pending: `text-loss`
};

function D({
    hideNoMethod: e = !1
} = {}) {
    let {
        locale: t,
        fill: n
    } = u(), a = b(t).member, s = l(), f = T(), D = o(p), O = o(m), [k, A] = (0, S.useState)(``), [j, M] = (0, S.useState)(null), [N, P] = (0, S.useState)(``), F = f.data?.membership, I = e => new Intl.DateTimeFormat(t, {
        dateStyle: `long`
    }).format(new Date(e)), L = async e => {
        await navigator.clipboard.writeText(e), r.success(a.copied)
    }, R = F?.methods.find(e => e.id === N) ?? F?.methods[0], z = c({
        mutationFn: async () => {
            if (k.trim().length < 6) throw Error(a.errors.hash);
            if (!R) throw Error(a.errors.method);
            let e;
            if (j) {
                if (!w.includes(j.type) || j.size > 5242880) throw Error(a.errors.file);
                let t = await D({
                    data: {
                        mime: j.type,
                        size: j.size,
                        kind: `membership`
                    }
                });
                if ((await i.storage.from(`copy-proofs`).uploadToSignedUrl(t.path, t.token, j, {
                        contentType: j.type
                    })).error) throw Error(a.errors.file);
                e = t.path
            }
            let t = await O({
                data: {
                    hash: k.trim(),
                    methodId: R.id,
                    ...e ? {
                        path: e
                    } : {}
                }
            });
            if (!t.ok) throw Error(a.errors[t.cause])
        },
        onSuccess: async () => {
            A(``), M(null), r.success(a.sentOk), await s.invalidateQueries({
                queryKey: [`membership`]
            })
        },
        onError: e => r.error(e.message || a.errors.generic)
    });
    async function B(e) {
        if (!F) return;
        let {
            jsPDF: t
        } = await d(async () => {
            let {
                jsPDF: e
            } = await import(`./jspdf.es.min-BtWKl28X.js`);
            return {
                jsPDF: e
            }
        }, __vite__mapDeps([0, 1, 2, 3])), n = new t, r = 28;
        n.setFontSize(20), n.text(`TradeCampus`, 20, r), r += 10, n.setFontSize(13), n.text(a.receiptTitle, 20, r), r += 14, n.setFontSize(11);
        let i = [
            [a.receiptNumber, e.id.slice(0, 8).toUpperCase()],
            [a.receiptStudent, F.studentName],
            [a.receiptAcademy, F.academyName],
            [a.amount, `${Number(e.amount)} USD`],
            [a.network, e.method_name],
            [a.hash, e.tx_hash],
            [a.receiptDate, e.paid_at ? I(e.paid_at) : ``],
            [a.receiptPeriod, e.period_start && e.period_end ? `${I(e.period_start)} – ${I(e.period_end)}` : ``]
        ];
        for (let [e, t] of i) n.setTextColor(110), n.text(e, 20, r), n.setTextColor(20), n.text(n.splitTextToSize(t, 120), 70, r), r += t.length > 60 ? 16 : 9;
        n.save(`tradecampus-${e.id.slice(0,8)}.pdf`)
    }
    if (f.isError) return (0, C.jsx)(`p`, {
        className: `text-sm text-muted-foreground`,
        children: a.errors.generic
    });
    if (!F) return f.isPending ? (0, C.jsx)(`div`, {
        className: `h-40 animate-pulse rounded-xl bg-muted/40`
    }) : (0, C.jsx)(`p`, {
        className: `dash-card p-6`,
        children: `Tu acceso como master o administrador ya está incluido. No necesitas pagar.`
    });
    let V = F.payments[0],
        H = F.state !== `exempt` && F.state !== `verification`;
    return (0, C.jsxs)(`div`, {
        className: `grid gap-6`,
        children: [(0, C.jsxs)(`section`, {
            className: `dash-card flex flex-wrap items-center justify-between gap-4 p-6`,
            children: [(0, C.jsxs)(`div`, {
                className: `min-w-0`,
                children: [(0, C.jsx)(`p`, {
                    className: `text-xs uppercase tracking-widest text-muted-foreground`,
                    children: F.academyName
                }), (0, C.jsx)(`p`, {
                    className: `mt-1 text-2xl font-semibold ${E[F.state]}`,
                    children: a.states[F.state]
                }), (0, C.jsx)(`p`, {
                    className: `mt-1 text-sm text-muted-foreground`,
                    children: F.state === `exempt` ? a.exemptText : F.state === `trial` ? n(a.trialUntil, {
                        date: I(F.trialEndsAt)
                    }) : F.state === `verification` ? a.verifyingText : F.paidUntil && F.state !== `pending` ? n(F.state === `grace` ? a.graceLeft : a.paidUntil, {
                        date: I(F.paidUntil),
                        days: F.daysLeft
                    }) : n(a.pendingText, {
                        academy: F.academyName
                    })
                })]
            }), F.state !== `exempt` && (0, C.jsxs)(`p`, {
                className: `font-mono text-3xl font-semibold`,
                children: [F.price, ` USD`, (0, C.jsxs)(`span`, {
                    className: `text-sm font-normal text-muted-foreground`,
                    children: [` `, a.perMonth]
                })]
            })]
        }), V?.status === `rejected` && H && (0, C.jsxs)(`p`, {
            className: `rounded-lg border border-loss/40 bg-loss/10 p-4 text-sm`,
            children: [(0, C.jsxs)(`strong`, {
                children: [a.rejected, `.`]
            }), ` `, a.rejectedNote, `: `, V.review_note]
        }), F.state === `verification` && (0, C.jsxs)(`p`, {
            className: `flex items-start gap-3 rounded-lg border border-primary/30 bg-primary/10 p-4 text-sm`,
            children: [(0, C.jsx)(_, {
                className: `mt-0.5 h-5 w-5 shrink-0 text-primary`
            }), (0, C.jsxs)(`span`, {
                children: [(0, C.jsxs)(`strong`, {
                    children: [a.verifying, `.`]
                }), ` `, a.verifyingText]
            })]
        }), H && (R ? (0, C.jsxs)(`section`, {
            className: `dash-card p-6`,
            children: [(0, C.jsx)(`h2`, {
                className: `text-xl font-semibold`,
                children: a.payTitle
            }), (0, C.jsxs)(`div`, {
                className: `mt-5 grid gap-6 md:grid-cols-[auto_minmax(0,1fr)]`,
                children: [(0, C.jsx)(`div`, {
                    className: `mx-auto rounded-xl bg-white p-3 md:mx-0`,
                    children: (0, C.jsx)(x, {
                        value: R.detail,
                        size: 168
                    })
                }), (0, C.jsxs)(`dl`, {
                    className: `grid content-start gap-4 text-sm`,
                    children: [(0, C.jsxs)(`div`, {
                        children: [(0, C.jsx)(`dt`, {
                            className: `text-muted-foreground`,
                            children: a.amount
                        }), (0, C.jsxs)(`dd`, {
                            className: `mt-1 flex items-center gap-2 font-mono text-2xl font-semibold`,
                            children: [F.price, ` USDT`, (0, C.jsx)(v, {
                                type: `button`,
                                size: `icon`,
                                variant: `ghost`,
                                "aria-label": a.copy,
                                onClick: () => L(String(F.price)),
                                children: (0, C.jsx)(h, {})
                            })]
                        })]
                    }), (0, C.jsxs)(`div`, {
                        children: [(0, C.jsx)(`dt`, {
                            className: `text-muted-foreground`,
                            children: a.network
                        }), (0, C.jsx)(`dd`, {
                            className: `mt-1`,
                            children: F.methods.length > 1 ? (0, C.jsx)(`select`, {
                                className: `h-11 w-full rounded-md border border-input bg-background px-3`,
                                value: R.id,
                                onChange: e => P(e.target.value),
                                children: F.methods.map(e => (0, C.jsx)(`option`, {
                                    value: e.id,
                                    children: e.name
                                }, e.id))
                            }) : (0, C.jsx)(`span`, {
                                className: `font-medium`,
                                children: R.name
                            })
                        })]
                    }), (0, C.jsxs)(`div`, {
                        children: [(0, C.jsx)(`dt`, {
                            className: `text-muted-foreground`,
                            children: a.address
                        }), (0, C.jsxs)(`dd`, {
                            className: `mt-1 flex items-center gap-2`,
                            children: [(0, C.jsx)(`span`, {
                                className: `min-w-0 break-all font-mono`,
                                children: R.detail
                            }), (0, C.jsxs)(v, {
                                type: `button`,
                                size: `sm`,
                                variant: `outline`,
                                className: `shrink-0`,
                                onClick: () => L(R.detail),
                                children: [(0, C.jsx)(h, {}), a.copy]
                            })]
                        })]
                    }), (0, C.jsx)(`p`, {
                        className: `text-muted-foreground`,
                        children: n(a.exact, {
                            amount: F.price
                        })
                    }), R.instructions && (0, C.jsx)(`p`, {
                        className: `whitespace-pre-wrap text-muted-foreground`,
                        children: R.instructions
                    })]
                })]
            }), (0, C.jsxs)(`form`, {
                className: `mt-6 grid gap-4 border-t border-border pt-6`,
                onSubmit: e => {
                    e.preventDefault(), z.mutate()
                },
                children: [(0, C.jsxs)(`label`, {
                    className: `grid gap-2 text-sm`,
                    children: [a.hash, (0, C.jsx)(y, {
                        required: !0,
                        minLength: 6,
                        maxLength: 200,
                        value: k,
                        onChange: e => A(e.target.value),
                        className: `font-mono`,
                        autoComplete: `off`
                    }), (0, C.jsx)(`span`, {
                        className: `text-xs text-muted-foreground`,
                        children: a.hashHint
                    })]
                }), (0, C.jsxs)(`label`, {
                    className: `grid gap-2 text-sm`,
                    children: [a.capture, (0, C.jsx)(y, {
                        type: `file`,
                        accept: `.png,.jpg,.jpeg,.webp,.pdf`,
                        onChange: e => M(e.target.files?.[0] ?? null)
                    })]
                }), (0, C.jsx)(v, {
                    type: `submit`,
                    size: `lg`,
                    disabled: z.isPending,
                    children: z.isPending ? a.sending : a.sent
                })]
            })]
        }) : !e && (0, C.jsx)(`p`, {
            className: `dash-card p-6 text-sm text-muted-foreground`,
            children: a.noMethod
        })), (0, C.jsxs)(`section`, {
            className: `dash-card p-6`,
            children: [(0, C.jsx)(`h2`, {
                className: `text-lg font-semibold`,
                children: a.history
            }), F.payments.length ? (0, C.jsx)(`ul`, {
                className: `mt-4 divide-y divide-border`,
                children: F.payments.map(e => (0, C.jsxs)(`li`, {
                    className: `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 text-sm`,
                    children: [(0, C.jsxs)(`div`, {
                        className: `min-w-0`,
                        children: [(0, C.jsxs)(`p`, {
                            className: `font-medium`,
                            children: [Number(e.amount), ` USD · `, a.payStatus[e.status] ?? e.status]
                        }), (0, C.jsxs)(`p`, {
                            className: `truncate font-mono text-xs text-muted-foreground`,
                            children: [I(e.submitted_at), ` · `, e.tx_hash]
                        })]
                    }), e.status === `paid` && (0, C.jsxs)(v, {
                        type: `button`,
                        size: `sm`,
                        variant: `outline`,
                        onClick: () => {
                            B(e)
                        },
                        children: [(0, C.jsx)(g, {}), a.receipt]
                    })]
                }, e.id))
            }) : (0, C.jsx)(`p`, {
                className: `mt-3 text-sm text-muted-foreground`,
                children: a.noHistory
            })]
        })]
    })
}

function O({
    m: e
}) {
    let {
        locale: t,
        fill: n
    } = u(), r = b(t).member, i = e.state === `trial` ? e.daysLeft <= 1 ? r.trialLast : n(r.trialLeft, {
        days: e.daysLeft
    }) : e.reminder === `grace` ? n(r.graceLeft, {
        days: e.daysLeft
    }) : e.reminder === `today` ? r.expiresToday : e.reminder === `soon` ? n(r.expiresSoon, {
        days: e.daysLeft
    }) : null;
    return i ? (0, C.jsxs)(`div`, {
        className: `mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-xl border px-4 py-2.5 text-sm ${e.reminder?`border-warn/40 bg-warn/10`:`border-border bg-background/40 text-muted-foreground`}`,
        children: [(0, C.jsx)(`span`, {
            children: i
        }), e.showActivate && (0, C.jsx)(a, {
            to: `/dashboard/suscripcion`,
            className: `font-semibold text-primary hover:underline`,
            children: e.state === `trial` ? r.activate : r.renew
        })]
    }) : null
}
export {
    D as n, T as r, O as t
};