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
    m as c
} from "./locale-C6Q0WA3I.js";
import {
    a as l
} from "./i18n-2qSmU8WZ.js";
import {
    t as u
} from "./auth_.restablecer-BKSUfU4-.js";
import {
    t as d
} from "./button-D_zBAAAP.js";
import {
    t as f
} from "./input-Dd2LDwMy.js";
import {
    a as p
} from "./academy-brand-DkAfnkpg.js";
import {
    t as m
} from "./label-CV-cQwek.js";
import {
    n as h,
    t as g
} from "./auth-validation-CvyzKyHx.js";
import {
    a as _,
    i as v,
    r as y,
    t as b
} from "./PasswordChecklist-GwxlFNAB.js";
var x = e(t()),
    S = n();

function C() {
    let e = s(v),
        {
            _tx: t,
            _intl: n,
            number: C,
            locale: w
        } = l(),
        T = o(),
        E = u.useLoaderData(),
        {
            academia: D
        } = u.useSearch(),
        [O, k] = (0, x.useState)(!1),
        [A, j] = (0, x.useState)(``),
        [M, N] = (0, x.useState)(``),
        [P, F] = (0, x.useState)(!1),
        I = M.length > 0 && !g(A, M);
    (0, x.useEffect)(() => {
        let {
            data: e
        } = i.auth.onAuthStateChange((e, t) => {
            t && (e === `PASSWORD_RECOVERY` || e === `SIGNED_IN` || e === `INITIAL_SESSION`) && k(!0)
        });
        return i.auth.getSession().then(({
            data: e
        }) => {
            e.session && k(!0)
        }), () => e.subscription.unsubscribe()
    }, []);
    async function L(n) {
        if (n.preventDefault(), !_(A)) return void r.error(y(w).rejected);
        if (!g(A, M)) return void r.error(t(c.sebb21b20058c));
        if (F(!0), !(await e({
                data: {
                    password: A
                }
            }).catch(() => null))?.ok) {
            F(!1), r.error(y(w).rejected);
            return
        }
        let {
            error: a
        } = await i.auth.updateUser({
            password: A
        });
        if (F(!1), a) return void r.error(t(a.message));
        r.success(t(c.s1db4c46f46bd)), T({
            to: `/dashboard`,
            replace: !0
        })
    }
    return (0, S.jsxs)(`div`, {
        style: E ? p(E.accent_color) : void 0,
        className: (E ? `academy-auth ` : ``) + `relative flex min-h-dvh items-center justify-center bg-background px-4 py-6`,
        children: [(0, S.jsx)(`div`, {
            className: `absolute inset-0 bg-hero`
        }), (0, S.jsxs)(`div`, {
            className: `relative w-full max-w-md rounded-2xl border bg-card p-5 shadow-glow sm:p-8`,
            children: [(0, S.jsx)(h, {
                academy: E
            }), (0, S.jsx)(`h1`, {
                className: `mt-6 text-2xl font-bold`,
                children: t(c.s59d3426b87c2)
            }), t(E && (0, S.jsxs)(`p`, {
                className: `mt-2 text-sm text-muted-foreground`,
                children: [t(c.scc6a37762d7e), ` `, E.name]
            })), t(O ? (0, S.jsxs)(`form`, {
                onSubmit: L,
                className: `mt-6 space-y-4`,
                children: [(0, S.jsx)(b, {
                    id: `new-password`,
                    label: t(c.s5c4fd97e2a15),
                    value: A,
                    onChange: j
                }), (0, S.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, S.jsx)(m, {
                        htmlFor: `confirm-password`,
                        children: t(c.s1cf31e02bf7c)
                    }), (0, S.jsx)(f, {
                        id: `confirm-password`,
                        type: `password`,
                        autoComplete: `new-password`,
                        value: M,
                        onChange: e => N(e.target.value),
                        "aria-invalid": I,
                        required: !0
                    }), t(I && (0, S.jsx)(`p`, {
                        role: `alert`,
                        className: `text-sm text-destructive`,
                        children: t(c.sebb21b20058c)
                    }))]
                }), (0, S.jsx)(d, {
                    type: `submit`,
                    className: `w-full bg-brand`,
                    disabled: P || !_(A) || !M || I,
                    children: t(c.s147b925b769c)
                })]
            }) : (0, S.jsxs)(`p`, {
                className: `mt-4 text-sm text-muted-foreground`,
                children: [t(c.sc7d650b9f85e), t(` `), (0, S.jsx)(a, {
                    to: `/auth`,
                    search: D ? {
                        academia: D
                    } : {},
                    className: `font-semibold text-primary`,
                    children: t(c.s84b55f2db8e8)
                }), `.`]
            }))]
        })]
    })
}
export {
    C as component
};