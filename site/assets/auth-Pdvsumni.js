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
    t as o
} from "./useServerFn-DeGsIdPT.js";
import {
    n as s
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    i as c
} from "./i18n-2qSmU8WZ.js";
import {
    t as l
} from "./auth-d7pS_G-K.js";
import {
    d as u,
    n as d
} from "./plans.functions-IsCUfBpa.js";
import {
    t as f
} from "./eye-off-BPJMWtys.js";
import {
    t as p
} from "./eye-C9KY8Gv7.js";
import {
    t as m
} from "./LanguageSwitcher-1muvww4T.js";
import {
    t as h
} from "./button-D_zBAAAP.js";
import {
    t as g
} from "./input-Dd2LDwMy.js";
import {
    a as _
} from "./academy-brand-DkAfnkpg.js";
import {
    t as v
} from "./label-CV-cQwek.js";
import "./copy-start-DUBzZVFC.js";
import {
    r as ee
} from "./academy-auth-CGYZ7wbX.js";
import {
    a as te,
    n as ne,
    r as re,
    t as ie
} from "./use-brand-blue-nq3fvU-8.js";
import {
    n as ae,
    t as y
} from "./auth-validation-CvyzKyHx.js";
import {
    a as b,
    i as oe,
    n as se,
    r as ce
} from "./PasswordChecklist-GwxlFNAB.js";
var x = e(t()),
    S = `authorization_response`,
    C = `/~oauth/initiate`,
    w = [`https://oauth.lovable.app`, `https://lovable.dev`],
    T = `lovable://oauth-callback`,
    E = `http://127.0.0.1/iframe-oauth/callback`,
    D = 500,
    O = 12e4,
    k = /LovableAppScheme\/([a-z0-9.+-]+)/i;

function A(e) {
    let t = k.exec(e)?.[1];
    return t ? `${t}://oauth-callback` : T
}

function j(e) {
    let t, n = new Promise(e => {
            t = e
        }),
        r = n => {
            if (!e.some(e => n.origin === e)) return;
            let r = n.data;
            !r || typeof r != `object` || r.type === S && t(r.response)
        };
    return window.addEventListener(`message`, r), {
        cleanup: () => {
            window.removeEventListener(`message`, r)
        },
        messagePromise: n
    }
}

function M(e) {
    let t = window.screenX !== 0 || window.screenY !== 0 || !e,
        n = t ? window.outerWidth * .5 : window.screen.width * .5,
        r = t ? window.outerHeight * .5 : window.screen.height * .5;
    return {
        width: n,
        height: r,
        left: t ? window.screenX + (window.outerWidth - n) / 2 : (window.screen.width - n) / 2,
        top: t ? window.screenY + (window.outerHeight - r) / 2 : (window.screen.height - r) / 2
    }
}

function N(e, t) {
    return e.state === t ? e.error ? e.error === `legacy_flow` ? {
        error: Error(`This flow is not supported in Preview mode. Please open the app in a new tab to sign in.`)
    } : {
        error: Error(e.error_description ?? `Sign in failed`)
    } : !e.access_token || !e.refresh_token ? {
        error: Error(`No tokens received`)
    } : {
        tokens: {
            access_token: e.access_token,
            refresh_token: e.refresh_token
        },
        error: null
    } : {
        error: Error(`State is invalid`)
    }
}

function P() {
    let e = navigator.userAgent;
    return !!(/iPhone|iPad|iPod|Android/i.test(e) || /Macintosh/i.test(e) && navigator.maxTouchPoints > 1)
}

function F() {
    return typeof crypto < `u` && crypto.getRandomValues ? [...crypto.getRandomValues(new Uint8Array(16))].map(e => e.toString(16).padStart(2, `0`)).join(``) : Math.random().toString(36).substring(2) + Date.now().toString(36)
}

