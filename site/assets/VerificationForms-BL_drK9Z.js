import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    n as r
} from "./dist-u0zabGr-.js";
import {
    n as i,
    t as a
} from "./createServerFn-1WoW48TW.js";
import {
    t as o
} from "./link-7VJ9-hJf.js";
import {
    t as s
} from "./useServerFn-DeGsIdPT.js";
import {
    t as c
} from "./auth-middleware-JDjVgB0Q.js";
import {
    t as l
} from "./useMutation-CPeVjqYG.js";
import {
    t as u
} from "./locale-C6Q0WA3I.js";
import {
    i as d
} from "./i18n-2qSmU8WZ.js";
import {
    a as f,
    m as p,
    p as m,
    s as h,
    u as g
} from "./types-BUT_bzqT.js";
import {
    t as _
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as v
} from "./arrow-down-BOEIEcDc.js";
import {
    t as y
} from "./arrow-right-B_83Z31W.js";
import {
    t as b
} from "./arrow-up-right-Cew82Fai.js";
import {
    t as x
} from "./circle-check-IMNTL8B6.js";
import {
    t as ee
} from "./circle-x-DQeQ-d9w.js";
import {
    t as S
} from "./utils-B6KiDbIe.js";
import {
    t as C
} from "./button-D_zBAAAP.js";
import {
    t as w
} from "./input-Dd2LDwMy.js";
import {
    a as T,
    n as E,
    o as D,
    r as te,
    s as ne,
    t as re
} from "./dialog-sXLqhDea.js";
import {
    t as O
} from "./textarea-CgVLPPN2.js";
import {
    t as k
} from "./verification-cA9gE2Zd.js";
var A = _(`list-checks`, [
        [`path`, {
            d: `M13 5h8`,
            key: `a7qcls`
        }],
        [`path`, {
            d: `M13 12h8`,
            key: `h98zly`
        }],
        [`path`, {
            d: `M13 19h8`,
            key: `c3s6r1`
        }],
        [`path`, {
            d: `m3 17 2 2 4-4`,
            key: `1jhpwq`
        }],
        [`path`, {
            d: `m3 7 2 2 4-4`,
            key: `1obspn`
        }]
    ]),
    j = e(t(), 1),
    M = [`canal_telegram`, `canal_whatsapp`, `cuenta_tiktok`, `cuenta_instagram`, `broker`],
    N = [`promesa_resultado`, `senal`, `afirmacion_regulacion`, `otro`],
    P = [`cumplida`, `no_cumplida`, `sin_datos`],
    F = [`nota`, `regulacion`, `advertencia`, `cambio_nombre`],
    I = [`low`, `medium`, `high`];

function L(e) {
    return e >= 75 ? `low` : e >= 50 ? `medium` : `high`
}

function R(e) {
    let t = e.filter(e => e.resultado === `cumplida`).length,
        n = e.filter(e => e.resultado === `no_cumplida`).length,
        r = t + n,
        i = r >= 5 ? Math.round(t / r * 100) : null;
    return {
        met: t,
        unmet: n,
        evaluated: r,
        noData: e.length - r,
        index: i,
        risk: i === null ? null : L(i)
    }
}
var z = e => e.fecha_resultado ?? e.fecha_publicacion;

function B(e, t) {
    let n = e.filter(e => e.resultado === t),
        r = n.filter(e => e.destacado);
    return [...r.length ? r : n].sort((e, t) => z(t).localeCompare(z(e)))[0] ?? null
}

function V(e) {
    let {
        index: t
    } = R(e);
    return t === null ? [] : (t < 50 ? [`unmet`] : t >= 75 ? [`met`] : [`unmet`, `met`]).flatMap(t => {
        let n = B(e, t === `met` ? `cumplida` : `no_cumplida`);
        return n ? [{
            kind: t,
            claim: n
        }] : []
    })
}

