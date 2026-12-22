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
    t as a
} from "./useServerFn-DeGsIdPT.js";
import {
    t as o
} from "./useQuery-DZX1ORc6.js";
import {
    m as s
} from "./locale-C6Q0WA3I.js";
import {
    a as c
} from "./i18n-2qSmU8WZ.js";
import {
    n as l
} from "./copy-panel.functions-BX3rsNCj.js";
import {
    t as u
} from "./circle-check-IMNTL8B6.js";
import {
    t as d
} from "./circle-play-YPA13Ixv.js";
import {
    t as f
} from "./clock-DUr4FZmr.js";
import {
    t as p
} from "./crown-BpKphD7A.js";
import {
    t as m
} from "./graduation-cap-NhBMlRp3.js";
import {
    t as h
} from "./lock-BRLSzuRK.js";
import {
    n as g
} from "./use-academy-DGQGQ2iS.js";
import {
    n as _,
    o as v,
    t as y
} from "./dialog-sXLqhDea.js";
import {
    t as b
} from "./QuickTradeAccess-WjiB5tcL.js";
import {
    n as x
} from "./StatCard-D2tzAnDU.js";
import {
    i as S,
    r as C,
    t as w
} from "./tabs-BToSndFP.js";
import {
    t as T
} from "./use-entitlement-5Ezer2vJ.js";
import {
    t as E
} from "./CourseCatalog-L8uqdSfG.js";
import {
    t as D
} from "./michael-escritorio-banner.jpg.asset-Cs5p8rJ-.js";
var O = e(t()),
    k = [`dQw4w9WgXcQ`, `abc123`];

function A(e) {
    return !!e && k.some(t => e.includes(t))
}
var j = n(),
    M = `vigia-watched`;