function I(e = {}) {
    let t = e.oauthBrokerUrl ?? C,
        n = e.supportedOAuthOrigins ?? w;
    async function r(e, r = {}) {
        let i = !1;
        try {
            i = window.self !== window.top
        } catch {
            i = !0
        }
        let a = navigator.userAgent,
            o = /LovableApp\//.test(a),
            s = !o && /lovable/i.test(a),
            c = F(),
            l = r.redirect_uri ?? window.location.origin;
        o && i ? l = A(a) : s && i && (l = E);
        let u = new URLSearchParams({
            ...r.extraParams,
            provider: e,
            redirect_uri: l,
            state: c
        });
        if (!i) return window.location.href = `${t}?${u.toString()}`, {
            error: null,
            redirected: !0
        };
        !o && !s && u.set(`response_mode`, `web_message`);
        let d = `${t}?${u.toString()}`,
            {
                messagePromise: f,
                cleanup: p
            } = j(s ? [...n, window.location.origin] : n),
            m;
        if (P()) m = window.open(d, `_blank`);
        else {
            let {
                width: e,
                height: t,
                left: n,
                top: r
            } = M(i);
            m = window.open(d, `oauth`, `width=${e},height=${t},left=${n},top=${r}`)
        }
        if (!m && (o || s)) {
            let e, t = new Promise((t, n) => {
                e = setTimeout(() => {
                    n(Error(`OAuth timed out waiting for response`))
                }, O)
            });
            try {
                return N(await Promise.race([f, t]), c)
            } catch (e) {
                return {
                    error: e instanceof Error ? e : Error(String(e))
                }
            } finally {
                e && clearTimeout(e), p()
            }
        }
        if (!m) return p(), {
            error: Error(`Popup was blocked`)
        };
        let h, g = new Promise((e, t) => {
            h = setInterval(() => {
                m.closed && (clearInterval(h), t(Error(`Sign in was cancelled`)))
            }, D)
        });
        try {
            return N(await Promise.race([f, g]), c)
        } catch (e) {
            return {
                error: e instanceof Error ? e : Error(String(e))
            }
        } finally {
            clearInterval(h), p(), m?.close()
        }
    }
    return {
        signInWithOAuth: r
    }
}

function L(e = {}) {
    return I(e)
}
var R = L(),
    le = {
        auth: {
            signInWithOAuth: async (e, t) => {
                let n = await R.signInWithOAuth(e, {
                    ...t,
                    extraParams: {
                        ...t?.extraParams
                    }
                });
                if (n.redirected || n.error) return n;
                try {
                    await i.auth.setSession(n.tokens)
                } catch (e) {
                    return {
                        error: e instanceof Error ? e : Error(String(e))
                    }
                }
                return n
            }
        }
    },
    z = n();

function B({
    id: e,
    label: t,
    fieldName: n,
    value: r,
    onChange: i,
    visible: a,
    onToggle: o,
    autoComplete: s,
    invalid: l = !1,
    describedBy: u
}) {
    let {
        t: d,
        fill: m
    } = c(), _ = m(a ? d.auth.hide : d.auth.show, {
        field: n
    });
    return (0, z.jsxs)(`div`, {
        className: `space-y-2`,
        children: [(0, z.jsx)(v, {
            htmlFor: e,
            children: t
        }), (0, z.jsxs)(`div`, {
            className: `relative`,
            children: [(0, z.jsx)(g, {
                id: e,
                name: e,
                type: a ? `text` : `password`,
                minLength: 6,
                value: r,
                onChange: e => i(e.target.value),
                autoComplete: s,
                "aria-invalid": l || void 0,
                "aria-describedby": u,
                className: `pr-12`,
                required: !0
            }), (0, z.jsx)(h, {
                type: `button`,
                variant: `ghost`,
                size: `icon`,
                className: `absolute right-0 top-0 text-muted-foreground`,
                "aria-label": _,
                "aria-controls": e,
                "aria-pressed": a,
                title: _,
                onClick: o,
                children: a ? (0, z.jsx)(f, {}) : (0, z.jsx)(p, {})
            })]
        })]
    })
}