function H(e) {
    return [...e].sort((e, t) => (R(t.claims).index ?? -1) - (R(e.claims).index ?? -1) || e.nombre.localeCompare(t.nombre))
}

function U(e, t) {
    let n = t.q?.trim().toLowerCase();
    return H(e.filter(e => (!t.tipo || e.tipo === t.tipo) && (!t.pais || e.pais === t.pais) && (!t.riesgo || R(e.claims).risk === t.riesgo) && (!n || e.nombre.toLowerCase().includes(n) || e.handle.toLowerCase().includes(n))))
}

function ie(e) {
    return e.normalize(`NFD`).replace(/[\u0300-\u036f]/g, ``).toLowerCase().replace(/[^a-z0-9]+/g, `-`).replace(/^-+|-+$/g, ``).slice(0, 60)
}
var W = e => !!e && /^https?:\/\//i.test(e),
    G = n(),
    K = {
        low: `text-success`,
        medium: `text-[color:var(--c-amber,#f59e0b)]`,
        high: `text-destructive`
    },
    q = e => e ? K[e] : `text-muted-foreground`,
    J = {
        cumplida: K.low,
        no_cumplida: K.high,
        sin_datos: `text-muted-foreground`
    };

function Y() {
    let {
        locale: e,
        fill: t
    } = d();
    return {
        t: k(e),
        fill: t,
        date: t => t ? new Intl.DateTimeFormat(u[e], {
            dateStyle: `medium`,
            timeZone: `UTC`
        }).format(new Date(`${t}T00:00:00Z`)) : `—`,
        country: t => {
            if (!/^[A-Za-z]{2}$/.test(t)) return t;
            try {
                return new Intl.DisplayNames([u[e]], {
                    type: `region`
                }).of(t.toUpperCase()) ?? t
            } catch {
                return t
            }
        },
        locale: e
    }
}

function ae({
    index: e,
    risk: t,
    className: n
}) {
    let r = 2 * Math.PI * 52;
    return (0, G.jsxs)(`div`, {
        className: S(`relative shrink-0`, q(t), n),
        children: [(0, G.jsxs)(`svg`, {
            viewBox: `0 0 120 120`,
            className: `h-full w-full -rotate-90`,
            "aria-hidden": `true`,
            children: [(0, G.jsx)(`circle`, {
                cx: `60`,
                cy: `60`,
                r: 52,
                fill: `none`,
                stroke: `currentColor`,
                strokeOpacity: `0.15`,
                strokeWidth: `9`
            }), e !== null && (0, G.jsx)(`circle`, {
                cx: `60`,
                cy: `60`,
                r: 52,
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `9`,
                strokeLinecap: `round`,
                strokeDasharray: r,
                strokeDashoffset: r * (1 - e / 100)
            })]
        }), (0, G.jsx)(`span`, {
            className: `absolute inset-0 grid place-items-center font-mono text-3xl font-semibold`,
            children: e === null ? `—` : `${e}%`
        })]
    })
}

function X({
    title: e,
    date: t,
    text: n,
    href: r,
    link: i,
    image: a,
    alt: o
}) {
    return (0, G.jsxs)(`div`, {
        className: `min-w-0 rounded-lg border border-border bg-background/40 p-4`,
        children: [(0, G.jsx)(`p`, {
            className: `dash-label`,
            children: e
        }), (0, G.jsx)(`p`, {
            className: `mt-1 font-mono text-xs text-muted-foreground`,
            children: t
        }), (0, G.jsx)(`p`, {
            className: `mt-2 text-sm leading-relaxed`,
            children: n || `—`
        }), a && (0, G.jsx)(`a`, {
            href: a,
            className: `mt-3 block w-24`,
            children: (0, G.jsx)(`img`, {
                src: a,
                alt: o ?? ``,
                loading: `lazy`,
                className: `h-16 w-24 rounded-md border border-border object-cover`
            })
        }), r && (0, G.jsxs)(`a`, {
            href: r,
            className: `mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline`,
            children: [i, (0, G.jsx)(b, {
                className: `h-3.5 w-3.5`
            })]
        })]
    })
}

