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
} from "./useMutation-CPeVjqYG.js";
import {
    n as s
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    i as c
} from "./i18n-2qSmU8WZ.js";
import {
    t as l
} from "./circle-check-IMNTL8B6.js";
import {
    t as u
} from "./copy-lYOH-T7J.js";
import {
    t as d
} from "./refresh-cw-C8_ZnEoi.js";
import {
    t as f
} from "./send-ISLLsZFH.js";
import {
    t as p
} from "./shield-check-D4pQgpzf.js";
import {
    t as m
} from "./triangle-alert-C8-780wK.js";
import {
    t as h
} from "./upload-CTOnM6lB.js";
import {
    t as g
} from "./button-D_zBAAAP.js";
import {
    t as _
} from "./input-Dd2LDwMy.js";
import {
    t as v
} from "./copy-mUiKIENH.js";
import {
    d as y,
    l as b,
    v as x,
    y as S
} from "./CopyFee-3cRYvSYe.js";
import {
    t as C
} from "./esm-kPXZEgxX.js";
var w = e(t(), 1),
    T = n();

function E({
    methods: e
}) {
    let {
        locale: t
    } = c(), n = v(t);
    return e.length ? (0, T.jsx)(`div`, {
        className: `grid gap-3`,
        children: e.map(e => (0, T.jsxs)(`article`, {
            className: `rounded-xl border border-border bg-background/30 p-4`,
            children: [(0, T.jsxs)(`div`, {
                className: `flex flex-wrap items-start justify-between gap-3`,
                children: [(0, T.jsxs)(`div`, {
                    children: [(0, T.jsx)(`h3`, {
                        className: `font-medium`,
                        children: e.name
                    }), (0, T.jsx)(`p`, {
                        className: `mt-1 text-xs text-muted-foreground`,
                        children: n[e.kind]
                    })]
                }), (0, T.jsxs)(g, {
                    type: `button`,
                    size: `sm`,
                    variant: `outline`,
                    onClick: async () => {
                        await navigator.clipboard.writeText(e.detail), r.success(n.codeCopied)
                    },
                    children: [(0, T.jsx)(u, {}), n.copy]
                })]
            }), (0, T.jsx)(`p`, {
                className: `mt-3 break-all font-mono text-sm`,
                children: e.detail
            }), e.instructions && (0, T.jsx)(`p`, {
                className: `mt-2 whitespace-pre-wrap text-sm text-muted-foreground`,
                children: e.instructions
            })]
        }, e.id))
    }) : (0, T.jsx)(`p`, {
        className: `text-sm text-muted-foreground`,
        children: n.empty
    })
}

