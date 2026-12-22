import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    n as r,
    t as i
} from "./createServerFn-1WoW48TW.js";
import {
    t as a
} from "./useServerFn-DeGsIdPT.js";
import {
    t as o
} from "./auth-middleware-JDjVgB0Q.js";
import {
    t as s
} from "./useQuery-DZX1ORc6.js";
import {
    t as c
} from "./useMutation-CPeVjqYG.js";
import {
    n as l
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    i as u
} from "./i18n-2qSmU8WZ.js";
import {
    t as d
} from "./volume-2-BBXT4cnv.js";
import {
    t as f
} from "./use-profile-DHP0gbI3.js";
import {
    t as p
} from "./use-entitlement-5Ezer2vJ.js";
import {
    t as m
} from "./use-account-choice-CoPfWvBo.js";
import {
    r as h,
    t as g
} from "./my-month-Bg-U2QR6.js";
import {
    c as _,
    l as v,
    o as y,
    t as b,
    u as x
} from "./bruno-prefs-DorkLYAy.js";
var S = e(t(), 1),
    C = n(),
    w = i({
        method: `GET`
    }).middleware([o]).handler(r(`7e165c8206646c7795eacaf453c774bc0c23c6ca5edd6a5d581248cfb93fca45`)),
    T = i({
        method: `GET`
    }).middleware([o]).handler(r(`c9c9c984830121a14273621cffe2c96bfd249ba0d038fb25819ad31c30d02c24`)),
    E = i({
        method: `POST`
    }).middleware([o]).handler(r(`6afa6fc8d17f3b098a41b7af301969032aeff71ed059f072cc290b6e101d5d9e`)),
    D = i({
        method: `POST`
    }).middleware([o]).handler(r(`e906d787112d592691c771cddad4906e44106e39510f5d53d84ca9895cd2ed9a`)),
    O = 18e6,
    k = e => String(e).padStart(2, `0`);

function A(e) {
    let t = new Date(e - O);
    return `${t.getUTCFullYear()}-${k(t.getUTCMonth()+1)}-${k(t.getUTCDate())}`
}
var j = e => A(e).slice(0, 7);

function M(e, t) {
    let [n, r] = e.split(`-`).map(Number), i = new Date(Date.UTC(n, r - 1 + t, 1));
    return `${i.getUTCFullYear()}-${k(i.getUTCMonth()+1)}`
}

function N(e) {
    let t = 0,
        n = 0,
        r = 0,
        i = 0,
        a = 0;
    return e.forEach(([, o], s) => {
        o > e[t][1] && (t = s), o > e[n][1] && (n = s);
        let c = e[n][1] - o;
        c > a && (a = c, r = n, i = s)
    }), {
        peak: t,
        drop: a > 0 ? [r, i] : null
    }
}
var P = [`hot`, `lotUp`, `brakeClosed`, `blocked`];

function F(e) {
    return [P.map(t => e.find(e => e.key === t)).find(Boolean), e.find(e => e.kind === `good`)].filter(e => !!e)
}

function I(e, t) {
    let n = Math.max(0, t - e) / 1e3 / 450;
    return n <= 60 ? `1m` : n <= 300 ? `5m` : n <= 900 ? `15m` : n <= 3600 ? `1h` : n <= 14400 ? `4h` : `1d`
}
var L = 1e3,
    R = 400,
    z = 336;

