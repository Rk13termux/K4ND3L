import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t as r
} from "./locale-C6Q0WA3I.js";
import {
    i
} from "./i18n-2qSmU8WZ.js";
import {
    t as a
} from "./send-ISLLsZFH.js";
import {
    a as o,
    i as s,
    o as c,
    r as l,
    t as u
} from "./VigiaRadar-BAY6lGGs.js";
var d = e(t(), 1),
    f = n(),
    p = [{
        broker: `Weltrade`,
        grupo: `FlipX`,
        items: [
            [`FlipX 1`, 7421.3],
            [`FlipX 2`, 10234.8]
        ],
        familia: `Cierre de ciclo`,
        tf: 300
    }, {
        broker: `Weltrade`,
        grupo: `GainX`,
        items: [
            [`GainX 400`, 104512.6],
            [`GainX 600`, 98754.2],
            [`GainX 800`, 87410.9]
        ],
        familia: `Caza spike`,
        tf: 60
    }, {
        broker: `Weltrade`,
        grupo: `PainX`,
        items: [
            [`PainX 400`, 85625.1],
            [`PainX 600`, 91233.4],
            [`PainX 800`, 76542.7]
        ],
        familia: `Caza spike`,
        tf: 60
    }, {
        broker: `Weltrade`,
        grupo: `FX Vol`,
        items: [
            [`FX Vol 20`, 1543.2],
            [`FX Vol 60`, 8721.5],
            [`FX Vol 99`, 2210.9]
        ],
        familia: `Elástico con corte`,
        tf: 300
    }, {
        broker: `Deriv`,
        grupo: `Boom`,
        items: [
            [`Boom 500`, 5321.4],
            [`Boom 1000`, 12876.3]
        ],
        familia: `Caza spike`,
        tf: 60
    }, {
        broker: `Deriv`,
        grupo: `Crash`,
        items: [
            [`Crash 500`, 4987.6],
            [`Crash 1000`, 6543.1]
        ],
        familia: `Caza spike`,
        tf: 60
    }, {
        broker: `Deriv`,
        grupo: `Volatility`,
        items: [
            [`Volatility 75`, 412876.5],
            [`Volatility 100`, 1532.4]
        ],
        familia: `Vela ignorada`,
        tf: 900
    }, {
        broker: `Deriv`,
        grupo: `Step`,
        items: [
            [`Step Index`, 8734.2]
        ],
        familia: `Vela de cuerpo`,
        tf: 300
    }];

function m(e, t, n) {
    let r = e,
        i = t,
        a = [];
    for (let e = 0; e < n; e++) r = (r * 9301 + 49297) % 233280, i += (r / 233280 - .5) * t * .002, a.push(Number(i.toFixed(2)));
    return a
}

function h(e) {
    return p.map((t, n) => ({
        grupo: t.grupo,
        broker: t.broker,
        instrumentos: t.items.map(([r, i], a) => {
            let o = m(n * 97 + a * 13 + 7, i, 60 + e).slice(-60);
            return {
                simbolo: `${t.grupo}-${a}`,
                nombre: r,
                reglas: [{
                    familia: t.familia,
                    tf: t.tf,
                    lados: [`sell`]
                }],
                precio: o[o.length - 1] ?? i,
                serie: o,
                serie_tf: t.tf
            }
        })
    }))
}
var g = [{
    symbol: `BOOM1000`,
    name: `Boom 1000`,
    observed: 5,
    expected: 3.4,
    ratio: 1.47,
    family: !0
}, {
    symbol: `CRASH500`,
    name: `Crash 500`,
    observed: 6,
    expected: 5.1,
    ratio: 1.18,
    family: !0
}, {
    symbol: `GAINX600`,
    name: `GainX 600`,
    observed: 2,
    expected: 2.6,
    ratio: .77,
    family: !0
}, {
    symbol: `BOOM500`,
    name: `Boom 500`,
    observed: 3,
    expected: 6.2,
    ratio: .48,
    family: !0
}];

