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
    n as c
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    m as l
} from "./locale-C6Q0WA3I.js";
import {
    i as u
} from "./i18n-2qSmU8WZ.js";
import {
    i as d
} from "./reseller.functions-DR8GlE0b.js";
import {
    p as f,
    u as p
} from "./types-BUT_bzqT.js";
import {
    t as m
} from "./arrow-left-C5iNi338.js";
import {
    t as h
} from "./arrow-right-B_83Z31W.js";
import {
    t as g
} from "./check-DUzLft2-.js";
import {
    t as _
} from "./graduation-cap-NhBMlRp3.js";
import {
    t as v
} from "./LanguageSwitcher-1muvww4T.js";
import {
    t as y
} from "./button-D_zBAAAP.js";
import {
    t as b
} from "./input-Dd2LDwMy.js";
import {
    n as x
} from "./trial-Dq5zkRGb.js";
import {
    t as S
} from "./Logo-DgDO-61x.js";
import {
    t as C
} from "./label-CV-cQwek.js";
import {
    a as w,
    i as T,
    r as E,
    t as D
} from "./PasswordChecklist-GwxlFNAB.js";
var O = e(t()),
    k = p({
        academyName: f().trim().min(3, l.s27de2c18c2da).max(60),
        fullName: f().trim().min(2, l.s522452ef4163).max(80),
        whatsapp: f().trim().max(30).refine(x, l.s26a4d3db28f6)
    }),
    A = p({
        email: f().trim().toLowerCase().email(l.s8b0bbf78cb2c).max(120),
        password: f().min(8, l.s8fb7c6a99af6).max(128).refine(w, l.s8fb7c6a99af6)
    });

function j(e) {
    return `/dashboard/mi-academia`
}
var M = n();

