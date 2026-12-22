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
    i as a
} from "./i18n-2qSmU8WZ.js";
import {
    t as o
} from "./LanguageSwitcher-1muvww4T.js";
import {
    c as s
} from "./VerificationForms-BL_drK9Z.js";
import {
    t as c
} from "./lock-BRLSzuRK.js";
import {
    t as l
} from "./button-D_zBAAAP.js";
import {
    t as u
} from "./copy-mUiKIENH.js";
import {
    t as d
} from "./Logo-DgDO-61x.js";
import {
    t as f
} from "./model-CcT6i-YR.js";
var p = n();

function m({
    children: e
}) {
    let {
        t
    } = s(), {
        locale: n
    } = a();
    return (0, p.jsxs)(`div`, {
        className: `dashboard-platform block min-h-screen bg-background text-foreground`,
        children: [(0, p.jsx)(`header`, {
            className: `border-b border-border bg-background/70 backdrop-blur-xl`,
            children: (0, p.jsxs)(`div`, {
                className: `mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4`,
                children: [(0, p.jsx)(i, {
                    to: `/`,
                    "aria-label": t.home,
                    children: (0, p.jsx)(d, {})
                }), (0, p.jsxs)(`div`, {
                    className: `flex items-center gap-2`,
                    children: [(0, p.jsx)(o, {
                        compact: !0
                    }), (0, p.jsx)(l, {
                        asChild: !0,
                        variant: `ghost`,
                        children: (0, p.jsx)(i, {
                            to: `/auth`,
                            children: t.enter
                        })
                    })]
                })]
            })
        }), (0, p.jsx)(`main`, {
            className: `mx-auto max-w-7xl px-5 py-10 sm:py-14`,
            children: e
        }), (0, p.jsx)(`footer`, {
            className: `border-t border-border px-5 py-8`,
            children: (0, p.jsxs)(`div`, {
                className: `mx-auto max-w-7xl`,
                children: [(0, p.jsx)(`p`, {
                    className: `max-w-4xl text-sm leading-relaxed text-muted-foreground`,
                    children: t.disclaimer
                }), (0, p.jsx)(`p`, {
                    className: `mt-3 max-w-4xl text-sm leading-relaxed text-muted-foreground`,
                    children: u(n).risk
                }), (0, p.jsx)(`p`, {
                    className: `mt-5 font-mono text-xs text-muted-foreground`,
                    children: `© TradeCampus`
                })]
            })
        })]
    })
}
var h = e(t(), 1);

function g() {
    let [e, t] = (0, h.useState)(`loading`);
    return (0, h.useEffect)(() => {
        r.auth.getSession().then(({
            data: e
        }) => t(e.session ? `in` : `out`));
        let {
            data: e
        } = r.auth.onAuthStateChange((e, n) => t(n ? `in` : `out`));
        return () => e.subscription.unsubscribe()
    }, []), e
}

function _({
    signedIn: e
}) {
    let {
        locale: t
    } = a(), n = f(t).gate;
    return (0, p.jsxs)(`div`, {
        className: `mx-auto max-w-xl py-16 text-center`,
        children: [(0, p.jsx)(c, {
            className: `mx-auto h-8 w-8 text-primary`,
            "aria-hidden": `true`
        }), (0, p.jsx)(`h1`, {
            className: `mt-5 text-2xl font-semibold sm:text-3xl`,
            children: n.title
        }), (0, p.jsx)(`p`, {
            className: `mt-4 text-muted-foreground`,
            children: e ? n.inactive : n.text
        }), (0, p.jsx)(l, {
            asChild: !0,
            size: `lg`,
            className: `mt-8`,
            children: e ? (0, p.jsx)(i, {
                to: `/dashboard/suscripcion`,
                children: n.activate
            }) : (0, p.jsx)(i, {
                to: `/auth`,
                children: n.enter
            })
        })]
    })
}
export {
    g as n, m as r, _ as t
};