import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    m as t
} from "./locale-C6Q0WA3I.js";
import {
    a as n
} from "./i18n-2qSmU8WZ.js";
var r = {
        version: 1,
        asset_id: `6c2e712e-1241-4a87-bc1f-949f400a5e4c`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/6c2e712e-1241-4a87-bc1f-949f400a5e4c/logo-trade-campus-azul.png`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/6c2e712e-1241-4a87-bc1f-949f400a5e4c/logo-trade-campus-azul.png`,
        original_filename: `logo-trade-campus-azul.png`,
        size: 211388,
        content_type: `image/png`,
        created_at: `2026-11-03T18:27:30Z`
    },
    i = e();

function a({
    className: e = `h-9 w-9`,
    logoUrl: r
}) {
    let {
        _tx: a,
        _intl: o,
        number: s,
        locale: c
    } = n(), l = r?.trim();
    return (0, i.jsx)(`span`, {
        className: `platform-mark grid shrink-0 place-items-center overflow-hidden ` + e,
        children: a(l ? (0, i.jsx)(`img`, {
            src: l,
            alt: a(t.sda39a3ee5e6b),
            "aria-hidden": `true`,
            width: 512,
            height: 512,
            className: `h-full w-full object-contain`
        }) : (0, i.jsxs)(`svg`, {
            viewBox: `0 0 48 48`,
            "aria-hidden": `true`,
            className: `h-full w-full`,
            fill: `none`,
            children: [(0, i.jsx)(`path`, {
                d: `M7 15V7h8M33 41h8v-8`,
                stroke: `currentColor`,
                strokeWidth: `2`
            }), (0, i.jsx)(`path`, {
                d: `M13 20v17M24 12v23M35 10v17`,
                stroke: `currentColor`,
                strokeWidth: `2`
            }), (0, i.jsx)(`path`, {
                d: `M9 25h8v8H9zM31 14h8v9h-8z`,
                fill: `currentColor`
            }), (0, i.jsx)(`path`, {
                d: `M20 18h8v11h-8z`,
                className: `fill-foreground`
            })]
        }))
    })
}
var o = `6c2e712e-1241-4a87-bc1f-949f400a5e4c`,
    s = `logo-trade-campus-azul`,
    c = 1818,
    l = 287,
    u = 749 / c;

function d(e) {
    let t = e?.trim() ?? ``;
    return t.includes(o) || t.includes(s)
}

function f({
    className: e = ``,
    height: a
}) {
    let {
        _tx: o,
        _intl: s,
        number: d,
        locale: f
    } = n(), p = e => ({
        position: `absolute`,
        inset: 0,
        WebkitMaskImage: `url(${r.url})`,
        maskImage: `url(${r.url})`,
        WebkitMaskSize: `100% 100%`,
        maskSize: `100% 100%`,
        WebkitMaskRepeat: `no-repeat`,
        maskRepeat: `no-repeat`,
        ...e
    });
    return (0, i.jsxs)(`span`, {
        role: `img`,
        "aria-label": o(t.s08f5f097b5b1),
        className: `relative inline-block shrink-0 ` + e,
        style: {
            aspectRatio: `${c} / ${l}`,
            height: a ? `${a}px` : void 0
        },
        children: [(0, i.jsx)(`span`, {
            style: p({
                backgroundColor: `var(--foreground)`,
                clipPath: `inset(0 58.8008800880088% 0 0)`
            })
        }), (0, i.jsx)(`span`, {
            style: p({
                backgroundColor: `var(--primary)`,
                clipPath: `inset(0 0 0 ${u*100}%)`
            })
        })]
    })
}

function p({
    tagline: e = !1,
    name: r,
    logoUrl: o,
    compact: s = !1
}) {
    let {
        _tx: c,
        _intl: l,
        number: u,
        locale: p
    } = n(), m = !r?.trim() && !o?.trim();
    if (o?.trim()) {
        let e = d(o);
        return (0, i.jsxs)(`div`, {
            className: s ? `flex min-w-0 items-center gap-2` : `flex min-w-0 flex-col gap-1.5`,
            children: [(0, i.jsx)(`span`, {
                className: (s ? `h-9 max-w-[120px] shrink-0` : `h-11 w-fit max-w-[220px]`) + ` flex items-center rounded-lg border border-border/60 bg-card px-2.5 py-1.5 shadow-sm`,
                children: c(e ? (0, i.jsxs)(`span`, {
                    className: `flex items-center gap-2`,
                    children: [(0, i.jsx)(a, {
                        className: `h-10 w-10`
                    }), (0, i.jsx)(f, {
                        height: 28
                    })]
                }) : (0, i.jsx)(`img`, {
                    src: o.trim(),
                    alt: c(r?.trim() || t.s26f3a1ddc1b3),
                    className: `h-full w-auto max-w-full object-contain`
                }))
            }), c(r?.trim() && (0, i.jsx)(`span`, {
                className: s ? `min-w-0 truncate text-sm font-semibold` : `line-clamp-2 text-xs font-semibold leading-snug text-muted-foreground`,
                children: r
            }))]
        })
    }
    return (0, i.jsxs)(i.Fragment, {
        children: [c(m && (0, i.jsx)(f, {
            className: `logo-blue`,
            height: 32
        })), (0, i.jsxs)(`div`, {
            className: `flex min-w-0 items-center gap-2.5` + (m ? ` logo-generic` : ``),
            children: [(0, i.jsx)(a, {
                className: `h-10 w-10`,
                logoUrl: o
            }), (0, i.jsxs)(`span`, {
                className: `flex min-w-0 flex-col leading-none`,
                children: [c(r?.trim() ? (0, i.jsx)(`span`, {
                    className: `truncate text-lg font-extrabold tracking-tight`,
                    children: r
                }) : (0, i.jsxs)(`span`, {
                    className: `text-lg font-extrabold tracking-tight`,
                    children: [c(t.sb0811e470d6b), (0, i.jsx)(`span`, {
                        className: `text-primary`,
                        children: c(t.saa721b43eec2)
                    })]
                })), c(e && (0, i.jsx)(`span`, {
                    className: `mt-1 hidden font-mono min-[380px]:block text-[9px] uppercase tracking-widest text-muted-foreground`,
                    children: c(t.sf9e84b146b63)
                }))]
            })]
        })]
    })
}
export {
    a as n, p as t
};