function V() {
    ie();
    let {
        t: e,
        fill: t,
        locale: n
    } = c(), f = e.auth, p = a(), {
        registro: S,
        academia: C,
        ref: w,
        redirect: T
    } = l.useSearch(), E = o(d), D = o(u), O = o(oe);
    (0, x.useEffect)(() => {
        D(), w && sessionStorage.setItem(`tc-inviter`, w)
    }, [D, w]);
    let k = l.useLoaderData(),
        A = C ?? k?.slug,
        j = () => C ?? localStorage.getItem(`vigia-academia-code`) ?? k?.slug ?? null,
        M = s(),
        N = (0, x.useRef)(!1),
        P = (0, x.useRef)(!1),
        [F, I] = (0, x.useState)(S ? `up` : `in`),
        [L, R] = (0, x.useState)(``),
        [V, H] = (0, x.useState)(``),
        [U, W] = (0, x.useState)(``),
        [ue, G] = (0, x.useState)(!1),
        [de, K] = (0, x.useState)(!1),
        [q, fe] = (0, x.useState)(``),
        [J, pe] = (0, x.useState)({
            country: `CO`,
            number: ``
        }),
        [Y, X] = (0, x.useState)(!1),
        [me, Z] = (0, x.useState)(!1),
        Q = F === `up` && U.length > 0 && !y(V, U);
    (0, x.useEffect)(() => {
        C && localStorage.setItem(`vigia-academia-code`, C)
    }, [C, S]);
    async function $(e) {
        let t = j(),
            n = w ?? sessionStorage.getItem(`tc-inviter`),
            r = new URLSearchParams(window.location.search).get(`utm_source`) ?? (document.referrer ? new URL(document.referrer).hostname : `web`);
        if (await E({
                data: {
                    ref: n,
                    academy: t ?? null,
                    origin: r.slice(0, 80),
                    owner: T === `/comprar`
                }
            }), sessionStorage.removeItem(`tc-inviter`), !t) {
            await Promise.all([M.invalidateQueries({
                queryKey: [`academy`]
            }), M.invalidateQueries({
                queryKey: [`me`]
            })]);
            return
        }
        let [a, o] = await Promise.all([i.from(`profiles`).select(`academy_id`).eq(`id`, e).maybeSingle(), i.from(`academies`).select(`id`).eq(`owner_id`, e).maybeSingle()]);
        if (a.error || o.error) throw Error(f.academyCheck);
        if (!a.data?.academy_id && !o.data) {
            let {
                error: e
            } = await i.rpc(`join_academy`, {
                _code: t
            });
            if (e) throw Error(f.academyJoin)
        }
        localStorage.removeItem(`vigia-academia-code`), await Promise.all([M.invalidateQueries({
            queryKey: [`academy`]
        }), M.invalidateQueries({
            queryKey: [`me`]
        })])
    }(0, x.useEffect)(() => {
        let e = async () => {
            if (!(N.current || P.current)) {
                P.current = !0;
                try {
                    let {
                        data: e
                    } = await i.auth.getUser();
                    if (!e.user) return;
                    if (T === `/comprar`) {
                        await $(e.user.id), await p({
                            to: `/comprar`,
                            replace: !0
                        });
                        return
                    }
                    if (await $(e.user.id), localStorage.getItem(`tc-copy-start`)) {
                        localStorage.removeItem(`vigia-next`), await p({
                            to: `/dashboard/copy/empezar`,
                            replace: !0
                        });
                        return
                    }
                    if (localStorage.getItem(`vigia-onboarding`) === `1`) {
                        localStorage.removeItem(`vigia-next`), window.location.assign(`/bienvenida`);
                        return
                    }
                    let t = localStorage.getItem(`vigia-next`);
                    t && /^(\/pagar\/([0-9a-f-]{36}|mensual|anual)|\/live\/[a-z0-9-]{1,40})$/.test(t) ? (localStorage.removeItem(`vigia-next`), window.location.assign(t)) : p({
                        to: `/dashboard`,
                        replace: !0
                    })
                } catch (e) {
                    r.error(e instanceof Error ? e.message : f.panelError)
                } finally {
                    P.current = !1
                }
            }
        };
        i.auth.getSession().then(({
            data: t
        }) => {
            t.session && e()
        });
        let {
            data: t
        } = i.auth.onAuthStateChange((t, n) => {
            n && e()
        });
        return () => t.subscription.unsubscribe()
    }, [p, T, A]);
    async function he(e) {
        if (e.preventDefault(), F === `up` && !y(V, U)) {
            r.error(f.mismatch);
            return
        }
        if (F === `up`) {
            if (!te(J.country, J.number)) {
                r.error(n === `en` ? `Check your mobile: choose the country and type the full number.` : n === `pt-BR` ? `Confira seu celular: escolha o país e digite o número completo.` : `Revisa tu celular: elige el país y escribe el número completo.`);
                return
            }
            re(J)
        }
        if (X(!0), F === `up` && !(b(V) ? await O({
                data: {
                    password: V
                }
            }).catch(() => null) : {
                ok: !1
            })?.ok) {
            r.error(ce(n).rejected), X(!1);
            return
        }
        if (F === `in`) {
            let {
                error: e
            } = await i.auth.signInWithPassword({
                email: L,
                password: V
            });
            e && r.error(e.message)
        } else {
            N.current = !0, localStorage.removeItem(`vigia-next`), localStorage.removeItem(`vigia-onboarding`);
            let {
                data: e,
                error: t
            } = await i.auth.signUp({
                email: L,
                password: V,
                options: {
                    emailRedirectTo: window.location.origin,
                    data: {
                        full_name: q,
                        locale: n,
                        plan_ref: w ?? sessionStorage.getItem(`tc-inviter`) ?? ``,
                        plan_academy: j() ?? ``,
                        plan_owner: T === `/comprar`,
                        plan_origin: new URLSearchParams(window.location.search).get(`utm_source`) ?? `web`
                    }
                }
            });
            if (/already registered|user already|already exists/i.test(t?.message ?? ``)) r.error(f.exists);
            else if (t) r.error(t.message);
            else if (e.user && (e.user.identities ?? []).length === 0) r.error(f.exists, {
                duration: 8e3
            });
            else if (e.session) try {
                await $(e.session.user.id), r.success(f.created), await p({
                    to: localStorage.getItem(`tc-copy-start`) ? `/dashboard/copy/empezar` : `/dashboard`,
                    replace: !0
                })
            } catch (e) {
                r.error(e instanceof Error ? e.message : f.academyError)
            } else r.error(f.noSession);
            N.current = !1
        }
        X(!1)
    }
    async function ge(e) {
        e.preventDefault(), X(!0);
        let {
            error: t
        } = await i.auth.resetPasswordForEmail(L, {
            redirectTo: ee(window.location.origin, A)
        });
        X(!1), t ? r.error(t.message) : (r.success(f.resetSent), Z(!1))
    }
    async function _e(e) {
        let t = new URL(`/auth`, window.location.origin),
            n = j();
        n && t.searchParams.set(`academia`, n);
        let i = await le.auth.signInWithOAuth(e, {
            redirect_uri: t.href
        });
        i.error && r.error(String(i.error.message ?? i.error))
    }
    return (0, z.jsxs)(`div`, {
        style: k ? _(k.accent_color) : void 0,
        className: (k ? `academy-auth ` : ``) + `relative flex min-h-dvh items-center justify-center bg-background px-4 py-6`,
        children: [(0, z.jsx)(`div`, {
            className: `absolute inset-0 bg-hero`
        }), (0, z.jsxs)(`div`, {
            className: `relative w-full max-w-md rounded-2xl border bg-card p-5 shadow-glow sm:p-8`,
            children: [(0, z.jsxs)(`div`, {
                className: `flex items-start justify-between gap-3`,
                children: [(0, z.jsx)(ae, {
                    academy: k
                }), (0, z.jsx)(m, {
                    compact: !0,
                    className: `border-border [&_button:not([aria-pressed=true])]:text-muted-foreground`
                })]
            }), (0, z.jsx)(`h1`, {
                className: `mt-6 text-2xl font-bold`,
                children: k ? t(F === `in` ? f.welcomeAcademy : f.createAcademy, {
                    name: k.name
                }) : F === `in` ? f.welcome : f.create
            }), k && (0, z.jsxs)(`p`, {
                className: `mt-2 text-sm text-muted-foreground`,
                children: [f.joinA, (0, z.jsx)(`span`, {
                    className: `text-primary`,
                    children: k.name
                }), f.joinB]
            }), me ? (0, z.jsxs)(`form`, {
                onSubmit: ge,
                className: `mt-6 space-y-4`,
                children: [(0, z.jsx)(`p`, {
                    className: `text-sm text-muted-foreground`,
                    children: f.resetText
                }), (0, z.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, z.jsx)(v, {
                        htmlFor: `reset-email`,
                        children: f.email
                    }), (0, z.jsx)(g, {
                        id: `reset-email`,
                        type: `email`,
                        autoComplete: `email`,
                        value: L,
                        onChange: e => R(e.target.value),
                        required: !0
                    })]
                }), (0, z.jsx)(h, {
                    type: `submit`,
                    className: `w-full bg-brand`,
                    disabled: Y,
                    children: f.sendLink
                }), (0, z.jsx)(`button`, {
                    type: `button`,
                    className: `w-full text-center text-sm font-semibold text-primary`,
                    onClick: () => Z(!1),
                    children: f.backToLogin
                })]
            }) : (0, z.jsxs)(`form`, {
                onSubmit: he,
                className: `mt-6 space-y-4`,
                children: [F === `up` && (0, z.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, z.jsx)(v, {
                        htmlFor: `name`,
                        children: f.name
                    }), (0, z.jsx)(g, {
                        id: `name`,
                        name: `name`,
                        autoComplete: `name`,
                        value: q,
                        onChange: e => fe(e.target.value),
                        required: !0
                    })]
                }), F === `up` && (0, z.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, z.jsx)(v, {
                        htmlFor: `phone`,
                        children: n === `en` ? `Mobile phone` : `Celular`
                    }), (0, z.jsx)(ne, {
                        value: J,
                        onChange: pe
                    }), (0, z.jsx)(`p`, {
                        className: `text-xs text-muted-foreground`,
                        children: n === `en` ? `We will send you a code to verify it.` : n === `pt-BR` ? `Vamos enviar um código para verificá-lo.` : `Te enviaremos un código para verificarlo.`
                    })]
                }), (0, z.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, z.jsx)(v, {
                        htmlFor: `email`,
                        children: f.email
                    }), (0, z.jsx)(g, {
                        id: `email`,
                        name: `email`,
                        type: `email`,
                        autoComplete: `email`,
                        value: L,
                        onChange: e => R(e.target.value),
                        required: !0
                    })]
                }), (0, z.jsx)(B, {
                    id: `password`,
                    label: f.password,
                    fieldName: f.passwordField,
                    value: V,
                    onChange: H,
                    visible: ue,
                    onToggle: () => G(e => !e),
                    autoComplete: F === `in` ? `current-password` : `new-password`,
                    ...F === `up` ? {
                        describedBy: `password-rules`
                    } : {}
                }), F === `up` && (0, z.jsx)(se, {
                    password: V,
                    id: `password-rules`
                }), F === `in` && (0, z.jsx)(`button`, {
                    type: `button`,
                    className: `-mt-2 text-sm font-semibold text-primary`,
                    onClick: () => Z(!0),
                    children: f.forgot
                }), F === `up` && (0, z.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, z.jsx)(B, {
                        id: `confirmation`,
                        label: f.confirm,
                        fieldName: f.confirmField,
                        value: U,
                        onChange: W,
                        visible: de,
                        onToggle: () => K(e => !e),
                        autoComplete: `new-password`,
                        invalid: Q,
                        describedBy: Q ? `confirmation-error` : void 0
                    }), Q && (0, z.jsx)(`p`, {
                        id: `confirmation-error`,
                        role: `alert`,
                        className: `text-sm text-destructive`,
                        children: f.mismatch
                    })]
                }), (0, z.jsx)(h, {
                    type: `submit`,
                    className: `w-full bg-brand`,
                    disabled: Y || F === `up` && (!b(V) || !U || Q),
                    children: F === `in` ? f.submitIn : f.submitUp
                })]
            }), (0, z.jsxs)(`div`, {
                className: `my-5 flex items-center gap-3 text-xs text-muted-foreground`,
                children: [(0, z.jsx)(`div`, {
                    className: `h-px flex-1 bg-border`
                }), f.or, (0, z.jsx)(`div`, {
                    className: `h-px flex-1 bg-border`
                })]
            }), (0, z.jsx)(`div`, {
                className: `space-y-2`,
                children: (0, z.jsx)(h, {
                    variant: `outline`,
                    className: `w-full`,
                    onClick: () => _e(`google`),
                    children: f.google
                })
            }), (0, z.jsxs)(`p`, {
                className: `mt-6 text-center text-sm text-muted-foreground`,
                children: [F === `in` ? f.noAccount : f.haveAccount, ` `, (0, z.jsx)(`button`, {
                    type: `button`,
                    className: `font-semibold text-primary`,
                    onClick: () => {
                        I(F === `in` ? `up` : `in`), W(``), G(!1), K(!1)
                    },
                    children: F === `in` ? f.signUp : f.signIn
                })]
            })]
        })]
    })
}
export {
    V as component
};