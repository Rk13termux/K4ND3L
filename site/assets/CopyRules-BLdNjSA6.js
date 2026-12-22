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
    n as i,
    t as a
} from "./createServerFn-1WoW48TW.js";
import {
    t as o
} from "./useServerFn-DeGsIdPT.js";
import {
    t as s
} from "./auth-middleware-JDjVgB0Q.js";
import {
    t as c
} from "./useQuery-DZX1ORc6.js";
import {
    t as l
} from "./useMutation-CPeVjqYG.js";
import {
    n as u
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    c as d,
    t as f
} from "./locale-C6Q0WA3I.js";
import {
    i as p
} from "./i18n-2qSmU8WZ.js";
import {
    a as m
} from "./copy-panel.functions-BX3rsNCj.js";
import {
    t as h
} from "./arrow-left-C5iNi338.js";
import {
    t as g
} from "./check-DUzLft2-.js";
import {
    t as _
} from "./clipboard-check-CC4MS1zt.js";
import {
    t as v
} from "./shield-check-D4pQgpzf.js";
import {
    t as y
} from "./button-D_zBAAAP.js";
import {
    t as b
} from "./input-Dd2LDwMy.js";
import {
    t as x
} from "./copy-mUiKIENH.js";
var S = e(t(), 1),
    C = `copy-2026-12-03-v1`,
    w = [`exclusive_account`, `fee`, `billing`, `control`, `risk`];

function T(e) {
    return e.studentOnly && !e.onCopyScreen ? !1 : !e.isOwner && !e.isAdmin && !e.accepted
}
var E = a({
        method: `POST`
    }).middleware([s]).handler(i(`2ff5153bf892dd0d2a10871bfb0c11f48789e8732183a7d2b925b837f0b279d7`)),
    D = a({
        method: `GET`
    }).middleware([s]).handler(i(`dc66fe961bef27fc6f76b3a0baa70fe356883235e88539fc8ea4a30636e3003f`)),
    O = n(),
    k = w.length;

