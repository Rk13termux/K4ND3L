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
    c as a,
    m as o
} from "./locale-C6Q0WA3I.js";
import {
    a as s
} from "./i18n-2qSmU8WZ.js";
import {
    t as c
} from "./image-plus-DJ1zLpsf.js";
import {
    t as l
} from "./loader-circle-Dqkxx04a.js";
import {
    t as u
} from "./x-Ca27jb9A.js";
import {
    t as d
} from "./button-D_zBAAAP.js";
import {
    t as f
} from "./label-CV-cQwek.js";
var p = e(t(), 1),
    m = n(),
    h = 31536e4,
    g = 5;
async function _(e, t, n) {
    if (!n.type.startsWith(`image/`)) throw Error(o.sa85627ce388e);
    if (n.size > g * 1024 * 1024) throw Error(a(o.s258617463b5a, {
        v0: g
    }));
    let r = (n.name.split(`.`).pop() || `jpg`).toLowerCase().replace(/[^a-z0-9]/g, ``),
        s = `${e}/${t}-${Date.now()}.${r}`,
        {
            error: c
        } = await i.storage.from(`academy-media`).upload(s, n, {
            contentType: n.type,
            upsert: !1
        });
    if (c) throw Error(o.s2c3576be6ed0);
    let {
        data: l,
        error: u
    } = await i.storage.from(`academy-media`).createSignedUrl(s, h);
    if (u || !l) throw Error(o.se82ed2c9b0a8);
    return l.signedUrl
}

function v({
    academyId: e,
    kind: t,
    label: n,
    hint: i,
    value: a,
    onChange: h,
    round: g = !1
}) {
    let {
        _tx: v,
        _intl: y,
        number: b,
        locale: x
    } = s(), S = (0, p.useRef)(null), [C, w] = (0, p.useState)(!1), T = async n => {
        if (n) {
            w(!0);
            try {
                h(await _(e, t, n)), r.success(v(o.sacee3ede318b))
            } catch (e) {
                r.error(v(e.message))
            } finally {
                w(!1), S.current && (S.current.value = ``)
            }
        }
    };
    return (0, m.jsxs)(`div`, {
        className: `space-y-2`,
        children: [(0, m.jsx)(f, {
            children: v(n)
        }), (0, m.jsxs)(`div`, {
            className: `flex items-center gap-3`,
            children: [(0, m.jsx)(`div`, {
                className: `grid h-16 w-16 shrink-0 place-items-center overflow-hidden border bg-muted/50 ` + (g ? `rounded-full` : `rounded-xl`),
                children: v(a ? (0, m.jsx)(`img`, {
                    src: a,
                    alt: v(o.sda39a3ee5e6b),
                    className: `h-full w-full object-cover`
                }) : (0, m.jsx)(c, {
                    className: `h-5 w-5 text-muted-foreground`
                }))
            }), (0, m.jsxs)(`div`, {
                className: `flex flex-wrap gap-2`,
                children: [(0, m.jsxs)(d, {
                    type: `button`,
                    size: `sm`,
                    variant: `outline`,
                    disabled: C,
                    onClick: () => S.current?.click(),
                    children: [v(C ? (0, m.jsx)(l, {
                        className: `animate-spin`
                    }) : (0, m.jsx)(c, {})), v(a ? o.s82d4e43df65d : o.sf8d5a15281d4)]
                }), v(a && (0, m.jsxs)(d, {
                    type: `button`,
                    size: `sm`,
                    variant: `ghost`,
                    onClick: () => h(``),
                    children: [(0, m.jsx)(u, {}), v(o.sbe78bcf6d43b)]
                }))]
            }), (0, m.jsx)(`input`, {
                ref: S,
                type: `file`,
                accept: `image/*`,
                className: `hidden`,
                "aria-label": v(n),
                onChange: e => T(e.target.files?.[0])
            })]
        }), v(i && (0, m.jsx)(`p`, {
            className: `text-xs text-muted-foreground`,
            children: v(i)
        }))]
    })
}
export {
    _ as n, v as t
};