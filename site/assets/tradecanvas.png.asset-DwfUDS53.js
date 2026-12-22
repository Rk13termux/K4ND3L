import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    i as r
} from "./i18n-2qSmU8WZ.js";
import {
    t as i
} from "./bell-CDn1uUX_.js";
import {
    t as a
} from "./shield-alert-DV3FW_he.js";
import {
    t as o
} from "./user-plus-CNNogsQi.js";
import {
    t as s
} from "./utils-B6KiDbIe.js";
var c = e(t(), 1),
    l = n();

function u(e = {}) {
    let t = (0, c.useRef)(null),
        [n, r] = (0, c.useState)(!1),
        {
            rootMargin: i = `0px`,
            once: a = !0
        } = e;
    return (0, c.useEffect)(() => {
        let e = t.current;
        if (!e || typeof IntersectionObserver > `u`) {
            r(!0);
            return
        }
        let n = new IntersectionObserver(([e]) => {
            e?.isIntersecting ? (r(!0), a && n.disconnect()) : a || r(!1)
        }, {
            rootMargin: i
        });
        return n.observe(e), () => n.disconnect()
    }, [i, a]), [t, n]
}

function d({
    id: e,
    children: t,
    className: n
}) {
    let [r, i] = u({
        rootMargin: `0px 0px -12% 0px`
    });
    return (0, l.jsx)(`h2`, {
        ref: r,
        id: e,
        className: s(`partner-reveal`, i && `is-visible`, n),
        children: t
    })
}

function f({
    children: e,
    className: t,
    minHeight: n = 260
}) {
    let [r, i] = u({
        rootMargin: `400px 0px`
    });
    return (0, l.jsx)(`div`, {
        ref: r,
        className: t,
        style: {
            minHeight: n
        },
        children: i ? e : (0, l.jsx)(p, {})
    })
}

function p() {
    return (0, l.jsxs)(`div`, {
        className: `partner-skeleton grid h-full w-full content-center gap-3 p-6`,
        "aria-hidden": `true`,
        children: [(0, l.jsx)(`span`, {
            className: `h-4 w-1/3 rounded`
        }), (0, l.jsx)(`span`, {
            className: `h-24 w-full rounded-lg`
        }), (0, l.jsx)(`span`, {
            className: `h-4 w-2/3 rounded`
        }), (0, l.jsx)(`span`, {
            className: `h-4 w-1/2 rounded`
        })]
    })
}

function m({
    className: e
}) {
    let {
        t
    } = r();
    return (0, l.jsx)(`span`, {
        className: s(`partner-demo-tag`, e),
        children: t.common.demo
    })
}
var h = [{
    icon: i,
    tone: `blue`,
    pos: `partner-notice-a`
}, {
    icon: o,
    tone: `green`,
    pos: `partner-notice-b`
}, {
    icon: a,
    tone: `red`,
    pos: `partner-notice-c`
}];

