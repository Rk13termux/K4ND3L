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
} from "./useQuery-DZX1ORc6.js";
import {
    t as o
} from "./useMutation-CPeVjqYG.js";
import {
    n as s
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    t as c
} from "./check-DUzLft2-.js";
import {
    t as l
} from "./eye-off-BPJMWtys.js";
import {
    t as u
} from "./eye-C9KY8Gv7.js";
import {
    t as d
} from "./EntityDetail-DIjk-gWO.js";
import {
    _ as f,
    c as p,
    d as ee,
    f as te,
    h as m,
    l as h,
    m as ne,
    o as re,
    s as ie,
    u as ae
} from "./VerificationForms-BL_drK9Z.js";
import {
    t as g
} from "./pencil-Dv35ztZh.js";
import {
    n as oe,
    t as se
} from "./pin-C9kzqA32.js";
import {
    t as _
} from "./plus-BNl_c3MO.js";
import {
    t as v
} from "./save-DGlje8Z4.js";
import {
    t as y
} from "./trash-2-CuubWxA9.js";
import {
    t as b
} from "./upload-CTOnM6lB.js";
import {
    t as x
} from "./utils-B6KiDbIe.js";
import {
    t as S
} from "./button-D_zBAAAP.js";
import {
    t as C
} from "./input-Dd2LDwMy.js";
import {
    t as w
} from "./switch-8LafqpRW.js";
import {
    t as T
} from "./use-profile-DHP0gbI3.js";
import {
    n as E
} from "./StatCard-D2tzAnDU.js";
import {
    t as D
} from "./textarea-CgVLPPN2.js";
var O = e(t(), 1),
    k = n(),
    A = [`verification-admin`],
    j = () => new Date().toISOString().slice(0, 10),
    ce = {
        slug: ``,
        tipo: `canal_telegram`,
        nombre: ``,
        handle: ``,
        enlace: ``,
        pais: ``,
        descripcion: ``,
        logo_url: null,
        es_demo: !1,
        regulador: ``,
        licencia: ``,
        regulacion_url: ``
    },
    le = e => ({
        entity_id: e,
        fecha_publicacion: j(),
        texto_resumido: ``,
        captura_url: null,
        fuente_url: ``,
        tipo: `senal`,
        resultado: `sin_datos`,
        fecha_resultado: null,
        evidencia_resumida: ``,
        evidencia_url: ``,
        destacado: !1
    }),
    M = e => ({
        entity_id: e,
        fecha: j(),
        tipo: `nota`,
        texto: ``,
        fuente_url: ``
    }),
    N = `h-10 w-full rounded-md border border-input bg-background px-3 text-sm`,
    P = ({
        label: e,
        children: t,
        wide: n
    }) => (0, k.jsxs)(`label`, {
        className: x(`grid gap-1.5 text-sm`, n && `sm:col-span-2`),
        children: [e, t]
    });
async function ue() {
    let [e, t] = await Promise.all([i.from(`verified_entities`).select(`*,entity_claims(*),entity_notes(*)`).order(`created_at`), i.from(`verification_requests`).select(`*`).eq(`estado`, `pendiente`).order(`created_at`, {
        ascending: !1
    })]);
    if (e.error) throw e.error;
    if (t.error) throw t.error;
    let n = [...new Set(e.data.flatMap(e => [e.logo_url, ...e.entity_claims.map(e => e.captura_url)]).filter(e => !!e && !f(e)))],
        r = new Map;
    if (n.length) {
        let e = await i.storage.from(`verificacion`).createSignedUrls(n, 3600);
        for (let t of e.data ?? []) t.path && t.signedUrl && r.set(t.path, t.signedUrl)
    }
    let a = e => f(e) ? e : e ? r.get(e) ?? null : null;
    return {
        entities: e.data.map(({
            entity_claims: e,
            entity_notes: t,
            ...n
        }) => ({
            ...n,
            logo_src: a(n.logo_url),
            claims: e.map(e => ({
                ...e,
                captura_src: a(e.captura_url)
            })).sort((e, t) => t.fecha_publicacion.localeCompare(e.fecha_publicacion)),
            notes: [...t].sort((e, t) => t.fecha.localeCompare(e.fecha))
        })),
        requests: t.data
    }
}
async function F(e, t) {
    let n = (e.name.split(`.`).pop() ?? `png`).toLowerCase().replace(/[^a-z0-9]/g, ``) || `png`,
        r = `${t}/${crypto.randomUUID()}.${n}`,
        a = await i.storage.from(`verificacion`).upload(r, e, {
            contentType: e.type
        });
    if (a.error) throw a.error;
    return r
}