function _() {
    let {
        t: e,
        locale: t
    } = i(), n = e.demos.radarDemo, m = (0, d.useRef)(null), _ = (0, d.useRef)(null), v = (0, d.useRef)(null), y = (0, d.useRef)(null), b = (0, d.useRef)(null), [x, S] = (0, d.useState)(0), [C, w] = (0, d.useState)(null), [T, E] = (0, d.useState)({
        title: `INICIANDO`,
        subtitle: ``,
        color: s[0],
        reading: ``
    }), [D, O] = (0, d.useState)(1284), [k, A] = (0, d.useState)(37), [j, M] = (0, d.useState)(null), N = (0, d.useMemo)(() => h(x), [x]), P = (0, d.useMemo)(() => new Set(N.map(c)), [N]), F = (0, d.useMemo)(() => N.reduce((e, t) => e + t.instrumentos.length, 0), [N]);
    (0, d.useEffect)(() => {
        if (!m.current || !_.current || !v.current || !y.current) return;
        let e = !0,
            t = new o({
                space: m.current,
                canvas: _.current,
                scenario: v.current,
                tray: y.current,
                reduced: window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
                callbacks: {
                    onTask: (t, n) => {
                        e && (w(t), n && O(e => e + 1))
                    },
                    onPhase: (t, n, r, i) => {
                        e && E({
                            title: t,
                            subtitle: n,
                            color: r,
                            reading: i
                        })
                    },
                    onProgress: () => {}
                }
            });
        b.current = t;
        let n = window.setInterval(() => {
                document.hidden || S(e => e + 1)
            }, 3e3),
            r = window.setInterval(() => {
                document.hidden || A(e => e + 1)
            }, 19e3);
        return () => {
            e = !1, window.clearInterval(n), window.clearInterval(r), t.dispose(), b.current = null
        }
    }, []), (0, d.useEffect)(() => {
        b.current?.update(N, P)
    }, [N, P]);
    let I = C ?? (() => {
            let e = N[4] ?? N[0],
                t = e?.instrumentos[1] ?? e?.instrumentos[0],
                n = t?.reglas[0];
            return e && t && n ? {
                market: e,
                instrument: t,
                rule: n,
                color: s[4 % s.length]
            } : null
        })(),
        L = e => {
            M(e), b.current?.travelTo(e)
        };
    return (0, f.jsxs)(`div`, {
        className: `radar-vigia radar-demo`,
        children: [(0, f.jsx)(`div`, {
            className: `radar-demo-chips`,
            role: `group`,
            "aria-label": n.chipsAria,
            children: p.map((e, t) => {
                let n = `${e.broker}::${e.grupo}`;
                return (0, f.jsxs)(`button`, {
                    type: `button`,
                    "aria-pressed": j === n,
                    onClick: () => L(n),
                    style: {
                        "--radar-group": s[t % s.length]
                    },
                    children: [(0, f.jsx)(`small`, {
                        children: e.broker
                    }), e.grupo]
                }, n)
            })
        }), (0, f.jsxs)(`div`, {
            className: `radar-stage`,
            ref: v,
            children: [(0, f.jsxs)(`div`, {
                className: `radar-space`,
                ref: m,
                children: [(0, f.jsx)(`canvas`, {
                    ref: _,
                    "aria-label": n.canvasAria
                }), (0, f.jsxs)(`div`, {
                    className: `radar-phase`,
                    style: {
                        "--radar-group": T.color
                    },
                    children: [T.title, (0, f.jsx)(`small`, {
                        children: T.subtitle
                    })]
                }), (0, f.jsx)(`div`, {
                    className: `radar-reading`,
                    children: T.reading
                })]
            }), (0, f.jsx)(`div`, {
                className: `radar-tray-cell`,
                "aria-hidden": `true`,
                children: (0, f.jsx)(`aside`, {
                    className: `radar-tray`,
                    children: (0, f.jsx)(`header`, {
                        ref: y,
                        children: (0, f.jsx)(a, {})
                    })
                })
            }), (0, f.jsx)(u, {
                task: I,
                demo: !0
            })]
        }), (0, f.jsxs)(`div`, {
            className: `radar-metrics mt-3`,
            children: [(0, f.jsxs)(`div`, {
                children: [(0, f.jsx)(`h2`, {
                    children: n.watched
                }), (0, f.jsx)(`div`, {
                    className: `radar-number`,
                    children: F
                }), (0, f.jsx)(`div`, {
                    className: `radar-sub`,
                    children: n.watchedSub
                })]
            }), (0, f.jsxs)(`div`, {
                children: [(0, f.jsx)(`h2`, {
                    children: n.reviews
                }), (0, f.jsx)(`div`, {
                    className: `radar-number`,
                    children: D.toLocaleString(r[t])
                }), (0, f.jsx)(`div`, {
                    className: `radar-sub`,
                    children: n.today
                })]
            }), (0, f.jsxs)(`div`, {
                children: [(0, f.jsx)(`h2`, {
                    children: n.sent
                }), (0, f.jsx)(`div`, {
                    className: `radar-number`,
                    children: k
                }), (0, f.jsx)(`div`, {
                    className: `radar-sub`,
                    children: n.sample
                })]
            })]
        }), (0, f.jsx)(`div`, {
            className: `mt-3`,
            children: (0, f.jsx)(l, {
                rows: g,
                demo: !0
            })
        })]
    })
}
export {
    _ as RadarDemo
};