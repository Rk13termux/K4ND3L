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
    c as i
} from "./locale-C6Q0WA3I.js";
import {
    a
} from "./i18n-2qSmU8WZ.js";
import {
    t as o
} from "./panel-B45SdA5N.js";
import {
    t as s
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as c
} from "./arrow-up-right-Cew82Fai.js";
import {
    t as l
} from "./chevron-right-_STh4osj.js";
import {
    t as u
} from "./eraser-BeeoYc6E.js";
import {
    m as d
} from "./whip-Bka-Fqq6.js";
import {
    t as f
} from "./mic-off-QjolITWi.js";
import {
    t as p
} from "./mic-DSCdmTtT.js";
import {
    t as m
} from "./minus-BIf9XGJa.js";
import {
    t as h
} from "./trash-2-CuubWxA9.js";
import {
    n as g,
    t as _
} from "./undo-2-B2YnC3FG.js";
import {
    t as v
} from "./user-x-DS_W7Gc6.js";
import {
    t as y
} from "./x-Ca27jb9A.js";
import {
    t as b
} from "./utils-B6KiDbIe.js";
import {
    t as x
} from "./button-D_zBAAAP.js";
var S = s(`camera-off`, [
        [`path`, {
            d: `M14.564 14.558a3 3 0 1 1-4.122-4.121`,
            key: `1rnrzw`
        }],
        [`path`, {
            d: `m2 2 20 20`,
            key: `1ooewy`
        }],
        [`path`, {
            d: `M20 20H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 .819-.175`,
            key: `1x3arw`
        }],
        [`path`, {
            d: `M9.695 4.024A2 2 0 0 1 10.004 4h3.993a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v7.344`,
            key: `1i84u0`
        }]
    ]),
    C = s(`camera`, [
        [`path`, {
            d: `M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z`,
            key: `18u6gg`
        }],
        [`circle`, {
            cx: `12`,
            cy: `13`,
            r: `3`,
            key: `1vg3eu`
        }]
    ]),
    w = s(`pen-line`, [
        [`path`, {
            d: `M13 21h8`,
            key: `1jsn5i`
        }],
        [`path`, {
            d: `M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,
            key: `1a8usu`
        }]
    ]),
    T = s(`user-check`, [
        [`path`, {
            d: `m16 11 2 2 4-4`,
            key: `9rsbq5`
        }],
        [`path`, {
            d: `M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`,
            key: `1yyitq`
        }],
        [`circle`, {
            cx: `9`,
            cy: `7`,
            r: `4`,
            key: `nufk8`
        }]
    ]),
    E = e(t(), 1),
    D = n();

function O(e) {
    return e.showName === !1 ? null : (e.alias?.trim() || e.academyName).slice(0, 60)
}

function k(e) {
    return O(e) ?? e.academyName.slice(0, 60)
}
var A = e => e === `premium` || e === `vip` || e === `activa` || e === `prueba` ? `green` : e ? `red` : `grey`;

function j(e, t, n, r, i) {
    let a = new Map(t.map(e => [e.id, e])),
        o = e.filter(e => e.key !== n).map(e => {
            let t = a.get(e.key),
                n = Math.max(0, Math.floor((r - e.at) / 6e4));
            return t ? {
                key: e.key,
                userId: t.id,
                name: t.name,
                academy: t.academy,
                dot: A(t.level),
                minutes: n
            } : {
                key: e.key,
                userId: null,
                name: i,
                academy: null,
                dot: `grey`,
                minutes: n
            }
        }),
        s = {
            green: 0,
            red: 1,
            grey: 2
        };
    return o.sort((e, t) => s[e.dot] - s[t.dot] || t.minutes - e.minutes || e.name.localeCompare(t.name)), {
        rows: o,
        total: o.length,
        active: o.filter(e => e.dot === `green`).length
    }
}
var M = [`#3b82f6`, `#f59e0b`, `#a855f7`, `#22c55e`],
    N = `host`,
    P = e => typeof e == `number` && Number.isFinite(e) && e >= -.05 && e <= 1.05;

function F(e) {
    let t = e;
    return !!t && typeof t.id == `string` && t.id.length <= 40 && typeof t.by == `string` && t.by.length <= 40 && typeof t.color == `string` && /^#[0-9a-f]{6}$/i.test(t.color) && [`pen`, `line`, `arrow`, `text`].includes(t.tool) && Array.isArray(t.points) && t.points.length >= 1 && t.points.length <= 600 && t.points.every(e => Array.isArray(e) && e.length === 2 && P(e[0]) && P(e[1])) && (t.text === void 0 || typeof t.text == `string` && t.text.length <= 80)
}

function I(e, t, n = []) {
    return t.t === `add` ? !F(t.stroke) || n.includes(t.stroke.by) || e.some(e => e.id === t.stroke.id) ? [...e] : [...e, t.stroke].slice(-400) : t.t === `remove` ? e.filter(e => !(t.ids.includes(e.id) && (t.by === `host` || e.by === t.by))) : t.t === `clear` ? t.by === `host` ? [] : e.filter(e => e.by !== t.by) : t.t === `state` ? t.strokes.filter(F).slice(-400) : [...e]
}
var L = {
    green: `bg-profit`,
    red: `bg-loss`,
    grey: `bg-muted-foreground`
};

function R({
    rows: e,
    total: t,
    active: n,
    words: r,
    guests: a,
    actions: o,
    onCollapse: s,
    busy: c = !1,
    className: u = ``
}) {
    let m = {
        green: r.active,
        red: r.expired,
        grey: r.anon
    };
    return (0, D.jsxs)(`aside`, {
        "aria-label": r.title,
        "data-testid": `live-audience`,
        className: `flex h-full min-h-0 w-72 shrink-0 flex-col border-l border-border bg-card text-sm ${u}`,
        children: [(0, D.jsxs)(`header`, {
            className: `flex items-center gap-2 border-b border-border px-3 py-2.5`,
            children: [(0, D.jsxs)(`div`, {
                className: `min-w-0 flex-1`,
                children: [(0, D.jsx)(`h3`, {
                    className: `text-sm font-semibold`,
                    children: r.title
                }), (0, D.jsx)(`p`, {
                    role: `status`,
                    "data-testid": `audience-count`,
                    className: `truncate text-xs text-muted-foreground`,
                    children: i(r.count, {
                        n: t,
                        a: n
                    })
                })]
            }), s && (0, D.jsx)(x, {
                size: `icon`,
                variant: `ghost`,
                className: `h-8 w-8 shrink-0`,
                "aria-label": r.collapse,
                title: r.collapse,
                onClick: s,
                children: (0, D.jsx)(l, {
                    className: `h-4 w-4`
                })
            })]
        }), (0, D.jsxs)(`ul`, {
            className: `min-h-0 flex-1 divide-y divide-border overflow-y-auto`,
            children: [!e.length && (0, D.jsx)(`li`, {
                className: `px-3 py-4 text-xs text-muted-foreground`,
                children: r.empty
            }), e.map(e => {
                let t = e.userId ? a?.get(e.userId) ?? null : null,
                    n = t?.state === `live`,
                    s = t?.state === `invited`;
                return (0, D.jsxs)(`li`, {
                    "data-testid": `audience-row`,
                    "data-dot": e.dot,
                    className: `grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-3 py-2`,
                    children: [(0, D.jsx)(`span`, {
                        role: `img`,
                        "aria-label": m[e.dot],
                        title: m[e.dot],
                        className: `h-2.5 w-2.5 shrink-0 rounded-full ${L[e.dot]}`
                    }), (0, D.jsxs)(`div`, {
                        className: `min-w-0`,
                        children: [(0, D.jsxs)(`p`, {
                            className: `truncate font-medium`,
                            children: [e.name, t?.state === `raised` && (0, D.jsx)(d, {
                                className: `ml-1.5 inline h-3.5 w-3.5 text-gold`,
                                "aria-label": r.hand
                            })]
                        }), (0, D.jsx)(`p`, {
                            className: `text-xs text-muted-foreground`,
                            children: [e.academy, i(r.minutes, {
                                n: e.minutes
                            }), s ? r.waiting : null].filter(Boolean).join(` · `)
                        })]
                    }), o && e.userId && (0, D.jsxs)(`span`, {
                        className: `flex shrink-0 gap-1`,
                        children: [n && t && (0, D.jsx)(x, {
                            size: `icon`,
                            variant: `ghost`,
                            className: `h-8 w-8`,
                            "aria-label": t.muted ? r.unmute : r.mute,
                            title: t.muted ? r.unmute : r.mute,
                            "aria-pressed": t.muted,
                            disabled: c,
                            onClick: () => o.mute(t),
                            children: t.muted ? (0, D.jsx)(f, {
                                className: `h-4 w-4 text-loss`
                            }) : (0, D.jsx)(p, {
                                className: `h-4 w-4`
                            })
                        }), (n || s) && t ? (0, D.jsx)(x, {
                            size: `icon`,
                            variant: `ghost`,
                            className: `h-8 w-8`,
                            "aria-label": r.take,
                            title: r.take,
                            disabled: c,
                            onClick: () => o.take(t),
                            children: (0, D.jsx)(v, {
                                className: `h-4 w-4`
                            })
                        }) : (0, D.jsx)(x, {
                            size: `icon`,
                            variant: `ghost`,
                            className: `h-8 w-8`,
                            "aria-label": r.give,
                            title: e.dot === `red` ? r.expiredNo : r.give,
                            disabled: c || e.dot !== `green`,
                            onClick: () => o.give(e, t),
                            children: (0, D.jsx)(T, {
                                className: `h-4 w-4`
                            })
                        })]
                    })]
                }, e.key)
            })]
        })]
    })
}
var z = [
        [`pen`, w],
        [`line`, m],
        [`arrow`, c],
        [`text`, g]
    ],
    B = () => Math.random().toString(36).slice(2, 12);

function V({
    channelKey: e,
    me: t,
    host: n = !1,
    locked: i = [],
    active: s,
    canDraw: c = !0,
    onClose: l,
    onAspect: d,
    className: f
}) {
    let {
        locale: p
    } = a(), m = o(p).live.stage, g = (0, E.useRef)(null), v = (0, E.useRef)([]), S = (0, E.useRef)(null), C = (0, E.useRef)(null), [w, T] = (0, E.useState)(`pen`), O = (0, E.useRef)(i);
    O.current = i;
    let k = (0, E.useRef)(16 / 9),
        A = (0, E.useRef)(d);
    A.current = d;
    let j = (0, E.useCallback)(() => {
            let e = g.current;
            if (!e) return;
            let t = e.getBoundingClientRect(),
                n = window.devicePixelRatio || 1;
            if (!t.width || !t.height) return;
            (e.width !== Math.round(t.width * n) || e.height !== Math.round(t.height * n)) && (e.width = Math.round(t.width * n), e.height = Math.round(t.height * n));
            let r = e.getContext(`2d`);
            if (!r) return;
            r.setTransform(n, 0, 0, n, 0, 0), r.clearRect(0, 0, t.width, t.height);
            let i = t.width,
                a = t.height;
            r.lineWidth = Math.max(2, a * .005), r.lineCap = `round`, r.lineJoin = `round`;
            for (let e of S.current ? [...v.current, S.current] : v.current) {
                r.strokeStyle = e.color, r.fillStyle = e.color;
                let t = e.points.map(([e, t]) => [e * i, t * a]),
                    n = t[0];
                if (!n) continue;
                if (e.tool === `text`) {
                    r.font = `600 ${Math.max(13,a*.032)}px Sora, system-ui, sans-serif`, r.textBaseline = `middle`, r.fillText(e.text ?? ``, n[0], n[1]);
                    continue
                }
                let o = t[t.length - 1];
                if (r.beginPath(), r.moveTo(n[0], n[1]), e.tool === `pen`) {
                    for (let e of t.slice(1)) r.lineTo(e[0], e[1]);
                    t.length === 1 && r.lineTo(n[0] + .1, n[1])
                } else r.lineTo(o[0], o[1]);
                if (r.stroke(), e.tool === `arrow` && t.length > 1) {
                    let e = Math.atan2(o[1] - n[1], o[0] - n[0]),
                        t = Math.max(10, a * .022);
                    r.beginPath(), r.moveTo(o[0], o[1]), r.lineTo(o[0] - t * Math.cos(e - .45), o[1] - t * Math.sin(e - .45)), r.lineTo(o[0] - t * Math.cos(e + .45), o[1] - t * Math.sin(e + .45)), r.closePath(), r.fill()
                }
            }
        }, []),
        M = e => {
            C.current?.send({
                type: `broadcast`,
                event: `draw`,
                payload: e
            })
        },
        P = (0, E.useCallback)(() => {
            C.current?.send({
                type: `broadcast`,
                event: `draw`,
                payload: {
                    t: `state`,
                    strokes: v.current,
                    aspect: k.current,
                    locked: O.current
                }
            })
        }, []);
    (0, E.useEffect)(() => {
        let i = r.channel(`live-draw-${e}`, {
            config: {
                broadcast: {
                    self: !1
                }
            }
        });
        return i.on(`broadcast`, {
            event: `draw`
        }, ({
            payload: e
        }) => {
            let t = e;
            if (!t || typeof t != `object`) return;
            if (t.t === `hello`) {
                n && P();
                return
            }
            if (t.t === `state`) {
                if (n) return;
                v.current = I(v.current, t), Number.isFinite(t.aspect) && t.aspect > 0 && A.current?.(t.aspect), j();
                return
            }
            let r = v.current.length;
            v.current = I(v.current, t, n ? O.current : []), n && t.t === `add` && v.current.length === r && P(), j()
        }).subscribe(e => {
            e === `SUBSCRIBED` && (n ? P() : i.send({
                type: `broadcast`,
                event: `draw`,
                payload: {
                    t: `hello`,
                    by: t.id
                }
            }))
        }), C.current = i, () => {
            C.current = null, r.removeChannel(i)
        }
    }, [e, n, t.id, j, P]), (0, E.useEffect)(() => {
        n && P()
    }, [n, i.join(`,`), P]), (0, E.useEffect)(() => {
        j();
        let e = g.current;
        if (!e) return;
        let t = new ResizeObserver(() => {
            let t = e.getBoundingClientRect();
            if (t.width && t.height) {
                let e = t.width / t.height;
                n && Math.abs(e - k.current) > .005 && (k.current = e, P())
            }
            j()
        });
        return t.observe(e), () => t.disconnect()
    }, [j, n, P]);
    let L = e => {
            let t = e.currentTarget.getBoundingClientRect();
            return [Math.min(1, Math.max(0, (e.clientX - t.left) / t.width)), Math.min(1, Math.max(0, (e.clientY - t.top) / t.height))]
        },
        R = e => {
            F(e) && (v.current = I(v.current, {
                t: `add`,
                stroke: e
            }), M({
                t: `add`,
                stroke: e
            }), j())
        },
        V = e => {
            if (!c) return;
            let n = L(e);
            if (w === `text`) {
                let e = window.prompt(m.textPrompt)?.trim().slice(0, 80);
                e && R({
                    id: B(),
                    by: t.id,
                    color: t.color,
                    tool: w,
                    points: [n],
                    text: e
                });
                return
            }
            e.currentTarget.setPointerCapture(e.pointerId), S.current = {
                id: B(),
                by: t.id,
                color: t.color,
                tool: w,
                points: w === `pen` ? [n] : [n, n]
            }, j()
        },
        H = e => {
            let t = S.current;
            if (!t) return;
            let n = L(e);
            t.tool === `pen` ? t.points.length < 600 && t.points.push(n) : t.points[1] = n, j()
        },
        U = () => {
            let e = S.current;
            S.current = null, e && R(e)
        },
        W = () => {
            let e = [...v.current].reverse().find(e => e.by === t.id);
            if (!e) return;
            let n = {
                t: `remove`,
                by: t.id,
                ids: [e.id]
            };
            v.current = I(v.current, n), M(n), j()
        },
        G = e => {
            let r = {
                t: `clear`,
                by: e && n ? N : t.id
            };
            v.current = I(v.current, r), M(r), j()
        };
    return (0, D.jsxs)(`div`, {
        className: b(`absolute inset-0 z-[60]`, s ? `` : `pointer-events-none`, f),
        "data-testid": `live-draw-layer`,
        children: [(0, D.jsx)(`canvas`, {
            ref: g,
            "aria-label": m.draw,
            className: b(`h-full w-full touch-none`, s && c ? `cursor-crosshair` : ``),
            onPointerDown: V,
            onPointerMove: H,
            onPointerUp: U,
            onPointerCancel: U
        }), s && (0, D.jsxs)(`div`, {
            role: `toolbar`,
            "aria-label": m.draw,
            className: `absolute left-3 top-3 flex flex-wrap items-center gap-1 rounded-md border border-border bg-card/95 p-1 text-xs text-foreground shadow-card`,
            children: [(0, D.jsx)(`span`, {
                "aria-hidden": `true`,
                className: `mx-1 h-4 w-4 rounded-full border border-border`,
                style: {
                    background: t.color
                }
            }), c ? (0, D.jsxs)(D.Fragment, {
                children: [z.map(([e, t]) => (0, D.jsx)(x, {
                    size: `icon`,
                    variant: w === e ? `secondary` : `ghost`,
                    className: `h-7 w-7`,
                    "aria-pressed": w === e,
                    "aria-label": m[e],
                    title: m[e],
                    onClick: () => T(e),
                    children: (0, D.jsx)(t, {
                        className: `h-4 w-4`
                    })
                }, e)), (0, D.jsx)(x, {
                    size: `icon`,
                    variant: `ghost`,
                    className: `h-7 w-7`,
                    "aria-label": m.undo,
                    title: m.undo,
                    onClick: W,
                    children: (0, D.jsx)(_, {
                        className: `h-4 w-4`
                    })
                }), (0, D.jsxs)(x, {
                    size: `sm`,
                    variant: `ghost`,
                    className: `h-7 px-2`,
                    onClick: () => G(!1),
                    children: [(0, D.jsx)(u, {
                        className: `h-3.5 w-3.5`
                    }), m.clearMine]
                }), n && (0, D.jsxs)(x, {
                    size: `sm`,
                    variant: `ghost`,
                    className: `h-7 px-2`,
                    onClick: () => G(!0),
                    children: [(0, D.jsx)(h, {
                        className: `h-3.5 w-3.5`
                    }), m.clearAll]
                })]
            }) : (0, D.jsx)(`span`, {
                role: `status`,
                className: `px-1 font-medium text-gold`,
                children: m.drawLocked
            }), l && (0, D.jsx)(x, {
                size: `icon`,
                variant: `ghost`,
                className: `h-7 w-7`,
                "aria-label": m.draw,
                onClick: l,
                children: (0, D.jsx)(y, {
                    className: `h-4 w-4`
                })
            })]
        })]
    })
}
export {
    j as a, w as c, N as i, C as l, R as n, k as o, M as r, O as s, V as t, S as u
};