function oe({
    kind: e,
    claim: t
}) {
    let {
        t: n,
        date: r
    } = Y();
    return (0, G.jsxs)(`section`, {
        children: [(0, G.jsxs)(`h3`, {
            className: S(`flex items-center gap-2 text-sm font-semibold`, e === `met` ? K.low : K.high),
            children: [(0, G.jsx)(`span`, {
                className: `h-2 w-2 rounded-full bg-current`
            }), e === `met` ? n.exampleMet : n.exampleUnmet]
        }), (0, G.jsxs)(`div`, {
            className: `mt-3 grid items-stretch gap-2 @xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] @xl:gap-3`,
            children: [(0, G.jsx)(X, {
                title: n.published,
                date: r(t.fecha_publicacion),
                text: t.texto_resumido,
                href: t.fuente_url,
                link: n.source,
                image: t.captura_src,
                alt: n.capture
            }), (0, G.jsxs)(`span`, {
                className: `grid place-items-center text-muted-foreground`,
                "aria-hidden": `true`,
                children: [(0, G.jsx)(v, {
                    className: `h-5 w-5 @xl:hidden`
                }), (0, G.jsx)(y, {
                    className: `hidden h-5 w-5 @xl:block`
                })]
            }), (0, G.jsx)(X, {
                title: n.happened,
                date: r(t.fecha_resultado),
                text: t.evidencia_resumida,
                href: t.evidencia_url,
                link: n.evidence
            })]
        })]
    })
}