function I({
    label: e,
    value: t,
    folder: n,
    onChange: i
}) {
    let {
        t: a
    } = p(), s = o({
        mutationFn: e => F(e, n),
        onSuccess: i,
        onError: e => r.error(e.message)
    });
    return (0, k.jsxs)(`label`, {
        className: `grid gap-1.5 text-sm`,
        children: [e, (0, k.jsxs)(`span`, {
            className: `flex items-center gap-3`,
            children: [(0, k.jsxs)(`span`, {
                className: `inline-flex h-10 cursor-pointer items-center gap-2 rounded-md border border-input px-3 text-sm`,
                children: [(0, k.jsx)(b, {
                    className: `h-4 w-4`
                }), a.admin.upload, (0, k.jsx)(`input`, {
                    type: `file`,
                    accept: `image/*`,
                    className: `sr-only`,
                    disabled: s.isPending,
                    onChange: e => {
                        let t = e.target.files?.[0];
                        t && s.mutate(t), e.target.value = ``
                    }
                })]
            }), t && (0, k.jsxs)(`span`, {
                className: `inline-flex items-center gap-1 text-xs text-success`,
                children: [(0, k.jsx)(c, {
                    className: `h-4 w-4`
                }), a.admin.uploaded]
            })]
        })]
    })
}

