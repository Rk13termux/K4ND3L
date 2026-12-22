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
    t as i
} from "./useServerFn-DeGsIdPT.js";
import {
    t as a
} from "./useQuery-DZX1ORc6.js";
import {
    t as o
} from "./useMutation-CPeVjqYG.js";
import {
    n as s
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    c as ee
} from "./locale-C6Q0WA3I.js";
import {
    a as te
} from "./i18n-2qSmU8WZ.js";
import {
    t as c
} from "./panel-B45SdA5N.js";
import {
    i as l,
    n as u,
    o as d,
    s as f,
    t as p
} from "./select-DBx0do0-.js";
import {
    t as m
} from "./image-plus-DJ1zLpsf.js";
import {
    t as h
} from "./plus-BNl_c3MO.js";
import {
    t as g
} from "./trash-2-CuubWxA9.js";
import {
    t as _
} from "./button-D_zBAAAP.js";
import {
    t as v
} from "./input-Dd2LDwMy.js";
import {
    t as y
} from "./switch-8LafqpRW.js";
import {
    t as b
} from "./label-CV-cQwek.js";
import {
    t as x
} from "./slider-BGzSZC27.js";
import {
    n as S
} from "./ImageUploadField-BKOx4AKU.js";
import {
    a as C,
    f as w,
    i as T,
    l as E,
    p as D,
    t as O,
    u as ne
} from "./BandCanvas-Cyu6t4bh.js";
var k = e(t(), 1),
    A = n();

