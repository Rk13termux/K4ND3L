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
    a as d,
    i as f,
    o as p,
    r as m
} from "./copy-panel.functions-BX3rsNCj.js";
import {
    o as h
} from "./start-Bi3ojV1t.js";
import {
    t as g
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as _
} from "./arrow-up-right-Cew82Fai.js";
import {
    t as v
} from "./check-DUzLft2-.js";
import {
    i as y,
    n as b,
    o as x,
    s as S,
    t as C
} from "./select-DBx0do0-.js";
import {
    t as w
} from "./copy-lYOH-T7J.js";
import {
    t as T
} from "./download-DxkM6OZh.js";
import {
    t as E
} from "./monitor-CIdYRtzC.js";
import {
    t as D
} from "./button-D_zBAAAP.js";
import {
    t as O
} from "./copy-mUiKIENH.js";
import {
    i as k,
    n as A,
    r as j,
    t as M
} from "./tabs-BToSndFP.js";
import {
    t as N
} from "./checkbox-KUCfBMDi.js";
import {
    t as P
} from "./ea.functions-B4Ubh8Ew.js";
var F = g(`server`, [
        [`rect`, {
            width: `20`,
            height: `8`,
            x: `2`,
            y: `2`,
            rx: `2`,
            ry: `2`,
            key: `ngkwjq`
        }],
        [`rect`, {
            width: `20`,
            height: `8`,
            x: `2`,
            y: `14`,
            rx: `2`,
            ry: `2`,
            key: `iecqi9`
        }],
        [`line`, {
            x1: `6`,
            x2: `6.01`,
            y1: `6`,
            y2: `6`,
            key: `16zg32`
        }],
        [`line`, {
            x1: `6`,
            x2: `6.01`,
            y1: `18`,
            y2: `18`,
            key: `nzw8ys`
        }]
    ]),
    I = e(t(), 1);

function L(e, t) {
    return e.replace(`{link}`, t.partner_link).replace(`{code}`, t.partner_code)
}
var R = n();