function D({
    invoice: e,
    methods: t
}) {
    let {
        locale: n
    } = c(), l = v(n), u = s(), d = a(b), f = a(x), [p, m] = (0, w.useState)(!1), [y, S] = (0, w.useState)(null), [C, D] = (0, w.useState)(``), O = o({
        mutationFn: async () => {
            if (!y || C.trim().length < 2) throw Error(l.unavailable);
            let t = await d({
                    data: {
                        id: e.id,
                        fileName: y.name,
                        mime: y.type,
                        size: y.size
                    }
                }),
                n = await i.storage.from(`copy-proofs`).uploadToSignedUrl(t.path, t.token, y, {
                    contentType: y.type
                });
            if (n.error) throw Error(n.error.message);
            await f({
                data: {
                    id: e.id,
                    path: t.path,
                    reference: C
                }
            })
        },
        onSuccess: () => {
            m(!1), S(null), D(``), r.success(l.proofUploaded), u.invalidateQueries({
                queryKey: [`copy-panel`]
            }), u.invalidateQueries({
                queryKey: [`copy-access`]
            })
        },
        onError: e => r.error(e.message)
    });
    return (0, T.jsxs)(`div`, {
        className: `space-y-4`,
        children: [(0, T.jsx)(E, {
            methods: t
        }), e.review_note && (0, T.jsxs)(`p`, {
            className: `rounded-lg border border-loss/40 bg-loss/10 p-3 text-sm text-loss`,
            children: [l.proofRejectedNote, `: `, e.review_note]
        }), e.status === `verification` ? (0, T.jsxs)(`p`, {
            className: `rounded-lg border border-primary/30 bg-primary/10 p-3 text-sm`,
            children: [l.proofPending, e.proof_reference ? ` · ${e.proof_reference}` : ``]
        }) : (0, T.jsx)(T.Fragment, {
            children: p ? (0, T.jsxs)(`form`, {
                className: `space-y-3 rounded-xl border border-border p-4`,
                onSubmit: e => {
                    e.preventDefault(), O.mutate()
                },
                children: [(0, T.jsxs)(`label`, {
                    className: `grid gap-2 text-sm`,
                    children: [l.proofFile, (0, T.jsx)(_, {
                        required: !0,
                        type: `file`,
                        accept: `.png,.jpg,.jpeg,.webp,.pdf`,
                        onChange: e => S(e.target.files?.[0] ?? null)
                    })]
                }), (0, T.jsxs)(`label`, {
                    className: `grid gap-2 text-sm`,
                    children: [l.proofReference, (0, T.jsx)(_, {
                        required: !0,
                        minLength: 2,
                        maxLength: 200,
                        value: C,
                        onChange: e => D(e.target.value)
                    })]
                }), (0, T.jsxs)(`div`, {
                    className: `flex gap-2`,
                    children: [(0, T.jsx)(g, {
                        type: `submit`,
                        disabled: !y || O.isPending,
                        children: O.isPending ? l.loading : l.sendProof
                    }), (0, T.jsx)(g, {
                        type: `button`,
                        variant: `ghost`,
                        onClick: () => m(!1),
                        children: l.cancel
                    })]
                })]
            }) : (0, T.jsxs)(g, {
                type: `button`,
                variant: `outline`,
                onClick: () => m(!0),
                children: [(0, T.jsx)(h, {}), l.sendProof]
            })
        })]
    })
}
var O = [`application/pdf`, `image/png`, `image/jpeg`, `image/webp`];