function g() {
    let {
        t: e
    } = r(), t = h.map((t, n) => ({
        ...t,
        title: e.demos.notices[n]?.[0] ?? ``,
        text: e.demos.notices[n]?.[1] ?? ``
    })), [n, i] = (0, c.useState)(0);
    return (0, c.useEffect)(() => {
        if (window.matchMedia(`(prefers-reduced-motion: reduce)`).matches) return;
        let e = window.setInterval(() => i(e => (e + 1) % h.length), 3500);
        return () => window.clearInterval(e)
    }, []), (0, l.jsx)(`div`, {
        "aria-hidden": `true`,
        children: t.map((e, t) => (0, l.jsxs)(`div`, {
            className: s(`partner-notice`, e.pos, t === n && `is-on`),
            children: [(0, l.jsx)(`span`, {
                className: `partner-accent-dot grid h-10 w-10 shrink-0 place-items-center rounded-full`,
                "data-accent": e.tone,
                children: (0, l.jsx)(e.icon, {
                    className: `h-5 w-5`
                })
            }), (0, l.jsxs)(`span`, {
                className: `min-w-0`,
                children: [(0, l.jsxs)(`span`, {
                    className: `flex items-center gap-2 text-sm font-semibold`,
                    children: [e.title, (0, l.jsx)(m, {})]
                }), (0, l.jsx)(`span`, {
                    className: `mt-0.5 block text-sm leading-snug`,
                    children: e.text
                })]
            })]
        }, e.pos))
    })
}
var _ = [
    [`Boom 1000`, `Deriv`],
    [`PainX 400`, `Weltrade`],
    [`Crash 500`, `Deriv`],
    [`GainX 600`, `Weltrade`],
    [`Volatility 75`, `Deriv`],
    [`FlipX 1`, `Weltrade`],
    [`Step Index 100`, `Deriv`],
    [`FX Vol 60`, `Weltrade`],
    [`Boom 500`, `Deriv`],
    [`PainX 800`, `Weltrade`],
    [`Crash 1000`, `Deriv`],
    [`GainX 400`, `Weltrade`]
];

function v() {
    let {
        t: e
    } = r();
    return (0, l.jsx)(`div`, {
        className: `partner-marquee mt-8`,
        "aria-label": e.demos.marketsAria,
        children: (0, l.jsx)(`ul`, {
            className: `partner-marquee-track`,
            children: [..._, ..._].map(([e, t], n) => (0, l.jsxs)(`li`, {
                "aria-hidden": n >= _.length,
                className: `partner-chip flex shrink-0 items-center gap-2 rounded-full px-4 py-2 font-mono text-xs`,
                children: [(0, l.jsx)(`span`, {
                    className: `h-2 w-2 rounded-full`,
                    "data-broker": t
                }), e, (0, l.jsxs)(`span`, {
                    className: `text-muted-foreground`,
                    children: [`· `, t]
                })]
            }, n))
        })
    })
}
var y = [{
    name: `Boom 1000`,
    observed: 5,
    expected: 3.4
}, {
    name: `Crash 500`,
    observed: 6,
    expected: 5.1
}, {
    name: `GainX 600`,
    observed: 2,
    expected: 2.6
}];

function b() {
    let {
        t: e,
        number: t
    } = r();
    return (0, l.jsxs)(`div`, {
        className: `partner-glass mx-auto mt-6 grid max-w-4xl gap-3 rounded-2xl px-5 py-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:gap-6`,
        children: [(0, l.jsxs)(`p`, {
            className: `flex items-center gap-2 text-sm font-semibold`,
            children: [e.demos.radarStrip, (0, l.jsx)(m, {})]
        }), (0, l.jsx)(`ul`, {
            className: `grid grid-cols-3 gap-3 text-sm`,
            children: y.map(e => (0, l.jsxs)(`li`, {
                className: `min-w-0`,
                children: [(0, l.jsx)(`span`, {
                    className: `block truncate text-muted-foreground`,
                    children: e.name
                }), (0, l.jsxs)(`span`, {
                    className: `font-mono font-semibold`,
                    "data-hot": e.observed > e.expected ? `true` : void 0,
                    children: [e.observed, ` / `, t(e.expected, 1)]
                })]
            }, e.name))
        })]
    })
}
var x = {
    version: 1,
    asset_id: `1ed67dfe-52eb-4153-b5f2-1ce1c26e2394`,
    project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
    url: `/__l5e/assets-v1/1ed67dfe-52eb-4153-b5f2-1ce1c26e2394/tradecanvas.png`,
    r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/1ed67dfe-52eb-4153-b5f2-1ce1c26e2394/tradecanvas.png`,
    original_filename: `tradecanvas.png`,
    size: 53699,
    content_type: `image/png`,
    created_at: `2026-11-30T03:36:18Z`
};
export {
    f as a, d as c, g as i, u as l, p as n, v as o, m as r, b as s, x as t
};