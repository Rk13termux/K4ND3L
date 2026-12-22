import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    n as t,
    t as n
} from "./createServerFn-1WoW48TW.js";
import {
    t as r
} from "./auth-middleware-JDjVgB0Q.js";
import {
    m as i
} from "./locale-C6Q0WA3I.js";
import {
    a
} from "./i18n-2qSmU8WZ.js";
import {
    l as o,
    n as s,
    o as c,
    p as l,
    s as u,
    u as d
} from "./types-BUT_bzqT.js";
var f = 1200,
    p = 15e8,
    m = [`martillo`, `envolvente`, `doji`, `estrella fugaz`, `pin bar`, `inside bar`],
    h = d({
        id: l().min(1).max(80),
        kind: c([`bull`, `bear`, `zone`, `arrow`, `line`, `text`, `pattern`]),
        x: o().min(0).max(f),
        y: o().min(0).max(700),
        x2: o().min(0).max(f),
        y2: o().min(0).max(700),
        text: l().max(300).optional(),
        pattern: c(m).optional()
    }),
    g = d({
        version: u(1),
        background: c([`grid`, `candles`]),
        objects: s(h).max(500)
    });

function _(e) {
    return {
        data: e ?? {
            version: 1,
            background: `grid`,
            objects: []
        },
        past: [],
        future: []
    }
}

function v(e, t) {
    if (t.type === `undo`) {
        let t = e.past.at(-1);
        return t ? {
            data: t,
            past: e.past.slice(0, -1),
            future: [e.data, ...e.future].slice(0, 100)
        } : e
    }
    if (t.type === `redo`) {
        let t = e.future[0];
        return t ? {
            data: t,
            past: [...e.past, e.data].slice(-100),
            future: e.future.slice(1)
        } : e
    }
    if (t.type === `load`) return _(g.parse(t.data));
    let n = e.data;
    if (t.type === `add`) {
        if (n.objects.length >= 500 || n.objects.some(e => e.id === t.object.id)) return e;
        n = {
            ...n,
            objects: [...n.objects, h.parse(t.object)]
        }
    }
    return t.type === `remove` && (n = {
        ...n,
        objects: n.objects.filter(e => e.id !== t.id)
    }), t.type === `clear` && (n = {
        ...n,
        objects: []
    }), t.type === `background` && (n = {
        ...n,
        background: t.value
    }), {
        data: n,
        past: [...e.past, e.data].slice(-100),
        future: []
    }
}
d({
    moduleId: l().uuid(),
    title: l().trim().min(3).max(120),
    explanation: l().trim().max(1e4),
    board: g,
    lessonId: l().uuid().optional()
});

function y(e, t) {
    return e >= 3600 ? `duration` : t >= 15e8 ? `size` : null
}
var b = e();

function x({
    x: e,
    y: t,
    width: n = 26,
    height: r = 90,
    bull: i = !0,
    body: a = .55,
    upper: o = .2
}) {
    return (0, b.jsxs)(`g`, {
        className: i ? `text-trade-up` : `text-trade-down`,
        children: [(0, b.jsx)(`line`, {
            x1: e + n / 2,
            x2: e + n / 2,
            y1: t,
            y2: t + r,
            stroke: `currentColor`,
            strokeWidth: `2`
        }), (0, b.jsx)(`rect`, {
            x: e,
            y: t + r * o,
            width: n,
            height: Math.max(2, r * a),
            fill: `currentColor`,
            rx: `1`
        })]
    })
}

function S({
    object: e
}) {
    let {
        _tx: t,
        _intl: n,
        number: r,
        locale: o
    } = a(), {
        x: s,
        y: c,
        pattern: l
    } = e;
    return (0, b.jsxs)(`g`, {
        transform: `translate(${s},${c})`,
        children: [t(l === i.s2221cb2eaea3 && (0, b.jsx)(x, {
            x: 0,
            y: 0,
            body: .22,
            upper: .06
        })), t(l === i.sec34419451f0 && (0, b.jsx)(x, {
            x: 0,
            y: 0,
            body: .15,
            upper: .1
        })), t(l === i.sfcca4f7b65e1 && (0, b.jsx)(x, {
            x: 0,
            y: 0,
            body: .035,
            upper: .49
        })), t(l === i.s651e4b4a73ba && (0, b.jsx)(x, {
            x: 0,
            y: 0,
            bull: !1,
            body: .22,
            upper: .7
        })), t(l === i.s4bcd34b01f0d && (0, b.jsxs)(b.Fragment, {
            children: [(0, b.jsx)(x, {
                x: 0,
                y: 24,
                height: 50,
                bull: !1
            }), (0, b.jsx)(x, {
                x: 38,
                y: 0,
                height: 100,
                body: .75,
                upper: .1
            })]
        })), t(l === i.s65c801ec43c5 && (0, b.jsxs)(b.Fragment, {
            children: [(0, b.jsx)(x, {
                x: 0,
                y: 0,
                height: 100,
                bull: !1
            }), (0, b.jsx)(x, {
                x: 38,
                y: 30,
                height: 40
            })]
        })), (0, b.jsx)(`text`, {
            x: 0,
            y: 120,
            className: `fill-foreground`,
            fontSize: `15`,
            fontFamily: `Sora`,
            children: t(m.find(e => e === l))
        })]
    })
}

