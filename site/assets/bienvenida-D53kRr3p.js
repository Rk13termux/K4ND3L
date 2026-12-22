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
    n as a
} from "./useNavigate-DZKTlhbu.js";
import {
    c as o,
    m as s
} from "./locale-C6Q0WA3I.js";
import {
    a as c
} from "./i18n-2qSmU8WZ.js";
import {
    t as l
} from "./arrow-right-B_83Z31W.js";
import {
    t as u
} from "./check-DUzLft2-.js";
import {
    t as d
} from "./message-circle-BQi9DCnG.js";
import {
    t as f
} from "./shield-check-D4pQgpzf.js";
import {
    t as p
} from "./sparkles-BnHem857.js";
import {
    t as m
} from "./button-D_zBAAAP.js";
import {
    t as h
} from "./input-Dd2LDwMy.js";
import {
    t as g
} from "./use-profile-DHP0gbI3.js";
import {
    n as _,
    r as v,
    t as y
} from "./trial-Dq5zkRGb.js";
import {
    t as b
} from "./Logo-DgDO-61x.js";
import {
    t as x
} from "./label-CV-cQwek.js";
var S = e(t()),
    C = n();

function w() {
    let {
        _tx: e,
        _intl: t,
        number: n,
        locale: w
    } = c(), {
        data: T
    } = g(), E = a(), [D, O] = (0, S.useState)(``), [k, A] = (0, S.useState)(null), j = T?.profile?.trial_ends_at;
    (0, S.useEffect)(() => {
        T && (!j || T.profile?.trial_onboarded_at) && E({
            to: `/dashboard`,
            replace: !0
        })
    }, [T, E, j]);
    async function M(t) {
        if (t && !_(D)) {
            r.error(e(s.s5b07f625ac09));
            return
        }
        if (!T?.user) return;
        A(t ? `save` : `skip`);
        let n = {
            trial_onboarded_at: new Date().toISOString()
        };
        t && (n.phone = D.trim());
        let {
            error: a
        } = await i.from(`profiles`).update(n).eq(`id`, T.user.id);
        if (A(null), a) {
            r.error(e(s.s4f8b5836e25b));
            return
        }
        localStorage.removeItem(`vigia-onboarding`), r.success(e(s.s295c49bc1fa3)), window.location.assign(`/dashboard`)
    }
    let N = y(j);
    return (0, C.jsxs)(`div`, {
        className: `relative min-h-dvh overflow-hidden bg-background px-4 py-8 sm:px-6`,
        children: [(0, C.jsx)(`div`, {
            className: `absolute inset-0 bg-hero`
        }), (0, C.jsxs)(`main`, {
            className: `relative mx-auto flex min-h-[calc(100dvh-4rem)] w-full max-w-5xl flex-col`,
            children: [(0, C.jsx)(b, {}), (0, C.jsxs)(`div`, {
                className: `grid flex-1 items-center gap-8 py-10 lg:grid-cols-[1fr_0.9fr] lg:gap-14`,
                children: [(0, C.jsxs)(`section`, {
                    children: [(0, C.jsxs)(`div`, {
                        className: `inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-sm font-semibold text-primary`,
                        children: [(0, C.jsx)(p, {
                            className: `h-4 w-4`
                        }), e(s.sabad7add7445)]
                    }), (0, C.jsxs)(`h1`, {
                        className: `mt-6 max-w-xl text-4xl font-extrabold leading-tight sm:text-5xl`,
                        children: [`Prueba TradeCampus `, (0, C.jsx)(`span`, {
                            className: `text-primary`,
                            children: e(s.s301ecca53461)
                        })]
                    }), (0, C.jsx)(`p`, {
                        className: `mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg`,
                        children: e(s.s85aa1d0847bb)
                    }), (0, C.jsx)(`ul`, {
                        className: `mt-7 space-y-3 text-sm sm:text-base`,
                        children: e([s.sbdb5246da88e, s.s39c54e9d4fd7, s.sf5691b08289c].map(t => (0, C.jsxs)(`li`, {
                            className: `flex items-center gap-3`,
                            children: [(0, C.jsx)(`span`, {
                                className: `flex h-6 w-6 items-center justify-center rounded-full bg-profit/15`,
                                children: (0, C.jsx)(u, {
                                    className: `h-4 w-4 text-profit`
                                })
                            }), e(t)]
                        }, t)))
                    })]
                }), (0, C.jsxs)(`section`, {
                    className: `rounded-3xl border bg-card p-6 shadow-card sm:p-8`,
                    "aria-labelledby": `whatsapp-title`,
                    children: [(0, C.jsx)(`div`, {
                        className: `flex h-12 w-12 items-center justify-center rounded-2xl bg-profit/15`,
                        children: (0, C.jsx)(d, {
                            className: `h-6 w-6 text-profit`
                        })
                    }), (0, C.jsx)(`h2`, {
                        id: `whatsapp-title`,
                        className: `mt-5 text-2xl font-bold`,
                        children: e(s.s18796aaa2de7)
                    }), (0, C.jsx)(`p`, {
                        className: `mt-2 text-sm leading-relaxed text-muted-foreground`,
                        children: e(s.s5cb0726a069a)
                    }), (0, C.jsxs)(`div`, {
                        className: `mt-6 space-y-2`,
                        children: [(0, C.jsx)(x, {
                            htmlFor: `whatsapp`,
                            children: e(s.s457e01394992)
                        }), (0, C.jsx)(h, {
                            id: `whatsapp`,
                            name: `tel`,
                            type: `tel`,
                            autoComplete: `tel`,
                            inputMode: `tel`,
                            placeholder: e(`+57 300 123 4567`),
                            value: D,
                            onChange: e => O(e.target.value)
                        }), (0, C.jsx)(`p`, {
                            className: `text-xs text-muted-foreground`,
                            children: e(s.s2dcb3741027f)
                        })]
                    }), (0, C.jsxs)(m, {
                        className: `mt-6 w-full bg-brand`,
                        size: `lg`,
                        disabled: k !== null || !T || !N,
                        onClick: () => void M(!0),
                        children: [e(k === `save` ? `Guardando…` : s.se3a262f70d70), (0, C.jsx)(l, {
                            className: `h-4 w-4`
                        })]
                    }), (0, C.jsx)(m, {
                        variant: `ghost`,
                        className: `mt-2 w-full`,
                        disabled: k !== null || !T || !N,
                        onClick: () => void M(!1),
                        children: e(k === `skip` ? `Entrando…` : s.s661ab156b234)
                    }), e(T && (0, C.jsxs)(`p`, {
                        className: `mt-5 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground`,
                        children: [(0, C.jsx)(f, {
                            className: `h-4 w-4 text-primary`
                        }), e(N ? o(s.s9d5f76803982, {
                            v0: v(j)
                        }) : s.s1a6bb98c9df3)]
                    }))]
                })]
            })]
        })]
    })
}
export {
    w as component
};