function k({
    invoice: e,
    methods: t,
    onReceipt: n
}) {
    let {
        locale: h,
        fill: x
    } = c(), E = v(h), k = s(), A = a(S), j = a(y), M = a(b), N = t.filter(e => e.kind === `crypto` && e.network), P = t.filter(e => !(e.kind === `crypto` && e.network)), [F, I] = (0, w.useState)(``), [L, R] = (0, w.useState)(``), [z, B] = (0, w.useState)(null), [V, H] = (0, w.useState)(!1), U = N.find(e => e.id === F) ?? N[0], W = `${e.amount.toFixed(2)} USDT`, G = () => {
        k.invalidateQueries({
            queryKey: [`copy-panel`]
        }), k.invalidateQueries({
            queryKey: [`copy-access`]
        }), k.invalidateQueries({
            queryKey: [`copy-admin`]
        })
    }, K = async (e, t) => {
        await navigator.clipboard.writeText(e), r.success(t)
    }, q = e => e && e in E.txReasons ? E.txReasons[e] : ``, J = o({
        mutationFn: async () => {
            if (!U) throw Error(E.unavailable);
            let t;
            if (z) {
                let n = O.find(e => e === z.type);
                if (!n) throw Error(E.unavailable);
                let r = await M({
                        data: {
                            id: e.id,
                            fileName: z.name,
                            mime: n,
                            size: z.size
                        }
                    }),
                    a = await i.storage.from(`copy-proofs`).uploadToSignedUrl(r.path, r.token, z, {
                        contentType: z.type
                    });
                if (a.error) throw Error(a.error.message);
                t = r.path
            }
            let n = await A({
                data: {
                    id: e.id,
                    method_id: U.id,
                    hash: L,
                    ...t ? {
                        path: t
                    } : {}
                }
            });
            if (!n.ok) throw Error(n.error === `hash_used` ? E.payHashUsed : x(E.payHashInvalid, {
                network: U.network ?? ``
            }));
            return n
        },
        onSuccess: e => {
            R(``), B(null), r.success(e.status === `paid` ? E.payPaid : E.payVerifying), G()
        },
        onError: e => r.error(e.message)
    }), Y = o({
        mutationFn: () => j({
            data: {
                id: e.id
            }
        }),
        onSuccess: e => {
            e.status === `paid` ? r.success(E.payPaid) : r.message(q(e.reason) || E.payVerifying), G()
        },
        onError: e => r.error(e.message)
    });
    return e.status === `paid` ? (0, T.jsxs)(`div`, {
        className: `flex flex-wrap items-center justify-between gap-4 rounded-xl border border-success/40 bg-success/10 p-5`,
        children: [(0, T.jsxs)(`p`, {
            className: `flex items-center gap-3 font-medium`,
            children: [(0, T.jsx)(l, {
                className: `h-6 w-6 shrink-0 text-success`
            }), E.payPaid]
        }), n && (0, T.jsx)(g, {
            variant: `outline`,
            onClick: n,
            children: E.downloadReceipt
        })]
    }) : e.status === `zero` ? (0, T.jsx)(`p`, {
        className: `text-muted-foreground`,
        children: E.zero
    }) : e.status === `verification` ? (0, T.jsxs)(`div`, {
        className: `space-y-4 rounded-xl border border-primary/40 bg-primary/10 p-5`,
        children: [(0, T.jsxs)(`p`, {
            className: `flex items-start gap-3 text-lg font-medium`,
            children: [(0, T.jsx)(p, {
                className: `mt-0.5 h-6 w-6 shrink-0 text-primary`
            }), E.payVerifying]
        }), e.tx_hash ? (0, T.jsxs)(T.Fragment, {
            children: [(0, T.jsxs)(`p`, {
                className: `break-all font-mono text-xs text-muted-foreground`,
                children: [e.network, ` · `, e.tx_hash]
            }), (0, T.jsxs)(`p`, {
                className: `text-sm leading-relaxed`,
                children: [e.verify_mode === `manual` ? E.payManual : E.payAuto, q(e.verify_note) ? ` ${q(e.verify_note)}` : ``]
            }), (0, T.jsxs)(g, {
                variant: `outline`,
                disabled: Y.isPending,
                onClick: () => Y.mutate(),
                children: [(0, T.jsx)(d, {
                    className: Y.isPending ? `animate-spin` : ``
                }), E.payRecheck]
            })]
        }) : (0, T.jsxs)(`p`, {
            className: `text-sm`,
            children: [E.proofPending, e.proof_reference ? ` · ${e.proof_reference}` : ``]
        })]
    }) : t.length ? (0, T.jsxs)(`div`, {
        className: `space-y-5`,
        children: [e.review_note && (0, T.jsxs)(`p`, {
            className: `rounded-lg border border-loss/40 bg-loss/10 p-3 text-sm text-loss`,
            children: [E.proofRejectedNote, `: `, e.review_note]
        }), U && (0, T.jsxs)(`form`, {
            className: `space-y-5`,
            onSubmit: e => {
                e.preventDefault(), J.mutate()
            },
            children: [N.length > 1 && (0, T.jsxs)(`div`, {
                children: [(0, T.jsx)(`p`, {
                    className: `dash-label`,
                    children: E.payChoose
                }), (0, T.jsx)(`div`, {
                    className: `mt-2 flex flex-wrap gap-2`,
                    children: N.map(e => (0, T.jsxs)(g, {
                        type: `button`,
                        variant: e.id === U.id ? `default` : `outline`,
                        onClick: () => I(e.id),
                        children: [e.name, ` · `, e.network]
                    }, e.id))
                })]
            }), (0, T.jsxs)(`div`, {
                className: `grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start`,
                children: [(0, T.jsxs)(`div`, {
                    className: `min-w-0 space-y-4`,
                    children: [(0, T.jsxs)(`div`, {
                        children: [(0, T.jsx)(`p`, {
                            className: `dash-label`,
                            children: E.payExact
                        }), (0, T.jsxs)(`div`, {
                            className: `mt-1 flex flex-wrap items-center gap-3`,
                            children: [(0, T.jsx)(`p`, {
                                className: `font-mono text-3xl font-semibold sm:text-4xl`,
                                children: W
                            }), (0, T.jsxs)(g, {
                                type: `button`,
                                size: `sm`,
                                variant: `outline`,
                                onClick: () => K(e.amount.toFixed(2), E.codeCopied),
                                children: [(0, T.jsx)(u, {}), E.copy]
                            })]
                        })]
                    }), (0, T.jsxs)(`div`, {
                        children: [(0, T.jsx)(`p`, {
                            className: `dash-label`,
                            children: E.payNetwork
                        }), (0, T.jsx)(`p`, {
                            className: `mt-1 inline-flex rounded-lg border border-primary bg-primary/15 px-4 py-2 font-mono text-xl font-semibold text-primary`,
                            children: U.network
                        }), (0, T.jsx)(`p`, {
                            className: `mt-1 text-sm text-muted-foreground`,
                            children: U.name
                        })]
                    }), (0, T.jsxs)(`div`, {
                        children: [(0, T.jsx)(`p`, {
                            className: `dash-label`,
                            children: E.payAddress
                        }), (0, T.jsx)(`p`, {
                            className: `mt-1 break-all font-mono text-sm`,
                            children: U.detail
                        }), (0, T.jsxs)(g, {
                            type: `button`,
                            size: `sm`,
                            variant: `outline`,
                            className: `mt-2`,
                            onClick: () => K(U.detail, E.addressCopied),
                            children: [(0, T.jsx)(u, {}), E.copy]
                        })]
                    })]
                }), (0, T.jsxs)(`figure`, {
                    className: `mx-auto w-fit rounded-xl bg-white p-3`,
                    children: [(0, T.jsx)(C, {
                        value: U.detail,
                        size: 168,
                        marginSize: 1,
                        "aria-label": E.payScan
                    }), (0, T.jsx)(`figcaption`, {
                        className: `mt-2 max-w-[168px] text-center text-xs text-neutral-600`,
                        children: E.payScan
                    })]
                })]
            }), (0, T.jsxs)(`p`, {
                role: `alert`,
                className: `flex items-start gap-3 rounded-xl border border-loss bg-loss/10 p-4 font-medium text-loss`,
                children: [(0, T.jsx)(m, {
                    className: `mt-0.5 h-5 w-5 shrink-0`
                }), x(E.payWarn, {
                    network: U.network ?? ``
                })]
            }), U.instructions && (0, T.jsx)(`p`, {
                className: `whitespace-pre-wrap text-sm text-muted-foreground`,
                children: U.instructions
            }), (0, T.jsxs)(`label`, {
                className: `grid gap-2 text-sm`,
                children: [E.payHash, (0, T.jsx)(_, {
                    required: !0,
                    minLength: 6,
                    maxLength: 200,
                    autoComplete: `off`,
                    spellCheck: !1,
                    className: `font-mono`,
                    value: L,
                    onChange: e => R(e.target.value)
                })]
            }), (0, T.jsxs)(`label`, {
                className: `grid gap-2 text-sm`,
                children: [E.payShot, (0, T.jsx)(_, {
                    type: `file`,
                    accept: `.png,.jpg,.jpeg,.webp,.pdf`,
                    onChange: e => B(e.target.files?.[0] ?? null)
                })]
            }), (0, T.jsxs)(g, {
                type: `submit`,
                size: `lg`,
                disabled: J.isPending || L.trim().length < 6,
                children: [(0, T.jsx)(f, {}), J.isPending ? E.loading : E.paySent]
            })]
        }), P.length > 0 && (U && !V ? (0, T.jsx)(g, {
            variant: `link`,
            className: `h-auto px-0`,
            onClick: () => H(!0),
            children: E.payOther
        }) : (0, T.jsx)(D, {
            invoice: e,
            methods: P
        }))]
    }) : (0, T.jsx)(`p`, {
        className: `rounded-xl border border-border p-5 text-muted-foreground`,
        children: E.payNoMethods
    })
}
export {
    k as t
};