function A({
    initialName: e = ``,
    review: t = !1,
    onBack: n
}) {
    let {
        locale: i
    } = p(), a = x(i), s = f[i], T = o(m), A = c({
        queryKey: [`copy-public`],
        queryFn: () => T(),
        staleTime: 6e4
    }), j = {
        keep: A.data ? 100 - A.data.fee_pct : `…`,
        fee: A.data?.fee_pct ?? `…`
    }, M = {
        ...a,
        ruleTitles: a.ruleTitles.map(e => d(e, j)),
        ruleWhys: a.ruleWhys.map(e => d(e, j))
    }, [N, P] = (0, S.useState)(e), [F, I] = (0, S.useState)(0), [L, R] = (0, S.useState)(0), z = (0, S.useRef)(null);
    (0, S.useEffect)(() => () => {
        z.current && clearTimeout(z.current)
    }, []), (0, S.useEffect)(() => {
        e && P(t => t || e)
    }, [e]);
    let B = o(E),
        V = o(D),
        H = u(),
        U = c({
            queryKey: [`copy-rule-acceptances`],
            queryFn: () => V(),
            enabled: t
        }),
        W = U.data?.find(e => e.rules_version === C),
        G = l({
            mutationFn: () => B({
                data: {
                    fullName: N,
                    rules: [...w]
                }
            }),
            onSuccess: async () => {
                await Promise.all([H.invalidateQueries({
                    queryKey: [`copy-access`]
                }), H.invalidateQueries({
                    queryKey: [`copy-start`]
                }), H.invalidateQueries({
                    queryKey: [`copy-rule-acceptances`]
                }), H.invalidateQueries({
                    queryKey: [`copy-panel`]
                })]), r.success(M.rulesAccepted)
            },
            onError: e => r.error(e.message)
        }),
        K = (0, O.jsxs)(`header`, {
            children: [(0, O.jsx)(`p`, {
                className: `dash-label`,
                children: `TradeCampus / COPY`
            }), (0, O.jsxs)(`h1`, {
                className: `mt-2 flex items-center gap-3 text-2xl font-semibold sm:text-3xl`,
                children: [(0, O.jsx)(v, {
                    className: `shrink-0 text-primary`
                }), M.rulesTitle]
            })]
        }),
        q = `copy-step mx-auto w-full max-w-[720px] space-y-5`;
    if (t && U.isLoading) return (0, O.jsxs)(`div`, {
        className: q,
        children: [K, (0, O.jsx)(`p`, {
            role: `status`,
            className: `text-muted-foreground`,
            children: M.loading
        })]
    });
    if (t && W) return (0, O.jsxs)(`div`, {
        className: q,
        children: [K, (0, O.jsx)(`ol`, {
            className: `dash-card divide-y divide-border`,
            children: w.map((e, t) => (0, O.jsx)(`li`, {
                children: (0, O.jsxs)(`details`, {
                    className: `group`,
                    children: [(0, O.jsxs)(`summary`, {
                        className: `flex min-h-14 cursor-pointer list-none items-center gap-3 px-4 py-3 sm:px-5 [&::-webkit-details-marker]:hidden`,
                        children: [(0, O.jsx)(`span`, {
                            className: `grid h-6 w-6 shrink-0 place-items-center rounded-full bg-profit text-background`,
                            children: (0, O.jsx)(g, {
                                className: `h-4 w-4`
                            })
                        }), (0, O.jsxs)(`span`, {
                            className: `min-w-0 flex-1 font-medium leading-snug`,
                            children: [(0, O.jsxs)(`span`, {
                                className: `mr-2 font-mono text-xs text-primary`,
                                children: [`0`, t + 1]
                            }), M.ruleTitles[t]]
                        }), (0, O.jsx)(`span`, {
                            className: `shrink-0 text-xs text-primary group-open:hidden`,
                            children: M.ruleWhy
                        })]
                    }), (0, O.jsx)(`p`, {
                        className: `px-4 pb-4 pl-13 text-sm leading-relaxed text-muted-foreground sm:px-5 sm:pl-14`,
                        children: M.ruleWhys[t]
                    })]
                })
            }, e))
        }), (0, O.jsxs)(`section`, {
            className: `dash-card p-5`,
            children: [(0, O.jsxs)(`h2`, {
                className: `flex items-center gap-2 font-semibold`,
                children: [(0, O.jsx)(g, {
                    className: `text-success`
                }), M.rulesAccepted]
            }), (0, O.jsx)(`dl`, {
                className: `mt-4 grid gap-4 text-sm sm:grid-cols-2`,
                children: [
                    [M.rulesName, W.full_name],
                    [M.rulesDate, new Intl.DateTimeFormat(s, {
                        dateStyle: `long`,
                        timeStyle: `medium`
                    }).format(new Date(W.accepted_at))],
                    [`IP`, W.ip_address],
                    [M.rulesVersion, W.rules_version]
                ].map(([e, t]) => (0, O.jsxs)(`div`, {
                    className: `min-w-0`,
                    children: [(0, O.jsx)(`dt`, {
                        className: `dash-label`,
                        children: e
                    }), (0, O.jsx)(`dd`, {
                        className: `mt-1 break-all font-mono`,
                        children: t
                    })]
                }, e))
            })]
        })]
    });
    let J = L >= k,
        Y = e => e < F,
        X = (e, t) => {
            if (z.current && clearTimeout(z.current), !t) {
                I(e);
                return
            }
            I(t => Math.max(t, e + 1)), z.current = setTimeout(() => R(e + 1), 380)
        },
        Z = F === k && N.trim().length >= 2;
    return (0, O.jsxs)(`div`, {
        className: q,
        children: [n ? (0, O.jsxs)(`h2`, {
            className: `flex items-center gap-3 text-xl font-semibold sm:text-2xl`,
            children: [(0, O.jsx)(v, {
                className: `shrink-0 text-primary`
            }), M.rulesTitle]
        }) : K, (0, O.jsx)(`p`, {
            className: `text-muted-foreground`,
            children: M.rulesIntro
        }), (0, O.jsxs)(`div`, {
            className: `flex flex-wrap items-center justify-between gap-3`,
            children: [(0, O.jsx)(`p`, {
                "aria-live": `polite`,
                className: `text-sm font-medium text-muted-foreground`,
                children: J ? M.rulesSummary : d(M.ruleOf, {
                    n: L + 1
                })
            }), (0, O.jsx)(`ol`, {
                "aria-hidden": `true`,
                className: `flex items-center gap-2`,
                children: w.map((e, t) => (0, O.jsx)(`li`, {
                    className: `h-2.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${t===L?`w-7 bg-primary`:Y(t)?`w-2.5 bg-profit`:`w-2.5 bg-muted`}`
                }, e))
            })]
        }), !J && (0, O.jsxs)(`article`, {
            className: `dash-card animate-in fade-in slide-in-from-right-4 p-6 duration-300 motion-reduce:animate-none sm:p-9`,
            children: [(0, O.jsxs)(`p`, {
                className: `font-mono text-5xl font-semibold leading-none text-primary sm:text-6xl`,
                children: [`0`, L + 1]
            }), (0, O.jsx)(`h3`, {
                className: `mt-5 text-xl font-semibold leading-snug sm:text-2xl`,
                children: M.ruleTitles[L]
            }), (0, O.jsx)(`p`, {
                className: `mt-3 text-base leading-relaxed text-muted-foreground`,
                children: M.ruleWhys[L]
            }), (0, O.jsxs)(`label`, {
                className: `mt-7 flex min-h-16 cursor-pointer items-center gap-4 rounded-xl border-2 px-5 py-3 text-lg font-semibold transition-colors ${Y(L)?`border-profit bg-profit/10`:`border-primary/60 bg-primary/5 hover:bg-primary/10`}`,
                children: [(0, O.jsx)(`input`, {
                    type: `checkbox`,
                    className: `h-7 w-7 shrink-0 cursor-pointer accent-[var(--primary)]`,
                    checked: Y(L),
                    onChange: e => X(L, e.target.checked)
                }), M.ruleGot]
            }), (0, O.jsxs)(`div`, {
                className: `mt-6 flex items-center justify-between gap-3`,
                children: [L > 0 || n ? (0, O.jsxs)(y, {
                    variant: `ghost`,
                    onClick: () => L > 0 ? R(L - 1) : n?.(),
                    children: [(0, O.jsx)(h, {}), M.ruleBack]
                }) : (0, O.jsx)(`span`, {}), Y(L) && (0, O.jsx)(y, {
                    variant: `ghost`,
                    onClick: () => R(L + 1),
                    children: M.ruleNext
                })]
            })]
        }, L), J && (0, O.jsxs)(`article`, {
            className: `dash-card animate-in fade-in p-6 duration-300 motion-reduce:animate-none sm:p-9`,
            children: [(0, O.jsx)(`ul`, {
                className: `grid gap-3`,
                children: w.map((e, t) => (0, O.jsxs)(`li`, {
                    className: `flex items-start gap-3 leading-snug`,
                    children: [(0, O.jsx)(`span`, {
                        className: `mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-profit text-background`,
                        children: (0, O.jsx)(g, {
                            className: `h-4 w-4`
                        })
                    }), (0, O.jsxs)(`span`, {
                        className: `min-w-0`,
                        children: [(0, O.jsxs)(`span`, {
                            className: `mr-2 font-mono text-xs text-primary`,
                            children: [`0`, t + 1]
                        }), M.ruleTitles[t]]
                    })]
                }, e))
            }), (0, O.jsxs)(`label`, {
                className: `mt-7 grid gap-2 text-sm font-medium`,
                children: [M.rulesName, (0, O.jsx)(b, {
                    className: `h-12 text-base`,
                    value: N,
                    onChange: e => P(e.target.value),
                    minLength: 2,
                    maxLength: 120,
                    autoComplete: `name`
                })]
            }), (0, O.jsxs)(y, {
                size: `lg`,
                className: `mt-5 h-auto min-h-14 w-full whitespace-normal rounded-xl px-5 py-3 text-base`,
                disabled: !Z || G.isPending,
                onClick: () => G.mutate(),
                children: [(0, O.jsx)(_, {}), G.isPending ? M.loading : M.acceptRules]
            }), (0, O.jsx)(`div`, {
                className: `mt-4`,
                children: (0, O.jsxs)(y, {
                    variant: `ghost`,
                    onClick: () => R(k - 1),
                    children: [(0, O.jsx)(h, {}), M.ruleBack]
                })
            })]
        }), t && U.error && (0, O.jsx)(`p`, {
            role: `alert`,
            className: `text-loss`,
            children: U.error.message
        })]
    })
}
export {
    T as n, A as t
};