import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    r
} from "./dist-u0zabGr-.js";
import {
    t as i
} from "./link-7VJ9-hJf.js";
import {
    t as a
} from "./locale-C6Q0WA3I.js";
import {
    i as o
} from "./i18n-2qSmU8WZ.js";
import {
    t as s
} from "./home-rTdoeJtd.js";
import {
    t as c
} from "./arrow-left-C5iNi338.js";
import {
    t as l
} from "./circle-check-IMNTL8B6.js";
import {
    t as u
} from "./LanguageSwitcher-1muvww4T.js";
import {
    r as d,
    t as f
} from "./HomeLanding-CWuVGQ6p.js";
import {
    t as p
} from "./send-ISLLsZFH.js";
import {
    t as m
} from "./button-D_zBAAAP.js";
import {
    t as h
} from "./Logo-DgDO-61x.js";
import {
    t as g
} from "./model-CcT6i-YR.js";
import {
    i as _,
    n as v,
    r as y
} from "./academy-requests-ja8AVxQB.js";
var b = e(t(), 1),
    x = n(),
    S = {
        full_name: `name`,
        academy_name: `academy`,
        country: `country`,
        dial: `phone`,
        number: `phone`,
        email: `email`
    };

function C() {
    let {
        locale: e
    } = o(), t = s(e).request, [n, C] = (0, b.useState)({
        full_name: ``,
        academy_name: ``,
        country: ``,
        dial: ``,
        number: ``,
        email: ``
    }), [w, T] = (0, b.useState)({}), [E, D] = (0, b.useState)(`idle`), [O, k] = (0, b.useState)([]);
    (0, b.useEffect)(() => {
        let t = null;
        try {
            t = new Intl.DisplayNames([a[e]], {
                type: `region`
            })
        } catch {
            t = null
        }
        k(v.map(([e]) => [e, t?.of(e) ?? e]).sort((t, n) => t[1].localeCompare(n[1], a[e])))
    }, [e]);
    let A = (0, b.useMemo)(() => [...new Set(v.map(([, e]) => e))].sort((e, t) => Number(e) - Number(t)), []),
        j = (e, t) => C(n => ({
            ...n,
            [e]: t,
            ...e === `country` ? {
                dial: _(t)
            } : {}
        })),
        M = async i => {
            i.preventDefault();
            let a = y.safeParse(n);
            if (!a.success) {
                let e = {};
                for (let n of a.error.issues) {
                    let r = S[String(n.path[0])];
                    r && !e[r] && (e[r] = t.errors[r])
                }
                T(e);
                return
            }
            T({}), D(`sending`);
            let {
                error: o
            } = await r.from(`academy_requests`).insert({
                ...a.data,
                locale: e
            });
            D(o ? `failed` : `sent`)
        }, N = (e, t, n) => (0, x.jsxs)(`label`, {
            className: `grid gap-2 text-sm font-medium`,
            children: [(0, x.jsx)(`span`, {
                children: t
            }), n, w[e] && (0, x.jsx)(`span`, {
                role: `alert`,
                className: `text-sm font-normal text-[var(--p-red)]`,
                children: w[e]
            })]
        });
    return (0, x.jsxs)(`div`, {
        lang: e,
        className: `partners-landing home-landing min-h-screen text-foreground`,
        children: [(0, x.jsx)(`header`, {
            className: `fixed inset-x-0 top-3 z-50 px-3`,
            children: (0, x.jsxs)(`div`, {
                className: `partner-pill-nav mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full py-2 pl-5 pr-3 text-[oklch(0.97_0_0)]`,
                children: [(0, x.jsx)(i, {
                    to: `/`,
                    className: `min-w-0 shrink-0`,
                    children: (0, x.jsx)(h, {})
                }), (0, x.jsx)(u, {
                    compact: !0
                })]
            })
        }), (0, x.jsx)(`main`, {
            children: (0, x.jsxs)(`section`, {
                className: `relative isolate overflow-hidden pb-20 pt-32 sm:pt-40`,
                children: [(0, x.jsx)(`div`, {
                    className: `partner-hero-glow absolute inset-0 -z-10`,
                    "aria-hidden": `true`
                }), (0, x.jsxs)(`div`, {
                    className: `partner-container grid gap-12 lg:grid-cols-2 lg:gap-20`,
                    children: [(0, x.jsxs)(`div`, {
                        className: `partner-enter min-w-0`,
                        children: [(0, x.jsxs)(i, {
                            to: `/`,
                            className: `inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground`,
                            children: [(0, x.jsx)(c, {
                                className: `h-4 w-4`
                            }), t.backHome]
                        }), (0, x.jsx)(d, {
                            title: t.title,
                            accent: t.accent,
                            className: `mt-6`
                        }), (0, x.jsx)(`p`, {
                            className: `mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground`,
                            children: t.sub
                        })]
                    }), (0, x.jsx)(`div`, {
                        className: `home-masters-block partner-panel-enter p-6 sm:p-9`,
                        children: E === `sent` ? (0, x.jsxs)(`div`, {
                            role: `status`,
                            className: `grid justify-items-start gap-4 py-8`,
                            children: [(0, x.jsx)(l, {
                                className: `h-14 w-14 text-[#5eead4]`,
                                "aria-hidden": `true`
                            }), (0, x.jsx)(`h2`, {
                                className: `text-2xl font-semibold`,
                                children: t.sentTitle
                            }), (0, x.jsx)(`p`, {
                                className: `text-lg text-white/85`,
                                children: t.sent
                            }), (0, x.jsx)(m, {
                                asChild: !0,
                                className: `home-masters-cta mt-2 rounded-full`,
                                children: (0, x.jsx)(i, {
                                    to: `/`,
                                    children: t.backHome
                                })
                            })]
                        }) : (0, x.jsxs)(`form`, {
                            noValidate: !0,
                            onSubmit: M,
                            className: `grid gap-5`,
                            children: [N(`name`, t.name, (0, x.jsx)(`input`, {
                                className: `home-field`,
                                name: `name`,
                                autoComplete: `name`,
                                maxLength: 120,
                                value: n.full_name,
                                onChange: e => j(`full_name`, e.target.value)
                            })), N(`academy`, t.academy, (0, x.jsx)(`input`, {
                                className: `home-field`,
                                name: `academy`,
                                autoComplete: `organization`,
                                maxLength: 120,
                                value: n.academy_name,
                                onChange: e => j(`academy_name`, e.target.value)
                            })), N(`country`, t.country, (0, x.jsxs)(`select`, {
                                className: `home-field`,
                                name: `country`,
                                autoComplete: `country`,
                                value: n.country,
                                onChange: e => j(`country`, e.target.value),
                                children: [(0, x.jsx)(`option`, {
                                    value: ``,
                                    children: t.chooseCountry
                                }), O.map(([e, t]) => (0, x.jsx)(`option`, {
                                    value: e,
                                    children: t
                                }, e))]
                            })), (0, x.jsxs)(`div`, {
                                className: `grid gap-2 text-sm font-medium`,
                                children: [(0, x.jsx)(`span`, {
                                    id: `phone-label`,
                                    children: t.phone
                                }), (0, x.jsxs)(`div`, {
                                    className: `grid grid-cols-[minmax(0,110px)_minmax(0,1fr)] gap-3`,
                                    children: [(0, x.jsxs)(`select`, {
                                        className: `home-field`,
                                        "aria-label": t.dial,
                                        value: n.dial,
                                        onChange: e => j(`dial`, e.target.value),
                                        children: [(0, x.jsx)(`option`, {
                                            value: ``,
                                            children: `+`
                                        }), A.map(e => (0, x.jsxs)(`option`, {
                                            value: e,
                                            children: [`+`, e]
                                        }, e))]
                                    }), (0, x.jsx)(`input`, {
                                        className: `home-field`,
                                        "aria-labelledby": `phone-label`,
                                        name: `phone`,
                                        type: `tel`,
                                        inputMode: `tel`,
                                        autoComplete: `tel-national`,
                                        maxLength: 20,
                                        value: n.number,
                                        onChange: e => j(`number`, e.target.value)
                                    })]
                                }), w.phone && (0, x.jsx)(`span`, {
                                    role: `alert`,
                                    className: `text-sm font-normal text-[var(--p-red)]`,
                                    children: w.phone
                                })]
                            }), N(`email`, t.email, (0, x.jsx)(`input`, {
                                className: `home-field`,
                                name: `email`,
                                type: `email`,
                                autoComplete: `email`,
                                maxLength: 255,
                                value: n.email,
                                onChange: e => j(`email`, e.target.value)
                            })), E === `failed` && (0, x.jsx)(`p`, {
                                role: `alert`,
                                className: `text-sm text-[var(--p-red)]`,
                                children: t.failed
                            }), (0, x.jsxs)(m, {
                                type: `submit`,
                                size: `lg`,
                                disabled: E === `sending`,
                                className: `home-masters-cta mt-2 min-h-14 rounded-full text-base font-semibold`,
                                children: [(0, x.jsx)(p, {}), E === `sending` ? t.sending : t.submit]
                            })]
                        })
                    })]
                })]
            })
        }), (0, x.jsx)(f, {
            legal: g(e).landing.legal
        })]
    })
}
var w = C;
export {
    w as component
};