function B({
    curve: e,
    end: t,
    reach: n = 1,
    top: r = .33
}) {
    let i = (0, S.useId)().replace(/:/g, ``),
        a = (0, S.useMemo)(() => {
            let i = R * r,
                a = e.points[0][0],
                o = e.points[e.points.length - 1],
                s = Math.max(t, o[0], a + 1),
                c = e.points.map(e => e[1]),
                l = Math.min(0, ...c),
                u = Math.max(0, ...c) - l,
                d = e => (e - a) / (s - a) * L * n,
                f = e => u > 0 ? z - (e - l) / u * (z - i) : (i + z) / 2,
                p = [...e.points, [s, o[1]]].map(([e, t]) => [Math.round(d(e) * 10) / 10, Math.round(f(t) * 10) / 10]),
                m = N(e.points),
                h = p[m.peak],
                g = m.drop ? [p[m.drop[0]], p[m.drop[1]]] : null,
                _ = p.map(e => e.join(`,`)).join(` `);
            return {
                line: _,
                area: `0,${R} ${_} ${L},${p[p.length-1][1]} ${L},${R}`,
                peak: h,
                fall: g,
                last: p[p.length - 1],
                lit: e.points.length > 1
            }
        }, [e, t, n, r]);
    return (0, C.jsxs)(`div`, {
        className: `mm-hero-art`,
        "aria-hidden": `true`,
        children: [(0, C.jsxs)(`svg`, {
            viewBox: `0 0 ${L} ${R}`,
            preserveAspectRatio: `none`,
            children: [(0, C.jsxs)(`defs`, {
                children: [(0, C.jsxs)(`radialGradient`, {
                    id: `${i}sun`,
                    gradientUnits: `userSpaceOnUse`,
                    cx: a.peak[0],
                    cy: a.peak[1],
                    r: `340`,
                    children: [(0, C.jsx)(`stop`, {
                        offset: `0`,
                        stopColor: `#FDE68A`,
                        stopOpacity: `0.55`
                    }), (0, C.jsx)(`stop`, {
                        offset: `0.34`,
                        stopColor: `#4ADE80`,
                        stopOpacity: `0.35`
                    }), (0, C.jsx)(`stop`, {
                        offset: `0.7`,
                        stopColor: `#2563EB`,
                        stopOpacity: `0.12`
                    }), (0, C.jsx)(`stop`, {
                        offset: `1`,
                        stopColor: `#2563EB`,
                        stopOpacity: `0`
                    })]
                }), a.fall && (0, C.jsxs)(`radialGradient`, {
                    id: `${i}fall`,
                    gradientUnits: `userSpaceOnUse`,
                    cx: (a.fall[0][0] + a.fall[1][0]) / 2,
                    cy: (a.fall[0][1] + a.fall[1][1]) / 2,
                    r: Math.max(90, Math.abs(a.fall[1][0] - a.fall[0][0]) * .8),
                    children: [(0, C.jsx)(`stop`, {
                        offset: `0`,
                        stopColor: `#F97316`,
                        stopOpacity: `0.3`
                    }), (0, C.jsx)(`stop`, {
                        offset: `1`,
                        stopColor: `#F97316`,
                        stopOpacity: `0`
                    })]
                }), (0, C.jsxs)(`linearGradient`, {
                    id: `${i}rock`,
                    x1: `0`,
                    y1: `0`,
                    x2: `0`,
                    y2: `1`,
                    children: [(0, C.jsx)(`stop`, {
                        offset: `0`,
                        stopColor: `#0E1B33`
                    }), (0, C.jsx)(`stop`, {
                        offset: `1`,
                        stopColor: `#070B14`
                    })]
                }), (0, C.jsx)(`filter`, {
                    id: `${i}wide`,
                    x: `-10%`,
                    y: `-60%`,
                    width: `120%`,
                    height: `220%`,
                    children: (0, C.jsx)(`feGaussianBlur`, {
                        stdDeviation: `14`
                    })
                }), (0, C.jsx)(`filter`, {
                    id: `${i}thin`,
                    x: `-10%`,
                    y: `-60%`,
                    width: `120%`,
                    height: `220%`,
                    children: (0, C.jsx)(`feGaussianBlur`, {
                        stdDeviation: `4`
                    })
                })]
            }), [.2, .36, .52, .68, .84].map(e => (0, C.jsx)(`line`, {
                x1: `0`,
                x2: L,
                y1: R * e,
                y2: R * e,
                stroke: `#fff`,
                strokeOpacity: `0.03`,
                vectorEffect: `non-scaling-stroke`
            }, e)), a.lit && (0, C.jsxs)(C.Fragment, {
                children: [(0, C.jsx)(`rect`, {
                    width: L,
                    height: R,
                    fill: `url(#${i}sun)`
                }), a.fall && (0, C.jsx)(`rect`, {
                    width: L,
                    height: R,
                    fill: `url(#${i}fall)`
                }), (0, C.jsx)(`polyline`, {
                    points: a.line,
                    fill: `none`,
                    stroke: `#4ADE80`,
                    strokeOpacity: `0.3`,
                    strokeWidth: `26`,
                    filter: `url(#${i}wide)`
                }), (0, C.jsx)(`polyline`, {
                    points: a.line,
                    fill: `none`,
                    stroke: `#FDE68A`,
                    strokeOpacity: `0.45`,
                    strokeWidth: `8`,
                    filter: `url(#${i}thin)`
                })]
            }), (0, C.jsx)(`polygon`, {
                points: a.area,
                fill: `url(#${i}rock)`
            }), (0, C.jsx)(`polyline`, {
                points: a.line,
                fill: `none`,
                stroke: `#4ADE80`,
                strokeWidth: `2`,
                strokeLinejoin: `miter`,
                strokeLinecap: `butt`,
                vectorEffect: `non-scaling-stroke`
            })]
        }), (0, C.jsx)(`span`, {
            className: `mm-dot`,
            style: {
                left: `${a.last[0]/L*100}%`,
                top: `${a.last[1]/R*100}%`
            }
        })]
    })
}