function C({
    object: e
}) {
    let {
        _tx: t,
        _intl: n,
        number: r,
        locale: o
    } = a(), {
        x: s,
        y: c,
        x2: l,
        y2: u,
        kind: d,
        id: p
    } = e, m = Math.min(s, l), h = Math.min(c, u), g = Math.max(12, Math.abs(l - s)), _ = Math.max(12, Math.abs(u - c));
    return d === `bull` || d === `bear` ? (0, b.jsx)(x, {
        x: m,
        y: h,
        width: Math.min(65, g),
        height: _,
        bull: d === `bull`
    }) : d === `pattern` ? (0, b.jsx)(S, {
        object: e
    }) : d === `zone` ? (0, b.jsx)(`rect`, {
        x: m,
        y: h,
        width: g,
        height: _,
        className: `fill-primary/10 stroke-primary/60`,
        strokeWidth: `1.5`
    }) : d === `text` ? (0, b.jsx)(`text`, {
        x: Math.min(s, f - 20),
        y: Math.max(24, c),
        fontSize: `22`,
        fontFamily: `Sora`,
        className: `fill-foreground`,
        textLength: Math.min((e.text?.length ?? 0) * 13, f - Math.min(s, f - 20) - 5),
        lengthAdjust: `spacingAndGlyphs`,
        children: t(e.text)
    }) : (0, b.jsxs)(`g`, {
        className: `text-primary`,
        children: [t(d === i.s39a531d92bbe && (0, b.jsx)(`defs`, {
            children: (0, b.jsx)(`marker`, {
                id: `arrow-${p}`,
                markerWidth: `8`,
                markerHeight: `8`,
                refX: `7`,
                refY: `3`,
                orient: `auto`,
                children: (0, b.jsx)(`path`, {
                    d: `M0,0 L0,6 L8,3 z`,
                    fill: `currentColor`
                })
            })
        })), (0, b.jsx)(`line`, {
            x1: s,
            y1: c,
            x2: l,
            y2: u,
            stroke: `currentColor`,
            strokeWidth: `2`,
            ...d === `arrow` ? {
                markerEnd: `url(#arrow-${p})`
            } : {}
        })]
    })
}

function w({
    data: e,
    preview: t,
    editable: n = !1,
    onPointerDown: r,
    onPointerMove: o,
    onPointerUp: s,
    onPointerCancel: c
}) {
    let {
        _tx: l,
        _intl: u,
        number: d,
        locale: p
    } = a();
    return (0, b.jsxs)(`svg`, {
        viewBox: `0 0 ${f} 700`,
        className: `class-board-surface ${n?`is-editable`:``}`,
        role: `img`,
        "aria-label": l(n ? i.s469947eddbe7 : i.s9203e4d528e5),
        onPointerDown: r,
        onPointerMove: o,
        onPointerUp: s,
        onPointerCancel: c,
        children: [l(e.objects.map(e => (0, b.jsx)(C, {
            object: e
        }, e.id))), l(t && (0, b.jsx)(C, {
            object: t
        }))]
    })
}
var T = n({
        method: `GET`
    }).middleware([r]).handler(t(`adb31d5b305cdd9fa5890a9cc2e4adfcacb2bd865f7706130fec7c1544e4d6f9`)),
    E = n({
        method: `POST`
    }).middleware([r]).handler(t(`8e47dfe33b3b37fd03e2d5db8a5df6739f5c76d56e4f7abbe5659335c27b05c1`)),
    D = n({
        method: `POST`
    }).middleware([r]).handler(t(`54c96656b55f40de66a951abec90bc26e6c82be3316ef5015842d0504878cd84`)),
    O = n({
        method: `POST`
    }).middleware([r]).handler(t(`2fa2e2e20e0594de1c760173b542578ae8b0ede293acfff5ed048ee963f0329f`)),
    k = n({
        method: `GET`
    }).middleware([r]).handler(t(`814912db8c18efb7a3e8532fcf4930a6afba2d8f1c5ff1049a7eb7ac09f75a37`));
export {
    O as a, m as c, g as d, _ as f, E as i, p as l, k as n, w as o, y as p, D as r, f as s, T as t, v as u
};