function N() {
    let e = o(),
        t = c(),
        n = s(d),
        l = s(T),
        [f, p] = (0, O.useState)({
            academyName: ``,
            fullName: ``,
            email: ``,
            password: ``,
            whatsapp: ``
        }),
        [x, N] = (0, O.useState)(!1),
        [P, F] = (0, O.useState)(!0),
        [I, L] = (0, O.useState)(!1),
        {
            t: R,
            locale: z
        } = u(),
        B = R.comprar,
        V = e => B.errors[String(e)] ?? B.errors.check;
    (0, O.useEffect)(() => {
        let t = !0;
        async function n() {
            try {
                let {
                    data: {
                        user: n
                    }
                } = await i.auth.getUser();
                if (!t || !n) return;
                N(!0), p(e => ({
                    ...e,
                    email: n.email ?? ``,
                    fullName: String(n.user_metadata.full_name ?? ``)
                }));
                let {
                    data: r
                } = await i.from(`academies`).select(`id`).eq(`owner_id`, n.id).limit(1).maybeSingle();
                t && r && await e({
                    to: j(!0),
                    replace: !0
                })
            } finally {
                t && F(!1)
            }
        }
        return n(), () => {
            t = !1
        }
    }, [e]);
    let H = e => t => p(n => ({
        ...n,
        [e]: t.target.value
    }));
    async function U(a) {
        a.preventDefault();
        let o = k.safeParse(f);
        if (!o.success) {
            r.error(V(o.error.issues[0]?.path[0]));
            return
        }
        L(!0);
        try {
            let {
                data: {
                    user: a
                }
            } = await i.auth.getUser();
            if (!a) {
                let e = A.safeParse(f);
                if (!e.success) {
                    r.error(e.error.issues[0] ? V(e.error.issues[0].path[0]) : B.errors.checkAccount);
                    return
                }
                if (!(await l({
                        data: {
                            password: e.data.password
                        }
                    }).catch(() => null))?.ok) {
                    r.error(E(z).rejected);
                    return
                }
                let {
                    data: t,
                    error: n
                } = await i.auth.signUp({
                    ...e.data,
                    options: {
                        data: {
                            full_name: o.data.fullName,
                            locale: z
                        },
                        emailRedirectTo: `${window.location.origin}/comprar`
                    }
                });
                if (n) {
                    r.error(/already|registered|exists/i.test(n.message) ? B.errors.exists : n.message);
                    return
                }
                if (!t.session) {
                    r.error(t.user?.identities?.length === 0 ? B.errors.exists : B.errors.confirmEmail);
                    return
                }
                N(!0)
            }
            let s = await n({
                data: o.data
            });
            await Promise.all([t.invalidateQueries({
                queryKey: [`academy`]
            }), t.invalidateQueries({
                queryKey: [`me`]
            })]), r.success(s.existing ? B.existing : B.created), await e({
                to: j(s.existing)
            })
        } catch (e) {
            r.error(e instanceof Error ? e.message : B.errors.failed)
        } finally {
            L(!1)
        }
    }
    return (0, M.jsxs)(`div`, {
        className: `min-h-screen bg-background text-foreground`,
        children: [(0, M.jsxs)(`header`, {
            className: `mx-auto flex max-w-5xl items-center justify-between px-4 py-5`,
            children: [(0, M.jsx)(a, {
                to: `/`,
                children: (0, M.jsx)(S, {})
            }), (0, M.jsxs)(`div`, {
                className: `flex items-center gap-2`,
                children: [(0, M.jsx)(v, {
                    compact: !0,
                    className: `border-border [&_button:not([aria-pressed=true])]:text-muted-foreground`
                }), (0, M.jsx)(y, {
                    asChild: !0,
                    variant: `ghost`,
                    children: (0, M.jsxs)(a, {
                        to: `/`,
                        children: [(0, M.jsx)(m, {}), (0, M.jsx)(`span`, {
                            className: `hidden sm:inline`,
                            children: B.back
                        })]
                    })
                })]
            })]
        }), (0, M.jsxs)(`main`, {
            className: `mx-auto max-w-5xl px-4 pb-20 pt-8`,
            children: [(0, M.jsx)(`p`, {
                className: `text-xs font-semibold uppercase tracking-widest text-primary`,
                children: B.kicker
            }), (0, M.jsx)(`h1`, {
                className: `mt-3 text-3xl font-semibold sm:text-4xl`,
                children: B.title
            }), (0, M.jsx)(`p`, {
                className: `mt-4 max-w-2xl text-muted-foreground`,
                children: B.masterSummary
            }), (0, M.jsxs)(`div`, {
                className: `mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]`,
                children: [(0, M.jsxs)(`form`, {
                    onSubmit: U,
                    className: `space-y-5`,
                    "aria-label": B.formAria,
                    children: [(0, M.jsxs)(`div`, {
                        className: `space-y-2`,
                        children: [(0, M.jsx)(C, {
                            htmlFor: `academy-name`,
                            children: B.academyName
                        }), (0, M.jsx)(b, {
                            id: `academy-name`,
                            required: !0,
                            minLength: 3,
                            maxLength: 60,
                            value: f.academyName,
                            onChange: H(`academyName`),
                            placeholder: B.academyPlaceholder
                        })]
                    }), (0, M.jsxs)(`div`, {
                        className: `space-y-2`,
                        children: [(0, M.jsx)(C, {
                            htmlFor: `owner-name`,
                            children: B.ownerName
                        }), (0, M.jsx)(b, {
                            id: `owner-name`,
                            required: !0,
                            minLength: 2,
                            maxLength: 80,
                            autoComplete: `name`,
                            value: f.fullName,
                            onChange: H(`fullName`)
                        })]
                    }), (0, M.jsxs)(`div`, {
                        className: `space-y-2`,
                        children: [(0, M.jsx)(C, {
                            htmlFor: `owner-email`,
                            children: B.email
                        }), (0, M.jsx)(b, {
                            id: `owner-email`,
                            type: `email`,
                            required: !0,
                            maxLength: 120,
                            autoComplete: `email`,
                            readOnly: x,
                            value: f.email,
                            onChange: H(`email`)
                        })]
                    }), !x && (0, M.jsx)(D, {
                        id: `owner-password`,
                        label: B.password,
                        value: f.password,
                        onChange: e => p(t => ({
                            ...t,
                            password: e
                        })),
                        placeholder: B.passwordPlaceholder
                    }), (0, M.jsxs)(`div`, {
                        className: `space-y-2`,
                        children: [(0, M.jsx)(C, {
                            htmlFor: `owner-whatsapp`,
                            children: B.whatsapp
                        }), (0, M.jsx)(b, {
                            id: `owner-whatsapp`,
                            type: `tel`,
                            required: !0,
                            maxLength: 30,
                            autoComplete: `tel`,
                            value: f.whatsapp,
                            onChange: H(`whatsapp`),
                            placeholder: `+57 300 123 4567`
                        }), (0, M.jsx)(`p`, {
                            className: `text-xs text-muted-foreground`,
                            children: B.whatsappHint
                        })]
                    }), (0, M.jsxs)(y, {
                        type: `submit`,
                        size: `lg`,
                        className: `cta-glow w-full font-semibold`,
                        disabled: I || P || !x && !w(f.password),
                        children: [I ? B.creating : B.submit, (0, M.jsx)(h, {})]
                    }), (0, M.jsx)(`p`, {
                        className: `text-center text-sm text-muted-foreground`,
                        children: x ? B.currentAccount : (0, M.jsxs)(M.Fragment, {
                            children: [B.haveAccount, ` `, (0, M.jsx)(a, {
                                to: `/auth`,
                                search: {
                                    redirect: `/comprar`
                                },
                                className: `text-primary underline`,
                                children: B.signIn
                            })]
                        })
                    })]
                }), (0, M.jsxs)(`aside`, {
                    className: `space-y-5 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0`,
                    children: [(0, M.jsx)(_, {
                        className: `h-8 w-8 text-primary`
                    }), (0, M.jsx)(`h2`, {
                        className: `text-xl font-semibold`,
                        children: B.asideTitle
                    }), (0, M.jsx)(`ul`, {
                        className: `space-y-4 text-sm text-muted-foreground`,
                        children: B.asideItems.map(e => (0, M.jsxs)(`li`, {
                            className: `flex gap-2`,
                            children: [(0, M.jsx)(g, {
                                className: `mt-0.5 h-4 w-4 shrink-0 text-primary`
                            }), e]
                        }, e))
                    }), (0, M.jsx)(`p`, {
                        className: `border-t border-border pt-5 text-sm text-muted-foreground`,
                        children: B.asideNote
                    })]
                })]
            })]
        })]
    })
}
export {
    N as component
};