function z({
    url: e
}) {
    let {
        locale: t
    } = u(), n = O(t), i = e.replace(/^https:\/\//, ``).replace(/\/$/, ``);
    return (0, R.jsxs)(`div`, {
        className: `flex min-w-0 flex-wrap items-center gap-x-2 text-xs text-muted-foreground`,
        children: [(0, R.jsx)(`span`, {
            className: `min-w-0 break-all`,
            children: n.linkFallback.replace(`{url}`, i)
        }), (0, R.jsxs)(D, {
            type: `button`,
            variant: `ghost`,
            size: `sm`,
            className: `h-8 px-2`,
            "aria-label": n.copy,
            onClick: async () => {
                try {
                    await navigator.clipboard.writeText(e), r.success(n.addressCopied)
                } catch {
                    r.error(n.unavailable)
                }
            },
            children: [(0, R.jsx)(w, {
                className: `h-3.5 w-3.5`
            }), n.copy]
        })]
    })
}

function B({
    config: e,
    accountId: t
}) {
    let {
        locale: n
    } = u(), m = O(n), h = l(), g = o(d), v = o(f), T = o(p), [E, P] = (0, I.useState)(!1), [F, B] = (0, I.useState)(``);
    (0, I.useEffect)(() => {
        let e = !0;
        return i.auth.getUser().then(({
            data: t
        }) => {
            e && P(!!t.user)
        }), () => {
            e = !1
        }
    }, []);
    let V = s({
            queryKey: [`copy-public`],
            queryFn: () => g(),
            enabled: !e,
            staleTime: 6e4
        }),
        H = s({
            queryKey: [`copy-panel`],
            queryFn: () => v(),
            enabled: E,
            refetchInterval: 5e3
        }),
        U = H.data?.accounts.find(e => e.id === (t ?? F)) ?? H.data?.accounts[0],
        W = H.data?.settings.find(e => e.account_id === U?.id),
        G = c({
            mutationFn: () => {
                if (!U) throw Error(m.installFirst);
                return T({
                    data: {
                        account_id: U.id
                    }
                })
            },
            onSuccess: () => {
                r.success(m.requestSaved), h.invalidateQueries({
                    queryKey: [`copy-panel`]
                }), h.invalidateQueries({
                    queryKey: [`copy-access`]
                }), h.invalidateQueries({
                    queryKey: [`copy-admin`]
                })
            },
            onError: () => r.error(m.installFirst)
        }),
        K = e ?? V.data;
    if (!K) return (0, R.jsx)(`p`, {
        className: `text-muted-foreground`,
        children: V.error ? m.unavailable : m.loading
    });
    let q = L(m.referralMessage, K);
    return (0, R.jsxs)(M, {
        defaultValue: `new`,
        className: `min-w-0 w-full`,
        children: [(0, R.jsxs)(j, {
            className: `grid h-auto w-full grid-cols-2`,
            children: [(0, R.jsx)(k, {
                value: `new`,
                className: `h-auto min-h-11 whitespace-normal py-2 text-xs`,
                children: m.newDeriv
            }), (0, R.jsx)(k, {
                value: `existing`,
                className: `h-auto min-h-11 whitespace-normal py-2 text-xs`,
                children: m.existingDeriv
            })]
        }), (0, R.jsxs)(A, {
            value: `new`,
            className: `space-y-3 pt-3`,
            children: [(0, R.jsx)(D, {
                asChild: !0,
                variant: `outline`,
                className: `h-auto min-h-11 w-full whitespace-normal`,
                children: (0, R.jsxs)(`a`, {
                    href: K.partner_link,
                    target: `_blank`,
                    rel: `noopener noreferrer`,
                    children: [m.createDeriv, (0, R.jsx)(_, {
                        className: `shrink-0`
                    })]
                })
            }), (0, R.jsx)(z, {
                url: K.partner_link
            }), (0, R.jsx)(`p`, {
                className: `text-xs text-warn`,
                children: m.keepTab
            })]
        }), (0, R.jsxs)(A, {
            value: `existing`,
            className: `space-y-4 pt-3`,
            children: [(0, R.jsx)(D, {
                asChild: !0,
                variant: `outline`,
                className: `h-auto min-h-11 w-full whitespace-normal`,
                children: (0, R.jsxs)(`a`, {
                    href: `https://hub.deriv.com`,
                    target: `_blank`,
                    rel: `noopener noreferrer`,
                    children: [`1 · `, m.openDerivChat, (0, R.jsx)(_, {
                        className: `shrink-0`
                    })]
                })
            }), (0, R.jsx)(z, {
                url: `https://hub.deriv.com`
            }), (0, R.jsx)(`p`, {
                className: `text-xs text-muted-foreground`,
                children: m.chatHelp
            }), (0, R.jsx)(D, {
                asChild: !0,
                variant: `link`,
                className: `h-auto whitespace-normal px-0 text-left`,
                children: (0, R.jsxs)(`a`, {
                    href: `https://deriv.com/contact-us`,
                    target: `_blank`,
                    rel: `noopener noreferrer`,
                    children: [m.chatAlternative, (0, R.jsx)(_, {
                        className: `shrink-0`
                    })]
                })
            }), (0, R.jsx)(z, {
                url: `https://deriv.com/contact-us`
            }), (0, R.jsxs)(`div`, {
                children: [(0, R.jsxs)(`p`, {
                    className: `mb-2 text-sm`,
                    children: [`2 · `, m.pasteMessage]
                }), (0, R.jsx)(`blockquote`, {
                    className: `break-words border-l-2 border-primary bg-primary/5 p-3 text-sm leading-relaxed`,
                    children: q
                }), (0, R.jsxs)(D, {
                    variant: `ghost`,
                    className: `mt-1`,
                    onClick: async () => {
                        try {
                            await navigator.clipboard.writeText(q), r.success(m.messageCopied)
                        } catch {
                            r.error(m.unavailable)
                        }
                    },
                    children: [(0, R.jsx)(w, {}), m.copy]
                })]
            }), E ? (0, R.jsxs)(`div`, {
                className: `space-y-3`,
                children: [!t && (H.data?.accounts.length ?? 0) > 1 && (0, R.jsxs)(C, {
                    value: U?.id ?? ``,
                    onValueChange: B,
                    children: [(0, R.jsx)(x, {
                        "aria-label": m.account,
                        children: (0, R.jsx)(S, {})
                    }), (0, R.jsx)(b, {
                        children: H.data?.accounts.map(e => (0, R.jsxs)(y, {
                            value: e.id,
                            children: [`MT5 · `, e.login]
                        }, e.id))
                    })]
                }), (0, R.jsxs)(`label`, {
                    className: `flex items-center gap-3 text-sm`,
                    children: [(0, R.jsx)(N, {
                        checked: !!W?.referral_requested_at,
                        disabled: !U || G.isPending || !!W?.referral_requested_at,
                        onCheckedChange: e => {
                            e && G.mutate()
                        }
                    }), `3 · `, m.requested]
                }), U ? (0, R.jsxs)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: [`MT5 · `, U.login]
                }) : (0, R.jsx)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: m.installFirst
                }), W?.referral_requested_at && (0, R.jsx)(`p`, {
                    className: `text-sm text-warn`,
                    children: W.referral_status === `confirmed` ? m.referralConfirmed : W.referral_status === `rejected` ? m.referralRejected : m.referralPending
                })]
            }) : (0, R.jsx)(D, {
                asChild: !0,
                variant: `outline`,
                className: `h-auto min-h-11 w-full whitespace-normal`,
                children: (0, R.jsxs)(a, {
                    to: `/dashboard/instalacion`,
                    children: [`3 · `, m.requested]
                })
            })]
        })]
    })
}