function N() {
    let {
        _tx: e,
        _intl: t,
        number: n,
        locale: k
    } = c(), {
        data: N
    } = g(), [P, F] = (0, O.useState)(`basico`), [I, L] = (0, O.useState)(null), [R, z] = (0, O.useState)([]);
    (0, O.useEffect)(() => {
        try {
            z(JSON.parse(localStorage.getItem(M) || `[]`))
        } catch {}
    }, []);
    let B = e => {
            if (R.includes(e)) return;
            let t = [...R, e];
            z(t), localStorage.setItem(M, JSON.stringify(t))
        },
        {
            data: V = []
        } = o({
            queryKey: [`videos`],
            queryFn: async () => (await i.from(`videos`).select(`*`).order(`created_at`)).data ?? []
        }),
        H = V.filter(e => !A(e.url)),
        U = a(l),
        W = o({
            queryKey: [`copy-access`],
            queryFn: () => U()
        }),
        G = T(),
        K = !!W.data?.freeAcademy || G.ready && G.can(`classes`),
        q = H.filter(e => !e.premium),
        J = P === `premium` ? H.filter(e => e.premium) : q,
        Y = q.filter(e => R.includes(e.id)).length,
        X = q.length ? Math.round(Y / q.length * 100) : 0;
    return (0, j.jsxs)(j.Fragment, {
        children: [(0, j.jsx)(b, {}), (0, j.jsx)(x, {
            title: N?.belongs?.name ?? e(s.s7400904e7185),
            subtitle: e(N?.belongs?.tagline ?? s.se172150d401d)
        }), (0, j.jsxs)(`div`, {
            className: `relative mb-6 overflow-hidden rounded-2xl border bg-card shadow-card`,
            children: [(0, j.jsxs)(`div`, {
                className: `relative h-48 overflow-hidden md:hidden`,
                children: [(0, j.jsx)(`img`, {
                    src: D.url,
                    alt: e(s.s50426aba1b12),
                    className: `absolute inset-0 h-full w-full object-cover object-[18%_38%]`
                }), (0, j.jsx)(`div`, {
                    className: `absolute inset-0 bg-gradient-to-t from-card via-card/25 to-transparent`
                })]
            }), (0, j.jsx)(`img`, {
                src: D.url,
                alt: e(s.s50426aba1b12),
                className: `absolute inset-0 hidden h-full w-full object-cover object-center md:block`
            }), (0, j.jsx)(`div`, {
                className: `absolute inset-0 hidden bg-gradient-to-l from-background via-background/85 to-transparent md:block`
            }), (0, j.jsxs)(`div`, {
                className: `relative flex flex-col justify-center gap-5 p-6 sm:p-8 md:min-h-[340px] md:items-end`,
                children: [(0, j.jsxs)(`div`, {
                    className: `w-full max-w-md`,
                    children: [(0, j.jsx)(m, {
                        className: `h-8 w-8 text-primary`
                    }), (0, j.jsx)(`h2`, {
                        className: `mt-3 text-2xl font-semibold`,
                        children: e(s.s850c61ffc559)
                    }), (0, j.jsx)(`p`, {
                        className: `mt-1 text-sm text-muted-foreground`,
                        children: e(s.s1de8b69d1a22)
                    }), q.length > 0 && (0, j.jsxs)(`div`, {
                        className: `mt-5`,
                        children: [(0, j.jsxs)(`div`, {
                            className: `mb-2 flex justify-between text-xs`,
                            children: [(0, j.jsxs)(`span`, {
                                children: [e(Y), ` `, ` `, e(s.s600ccd1b7156), ` `, e(q.length), ` `, ` `, e(s.s2b1c6dd6e9c1)]
                            }), (0, j.jsxs)(`span`, {
                                className: `font-mono text-primary`,
                                children: [e(X), `%`]
                            })]
                        }), (0, j.jsx)(`div`, {
                            className: `h-2 rounded-full bg-muted`,
                            children: (0, j.jsx)(`div`, {
                                className: `h-full rounded-full bg-primary transition-all`,
                                style: {
                                    width: `${X}%`
                                }
                            })
                        })]
                    })]
                }), q.length > 0 && (0, j.jsx)(`ol`, {
                    className: `grid w-full max-w-md gap-2 text-sm sm:grid-cols-2`,
                    children: e([s.s35ef1afec239, s.s9f222541714b, s.s3dbb709e0747, s.s97d1f248ec0d].map((t, n) => (0, j.jsxs)(`li`, {
                        className: `flex items-center gap-3 rounded-lg bg-card/75 px-3 py-2 backdrop-blur`,
                        children: [e((n === 0 ? X >= 50 : n === 1 && X >= 100) ? (0, j.jsx)(u, {
                            className: `h-4 w-4 text-profit`
                        }) : (0, j.jsx)(`span`, {
                            className: `grid h-4 w-4 place-items-center rounded-full border text-[10px]`,
                            children: e(n + 1)
                        })), e(t), e(n === 3 && (0, j.jsx)(p, {
                            className: `ml-auto h-4 w-4 text-gold`
                        }))]
                    }, t)))
                })]
            })]
        }), (0, j.jsx)(`h3`, {
            className: `mb-4 font-semibold`,
            children: e(s.s8d7151eb87df)
        }), (0, j.jsx)(`div`, {
            className: `mb-10`,
            children: (0, j.jsx)(E, {})
        }), H.length > 0 && (0, j.jsxs)(j.Fragment, {
            children: [(0, j.jsxs)(`div`, {
                className: `mb-4 grid gap-3 sm:flex sm:items-center sm:justify-between`,
                children: [(0, j.jsx)(`h3`, {
                    className: `font-semibold`,
                    children: e(s.sd70cd0474261)
                }), (0, j.jsx)(w, {
                    value: P,
                    onValueChange: F,
                    children: (0, j.jsxs)(C, {
                        children: [(0, j.jsx)(S, {
                            value: `basico`,
                            children: e(s.s303ce531ce64)
                        }), (0, j.jsx)(S, {
                            value: `premium`,
                            children: e(s.s6c2f2888c561)
                        })]
                    })
                })]
            }), (0, j.jsx)(`div`, {
                className: `grid gap-4 sm:grid-cols-2 2xl:grid-cols-3`,
                children: e(J.map(t => {
                    let n = t.premium && !K,
                        i = R.includes(t.id);
                    return (0, j.jsxs)(`button`, {
                        onClick: () => n ? r.info(e(s.s3a0247c2feca)) : (L(t), B(t.id)),
                        className: `group overflow-hidden rounded-2xl border bg-card text-left shadow-card transition hover:-translate-y-0.5 hover:border-primary/50`,
                        children: [(0, j.jsxs)(`div`, {
                            className: `relative flex aspect-video items-center justify-center bg-hero grid-lines`,
                            children: [e(n ? (0, j.jsx)(h, {
                                className: `h-10 w-10 text-gold`
                            }) : (0, j.jsx)(d, {
                                className: `h-14 w-14 text-primary transition group-hover:scale-110`
                            })), e(t.premium && (0, j.jsxs)(`span`, {
                                className: `absolute right-3 top-3 flex items-center gap-1 rounded-full bg-gold px-2 py-0.5 text-xs font-semibold text-primary-foreground`,
                                children: [(0, j.jsx)(p, {
                                    className: `h-3 w-3`
                                }), e(s.s6c2f2888c561)]
                            })), e(i && (0, j.jsxs)(`span`, {
                                className: `absolute left-3 top-3 flex items-center gap-1 rounded-full bg-profit/90 px-2 py-0.5 text-xs font-semibold text-primary-foreground`,
                                children: [(0, j.jsx)(u, {
                                    className: `h-3 w-3`
                                }), e(s.scb4d184e961c)]
                            })), e(t.duration && (0, j.jsxs)(`span`, {
                                className: `absolute bottom-3 right-3 flex items-center gap-1 rounded bg-background/80 px-1.5 py-0.5 font-mono text-[10px]`,
                                children: [(0, j.jsx)(f, {
                                    className: `h-3 w-3`
                                }), e(t.duration)]
                            }))]
                        }), (0, j.jsxs)(`div`, {
                            className: `p-5`,
                            children: [(0, j.jsx)(`p`, {
                                className: `font-semibold`,
                                children: t.title
                            }), (0, j.jsx)(`p`, {
                                className: `mt-1 line-clamp-2 text-sm text-muted-foreground`,
                                children: t.description
                            })]
                        })]
                    }, t.id)
                }))
            })]
        }), (0, j.jsx)(y, {
            open: !!I,
            onOpenChange: () => L(null),
            children: (0, j.jsxs)(_, {
                className: `max-w-3xl`,
                children: [(0, j.jsx)(v, {
                    children: I?.title
                }), e(I && (0, j.jsx)(`iframe`, {
                    className: `aspect-video w-full rounded-lg`,
                    src: I.url,
                    allowFullScreen: !0,
                    title: I.title
                }))]
            })
        })]
    })
}
export {
    N as component
};