function se({
    entity: e,
    link: t = !0,
    heading: n = `h3`
}) {
    let {
        t: r,
        fill: i,
        country: a
    } = Y(), s = R(e.claims), c = V(e.claims), l = n, u = [
        [A, r.evaluated, s.evaluated, `text-primary`],
        [x, r.met, s.met, K.low],
        [ee, r.unmet, s.unmet, K.high]
    ];
    return (0, G.jsxs)(`article`, {
        className: `dash-card @container flex min-w-0 flex-col gap-6 p-6`,
        children: [(0, G.jsxs)(`header`, {
            className: `grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4`,
            children: [e.logo_src ? (0, G.jsx)(`img`, {
                src: e.logo_src,
                alt: ``,
                className: `h-14 w-14 rounded-xl border border-border object-cover`
            }) : (0, G.jsx)(`span`, {
                className: `grid h-14 w-14 place-items-center rounded-xl border border-border bg-primary/10 text-xl font-semibold text-primary`,
                "aria-hidden": `true`,
                children: e.nombre.slice(0, 1).toUpperCase()
            }), (0, G.jsxs)(`div`, {
                className: `min-w-0`,
                children: [(0, G.jsx)(l, {
                    className: S(`truncate font-semibold`, n === `h1` ? `text-2xl sm:text-3xl` : `text-lg`),
                    children: t ? (0, G.jsx)(o, {
                        to: `/verificacion/$slug`,
                        params: {
                            slug: e.slug
                        },
                        className: `hover:text-primary`,
                        children: e.nombre
                    }) : e.nombre
                }), (0, G.jsxs)(`p`, {
                    className: `truncate text-sm text-muted-foreground`,
                    children: [r.kinds[e.tipo] ?? e.tipo, e.pais && ` · ${a(e.pais)}`]
                }), e.es_demo && (0, G.jsx)(`span`, {
                    className: `dash-chip mt-2 text-live`,
                    children: r.demo
                })]
            })]
        }), (0, G.jsxs)(`div`, {
            className: `grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5`,
            children: [(0, G.jsx)(ae, {
                index: s.index,
                risk: s.risk,
                className: `h-28 w-28 @xl:h-36 @xl:w-36`
            }), (0, G.jsx)(`div`, {
                className: `min-w-0`,
                children: s.index === null ? (0, G.jsxs)(G.Fragment, {
                    children: [(0, G.jsx)(`p`, {
                        className: `text-lg font-semibold text-muted-foreground`,
                        children: r.insufficient
                    }), (0, G.jsx)(`p`, {
                        className: `mt-1 text-sm text-muted-foreground`,
                        children: i(r.insufficientHelp, {
                            min: 5
                        })
                    })]
                }) : (0, G.jsxs)(G.Fragment, {
                    children: [(0, G.jsx)(`p`, {
                        className: `text-lg font-semibold leading-snug`,
                        children: i(r.ring, {
                            pct: s.index
                        }).replace(` %`, `\xA0%`)
                    }), s.risk && (0, G.jsx)(`span`, {
                        className: S(`dash-chip mt-3`, K[s.risk]),
                        children: r.risk[s.risk]
                    })]
                })
            })]
        }), (0, G.jsx)(`dl`, {
            className: `grid grid-cols-3 gap-2 text-center`,
            children: u.map(([e, t, n, r]) => (0, G.jsxs)(`div`, {
                className: `rounded-lg border border-border px-2 py-3`,
                children: [(0, G.jsx)(e, {
                    className: S(`mx-auto h-5 w-5`, r),
                    "aria-hidden": `true`
                }), (0, G.jsx)(`dd`, {
                    className: `mt-1 font-mono text-xl font-semibold`,
                    children: n
                }), (0, G.jsx)(`dt`, {
                    className: `text-[11px] leading-tight text-muted-foreground`,
                    children: t
                })]
            }, t))
        }), c.map(e => (0, G.jsx)(oe, {
            kind: e.kind,
            claim: e.claim
        }, e.kind)), t && (0, G.jsxs)(o, {
            to: `/verificacion/$slug`,
            params: {
                slug: e.slug
            },
            className: `mt-auto inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline`,
            children: [r.open, (0, G.jsx)(y, {
                className: `h-4 w-4`
            })]
        })]
    })
}
var ce = a({
        method: `GET`
    }).middleware([c]).handler(i(`e6aa94306835364379b05cf9fd67717cbb7d44fefab7531f7275d50957e468b4`)),
    le = a({
        method: `GET`
    }).middleware([c]).handler(i(`086336afa249f32c030ea6b794b0523a65762188dde413afa452f43427f722df`)),
    Z = e => m().trim().max(e);
f(`tipo`, [g({
    tipo: h(`reporte_error`),
    entity_id: m().uuid(),
    mensaje: Z(2e3).min(10),
    correo: p([h(``), Z(200).email()])
}), g({
    tipo: h(`solicitud_verificacion`),
    nombre: Z(120).min(2),
    enlace: Z(300).url(),
    correo: Z(200).email(),
    cuenta_real: Z(200)
})]);
var Q = a({
    method: `POST`
}).handler(i(`8d1e86e4ea0e68d6c77b00d5b6621a45484eb8c2321e81463592b14c60cd8ff1`));

function $({
    trigger: e,
    title: t,
    help: n,
    children: r,
    onSubmit: i,
    pending: a,
    open: o,
    setOpen: s
}) {
    let {
        t: c
    } = Y();
    return (0, G.jsxs)(re, {
        open: o,
        onOpenChange: s,
        children: [(0, G.jsx)(ne, {
            asChild: !0,
            children: e
        }), (0, G.jsxs)(E, {
            children: [(0, G.jsxs)(T, {
                children: [(0, G.jsx)(D, {
                    children: t
                }), (0, G.jsx)(te, {
                    children: n
                })]
            }), (0, G.jsxs)(`form`, {
                className: `grid gap-4`,
                onSubmit: e => {
                    e.preventDefault(), i()
                },
                children: [r, (0, G.jsx)(C, {
                    type: `submit`,
                    disabled: a,
                    children: c.send
                })]
            })]
        })]
    })
}

