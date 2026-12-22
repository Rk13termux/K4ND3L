import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    c as r
} from "./locale-C6Q0WA3I.js";
import {
    a as i
} from "./i18n-2qSmU8WZ.js";
import {
    t as a
} from "./panel-B45SdA5N.js";
import {
    t as o
} from "./createLucideIcon-BIMOWRte.js";
import {
    a as s,
    c,
    s as l,
    t as u
} from "./whip-Bka-Fqq6.js";
import {
    t as d
} from "./loader-circle-Dqkxx04a.js";
import {
    t as f
} from "./mic-off-QjolITWi.js";
import {
    t as p
} from "./volume-x-Dt66Tjl7.js";
var m = o(`phone-off`, [
        [`path`, {
            d: `M10.1 13.9a14 14 0 0 0 3.732 2.668 1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2 18 18 0 0 1-12.728-5.272`,
            key: `1wngk7`
        }],
        [`path`, {
            d: `M22 2 2 22`,
            key: `y4kqgn`
        }],
        [`path`, {
            d: `M4.76 13.582A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 .244.473`,
            key: `10hv5p`
        }]
    ]),
    h = e(t(), 1),
    g = n();

function _({
    notices: e,
    hostName: t,
    onSound: n
}) {
    let {
        locale: o
    } = i(), s = a(o).live;
    return e.length ? (0, g.jsx)(`div`, {
        "data-testid": `live-video-notices`,
        className: `pointer-events-none absolute left-2 top-2 z-10 flex max-w-[calc(100%-1rem)] flex-col items-start gap-1.5`,
        children: e.map(e => e === `sound` ? (0, g.jsxs)(`button`, {
            type: `button`,
            "data-testid": `live-notice-sound`,
            onClick: n,
            className: `pointer-events-auto inline-flex min-h-9 max-w-full items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-card`,
            children: [(0, g.jsx)(p, {
                className: `h-4 w-4 shrink-0`,
                "aria-hidden": `true`
            }), (0, g.jsx)(`span`, {
                className: `min-w-0 truncate`,
                children: s.tapSound
            })]
        }, e) : e === `reconnecting` ? (0, g.jsxs)(`p`, {
            role: `status`,
            "data-testid": `live-notice-reconnecting`,
            className: `inline-flex max-w-full items-center gap-1.5 rounded-full border bg-black/80 px-2.5 py-1 text-xs font-semibold text-white shadow-card border-gold text-gold`,
            children: [(0, g.jsx)(d, {
                className: `h-4 w-4 shrink-0 animate-spin motion-reduce:animate-none`,
                "aria-hidden": `true`
            }), (0, g.jsx)(`span`, {
                className: `min-w-0 truncate`,
                children: s.reconnecting
            })]
        }, e) : (0, g.jsxs)(`p`, {
            role: `status`,
            "data-testid": `live-notice-muted`,
            className: `inline-flex max-w-full items-center gap-1.5 rounded-full border bg-black/80 px-2.5 py-1 text-xs font-semibold text-white shadow-card border-loss/70`,
            children: [(0, g.jsx)(f, {
                className: `h-4 w-4 shrink-0 text-loss`,
                "aria-hidden": `true`
            }), (0, g.jsx)(`span`, {
                className: `min-w-0 truncate`,
                children: t ? r(s.hostMuted, {
                    name: t
                }) : s.hostMutedAnon
            })]
        }, e))
    }) : null
}

function v({
    url: e,
    title: t,
    silenced: n = !1,
    hostMuted: r = !1,
    hostName: o = null
}) {
    let {
        locale: d
    } = i(), f = a(d).live, p = (0, h.useRef)(null), [m, v] = (0, h.useState)(`connecting`), [y, b] = (0, h.useState)(!1), [x, S] = (0, h.useState)(!1), [C, w] = (0, h.useState)(!1), T = (0, h.useRef)(n);
    T.current = n, (0, h.useEffect)(() => {
        if (typeof RTCPeerConnection > `u`) {
            v(`unsupported`);
            return
        }
        let t = null,
            n = !1,
            r = null,
            i = 0,
            a = Date.now(),
            o = () => {
                v(`playing`), w(!0)
            },
            s = () => {
                i = 0, a = Date.now(), u(e, e => {
                    let t = p.current;
                    t && t.srcObject !== e && (t.srcObject = e, t.play().then(o).catch(() => {
                        t.muted = !0, b(!0), t.play().then(o).catch(() => void 0)
                    }))
                }, e => {
                    (e === `failed` || e === `disconnected`) && !n && c(3e3)
                }).then(e => {
                    n ? e.close() : t = e
                }).catch(() => {
                    n || (r = setTimeout(s, 4e3))
                })
            },
            c = e => {
                t?.close(), t = null, v(`connecting`), r && clearTimeout(r), r = setTimeout(s, e)
            },
            d = setInterval(() => {
                let e = t?.pc;
                !e || e.connectionState !== `connected` || e.getStats().then(r => {
                    if (n || t?.pc !== e) return;
                    let o = 0;
                    r.forEach(e => {
                        e.type === `inbound-rtp` && e.kind === `video` && (o += e.bytesReceived ?? 0)
                    });
                    let s = Date.now();
                    if (o > i) {
                        i = o, a = s, S(!1);
                        return
                    }
                    s - a > 12e3 ? (S(!0), c(0)) : l(s - a) && S(!0)
                }).catch(() => void 0)
            }, 1e3);
        return s(), () => {
            n = !0, clearInterval(d), r && clearTimeout(r), t?.close()
        }
    }, [e]), (0, h.useEffect)(() => {
        let e = p.current;
        if (!e) return;
        let t = () => {
            T.current || b(c({
                muted: e.muted,
                volume: e.volume
            }))
        };
        return e.addEventListener(`volumechange`, t), () => e.removeEventListener(`volumechange`, t)
    }, []), (0, h.useEffect)(() => {
        let e = p.current;
        e && (e.muted = n || y && e.volume > 0)
    }, [n]);
    let E = () => {
            let e = p.current;
            e && (e.muted = !1, e.volume <= 0 && (e.volume = 1), b(!1), e.play().catch(() => void 0))
        },
        D = x || C && m === `connecting`;
    return (0, g.jsxs)(`div`, {
        className: `absolute inset-0 bg-black`,
        children: [(0, g.jsx)(`video`, {
            ref: p,
            playsInline: !0,
            autoPlay: !0,
            controls: m === `playing`,
            "aria-label": t,
            className: `h-full w-full`
        }), m !== `playing` && !D && (0, g.jsx)(`p`, {
            role: `status`,
            className: `absolute inset-0 grid place-items-center p-6 text-center text-sm text-white/80`,
            children: m === `unsupported` ? f.unsupported : f.connecting
        }), m !== `unsupported` && (0, g.jsx)(_, {
            notices: s({
                reconnecting: D,
                soundOff: y && m === `playing`,
                hostMuted: r && m === `playing`,
                silenced: n
            }),
            hostName: o,
            onSound: E
        })]
    })
}
export {
    m as n, v as t
};