function V({
    value: e,
    text: t,
    label: n,
    help: r,
    tone: i
}) {
    let a = 2 * Math.PI * 30,
        o = Math.max(0, Math.min(1, e ?? 0));
    return (0, C.jsxs)(`div`, {
        className: `mm-ring`,
        title: r,
        children: [(0, C.jsxs)(`svg`, {
            viewBox: `0 0 72 72`,
            width: 58,
            height: 58,
            "aria-hidden": `true`,
            children: [(0, C.jsx)(`circle`, {
                cx: `36`,
                cy: `36`,
                r: 30,
                className: `mm-ring-track`
            }), (0, C.jsx)(`circle`, {
                cx: `36`,
                cy: `36`,
                r: 30,
                className: `mm-ring-fill is-${i}`,
                strokeDasharray: `${o*a} ${a}`,
                transform: `rotate(-90 36 36)`
            })]
        }), (0, C.jsx)(`b`, {
            children: t
        }), (0, C.jsx)(`span`, {
            children: n
        }), (0, C.jsx)(`span`, {
            className: `sr-only`,
            children: r
        })]
    })
}
var H = e => b(e);

function U() {
    let {
        locale: e
    } = u(), t = g(e), {
        accountId: n
    } = m(!1), r = p(), i = f().data?.user.id, o = a(E), b = a(D), w = l(), T = s({
        queryKey: [`bruno-summaries`, n, e],
        enabled: !!n && r.ready && r.can(`bruno_summary`),
        staleTime: 1 / 0,
        retry: !1,
        queryFn: () => o({
            data: {
                account_id: n,
                locale: e
            }
        })
    }), O = T.data?.list[0] ?? null, k = O ? O.text ?? h(O, T.data.currency, e) : null, A = c({
        mutationFn: () => b({
            data: {
                account_id: n,
                day: O.day,
                kind: O.kind
            }
        }),
        onSuccess: () => {
            v(), w.setQueryData([`bruno-summaries`, n, e], e => e && {
                ...e,
                list: e.list.slice(1)
            })
        }
    }), j = (0, S.useRef)(null), M = async t => {
        x();
        let n = await y(t, e, !0);
        n && await _(n, () => void 0)
    };
    return (0, S.useEffect)(() => {
        !r.can(`bruno_summary`) || !k || !i || j.current === k || !H(i) || (j.current = k, M(k))
    }, [k, i]), (0, S.useEffect)(() => () => v(), []), !k || !r.can(`bruno_summary`) ? null : (0, C.jsxs)(`div`, {
        className: `mm-said`,
        role: `status`,
        "data-testid": `mm-summary`,
        children: [(0, C.jsx)(`p`, {
            children: k
        }), (0, C.jsxs)(`div`, {
            children: [(0, C.jsxs)(`button`, {
                type: `button`,
                onClick: () => void M(k),
                children: [(0, C.jsx)(d, {
                    className: `h-3.5 w-3.5`
                }), t.listen]
            }), (0, C.jsx)(`button`, {
                type: `button`,
                className: `is-main`,
                disabled: A.isPending,
                onClick: () => A.mutate(),
                children: t.ok
            })]
        })]
    })
}
export {
    F as a, T as c, j as i, w as l, V as n, M as o, B as r, I as s, U as t
};