function j({
    academyId: e
}) {
    let {
        locale: t
    } = te(), n = c(t).live.bands, j = c(t).live.relay, M = s(), N = [`live-broadcast`, e ?? `platform`], P = i(C), F = i(E), I = i(ne), L = i(T), R = a({
        queryKey: N,
        queryFn: () => P({
            data: {
                academyId: e
            }
        })
    }), [z, B] = (0, k.useState)(null), [V, H] = (0, k.useState)({
        url: ``,
        key: ``
    }), U = (0, k.useRef)(null), [W, G] = (0, k.useState)(!1);
    (0, k.useEffect)(() => {
        R.data && !z && B(R.data.bands)
    }, [R.data, z]);
    let K = () => {
            M.invalidateQueries({
                queryKey: N
            }), e && M.invalidateQueries({
                queryKey: [`live-broadcast`, e]
            })
        },
        q = o({
            mutationFn: t => F({
                data: {
                    academyId: e,
                    bands: t
                }
            }),
            onSuccess: e => {
                B(e.bands), r.success(n.saved), K()
            },
            onError: () => r.error(n.failed)
        }),
        J = o({
            mutationFn: () => I({
                data: {
                    academyId: e,
                    url: V.url,
                    key: V.key
                }
            }),
            onSuccess: e => {
                if (!e.ok) {
                    r.error(j.bad);
                    return
                }
                H({
                    url: ``,
                    key: ``
                }), r.success(j.saved), K()
            },
            onError: () => r.error(j.bad)
        }),
        Y = o({
            mutationFn: () => L({
                data: {
                    academyId: e
                }
            }),
            onSuccess: () => {
                r.success(j.cleared), K()
            },
            onError: () => r.error(j.bad)
        });
    if (!R.data || !z) return null;
    let X = e => B({
            ...z,
            ...e
        }),
        Z = (e, t) => X({
            items: t ? z.items.map((n, r) => r === e ? t : n) : z.items.filter((t, n) => n !== e)
        }),
        Q = z.items.length >= 8,
        re = async t => {
            if (!(!t || !e)) {
                G(!0);
                try {
                    X({
                        items: [...z.items, {
                            kind: `logo`,
                            url: await S(e, `live-band`, t)
                        }]
                    })
                } catch (e) {
                    r.error(e instanceof Error ? e.message : n.failed)
                } finally {
                    G(!1), U.current && (U.current.value = ``)
                }
            }
        }, $ = D(z, R.data.bands), ie = R.data.destination.configured && !R.data.destination.platform;
    return (0, A.jsxs)(`section`, {
        "aria-label": n.settings,
        "data-testid": `live-broadcast-settings`,
        className: `grid gap-4 lg:grid-cols-2`,
        children: [(0, A.jsxs)(`div`, {
            className: `min-w-0 space-y-4 rounded-xl border border-border bg-card p-4`,
            children: [(0, A.jsxs)(`div`, {
                children: [(0, A.jsx)(`h3`, {
                    className: `text-sm font-semibold`,
                    children: e ? n.title : n.platformTitle
                }), (0, A.jsx)(`p`, {
                    className: `mt-1 text-sm text-muted-foreground`,
                    children: e ? n.hint : n.platformHint
                }), e && !R.data.ownBands && (0, A.jsx)(`p`, {
                    role: `status`,
                    className: `mt-1 text-xs text-muted-foreground`,
                    children: n.usingDefault
                })]
            }), (0, A.jsxs)(`label`, {
                className: `flex items-center gap-2 text-sm`,
                children: [(0, A.jsx)(y, {
                    checked: z.on,
                    onCheckedChange: e => X({
                        on: e
                    }),
                    "aria-label": n.on
                }), n.on]
            }), (0, A.jsxs)(`div`, {
                className: `grid gap-3 sm:grid-cols-2`,
                children: [(0, A.jsxs)(`div`, {
                    className: `space-y-1`,
                    children: [(0, A.jsx)(b, {
                        children: n.where
                    }), (0, A.jsxs)(p, {
                        value: z.where,
                        onValueChange: e => X({
                            where: e
                        }),
                        children: [(0, A.jsx)(d, {
                            "aria-label": n.where,
                            children: (0, A.jsx)(f, {})
                        }), (0, A.jsxs)(u, {
                            children: [(0, A.jsx)(l, {
                                value: `top`,
                                children: n.top
                            }), (0, A.jsx)(l, {
                                value: `bottom`,
                                children: n.bottom
                            }), (0, A.jsx)(l, {
                                value: `both`,
                                children: n.both
                            })]
                        })]
                    })]
                }), (0, A.jsxs)(`div`, {
                    className: `space-y-1`,
                    children: [(0, A.jsx)(b, {
                        htmlFor: `band-bg-${e??`p`}`,
                        children: n.bg
                    }), (0, A.jsxs)(`div`, {
                        className: `flex items-center gap-2`,
                        children: [(0, A.jsx)(`input`, {
                            id: `band-bg-${e??`p`}`,
                            type: `color`,
                            value: z.bg,
                            onChange: e => X({
                                bg: e.target.value
                            }),
                            className: `h-10 w-14 shrink-0 cursor-pointer rounded-md border border-input bg-background p-1`
                        }), (0, A.jsx)(`span`, {
                            className: `font-mono text-xs text-muted-foreground`,
                            children: z.bg
                        })]
                    })]
                })]
            }), (0, A.jsxs)(`div`, {
                className: `space-y-2`,
                children: [z.items.map((e, t) => (0, A.jsxs)(`div`, {
                    className: `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2`,
                    children: [e.kind === `text` ? (0, A.jsx)(v, {
                        "aria-label": `${n.text} ${t+1}`,
                        value: e.text,
                        maxLength: 120,
                        onChange: e => Z(t, {
                            kind: `text`,
                            text: e.target.value
                        })
                    }) : (0, A.jsxs)(`span`, {
                        className: `flex min-w-0 items-center gap-2 rounded-md border border-border bg-background px-2 py-1.5 text-xs text-muted-foreground`,
                        children: [(0, A.jsx)(`img`, {
                            src: e.url,
                            alt: n.logo,
                            loading: `lazy`,
                            className: `h-7 max-w-32 object-contain`
                        }), n.logo]
                    }), (0, A.jsx)(_, {
                        type: `button`,
                        size: `icon`,
                        variant: `ghost`,
                        "aria-label": `${n.remove} ${t+1}`,
                        onClick: () => Z(t, null),
                        children: (0, A.jsx)(g, {
                            className: `h-4 w-4`
                        })
                    })]
                }, t)), (0, A.jsxs)(`div`, {
                    className: `flex flex-wrap gap-2`,
                    children: [(0, A.jsxs)(_, {
                        type: `button`,
                        size: `sm`,
                        variant: `outline`,
                        disabled: Q,
                        onClick: () => X({
                            items: [...z.items, {
                                kind: `text`,
                                text: ``
                            }]
                        }),
                        children: [(0, A.jsx)(h, {
                            className: `h-4 w-4`
                        }), n.addText]
                    }), e && (0, A.jsxs)(_, {
                        type: `button`,
                        size: `sm`,
                        variant: `outline`,
                        disabled: Q || W,
                        onClick: () => U.current?.click(),
                        children: [(0, A.jsx)(m, {
                            className: `h-4 w-4`
                        }), n.addLogo]
                    }), e && (0, A.jsx)(`input`, {
                        ref: U,
                        type: `file`,
                        accept: `image/png,image/jpeg,image/webp,image/svg+xml`,
                        className: `hidden`,
                        "aria-label": n.addLogo,
                        onChange: e => void re(e.target.files?.[0])
                    })]
                })]
            }), (0, A.jsxs)(`div`, {
                className: `space-y-1`,
                children: [(0, A.jsx)(b, {
                    htmlFor: `band-link-${e??`p`}`,
                    children: n.link
                }), (0, A.jsx)(v, {
                    id: `band-link-${e??`p`}`,
                    type: `url`,
                    inputMode: `url`,
                    placeholder: `https://`,
                    maxLength: 200,
                    value: z.link,
                    onChange: e => X({
                        link: e.target.value
                    })
                })]
            }), (0, A.jsxs)(`div`, {
                className: `space-y-2`,
                children: [(0, A.jsxs)(b, {
                    children: [n.speed, `: `, (0, A.jsx)(`span`, {
                        className: `font-mono text-muted-foreground`,
                        children: z.speed > 0 ? z.speed : n.still
                    })]
                }), (0, A.jsx)(x, {
                    "aria-label": n.speed,
                    min: 0,
                    max: 200,
                    step: 10,
                    value: [z.speed],
                    onValueChange: ([e]) => X({
                        speed: e ?? 0
                    })
                })]
            }), (0, A.jsxs)(`div`, {
                className: `space-y-1`,
                children: [(0, A.jsx)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: n.preview
                }), w($) ? (0, A.jsx)(`div`, {
                    className: `overflow-hidden rounded-md border border-border`,
                    children: (0, A.jsx)(O, {
                        bands: $,
                        label: n.preview
                    })
                }) : (0, A.jsx)(`p`, {
                    className: `rounded-md border border-dashed border-border px-3 py-2 text-xs text-muted-foreground`,
                    children: `—`
                })]
            }), (0, A.jsxs)(`div`, {
                className: `flex flex-wrap gap-2`,
                children: [(0, A.jsx)(_, {
                    type: `button`,
                    disabled: q.isPending,
                    onClick: () => q.mutate(D(z, R.data.bands)),
                    children: n.save
                }), e && R.data.ownBands && (0, A.jsx)(_, {
                    type: `button`,
                    variant: `ghost`,
                    disabled: q.isPending,
                    onClick: () => q.mutate(null),
                    children: n.reset
                })]
            })]
        }), (0, A.jsxs)(`form`, {
            className: `min-w-0 space-y-4 self-start rounded-xl border border-border bg-card p-4`,
            onSubmit: e => {
                e.preventDefault(), J.mutate()
            },
            children: [(0, A.jsxs)(`div`, {
                children: [(0, A.jsx)(`h3`, {
                    className: `text-sm font-semibold`,
                    children: e ? j.title : j.platformTitle
                }), (0, A.jsx)(`p`, {
                    className: `mt-1 text-sm text-muted-foreground`,
                    children: j.hint
                })]
            }), (0, A.jsxs)(`p`, {
                role: `status`,
                "data-testid": `relay-destination`,
                className: `text-xs font-medium ${R.data.destination.configured?`text-success`:`text-muted-foreground`}`,
                children: [R.data.destination.hint ? ee(j.current, {
                    hint: R.data.destination.hint
                }) : j.none, R.data.destination.platform ? ` · ${j.platformNote}` : ``]
            }), (0, A.jsxs)(`div`, {
                className: `space-y-1`,
                children: [(0, A.jsx)(b, {
                    htmlFor: `relay-url-${e??`p`}`,
                    children: j.url
                }), (0, A.jsx)(v, {
                    id: `relay-url-${e??`p`}`,
                    autoComplete: `off`,
                    placeholder: `rtmp://…`,
                    maxLength: 300,
                    value: V.url,
                    onChange: e => H({
                        ...V,
                        url: e.target.value
                    })
                })]
            }), (0, A.jsxs)(`div`, {
                className: `space-y-1`,
                children: [(0, A.jsx)(b, {
                    htmlFor: `relay-key-${e??`p`}`,
                    children: j.key
                }), (0, A.jsx)(v, {
                    id: `relay-key-${e??`p`}`,
                    type: `password`,
                    autoComplete: `off`,
                    maxLength: 300,
                    value: V.key,
                    onChange: e => H({
                        ...V,
                        key: e.target.value
                    })
                })]
            }), (0, A.jsxs)(`div`, {
                className: `flex flex-wrap gap-2`,
                children: [(0, A.jsx)(_, {
                    type: `submit`,
                    disabled: J.isPending || V.url.trim().length < 8 || !V.key.trim(),
                    children: j.save
                }), (e ? ie : R.data.destination.configured) && (0, A.jsx)(_, {
                    type: `button`,
                    variant: `ghost`,
                    disabled: Y.isPending,
                    onClick: () => Y.mutate(),
                    children: j.clear
                })]
            }), R.data.destination.configured && !R.data.relay.available && (0, A.jsx)(`p`, {
                role: `status`,
                className: `text-xs text-muted-foreground`,
                children: j.unavailable
            })]
        })]
    })
}
export {
    j as t
};