function V({
    accountId: e,
    guide: t = !1
}) {
    let {
        locale: n
    } = u(), i = O(n), a = o(m), c = o(P), l = s({
        queryKey: [`copy-files`],
        queryFn: () => a(),
        staleTime: 3e5
    }), d = s({
        queryKey: [`advisor-code`],
        queryFn: () => c()
    }), [f, p] = (0, I.useState)(!1), g = async () => {
        if (l.data?.copy) {
            p(!0);
            try {
                let e = await fetch(l.data.copy);
                if (!e.ok) throw Error(i.unavailable);
                let t, n;
                if (l.data.installer) {
                    let r = await fetch(l.data.installer);
                    if (!r.ok) throw Error(i.unavailable);
                    t = await h(await e.arrayBuffer(), await r.arrayBuffer()), n = `Vigia_Copy.zip`
                } else t = new Uint8Array(await e.arrayBuffer()), n = `Vigia_Copy.ex5`;
                let r = URL.createObjectURL(new Blob([new Uint8Array(t)], {
                        type: n.endsWith(`zip`) ? `application/zip` : `application/octet-stream`
                    })),
                    a = document.createElement(`a`);
                a.href = r, a.download = n, a.click(), setTimeout(() => URL.revokeObjectURL(r), 6e4)
            } catch (e) {
                r.error(e instanceof Error ? e.message : i.unavailable)
            } finally {
                p(!1)
            }
        }
    };
    return (0, R.jsxs)(`section`, {
        className: `space-y-5`,
        children: [(0, R.jsx)(`h2`, {
            className: `text-xl font-semibold`,
            children: i.install
        }), (0, R.jsxs)(`div`, {
            className: t ? `grid gap-5` : `grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3`,
            children: [!t && (0, R.jsxs)(`article`, {
                className: `dash-card min-w-0 space-y-4 p-5`,
                children: [(0, R.jsxs)(`p`, {
                    className: `font-semibold`,
                    children: [`1 · `, i.steps[0]]
                }), (0, R.jsx)(B, {
                    ...e ? {
                        accountId: e
                    } : {}
                })]
            }), [0, 1, 2].map(e => (0, R.jsxs)(`article`, {
                className: `dash-card min-w-0 space-y-4 p-5`,
                children: [(0, R.jsxs)(`p`, {
                    className: `flex items-start gap-3`,
                    children: [(0, R.jsx)(`span`, {
                        className: `flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/40 font-mono text-primary`,
                        children: e + 2
                    }), (0, R.jsx)(`strong`, {
                        children: e === 0 ? i.download : e === 1 ? i.webRequest : i.drag
                    })]
                }), e === 0 ? (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsxs)(D, {
                        className: `h-auto min-h-11 w-full whitespace-normal`,
                        onClick: g,
                        disabled: !l.data?.copy || f,
                        children: [(0, R.jsx)(T, {}), l.data?.installer ? i.download : i.only]
                    }), l.data?.copy && l.data.installer && (0, R.jsx)(D, {
                        asChild: !0,
                        variant: `link`,
                        children: (0, R.jsx)(`a`, {
                            href: l.data.copy,
                            download: `Vigia_Copy.ex5`,
                            children: i.only
                        })
                    }), (0, R.jsx)(`p`, {
                        className: `text-xs text-muted-foreground`,
                        children: l.data?.copy ? l.data.installer ? l.data.version : i.batMissing : i.fileMissing
                    })]
                }) : e === 1 ? (0, R.jsxs)(D, {
                    variant: `outline`,
                    className: `h-auto w-full flex-wrap break-all py-3 text-xs`,
                    onClick: async () => {
                        await navigator.clipboard.writeText(`https://traders.tradecampus.app`), r.success(i.codeCopied)
                    },
                    children: [`https://traders.tradecampus.app`, (0, R.jsx)(w, {
                        className: `h-4 w-4`
                    })]
                }) : (0, R.jsxs)(R.Fragment, {
                    children: [(0, R.jsx)(`p`, {
                        className: `dash-label`,
                        children: i.code
                    }), (0, R.jsxs)(D, {
                        variant: `outline`,
                        className: `h-14 w-full justify-between font-mono text-xl`,
                        disabled: !d.data?.code,
                        onClick: async () => {
                            d.data && (await navigator.clipboard.writeText(d.data.code), r.success(i.codeCopied))
                        },
                        children: [d.data?.code?.replace(/(\d{4})(\d{4})/, `$1 $2`) ?? `—`, (0, R.jsx)(w, {
                            className: `h-4 w-4`
                        })]
                    })]
                }), l.data?.images[e] && (0, R.jsx)(`img`, {
                    src: l.data.images[e] ?? ``,
                    alt: `${i.install} ${e+1}`,
                    className: `aspect-video w-full rounded-lg border border-border object-contain`
                })]
            }, e)), (0, R.jsxs)(`article`, {
                className: `dash-card min-w-0 space-y-4 p-5`,
                children: [(0, R.jsxs)(`p`, {
                    className: `flex items-start gap-3`,
                    children: [(0, R.jsx)(`span`, {
                        className: `flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/40 font-mono text-primary`,
                        children: `5`
                    }), (0, R.jsx)(`strong`, {
                        children: i.vpsTitle
                    })]
                }), (0, R.jsxs)(`div`, {
                    className: `rounded-xl border border-primary/30 bg-primary/5 p-4`,
                    children: [(0, R.jsxs)(`p`, {
                        className: `flex items-center gap-2 font-medium`,
                        children: [(0, R.jsx)(F, {
                            className: `h-5 w-5 text-primary`
                        }), i.vpsRecommended]
                    }), (0, R.jsx)(`p`, {
                        className: `mt-2 text-sm leading-relaxed text-muted-foreground`,
                        children: i.vpsPath
                    }), (0, R.jsx)(`p`, {
                        className: `mt-2 text-sm`,
                        children: i.vpsPrice
                    }), (0, R.jsx)(`p`, {
                        className: `mt-2 text-xs leading-relaxed text-muted-foreground`,
                        children: i.vpsMigration
                    }), (0, R.jsx)(`p`, {
                        className: `mt-2 text-xs font-medium`,
                        children: i.vpsNote
                    })]
                }), (0, R.jsxs)(`div`, {
                    className: `rounded-xl border border-border p-4`,
                    children: [(0, R.jsxs)(`p`, {
                        className: `flex items-center gap-2 font-medium`,
                        children: [(0, R.jsx)(E, {
                            className: `h-5 w-5`
                        }), i.computerOption]
                    }), (0, R.jsx)(`p`, {
                        className: `mt-2 text-sm text-warn`,
                        children: i.computerNotRecommended
                    })]
                }), l.data?.images[3] && (0, R.jsx)(`img`, {
                    src: l.data.images[3],
                    alt: i.vpsScreenshot,
                    className: `aspect-video w-full rounded-lg border border-border object-contain`
                })]
            })]
        }), (0, R.jsxs)(`p`, {
            className: `flex items-center gap-2 text-sm text-muted-foreground`,
            children: [(0, R.jsx)(v, {
                className: `h-4 w-4 text-success`
            }), i.arriving]
        })]
    })
}
export {
    z as n, F as r, V as t
};