function ue({
    entityId: e
}) {
    let {
        t
    } = Y(), n = s(Q), [i, a] = (0, j.useState)(!1), [o, c] = (0, j.useState)(``), [u, d] = (0, j.useState)(``), f = l({
        mutationFn: () => n({
            data: {
                tipo: `reporte_error`,
                entity_id: e,
                mensaje: o,
                correo: u
            }
        }),
        onSuccess: () => {
            r.success(t.sent), a(!1), c(``), d(``)
        },
        onError: () => r.error(t.sendFailed)
    });
    return (0, G.jsxs)($, {
        open: i,
        setOpen: a,
        trigger: (0, G.jsx)(C, {
            variant: `outline`,
            children: t.reportError
        }),
        title: t.reportError,
        help: t.reportHelp,
        pending: f.isPending,
        onSubmit: () => f.mutate(),
        children: [(0, G.jsxs)(`label`, {
            className: `grid gap-2 text-sm`,
            children: [t.fMessage, (0, G.jsx)(O, {
                required: !0,
                minLength: 10,
                maxLength: 2e3,
                rows: 5,
                value: o,
                onChange: e => c(e.target.value)
            })]
        }), (0, G.jsxs)(`label`, {
            className: `grid gap-2 text-sm`,
            children: [t.fEmailOptional, (0, G.jsx)(w, {
                type: `email`,
                maxLength: 200,
                value: u,
                onChange: e => d(e.target.value)
            })]
        })]
    })
}

function de({
    variant: e = `default`
}) {
    let {
        t
    } = Y(), n = s(Q), [i, a] = (0, j.useState)(!1), o = {
        nombre: ``,
        enlace: ``,
        correo: ``,
        cuenta_real: ``
    }, [c, u] = (0, j.useState)(o), d = l({
        mutationFn: () => n({
            data: {
                tipo: `solicitud_verificacion`,
                ...c
            }
        }),
        onSuccess: () => {
            r.success(t.sent), a(!1), u(o)
        },
        onError: () => r.error(t.sendFailed)
    });
    return (0, G.jsxs)($, {
        open: i,
        setOpen: a,
        trigger: (0, G.jsx)(C, {
            variant: e,
            children: t.requestVerification
        }),
        title: t.requestVerification,
        help: t.requestHelp,
        pending: d.isPending,
        onSubmit: () => d.mutate(),
        children: [(0, G.jsxs)(`label`, {
            className: `grid gap-2 text-sm`,
            children: [t.fName, (0, G.jsx)(w, {
                required: !0,
                minLength: 2,
                maxLength: 120,
                value: c.nombre,
                onChange: e => u({
                    ...c,
                    nombre: e.target.value
                })
            })]
        }), (0, G.jsxs)(`label`, {
            className: `grid gap-2 text-sm`,
            children: [t.fLink, (0, G.jsx)(w, {
                required: !0,
                type: `url`,
                maxLength: 300,
                placeholder: `https://`,
                value: c.enlace,
                onChange: e => u({
                    ...c,
                    enlace: e.target.value
                })
            })]
        }), (0, G.jsxs)(`label`, {
            className: `grid gap-2 text-sm`,
            children: [t.fEmail, (0, G.jsx)(w, {
                required: !0,
                type: `email`,
                maxLength: 200,
                value: c.correo,
                onChange: e => u({
                    ...c,
                    correo: e.target.value
                })
            })]
        }), (0, G.jsxs)(`label`, {
            className: `grid gap-2 text-sm`,
            children: [t.fRealAccount, (0, G.jsx)(w, {
                maxLength: 200,
                value: c.cuenta_real,
                onChange: e => u({
                    ...c,
                    cuenta_real: e.target.value
                })
            })]
        })]
    })
}
export {
    W as _, se as a, Y as c, M as d, F as f, U as g, ie as h, ce as i, N as l, R as m, de as n, J as o, I as p, le as r, q as s, ue as t, P as u
};