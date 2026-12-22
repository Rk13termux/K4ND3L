import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t
} from "./link-7VJ9-hJf.js";
import {
    i as n
} from "./i18n-2qSmU8WZ.js";
import {
    t as r
} from "./LanguageSwitcher-1muvww4T.js";
import {
    t as i
} from "./button-D_zBAAAP.js";
import {
    t as a
} from "./copy-mUiKIENH.js";
import {
    t as o
} from "./Logo-DgDO-61x.js";
import {
    t as s
} from "./membership-BUsk65Wy.js";
import {
    t as c
} from "./model-CcT6i-YR.js";
import {
    t as l
} from "./copy-start-DUBzZVFC.js";
var u = e();

function d({
    valid: e,
    code: d
}) {
    let {
        locale: f
    } = n(), p = c(f).invite, m = a(f), h = () => {
        localStorage.setItem(s, d), localStorage.setItem(l, `1`)
    };
    return (0, u.jsxs)(`div`, {
        className: `dashboard-platform block min-h-screen bg-background text-foreground`,
        children: [(0, u.jsxs)(`header`, {
            className: `mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-5`,
            children: [(0, u.jsx)(o, {}), (0, u.jsx)(r, {
                compact: !0
            })]
        }), (0, u.jsx)(`main`, {
            className: `mx-auto max-w-2xl px-5 py-14 sm:py-20`,
            children: e ? (0, u.jsxs)(u.Fragment, {
                children: [(0, u.jsx)(`p`, {
                    className: `font-mono text-sm text-live`,
                    children: p.title
                }), (0, u.jsx)(`h1`, {
                    className: `mt-3 text-3xl font-semibold leading-tight sm:text-5xl`,
                    children: m.headline
                }), (0, u.jsx)(`p`, {
                    className: `mt-5 text-lg text-muted-foreground`,
                    children: p.text
                }), (0, u.jsxs)(`div`, {
                    className: `mt-8 flex flex-wrap gap-3`,
                    children: [(0, u.jsx)(i, {
                        asChild: !0,
                        size: `lg`,
                        children: (0, u.jsx)(t, {
                            to: `/auth`,
                            search: {
                                registro: !0
                            },
                            onClick: h,
                            children: p.cta
                        })
                    }), (0, u.jsx)(i, {
                        asChild: !0,
                        size: `lg`,
                        variant: `outline`,
                        children: (0, u.jsx)(t, {
                            to: `/auth`,
                            onClick: h,
                            children: p.haveAccount
                        })
                    })]
                }), (0, u.jsx)(`p`, {
                    className: `mt-12 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground`,
                    children: m.risk
                })]
            }) : (0, u.jsxs)(u.Fragment, {
                children: [(0, u.jsx)(`h1`, {
                    className: `text-2xl font-semibold sm:text-3xl`,
                    children: p.invalid
                }), (0, u.jsx)(`p`, {
                    className: `mt-4 text-muted-foreground`,
                    children: p.invalidText
                })]
            })
        })]
    })
}
export {
    d as t
};