function L() {
    let {
        t: e,
        date: t
    } = p(), n = e.admin, f = s(), b = a({
        queryKey: A,
        queryFn: ue
    }), [T, E] = (0, O.useState)(null), [j, F] = (0, O.useState)(null), [L, R] = (0, O.useState)(null), [z, B] = (0, O.useState)(null), [V, H] = (0, O.useState)(!1), U = () => f.invalidateQueries({
        queryKey: A
    }), W = (e, t) => ({
        mutationFn: async t => {
            let n = await e(t);
            if (n.error) throw Error(n.error.message)
        },
        onSuccess: () => {
            r.success(n.saved), t?.(), U()
        },
        onError: e => r.error(e.message)
    }), G = o({
        mutationFn: async e => {
            let t = await i.from(`verified_entities`).upsert(e).select(`id`).single();
            if (t.error) throw Error(t.error.message);
            return t.data.id
        },
        onSuccess: e => {
            r.success(n.saved), E(e), F(null), U()
        },
        onError: e => r.error(e.message)
    }), K = o(W(e => i.from(`verified_entities`).update({
        estado: e.estado
    }).eq(`id`, e.id))), de = o(W(e => i.from(`verified_entities`).delete().eq(`id`, e), () => {
        E(null), F(null)
    })), q = o(W(e => i.from(`entity_claims`).upsert(e), () => R(null))), fe = o(W(e => i.from(`entity_claims`).update({
        destacado: e.destacado
    }).eq(`id`, e.id))), pe = o(W(e => i.from(`entity_claims`).delete().eq(`id`, e))), J = o(W(e => i.from(`entity_notes`).upsert(e), () => B(null))), me = o(W(e => i.from(`entity_notes`).delete().eq(`id`, e))), Y = o(W(e => i.from(`verification_requests`).update({
        estado: `resuelto`
    }).eq(`id`, e))), X = b.data?.entities ?? [], Z = X.find(e => e.id === T) ?? null, Q = e => {
        E(e?.id ?? null), R(null), B(null), H(!1), F(e ? null : {
            ...ce
        })
    }, he = e => F({
        id: e.id,
        slug: e.slug,
        tipo: e.tipo,
        nombre: e.nombre,
        handle: e.handle,
        enlace: e.enlace,
        pais: e.pais,
        descripcion: e.descripcion,
        logo_url: e.logo_url,
        es_demo: e.es_demo,
        regulador: e.regulador,
        licencia: e.licencia,
        regulacion_url: e.regulacion_url
    }), $ = e => {
        window.confirm(n.confirmRemove) && e()
    };
    return b.error ? (0, k.jsx)(`p`, {
        className: `text-muted-foreground`,
        children: e.loadError
    }) : (0, k.jsxs)(`div`, {
        className: `grid gap-6`,
        children: [(0, k.jsxs)(`div`, {
            className: `grid items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)]`,
            children: [(0, k.jsxs)(`aside`, {
                className: `dash-card p-4`,
                children: [(0, k.jsxs)(`div`, {
                    className: `flex items-center justify-between gap-2`,
                    children: [(0, k.jsx)(`h2`, {
                        className: `font-semibold`,
                        children: n.entities
                    }), (0, k.jsxs)(S, {
                        size: `sm`,
                        onClick: () => Q(null),
                        children: [(0, k.jsx)(_, {}), n.newEntity]
                    })]
                }), (0, k.jsx)(`ul`, {
                    className: `mt-4 grid gap-1`,
                    children: X.map(e => {
                        let t = ne(e.claims);
                        return (0, k.jsx)(`li`, {
                            children: (0, k.jsxs)(`button`, {
                                type: `button`,
                                onClick: () => Q(e),
                                className: x(`grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-md px-3 py-2 text-left text-sm hover:bg-primary/10`, T === e.id && `bg-primary/15`),
                                children: [(0, k.jsxs)(`span`, {
                                    className: `min-w-0`,
                                    children: [(0, k.jsx)(`span`, {
                                        className: `block truncate font-medium`,
                                        children: e.nombre
                                    }), (0, k.jsx)(`span`, {
                                        className: `block truncate text-xs text-muted-foreground`,
                                        children: n.states[e.estado]
                                    })]
                                }), (0, k.jsx)(`span`, {
                                    className: x(`font-mono text-xs`, ie(t.risk)),
                                    children: t.index === null ? `—` : `${t.index}%`
                                })]
                            })
                        }, e.id)
                    })
                })]
            }), (0, k.jsxs)(`div`, {
                className: `grid min-w-0 gap-6`,
                children: [!Z && !j && (0, k.jsx)(`p`, {
                    className: `dash-card p-6 text-muted-foreground`,
                    children: n.pick
                }), Z && !j && (0, k.jsxs)(`section`, {
                    className: `dash-card flex flex-wrap items-center justify-between gap-3 p-5`,
                    children: [(0, k.jsxs)(`div`, {
                        className: `min-w-0`,
                        children: [(0, k.jsx)(`h2`, {
                            className: `truncate text-xl font-semibold`,
                            children: Z.nombre
                        }), (0, k.jsxs)(`p`, {
                            className: `text-sm text-muted-foreground`,
                            children: [e.kinds[Z.tipo], ` · `, n.states[Z.estado], ` · /verificacion/`, Z.slug]
                        })]
                    }), (0, k.jsxs)(`div`, {
                        className: `flex flex-wrap gap-2`,
                        children: [(0, k.jsxs)(S, {
                            variant: `outline`,
                            onClick: () => he(Z),
                            children: [(0, k.jsx)(g, {}), n.edit]
                        }), (0, k.jsxs)(S, {
                            variant: `outline`,
                            onClick: () => H(!V),
                            children: [(0, k.jsx)(u, {}), n.preview]
                        }), Z.estado === `publicado` ? (0, k.jsxs)(S, {
                            variant: `outline`,
                            disabled: K.isPending,
                            onClick: () => K.mutate({
                                id: Z.id,
                                estado: `oculto`
                            }),
                            children: [(0, k.jsx)(l, {}), n.hide]
                        }) : (0, k.jsxs)(S, {
                            disabled: K.isPending,
                            onClick: () => K.mutate({
                                id: Z.id,
                                estado: `publicado`
                            }),
                            children: [(0, k.jsx)(u, {}), n.publish]
                        }), (0, k.jsx)(S, {
                            variant: `ghost`,
                            size: `icon`,
                            "aria-label": n.remove,
                            onClick: () => $(() => de.mutate(Z.id)),
                            children: (0, k.jsx)(y, {})
                        })]
                    })]
                }), j && (0, k.jsxs)(`form`, {
                    className: `dash-card grid gap-4 p-6 sm:grid-cols-2`,
                    onSubmit: e => {
                        e.preventDefault(), G.mutate({
                            ...j,
                            slug: j.slug || m(j.nombre),
                            pais: (j.pais ?? ``).toUpperCase()
                        })
                    },
                    children: [(0, k.jsx)(`h2`, {
                        className: `text-xl font-semibold sm:col-span-2`,
                        children: j.id ? n.edit : n.newEntity
                    }), (0, k.jsx)(P, {
                        label: n.name,
                        children: (0, k.jsx)(C, {
                            required: !0,
                            maxLength: 120,
                            value: j.nombre,
                            onChange: e => F({
                                ...j,
                                nombre: e.target.value,
                                ...j.id ? {} : {
                                    slug: m(e.target.value)
                                }
                            })
                        })
                    }), (0, k.jsx)(P, {
                        label: n.slug,
                        children: (0, k.jsx)(C, {
                            required: !0,
                            pattern: `[a-z0-9]+(-[a-z0-9]+)*`,
                            maxLength: 60,
                            value: j.slug,
                            onChange: e => F({
                                ...j,
                                slug: e.target.value
                            })
                        })
                    }), (0, k.jsx)(P, {
                        label: n.kind,
                        children: (0, k.jsx)(`select`, {
                            className: N,
                            value: j.tipo,
                            onChange: e => F({
                                ...j,
                                tipo: e.target.value
                            }),
                            children: ee.map(t => (0, k.jsx)(`option`, {
                                value: t,
                                children: e.kinds[t]
                            }, t))
                        })
                    }), (0, k.jsx)(P, {
                        label: n.country,
                        children: (0, k.jsx)(C, {
                            maxLength: 2,
                            value: j.pais ?? ``,
                            onChange: e => F({
                                ...j,
                                pais: e.target.value
                            })
                        })
                    }), (0, k.jsx)(P, {
                        label: n.handle,
                        children: (0, k.jsx)(C, {
                            maxLength: 120,
                            value: j.handle ?? ``,
                            onChange: e => F({
                                ...j,
                                handle: e.target.value
                            })
                        })
                    }), (0, k.jsx)(P, {
                        label: n.link,
                        children: (0, k.jsx)(C, {
                            type: `url`,
                            maxLength: 300,
                            placeholder: `https://`,
                            value: j.enlace ?? ``,
                            onChange: e => F({
                                ...j,
                                enlace: e.target.value
                            })
                        })
                    }), (0, k.jsx)(P, {
                        label: n.description,
                        wide: !0,
                        children: (0, k.jsx)(D, {
                            maxLength: 300,
                            rows: 2,
                            value: j.descripcion ?? ``,
                            onChange: e => F({
                                ...j,
                                descripcion: e.target.value
                            })
                        })
                    }), j.tipo === `broker` && (0, k.jsxs)(k.Fragment, {
                        children: [(0, k.jsx)(P, {
                            label: n.regulator,
                            children: (0, k.jsx)(C, {
                                maxLength: 160,
                                value: j.regulador ?? ``,
                                onChange: e => F({
                                    ...j,
                                    regulador: e.target.value
                                })
                            })
                        }), (0, k.jsx)(P, {
                            label: n.license,
                            children: (0, k.jsx)(C, {
                                maxLength: 120,
                                value: j.licencia ?? ``,
                                onChange: e => F({
                                    ...j,
                                    licencia: e.target.value
                                })
                            })
                        }), (0, k.jsx)(P, {
                            label: n.regulationUrl,
                            wide: !0,
                            children: (0, k.jsx)(C, {
                                type: `url`,
                                maxLength: 300,
                                placeholder: `https://`,
                                value: j.regulacion_url ?? ``,
                                onChange: e => F({
                                    ...j,
                                    regulacion_url: e.target.value
                                })
                            })
                        })]
                    }), (0, k.jsx)(I, {
                        label: n.logo,
                        value: j.logo_url,
                        folder: `logos`,
                        onChange: e => F(t => t && {
                            ...t,
                            logo_url: e
                        })
                    }), (0, k.jsxs)(`label`, {
                        className: `flex items-center gap-3 text-sm`,
                        children: [(0, k.jsx)(w, {
                            checked: !!j.es_demo,
                            onCheckedChange: e => F({
                                ...j,
                                es_demo: e
                            })
                        }), n.demo]
                    }), (0, k.jsxs)(`div`, {
                        className: `flex gap-2 sm:col-span-2`,
                        children: [(0, k.jsxs)(S, {
                            type: `submit`,
                            disabled: G.isPending,
                            children: [(0, k.jsx)(v, {}), n.save]
                        }), (0, k.jsx)(S, {
                            type: `button`,
                            variant: `ghost`,
                            onClick: () => F(null),
                            children: n.cancel
                        })]
                    })]
                }), Z && !j && V && (0, k.jsxs)(`section`, {
                    className: `rounded-xl border border-dashed border-border p-4`,
                    children: [(0, k.jsx)(`p`, {
                        className: `dash-label mb-4`,
                        children: n.preview
                    }), (0, k.jsx)(d, {
                        entity: Z,
                        actions: !1
                    })]
                }), Z && !j && (0, k.jsxs)(`section`, {
                    className: `dash-card p-6`,
                    children: [(0, k.jsxs)(`div`, {
                        className: `flex items-center justify-between gap-3`,
                        children: [(0, k.jsxs)(`h2`, {
                            className: `text-lg font-semibold`,
                            children: [n.claims, ` (`, Z.claims.length, `)`]
                        }), (0, k.jsxs)(S, {
                            size: `sm`,
                            variant: `outline`,
                            onClick: () => R(le(Z.id)),
                            children: [(0, k.jsx)(_, {}), n.newClaim]
                        })]
                    }), L && (0, k.jsxs)(`form`, {
                        className: `mt-5 grid gap-4 border-t border-border pt-5 sm:grid-cols-2`,
                        onSubmit: e => {
                            e.preventDefault(), q.mutate({
                                ...L,
                                fecha_resultado: L.fecha_resultado || null
                            })
                        },
                        children: [(0, k.jsx)(P, {
                            label: n.publishedOn,
                            children: (0, k.jsx)(C, {
                                required: !0,
                                type: `date`,
                                value: L.fecha_publicacion,
                                onChange: e => R({
                                    ...L,
                                    fecha_publicacion: e.target.value
                                })
                            })
                        }), (0, k.jsx)(P, {
                            label: n.claimKind,
                            children: (0, k.jsx)(`select`, {
                                className: N,
                                value: L.tipo,
                                onChange: e => R({
                                    ...L,
                                    tipo: e.target.value
                                }),
                                children: h.map(t => (0, k.jsx)(`option`, {
                                    value: t,
                                    children: e.claimKinds[t]
                                }, t))
                            })
                        }), (0, k.jsx)(P, {
                            label: n.summary,
                            wide: !0,
                            children: (0, k.jsx)(D, {
                                required: !0,
                                maxLength: 400,
                                rows: 2,
                                value: L.texto_resumido,
                                onChange: e => R({
                                    ...L,
                                    texto_resumido: e.target.value
                                })
                            })
                        }), (0, k.jsx)(P, {
                            label: n.sourceUrl,
                            children: (0, k.jsx)(C, {
                                type: `url`,
                                maxLength: 500,
                                placeholder: `https://`,
                                value: L.fuente_url ?? ``,
                                onChange: e => R({
                                    ...L,
                                    fuente_url: e.target.value
                                })
                            })
                        }), (0, k.jsx)(I, {
                            label: n.capture,
                            value: L.captura_url,
                            folder: `capturas`,
                            onChange: e => R(t => t && {
                                ...t,
                                captura_url: e
                            })
                        }), (0, k.jsx)(P, {
                            label: n.result,
                            children: (0, k.jsx)(`select`, {
                                className: N,
                                value: L.resultado,
                                onChange: e => R({
                                    ...L,
                                    resultado: e.target.value
                                }),
                                children: ae.map(t => (0, k.jsx)(`option`, {
                                    value: t,
                                    children: e.results[t]
                                }, t))
                            })
                        }), (0, k.jsx)(P, {
                            label: n.resultOn,
                            children: (0, k.jsx)(C, {
                                type: `date`,
                                value: L.fecha_resultado ?? ``,
                                onChange: e => R({
                                    ...L,
                                    fecha_resultado: e.target.value
                                })
                            })
                        }), (0, k.jsx)(P, {
                            label: n.evidenceSummary,
                            wide: !0,
                            children: (0, k.jsx)(D, {
                                maxLength: 400,
                                rows: 2,
                                value: L.evidencia_resumida ?? ``,
                                onChange: e => R({
                                    ...L,
                                    evidencia_resumida: e.target.value
                                })
                            })
                        }), (0, k.jsx)(P, {
                            label: n.evidenceUrl,
                            children: (0, k.jsx)(C, {
                                type: `url`,
                                maxLength: 500,
                                placeholder: `https://`,
                                value: L.evidencia_url ?? ``,
                                onChange: e => R({
                                    ...L,
                                    evidencia_url: e.target.value
                                })
                            })
                        }), (0, k.jsxs)(`label`, {
                            className: `flex items-center gap-3 text-sm`,
                            children: [(0, k.jsx)(w, {
                                checked: !!L.destacado,
                                onCheckedChange: e => R({
                                    ...L,
                                    destacado: e
                                })
                            }), n.featured]
                        }), (0, k.jsxs)(`div`, {
                            className: `flex gap-2 sm:col-span-2`,
                            children: [(0, k.jsxs)(S, {
                                type: `submit`,
                                disabled: q.isPending,
                                children: [(0, k.jsx)(v, {}), n.save]
                            }), (0, k.jsx)(S, {
                                type: `button`,
                                variant: `ghost`,
                                onClick: () => R(null),
                                children: n.cancel
                            })]
                        })]
                    }), (0, k.jsx)(`ul`, {
                        className: `mt-5 grid gap-3`,
                        children: Z.claims.map(r => (0, k.jsxs)(`li`, {
                            className: `grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 border-t border-border pt-3 text-sm`,
                            children: [(0, k.jsxs)(`div`, {
                                className: `min-w-0`,
                                children: [(0, k.jsxs)(`p`, {
                                    className: `flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground`,
                                    children: [(0, k.jsx)(`span`, {
                                        className: x(`h-2 w-2 rounded-full bg-current`, re[r.resultado])
                                    }), t(r.fecha_publicacion), ` · `, e.results[r.resultado], r.destacado && (0, k.jsx)(`span`, {
                                        className: `dash-chip text-live`,
                                        children: n.featured
                                    })]
                                }), (0, k.jsx)(`p`, {
                                    className: `mt-1`,
                                    children: r.texto_resumido
                                }), r.evidencia_resumida && (0, k.jsxs)(`p`, {
                                    className: `mt-1 text-muted-foreground`,
                                    children: [`→ `, r.evidencia_resumida]
                                })]
                            }), (0, k.jsxs)(`div`, {
                                className: `flex shrink-0 gap-1`,
                                children: [(0, k.jsx)(S, {
                                    size: `icon`,
                                    variant: `ghost`,
                                    "aria-label": r.destacado ? n.unpin : n.pin,
                                    title: r.destacado ? n.unpin : n.pin,
                                    disabled: r.resultado === `sin_datos`,
                                    onClick: () => fe.mutate({
                                        id: r.id,
                                        destacado: !r.destacado
                                    }),
                                    children: r.destacado ? (0, k.jsx)(oe, {}) : (0, k.jsx)(se, {})
                                }), (0, k.jsx)(S, {
                                    size: `icon`,
                                    variant: `ghost`,
                                    "aria-label": n.edit,
                                    onClick: () => {
                                        let {
                                            captura_src: e,
                                            ...t
                                        } = r;
                                        R({
                                            ...t,
                                            entity_id: Z.id
                                        })
                                    },
                                    children: (0, k.jsx)(g, {})
                                }), (0, k.jsx)(S, {
                                    size: `icon`,
                                    variant: `ghost`,
                                    "aria-label": n.remove,
                                    onClick: () => $(() => pe.mutate(r.id)),
                                    children: (0, k.jsx)(y, {})
                                })]
                            })]
                        }, r.id))
                    })]
                }), Z && !j && (0, k.jsxs)(`section`, {
                    className: `dash-card p-6`,
                    children: [(0, k.jsxs)(`div`, {
                        className: `flex items-center justify-between gap-3`,
                        children: [(0, k.jsxs)(`h2`, {
                            className: `text-lg font-semibold`,
                            children: [n.notes, ` (`, Z.notes.length, `)`]
                        }), (0, k.jsxs)(S, {
                            size: `sm`,
                            variant: `outline`,
                            onClick: () => B(M(Z.id)),
                            children: [(0, k.jsx)(_, {}), n.newNote]
                        })]
                    }), z && (0, k.jsxs)(`form`, {
                        className: `mt-5 grid gap-4 border-t border-border pt-5 sm:grid-cols-2`,
                        onSubmit: e => {
                            e.preventDefault(), J.mutate(z)
                        },
                        children: [(0, k.jsx)(P, {
                            label: e.date,
                            children: (0, k.jsx)(C, {
                                required: !0,
                                type: `date`,
                                value: z.fecha,
                                onChange: e => B({
                                    ...z,
                                    fecha: e.target.value
                                })
                            })
                        }), (0, k.jsx)(P, {
                            label: n.noteKind,
                            children: (0, k.jsx)(`select`, {
                                className: N,
                                value: z.tipo,
                                onChange: e => B({
                                    ...z,
                                    tipo: e.target.value
                                }),
                                children: te.map(t => (0, k.jsx)(`option`, {
                                    value: t,
                                    children: e.noteKinds[t]
                                }, t))
                            })
                        }), (0, k.jsx)(P, {
                            label: n.noteText,
                            wide: !0,
                            children: (0, k.jsx)(D, {
                                required: !0,
                                maxLength: 600,
                                rows: 2,
                                value: z.texto,
                                onChange: e => B({
                                    ...z,
                                    texto: e.target.value
                                })
                            })
                        }), (0, k.jsx)(P, {
                            label: n.sourceUrl,
                            wide: !0,
                            children: (0, k.jsx)(C, {
                                type: `url`,
                                maxLength: 500,
                                placeholder: `https://`,
                                value: z.fuente_url ?? ``,
                                onChange: e => B({
                                    ...z,
                                    fuente_url: e.target.value
                                })
                            })
                        }), (0, k.jsxs)(`div`, {
                            className: `flex gap-2 sm:col-span-2`,
                            children: [(0, k.jsxs)(S, {
                                type: `submit`,
                                disabled: J.isPending,
                                children: [(0, k.jsx)(v, {}), n.save]
                            }), (0, k.jsx)(S, {
                                type: `button`,
                                variant: `ghost`,
                                onClick: () => B(null),
                                children: n.cancel
                            })]
                        })]
                    }), (0, k.jsx)(`ul`, {
                        className: `mt-5 grid gap-3`,
                        children: Z.notes.map(r => (0, k.jsxs)(`li`, {
                            className: `grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 border-t border-border pt-3 text-sm`,
                            children: [(0, k.jsxs)(`div`, {
                                className: `min-w-0`,
                                children: [(0, k.jsxs)(`p`, {
                                    className: `font-mono text-xs text-muted-foreground`,
                                    children: [t(r.fecha), ` · `, e.noteKinds[r.tipo]]
                                }), (0, k.jsx)(`p`, {
                                    className: `mt-1`,
                                    children: r.texto
                                })]
                            }), (0, k.jsxs)(`div`, {
                                className: `flex shrink-0 gap-1`,
                                children: [(0, k.jsx)(S, {
                                    size: `icon`,
                                    variant: `ghost`,
                                    "aria-label": n.edit,
                                    onClick: () => B({
                                        ...r,
                                        entity_id: Z.id
                                    }),
                                    children: (0, k.jsx)(g, {})
                                }), (0, k.jsx)(S, {
                                    size: `icon`,
                                    variant: `ghost`,
                                    "aria-label": n.remove,
                                    onClick: () => $(() => me.mutate(r.id)),
                                    children: (0, k.jsx)(y, {})
                                })]
                            })]
                        }, r.id))
                    })]
                })]
            })]
        }), (0, k.jsxs)(`section`, {
            className: `dash-card p-6`,
            children: [(0, k.jsx)(`h2`, {
                className: `text-lg font-semibold`,
                children: n.requests
            }), b.data?.requests.length ? (0, k.jsx)(`ul`, {
                className: `mt-4 grid gap-3`,
                children: b.data.requests.map(e => (0, k.jsxs)(`li`, {
                    className: `grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 border-t border-border pt-3 text-sm`,
                    children: [(0, k.jsxs)(`div`, {
                        className: `min-w-0 break-words`,
                        children: [(0, k.jsxs)(`p`, {
                            className: `font-mono text-xs text-muted-foreground`,
                            children: [t(e.created_at.slice(0, 10)), ` · `, n.requestKinds[e.tipo], e.entity_id && ` · ${X.find(t=>t.id===e.entity_id)?.nombre??``}`]
                        }), e.nombre && (0, k.jsx)(`p`, {
                            className: `mt-1 font-medium`,
                            children: e.nombre
                        }), e.enlace && (0, k.jsx)(`a`, {
                            href: e.enlace,
                            className: `text-primary hover:underline`,
                            children: e.enlace
                        }), e.mensaje && (0, k.jsx)(`p`, {
                            className: `mt-1`,
                            children: e.mensaje
                        }), (0, k.jsx)(`p`, {
                            className: `mt-1 text-muted-foreground`,
                            children: [e.correo, e.cuenta_real].filter(Boolean).join(` · `)
                        })]
                    }), (0, k.jsxs)(S, {
                        size: `sm`,
                        variant: `outline`,
                        disabled: Y.isPending,
                        onClick: () => Y.mutate(e.id),
                        children: [(0, k.jsx)(c, {}), n.resolve]
                    })]
                }, e.id))
            }) : (0, k.jsx)(`p`, {
                className: `mt-3 text-sm text-muted-foreground`,
                children: n.noRequests
            })]
        })]
    })
}

function R() {
    let {
        data: e,
        isLoading: t
    } = T(), {
        t: n
    } = p();
    return t ? null : e?.isAdmin ? (0, k.jsxs)(k.Fragment, {
        children: [(0, k.jsx)(E, {
            title: n.admin.title,
            subtitle: n.admin.subtitle
        }), (0, k.jsx)(L, {})]
    }) : (0, k.jsx)(`p`, {
        className: `text-muted-foreground`,
        children: n.admin.onlyAdmin
    })
}
export {
    R as component
};