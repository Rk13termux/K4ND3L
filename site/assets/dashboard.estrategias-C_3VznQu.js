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
} from "./link-7VJ9-hJf.js";
import {
    t as o
} from "./useServerFn-DeGsIdPT.js";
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
    c as u,
    m as d
} from "./locale-C6Q0WA3I.js";
import {
    a as f
} from "./i18n-2qSmU8WZ.js";
import {
    t as p
} from "./panel-B45SdA5N.js";
import {
    t as m
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as h
} from "./arrow-left-C5iNi338.js";
import {
    t as g
} from "./bell-CDn1uUX_.js";
import {
    t as _
} from "./check-DUzLft2-.js";
import {
    t as v
} from "./chevron-down-B_KkDbyl.js";
import {
    t as y
} from "./chevron-right-_STh4osj.js";
import {
    t as b
} from "./image-plus-DJ1zLpsf.js";
import {
    t as x
} from "./layers-4Ab7nPUq.js";
import {
    t as S
} from "./loader-circle-Dqkxx04a.js";
import {
    t as C
} from "./lock-BRLSzuRK.js";
import {
    t as w
} from "./log-in-Ci6deTDe.js";
import {
    t as T
} from "./mic-off-QjolITWi.js";
import {
    t as E
} from "./mic-DSCdmTtT.js";
import {
    t as D
} from "./pause-CzrYFA3C.js";
import {
    n as O,
    t as ee
} from "./use-dictation-_LwzAr0s.js";
import {
    t as k
} from "./play-rWE5ZSzw.js";
import {
    t as A
} from "./save-DGlje8Z4.js";
import {
    t as j
} from "./search-58ec5HxR.js";
import {
    t as te
} from "./send-ISLLsZFH.js";
import {
    t as M
} from "./sparkles-BnHem857.js";
import {
    t as N
} from "./trash-2-CuubWxA9.js";
import {
    t as P
} from "./trending-down-D_za7j3f.js";
import {
    t as ne
} from "./trending-up-B1wNAzsB.js";
import {
    t as re
} from "./x-Ca27jb9A.js";
import {
    t as ie
} from "./zap-BGwr5hVu.js";
import {
    t as F
} from "./button-D_zBAAAP.js";
import {
    t as ae
} from "./input-Dd2LDwMy.js";
import {
    t as I
} from "./switch-8LafqpRW.js";
import {
    n as L
} from "./instrument-catalog-CUaH3y_X.js";
import {
    a as oe,
    c as R,
    d as z,
    h as B,
    i as se,
    l as V,
    m as ce,
    n as le,
    r as ue,
    t as H
} from "./vigia.functions-Ddw26ghm.js";
import {
    t as U
} from "./vigia-session-BcBt3k2S.js";
import {
    n as W
} from "./StatCard-D2tzAnDU.js";
import {
    i as de,
    n as fe,
    r as pe,
    t as me
} from "./tabs-BToSndFP.js";
import {
    t as he
} from "./use-entitlement-5Ezer2vJ.js";
import {
    t as ge
} from "./checkbox-KUCfBMDi.js";
import {
    r as _e
} from "./strategy-requests.functions-D45FB1Po.js";
import {
    i as ve,
    n as G,
    r as ye
} from "./strategy-catalog-DgmvfVXD.js";
import {
    n as be,
    t as xe
} from "./broker-weltrade.png.asset-Cus-ZxZo.js";
import {
    r as K,
    t as q
} from "./vigia-symbols-nDNcqF8s.js";
var Se = m(`test-tube-diagonal`, [
        [`path`, {
            d: `M21 7 6.82 21.18a2.83 2.83 0 0 1-3.99-.01a2.83 2.83 0 0 1 0-4L17 3`,
            key: `1ub6xw`
        }],
        [`path`, {
            d: `m16 2 6 6`,
            key: `1gw87d`
        }],
        [`path`, {
            d: `M12 16H4`,
            key: `1cjfip`
        }]
    ]),
    J = e(t(), 1);

function Ce(e) {
    let t = new Set(e.flatMap(e => e.lados));
    return [`COMPRA`, `VENTA`].filter(e => t.has(e))
}

function Y(e) {
    return e.slug !== `oro-nocturna` && e.familia !== `Oro nocturna`
}

function we(e) {
    return Array.from(new Set(e.tfs?.length ? e.tfs : [e.tf])).sort((e, t) => e - t)
}

function Te(e) {
    return Array.from(new Set(e.flatMap(we))).sort((e, t) => e - t)
}

function X(e) {
    return Te(e).slice(-1)
}

function Ee(e, t, n, r) {
    return e.filter(e => t.includes(e.simbolo)).flatMap(e => n.filter(t => e.lados.includes(t)).flatMap(t => we(e).filter(e => r.includes(e)).map(n => ({
        simbolo: e.simbolo,
        lado: t,
        tf: n
    }))))
}

function De(e) {
    return Array.from(new Set(e.map(e => e.simbolo))).map(t => ({
        simbolo: t,
        alertas: e.filter(e => e.simbolo === t)
    }))
}

function Oe(e, t) {
    if (typeof e.avisos_dia_por_indice == `number`) {
        let n = e.avisos_dia_por_indice * t;
        return u(d.s0c958202553e, {
            v0: n.toLocaleString(`es-CO`, {
                maximumFractionDigits: 1
            })
        })
    }
    return e.frecuencia || null
}

function Z(e) {
    return e.includes(`sin_telegram`) ? {
        tone: `warning`,
        text: d.s00832956e6d0,
        goToTelegram: !0
    } : e.includes(`fallo`) ? {
        tone: `error`,
        text: d.s3d200307e9ae,
        goToTelegram: !1
    } : e.includes(`enviada`) ? {
        tone: `success`,
        text: d.s9e6a6360a518,
        goToTelegram: !1
    } : null
}
var ke = e => e.toLowerCase().replace(/[^a-z0-9]/g, ``);

function Ae(e, t = ``) {
    let n = t.trim().toLowerCase(),
        r = new Map;
    return e.filter(e => !n || e.nombre.toLowerCase().includes(n)).forEach(e => {
        let t = `${e.simbolo===`frxXAUUSD`?`Deriv`:e.broker} · ${e.grupo}`;
        r.set(t, [...r.get(t) ?? [], e])
    }), Array.from(r.entries()).sort(([e], [t]) => Number(e.startsWith(`Otros mercados`)) - Number(t.startsWith(`Otros mercados`)) || e.localeCompare(t, `es`))
}
var je = e => e.startsWith(`Otros mercados`);

function Me(e, t) {
    let n = new Set(t.map(ke));
    return e.filter(e => e.nombres_mt5.some(e => n.has(ke(e)))).map(e => e.simbolo)
}

function Ne(e, t) {
    return e.filter(e => t.includes(e.simbolo) && e.estrategias === 0).map(e => e.nombre)
}

function Pe(e) {
    return !!e && !!e.name.trim() && !!e.symbol.trim() && !!e.timeframe.trim() && e.entry_rules.length > 0 && !!e.stop.trim() && !!e.exit.trim()
}
var Q = n();
async function Fe(e) {
    let t = await new Promise((t, n) => {
        let r = new FileReader;
        r.onload = () => t(String(r.result)), r.onerror = () => n(Error(`image`)), r.readAsDataURL(e)
    });
    try {
        let n = await createImageBitmap(e),
            r = Math.min(1, 1600 / Math.max(n.width, n.height)),
            i = document.createElement(`canvas`);
        i.width = Math.max(1, Math.round(n.width * r)), i.height = Math.max(1, Math.round(n.height * r));
        let a = i.getContext(`2d`);
        if (!a) throw Error(`canvas`);
        a.fillStyle = `#ffffff`, a.fillRect(0, 0, i.width, i.height), a.drawImage(n, 0, 0, i.width, i.height), n.close();
        let o = i.toDataURL(`image/jpeg`, .85);
        if (o.length < t.length) return {
            name: e.name.replace(/\.\w+$/, ``) + `.jpg`,
            type: `image/jpeg`,
            data: o
        }
    } catch {}
    return {
        name: e.name,
        type: e.type,
        data: t
    }
}

function Ie() {
    let {
        t: e,
        locale: t,
        _tx: n
    } = f(), i = e.strategyCreator, a = l(), u = (0, J.useRef)(null), d = (0, J.useRef)(null), [p, m] = (0, J.useState)(``), [h, g] = (0, J.useState)([]), [_, v] = (0, J.useState)([]), [y, x] = (0, J.useState)([{
        role: `assistant`,
        content: i.welcome
    }]), [C, w] = (0, J.useState)(null), [D, k] = (0, J.useState)(!1), [j, N] = (0, J.useState)([]), [P, ne] = (0, J.useState)(0), [ie, I] = (0, J.useState)(null), L = (0, J.useRef)(null), [oe, z] = (0, J.useState)(!0), [B, se] = (0, J.useState)(null), [V, le] = (0, J.useState)(null);
    (0, J.useEffect)(() => {
        x(e => e.length === 1 && e[0]?.role === `assistant` ? [{
            role: `assistant`,
            content: i.welcome
        }] : e)
    }, [i.welcome]);
    let U = ee({
            value: p,
            onChange: m,
            onError: e => r.error(n(e)),
            inputRef: u
        }),
        W = o(ue),
        de = o(ce),
        fe = o(H),
        pe = s({
            queryKey: [`vigia-strategy-blocks`],
            queryFn: async () => {
                let e = await R();
                return z(e.supported), e
            },
            retry: 1
        }),
        me = (s({
            queryKey: [`my-strategy-requests`],
            queryFn: () => _e()
        }).data ?? []).filter(e => e.status !== `rechazada`),
        ge = he(),
        ve = ge.ready && !ge.can(`ai_builder`),
        G = ve || ge.level !== `premium` && me.length >= 3,
        ye = c({
            mutationFn: e => W({
                data: {
                    messages: e,
                    images: h,
                    locale: t,
                    questionsAsked: P
                }
            }),
            onSuccess: (e, t) => {
                if (!e.ok) {
                    let n = t.at(-1);
                    x(t.slice(0, -1)), n && n.content !== i.imageOnly && m(n.content), I(e.cause);
                    return
                }
                I(null), x([...t, {
                    role: `assistant`,
                    content: e.forced || !e.reply ? i.summaryReady : e.reply
                }]), w(e.spec), k(e.ready), N(e.options), e.ready ? requestAnimationFrame(() => L.current?.scrollIntoView({
                    behavior: `smooth`,
                    block: `nearest`
                })) : ne(e => e + 1), v(t => [...t, ...e.savedImages]), g([]), se(null), le(null)
            },
            onError: (e, t) => {
                let n = t.at(-1);
                x(t.slice(0, -1)), n && n.content !== i.imageOnly && m(n.content), e.message === `strategy_request_limit` ? r.error(i.limit) : I(`conexion`)
            }
        }),
        be = () => ({
            spec: C,
            messages: y,
            images: h,
            savedImages: _
        }),
        xe = () => {
            le(`queued`), k(!1), z(!1), a.invalidateQueries({
                queryKey: [`my-strategy-requests`]
            }), r.success(i.queued)
        },
        K = c({
            mutationFn: () => de({
                data: be()
            }),
            onSuccess: e => {
                e.unsupported ? xe() : se(e.result)
            },
            onError: e => r.error(e.message === `strategy_request_limit` ? i.limit : i.actionError)
        }),
        q = c({
            mutationFn: () => fe({
                data: be()
            }),
            onSuccess: e => {
                e.queued ? xe() : (le(`activated`), k(!1), a.invalidateQueries({
                    queryKey: [`my-strategy-requests`]
                }), a.invalidateQueries({
                    queryKey: [`vigia-panel`]
                }), r.success(i.activated))
            },
            onError: e => r.error(e.message === `strategy_request_limit` ? i.limit : i.actionError)
        }),
        Ce = e => {
            let t = e.trim();
            if (!t && !h.length || ye.isPending || G) return;
            U.listening && U.toggle();
            let n = [...y, {
                role: `user`,
                content: t || i.imageOnly
            }];
            x(n), m(``), N([]), I(null), ye.mutate(n)
        },
        Y = () => Ce(p),
        we = () => {
            x(e => e.at(-1)?.content === i.adjustPrompt ? e : [...e, {
                role: `assistant`,
                content: i.adjustPrompt
            }]), u.current?.focus(), u.current?.scrollIntoView({
                behavior: `smooth`,
                block: `nearest`
            })
        },
        Te = async e => {
            if (!e) return;
            let t = Math.max(0, 4 - h.length),
                n = Array.from(e).slice(0, t),
                a = [];
            for (let e of n) {
                if (!/^image\/(png|jpeg|webp)$/.test(e.type) || e.size > 5242880) {
                    r.error(i.imageError);
                    continue
                }
                try {
                    a.push(await Fe(e))
                } catch {
                    r.error(i.imageError)
                }
            }
            g(e => [...e, ...a]), d.current && (d.current.value = ``)
        }, X = ye.isPending || K.isPending || q.isPending, Ee = D && Pe(C), De = pe.data?.supported === !0 && oe, Oe = new Set(C?.assumed ?? []), Z = e => Oe.has(e) ? i.assumedTag : null;
    return (0, Q.jsxs)(`div`, {
        className: `space-y-5`,
        children: [(0, Q.jsxs)(`div`, {
            className: `grid items-start gap-5 xl:grid-cols-[minmax(0,1.05fr)_minmax(360px,.95fr)]`,
            children: [(0, Q.jsxs)(`section`, {
                className: `dash-enter flex min-h-[560px] flex-col rounded-2xl border border-[var(--card-glow-border)] bg-[var(--card-bg)] p-4 shadow-card sm:p-5`,
                children: [(0, Q.jsxs)(`div`, {
                    className: `mb-4 flex items-center gap-3 border-b border-border/60 pb-4`,
                    children: [(0, Q.jsx)(`span`, {
                        className: `glow-icon grid h-10 w-10 place-items-center rounded-xl text-[var(--c-violet)]`,
                        children: (0, Q.jsx)(M, {
                            className: `h-5 w-5`
                        })
                    }), (0, Q.jsxs)(`div`, {
                        children: [(0, Q.jsx)(`h3`, {
                            className: `font-semibold`,
                            children: i.title
                        }), (0, Q.jsx)(`p`, {
                            className: `text-xs text-muted-foreground`,
                            children: i.subtitle
                        })]
                    })]
                }), (0, Q.jsxs)(`div`, {
                    className: `flex-1 space-y-3 overflow-y-auto pr-1`,
                    "aria-live": `polite`,
                    children: [y.map((e, t) => (0, Q.jsx)(`div`, {
                        className: `max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${e.role===`user`?`ml-auto border border-primary/30 bg-primary/15`:`border border-border/70 bg-background/40`}`,
                        children: (0, Q.jsx)(`p`, {
                            className: `whitespace-pre-wrap`,
                            children: e.content
                        })
                    }, t)), ye.isPending && (0, Q.jsxs)(`div`, {
                        className: `flex items-center gap-2 text-sm text-muted-foreground`,
                        children: [(0, Q.jsx)(S, {
                            className: `h-4 w-4 animate-spin text-[var(--c-violet)]`
                        }), i.thinking]
                    }), !ye.isPending && j.length > 0 && (0, Q.jsx)(`div`, {
                        role: `group`,
                        "aria-label": i.optionsLabel,
                        className: `flex flex-wrap gap-2`,
                        children: j.map(e => (0, Q.jsx)(`button`, {
                            type: `button`,
                            disabled: X || G,
                            onClick: () => Ce(e),
                            className: `min-h-10 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-primary/20 disabled:opacity-50`,
                            children: e
                        }, e))
                    })]
                }), ie && (0, Q.jsxs)(`div`, {
                    role: `alert`,
                    className: `mt-3 rounded-xl border border-loss/40 bg-loss/10 p-3 text-sm`,
                    children: [(0, Q.jsx)(`p`, {
                        className: `font-medium`,
                        children: i.errors[ie]
                    }), (0, Q.jsx)(`p`, {
                        className: `mt-1 text-xs text-muted-foreground`,
                        children: i.textKept
                    })]
                }), h.length > 0 && (0, Q.jsx)(`div`, {
                    className: `mt-3 flex flex-wrap gap-2`,
                    children: h.map((e, t) => (0, Q.jsxs)(`div`, {
                        className: `relative h-16 w-16 overflow-hidden rounded-lg border border-primary/30`,
                        children: [(0, Q.jsx)(`img`, {
                            src: e.data,
                            alt: e.name,
                            className: `h-full w-full object-cover`
                        }), (0, Q.jsx)(`button`, {
                            type: `button`,
                            "aria-label": i.removeImage,
                            onClick: () => g(h.filter((e, n) => n !== t)),
                            className: `absolute right-0.5 top-0.5 grid h-5 w-5 place-items-center rounded-full bg-background/90`,
                            children: (0, Q.jsx)(re, {
                                className: `h-3 w-3`
                            })
                        })]
                    }, `${e.name}-${t}`))
                }), (0, Q.jsxs)(`div`, {
                    className: `mt-4 flex items-center gap-2`,
                    children: [(0, Q.jsx)(`input`, {
                        ref: d,
                        type: `file`,
                        accept: `image/png,image/jpeg,image/webp`,
                        multiple: !0,
                        className: `hidden`,
                        onChange: e => void Te(e.target.files)
                    }), (0, Q.jsx)(F, {
                        type: `button`,
                        variant: `outline`,
                        size: `icon`,
                        "aria-label": i.attach,
                        disabled: G || X || h.length >= 4,
                        onClick: () => d.current?.click(),
                        children: (0, Q.jsx)(b, {
                            className: `h-4 w-4`
                        })
                    }), (0, Q.jsx)(ae, {
                        ref: u,
                        value: p,
                        disabled: G || X,
                        onChange: e => m(e.target.value),
                        onKeyDown: e => {
                            e.key === `Enter` && Y()
                        },
                        placeholder: ve ? `Crear tu estrategia con IA es de Premium` : G ? i.limit : i.placeholder,
                        "aria-label": i.placeholder
                    }), (0, Q.jsx)(F, {
                        type: `button`,
                        variant: `outline`,
                        size: `icon`,
                        "aria-label": U.listening ? i.stopVoice : i.voice,
                        disabled: G || X,
                        onClick: U.toggle,
                        children: U.listening ? (0, Q.jsx)(T, {
                            className: `h-4 w-4 text-loss`
                        }) : (0, Q.jsx)(E, {
                            className: `h-4 w-4`
                        })
                    }), (0, Q.jsx)(F, {
                        type: `button`,
                        size: `icon`,
                        "aria-label": i.send,
                        disabled: G || X || !p.trim() && !h.length,
                        onClick: Y,
                        children: (0, Q.jsx)(te, {
                            className: `h-4 w-4`
                        })
                    })]
                }), (0, Q.jsx)(`p`, {
                    className: `mt-3 text-center text-xs text-muted-foreground`,
                    children: i.disclaimer
                })]
            }), (0, Q.jsxs)(`aside`, {
                ref: L,
                className: `dash-enter rounded-2xl border border-[var(--card-glow-border)] bg-[var(--card-bg)] p-5 shadow-card`,
                children: [(0, Q.jsxs)(`div`, {
                    className: `mb-5 flex items-center justify-between gap-3`,
                    children: [(0, Q.jsx)(`h3`, {
                        className: `font-semibold`,
                        children: i.sheet
                    }), (0, Q.jsx)(`span`, {
                        className: `dash-chip`,
                        children: B ? i.measured : i.unmeasured
                    })]
                }), C ? (0, Q.jsxs)(`dl`, {
                    className: `space-y-4 text-sm`,
                    children: [(0, Q.jsx)($, {
                        label: i.name,
                        value: C.name
                    }), (0, Q.jsxs)(`div`, {
                        className: `grid grid-cols-2 gap-3`,
                        children: [(0, Q.jsx)($, {
                            label: i.instruments,
                            value: C.symbol,
                            tag: Z(`symbol`)
                        }), (0, Q.jsx)($, {
                            label: i.timeframe,
                            value: C.timeframe,
                            tag: Z(`timeframe`)
                        })]
                    }), (0, Q.jsx)($, {
                        label: i.side,
                        value: C.side === `COMPRA` ? i.buy : C.side === `VENTA` ? i.sell : i.both,
                        tag: Z(`side`)
                    }), (0, Q.jsxs)(`div`, {
                        children: [(0, Q.jsxs)(`dt`, {
                            className: `dash-label mb-1 flex items-center gap-2`,
                            children: [i.entry, Z(`entry`) && (0, Q.jsx)(Le, {
                                label: i.assumedTag
                            })]
                        }), (0, Q.jsx)(`dd`, {
                            children: (0, Q.jsx)(`ol`, {
                                className: `list-decimal space-y-1 pl-5 leading-relaxed text-foreground`,
                                children: C.entry_rules.map(e => (0, Q.jsx)(`li`, {
                                    children: e
                                }, e))
                            })
                        })]
                    }), (0, Q.jsxs)(`div`, {
                        className: `grid gap-3 sm:grid-cols-2`,
                        children: [(0, Q.jsx)($, {
                            label: i.stop,
                            value: C.stop,
                            tag: Z(`stop`)
                        }), (0, Q.jsx)($, {
                            label: i.target,
                            value: C.exit,
                            tag: Z(`exit`)
                        })]
                    }), (0, Q.jsx)($, {
                        label: i.filters,
                        value: C.filters || `—`,
                        tag: Z(`filters`)
                    }), (0, Q.jsxs)(`div`, {
                        className: `grid gap-3 sm:grid-cols-2`,
                        children: [(0, Q.jsx)($, {
                            label: i.risk,
                            value: C.risk || i.unspecified,
                            tag: Z(`risk`)
                        }), (0, Q.jsx)($, {
                            label: i.schedule,
                            value: C.schedule || i.unspecified,
                            tag: Z(`schedule`)
                        })]
                    }), Oe.size > 0 && (0, Q.jsx)(`p`, {
                        className: `text-xs text-muted-foreground`,
                        children: i.assumedHint
                    }), C.limitations && (0, Q.jsx)(`p`, {
                        className: `rounded-xl border border-gold/30 bg-gold/5 p-3 text-xs leading-relaxed text-muted-foreground`,
                        children: C.limitations
                    })]
                }) : (0, Q.jsx)(`div`, {
                    className: `grid min-h-72 place-items-center text-center text-sm text-muted-foreground`,
                    children: (0, Q.jsxs)(`div`, {
                        children: [(0, Q.jsx)(M, {
                            className: `mx-auto mb-3 h-8 w-8 text-[var(--c-violet)]`
                        }), (0, Q.jsx)(`p`, {
                            children: i.emptySheet
                        })]
                    })
                }), B !== null && (0, Q.jsx)(`pre`, {
                    className: `mt-4 max-h-48 overflow-auto whitespace-pre-wrap rounded-xl border border-cyan-400/20 bg-background/50 p-3 text-xs text-muted-foreground`,
                    children: JSON.stringify(B, null, 2)
                }), V === `queued` && (0, Q.jsx)(`p`, {
                    className: `mt-4 rounded-xl border border-primary/30 bg-primary/10 p-3 text-sm`,
                    children: i.queued
                }), V === `activated` && (0, Q.jsx)(`p`, {
                    className: `mt-4 rounded-xl border border-profit/30 bg-profit/10 p-3 text-sm text-profit`,
                    children: i.activated
                }), (0, Q.jsxs)(`div`, {
                    className: `mt-5 flex flex-col gap-2 sm:flex-row`,
                    children: [(0, Q.jsxs)(F, {
                        className: `flex-1`,
                        disabled: !Ee || X || !!V || G,
                        onClick: () => q.mutate(),
                        children: [q.isPending ? (0, Q.jsx)(S, {
                            className: `h-4 w-4 animate-spin`
                        }) : (0, Q.jsx)(A, {
                            className: `h-4 w-4`
                        }), i.save]
                    }), (0, Q.jsxs)(F, {
                        variant: `outline`,
                        className: `flex-1`,
                        disabled: !C || X || !!V || G,
                        onClick: we,
                        children: [(0, Q.jsx)(O, {
                            className: `h-4 w-4`
                        }), i.adjust]
                    })]
                }), De && (0, Q.jsxs)(F, {
                    variant: `ghost`,
                    className: `mt-2 w-full`,
                    disabled: !Ee || X || !!V || G,
                    onClick: () => K.mutate(),
                    children: [(0, Q.jsx)(Se, {
                        className: `h-4 w-4`
                    }), i.test]
                })]
            })]
        }), me.length > 0 && (0, Q.jsxs)(`section`, {
            className: `rounded-2xl border border-border/70 bg-card/50 p-4`,
            children: [(0, Q.jsx)(`h3`, {
                className: `mb-3 text-sm font-semibold`,
                children: i.requests
            }), (0, Q.jsx)(`div`, {
                className: `grid gap-2 md:grid-cols-3`,
                children: me.map(e => (0, Q.jsxs)(`article`, {
                    className: `rounded-xl border border-border/70 bg-background/35 p-3`,
                    children: [(0, Q.jsxs)(`div`, {
                        className: `flex items-center justify-between gap-2`,
                        children: [(0, Q.jsx)(`strong`, {
                            className: `truncate text-sm`,
                            children: e.name
                        }), (0, Q.jsx)(`span`, {
                            className: `dash-chip`,
                            children: i.status[e.status]
                        })]
                    }), e.adminNote && (0, Q.jsx)(`p`, {
                        className: `mt-2 text-xs text-muted-foreground`,
                        children: e.adminNote
                    })]
                }, e.id))
            })]
        })]
    })
}

function Le({
    label: e
}) {
    return (0, Q.jsx)(`span`, {
        className: `rounded-full border border-gold/40 bg-gold/10 px-2 py-0.5 text-[10px] font-medium normal-case tracking-normal text-gold`,
        children: e
    })
}

function $({
    label: e,
    value: t,
    tag: n
}) {
    return (0, Q.jsxs)(`div`, {
        children: [(0, Q.jsxs)(`dt`, {
            className: `dash-label mb-1 flex items-center gap-2`,
            children: [e, n && (0, Q.jsx)(Le, {
                label: n
            })]
        }), (0, Q.jsx)(`dd`, {
            className: `leading-relaxed text-foreground`,
            children: t || `—`
        })]
    })
}

function Re() {
    let {
        _tx: e,
        _intl: t,
        number: n,
        locale: r
    } = f(), a = l(), c = o(oe), u = o(V), p = s({
        queryKey: [`vigia-panel`],
        queryFn: () => c(),
        retry: 1,
        refetchInterval: 3e4
    }), [m, h] = (0, J.useState)(null);
    (0, J.useEffect)(() => {
        i.auth.getUser().then(({
            data: e
        }) => h(e.user?.id ?? null))
    }, []);
    let _ = s({
            queryKey: [`vigia-tg`],
            queryFn: () => u(),
            refetchInterval: 5e3,
            enabled: !!p.data && !p.data.telegram
        }),
        v = !!p.data?.telegram || !!_.data?.telegram,
        y = o(se),
        b = s({
            queryKey: [`vigia-instrumentos`],
            queryFn: () => y(),
            retry: 1,
            refetchInterval: 3e4
        }),
        S = s({
            queryKey: [`vigia-traded`],
            queryFn: async () => {
                let {
                    data: e
                } = await i.from(`trades`).select(`symbol`).order(`close_time`, {
                    ascending: !1,
                    nullsFirst: !0
                }).limit(5e3);
                return Array.from(new Set((e ?? []).map(e => e.symbol)))
            }
        }),
        C = (0, J.useMemo)(() => L(b.data ?? []), [b.data]),
        w = (0, J.useMemo)(() => C.map(e => e.simbolo), [C]),
        T = {
            data: S.data ? Me(C, S.data) : void 0
        },
        E = m ? `tc-vigia-instr-${m}` : null,
        [D, O] = (0, J.useState)(null);
    (0, J.useEffect)(() => {
        if (!E || D !== null || !b.data || !T.data) return;
        let e = localStorage.getItem(E);
        if (e) try {
            let t = JSON.parse(e);
            O(Array.isArray(t) ? t.filter(e => typeof e == `string` && w.includes(e)) : [])
        } catch {
            O([])
        } else O(T.data)
    }, [E, b.data, T.data, w, D]);
    let ee = D ?? [],
        k = e => {
            O(e), E && localStorage.setItem(E, JSON.stringify(e))
        },
        [A, j] = (0, J.useState)(0),
        [M, N] = (0, J.useState)(null),
        P = m ? `tc-vigia-draft-${m}` : null,
        ne = (0, J.useRef)(!1);
    (0, J.useEffect)(() => {
        if (!(!P || ne.current || !p.data)) {
            ne.current = !0;
            try {
                let e = JSON.parse(localStorage.getItem(P) ?? `null`);
                if (!e || typeof e.step != `number`) return;
                let t = G(p.data.familias).find(t => t.familia === e.familia) ?? null;
                e.step === 3 && t ? (N(t), j(3)) : (e.step === 1 || e.step === 2) && j(e.step)
            } catch {}
        }
    }, [P, p.data]), (0, J.useEffect)(() => {
        P && ne.current && localStorage.setItem(P, JSON.stringify({
            step: A,
            familia: M?.familia ?? null
        }))
    }, [P, A, M]), (0, J.useEffect)(() => {
        v && A === 0 && j(e => e === 0 ? 1 : e)
    }, [v, A]);
    let re = (0, J.useRef)(null),
        ae = (0, J.useRef)(!1);
    if ((0, J.useEffect)(() => {
            if (!ae.current) {
                ae.current = !0;
                return
            }
            let e = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
            re.current?.scrollIntoView({
                behavior: e ? `instant` : `smooth`,
                block: `start`
            })
        }, [A, M]), p.isLoading) return (0, Q.jsx)(Be, {
        children: (0, Q.jsx)(`div`, {
            className: `grid gap-4 sm:grid-cols-4`,
            children: e([0, 1, 2, 3].map(e => (0, Q.jsx)(`div`, {
                className: `h-24 animate-pulse rounded-2xl bg-card`
            }, e)))
        })
    });
    if (U(p.error)) return (0, Q.jsx)(Be, {
        children: (0, Q.jsx)(ze, {})
    });
    if (p.error || !p.data) return (0, Q.jsx)(Be, {
        children: (0, Q.jsxs)(`div`, {
            className: `rounded-2xl border border-loss/40 bg-loss/10 p-6 text-sm`,
            children: [e(d.s6223793fd5fa), ` `, e(p.error?.message), ` `, (0, Q.jsx)(F, {
                size: `sm`,
                variant: `outline`,
                className: `ml-3`,
                onClick: () => p.refetch(),
                children: e(d.sadec7b4f2351)
            })]
        })
    });
    let I = p.data,
        R = G(I.familias),
        z = new Set(ye(I.familias)),
        B = C.filter(e => z.has(e.simbolo)),
        ce = ee.filter(e => z.has(e)),
        le = new Date().toDateString(),
        ue = Date.now() - 6048e5,
        H = e => e.t,
        W = I.avisos.filter(e => {
            let t = H(e);
            return t && new Date(t).toDateString() === le
        }).length,
        he = I.avisos.filter(e => {
            let t = H(e);
            return t && t >= ue
        }).length,
        ge = v ? ce.length ? M ? 3 : 2 : 1 : 0;
    return (0, Q.jsxs)(Be, {
        children: [(0, Q.jsxs)(`div`, {
            className: `mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4`,
            children: [(0, Q.jsx)(Ve, {
                icon: x,
                label: e(d.sf5db66b77197),
                value: I.estrategias.length
            }), (0, Q.jsx)(Ve, {
                icon: ie,
                label: e(d.sc3d03d523e52),
                value: I.estrategias.filter(e => e.activa).length,
                tone: `text-profit`
            }), (0, Q.jsx)(Ve, {
                icon: g,
                label: e(d.sdc48870b4387),
                value: W,
                tone: `text-gold`
            }), (0, Q.jsx)(Ve, {
                icon: te,
                label: e(d.s7d11f01b96e7),
                value: he,
                tone: `text-primary`
            })]
        }), (0, Q.jsxs)(me, {
            defaultValue: `elegir`,
            children: [(0, Q.jsxs)(pe, {
                className: `mb-5`,
                children: [(0, Q.jsx)(de, {
                    value: `elegir`,
                    children: e(d.s3b58be65d8ce)
                }), (0, Q.jsxs)(de, {
                    value: `mias`,
                    children: [e(d.s7d39fc4b8a44), e(I.estrategias.length), `)`]
                }), (0, Q.jsx)(de, {
                    value: `avisos`,
                    children: e(d.s1af940fa1efb)
                }), (0, Q.jsx)(de, {
                    value: `ia`,
                    children: e(d.s039b1166dd77)
                })]
            }), (0, Q.jsx)(fe, {
                value: `elegir`,
                children: (0, Q.jsxs)(`div`, {
                    ref: re,
                    className: `scroll-mt-24 space-y-5`,
                    children: [(0, Q.jsx)(Ue, {
                        step: A,
                        reached: ge,
                        onPick: j
                    }), e(A === 0 && (0, Q.jsx)(Ge, {
                        enlace: I.enlace,
                        ok: v,
                        onNext: () => j(1)
                    })), e(A === 1 && (0, Q.jsx)(Je, {
                        all: C,
                        loading: b.isLoading,
                        error: b.error ? () => b.refetch() : null,
                        expired: U(b.error),
                        sel: ee,
                        traded: T.data ?? [],
                        onChange: k,
                        onNext: () => j(2)
                    })), e(A === 2 && (0, Q.jsx)(Ye, {
                        familias: R,
                        sel: ce,
                        instruments: B,
                        onBack: () => j(1),
                        onPick: e => {
                            N(e), j(3)
                        }
                    })), e(A === 3 && M && (0, Q.jsx)(Ze, {
                        familia: M,
                        sel: ce,
                        riesgo: I.riesgo_usd,
                        draftKey: P ? `${P}-${M.familia}` : null,
                        onDone: () => {
                            a.invalidateQueries({
                                queryKey: [`vigia-panel`]
                            }), N(null), j(2)
                        },
                        onNeedTelegram: () => {
                            a.invalidateQueries({
                                queryKey: [`vigia-panel`]
                            }), N(null), j(0)
                        }
                    }, M.familia))]
                })
            }), (0, Q.jsx)(fe, {
                value: `mias`,
                children: (0, Q.jsx)(Qe, {
                    list: I.estrategias
                })
            }), (0, Q.jsx)(fe, {
                value: `avisos`,
                children: e(I.avisos.length === 0 ? (0, Q.jsx)(He, {
                    icon: g,
                    text: e(d.s30783321631d)
                }) : (0, Q.jsx)(`div`, {
                    className: `space-y-2`,
                    children: e(I.avisos.map((n, r) => {
                        let i = H(n),
                            a = n.texto;
                        return (0, Q.jsxs)(`div`, {
                            className: `rounded-xl border border-border bg-card p-4`,
                            children: [(0, Q.jsx)(`div`, {
                                className: `mb-1 font-mono text-xs text-muted-foreground`,
                                children: e(i ? new Date(i).toLocaleString(t) : ``)
                            }), (0, Q.jsx)(`p`, {
                                className: `whitespace-pre-line text-sm`,
                                children: e(a)
                            })]
                        }, r)
                    }))
                }))
            }), (0, Q.jsx)(fe, {
                value: `ia`,
                children: (0, Q.jsx)(Ie, {})
            })]
        })]
    })
}

function ze() {
    let {
        _tx: e,
        _intl: t,
        number: n,
        locale: r
    } = f();
    return (0, Q.jsxs)(We, {
        className: `flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between`,
        children: [(0, Q.jsxs)(`div`, {
            className: `flex items-start gap-3`,
            children: [(0, Q.jsx)(`div`, {
                className: `grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-ink text-primary`,
                children: (0, Q.jsx)(C, {
                    className: `h-5 w-5`
                })
            }), (0, Q.jsxs)(`div`, {
                children: [(0, Q.jsx)(`h3`, {
                    className: `text-lg font-semibold`,
                    children: e(d.s381b7fa6f2a2)
                }), (0, Q.jsx)(`p`, {
                    className: `text-sm text-muted-foreground`,
                    children: e(d.sdd9d3f5d6d95)
                })]
            })]
        }), (0, Q.jsx)(F, {
            asChild: !0,
            className: `whitespace-nowrap`,
            children: (0, Q.jsxs)(a, {
                to: `/auth`,
                children: [(0, Q.jsx)(w, {
                    className: `h-4 w-4`
                }), e(d.s1b6d1defbdb6)]
            })
        })]
    })
}

function Be({
    children: e
}) {
    let {
        _tx: t,
        _intl: n,
        number: r,
        locale: i
    } = f();
    return (0, Q.jsxs)(`div`, {
        children: [(0, Q.jsx)(W, {
            title: t(d.s73181e29cdc1),
            subtitle: t(d.s83cd5d6011ff)
        }), t(e)]
    })
}

function Ve({
    icon: e,
    label: t,
    value: n,
    tone: r = `text-foreground`
}) {
    let {
        _tx: i,
        _intl: a,
        number: o,
        locale: s
    } = f();
    return (0, Q.jsxs)(`div`, {
        className: `rounded-2xl border border-border bg-card p-4`,
        children: [(0, Q.jsx)(e, {
            className: `mb-2 h-5 w-5 ${r}`
        }), (0, Q.jsx)(`div`, {
            className: `font-mono text-2xl font-semibold`,
            children: i(n)
        }), (0, Q.jsx)(`div`, {
            className: `text-xs text-muted-foreground`,
            children: i(t)
        })]
    })
}

function He({
    icon: e,
    text: t
}) {
    let {
        _tx: n,
        _intl: r,
        number: i,
        locale: a
    } = f();
    return (0, Q.jsxs)(`div`, {
        className: `rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground`,
        children: [(0, Q.jsx)(e, {
            className: `mx-auto mb-3 h-8 w-8 opacity-60`
        }), n(t)]
    })
}

function Ue({
    step: e,
    reached: t,
    onPick: n
}) {
    let {
        _tx: r,
        _intl: i,
        number: a,
        locale: o,
        t: s
    } = f(), c = [`Telegram`, s.strategyCreator.steps.instruments, s.strategyCreator.steps.strategy, s.strategyCreator.steps.activate];
    return (0, Q.jsx)(`ol`, {
        className: `flex flex-wrap items-center gap-2`,
        children: r(c.map((i, a) => {
            let o = a < t,
                s = a === e;
            return (0, Q.jsxs)(`li`, {
                className: `flex items-center gap-2`,
                children: [(0, Q.jsxs)(`button`, {
                    disabled: !(a <= t),
                    onClick: () => n(a),
                    className: `flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition ${s?`border-primary bg-primary/15 text-foreground`:o?`border-profit/40 bg-profit/10 text-profit`:`border-border text-muted-foreground`} disabled:opacity-50`,
                    children: [(0, Q.jsx)(`span`, {
                        className: `grid h-5 w-5 place-items-center rounded-full font-mono text-[11px] ${o?`bg-profit text-background`:s?`bg-primary text-primary-foreground`:`bg-muted`}`,
                        children: r(o ? (0, Q.jsx)(_, {
                            className: `h-3 w-3`
                        }) : a + 1)
                    }), r(i)]
                }), r(a < c.length - 1 && (0, Q.jsx)(y, {
                    className: `h-4 w-4 text-muted-foreground`
                }))]
            }, i)
        }))
    })
}

function We({
    children: e,
    className: t = ``
}) {
    let {
        _tx: n,
        _intl: r,
        number: i,
        locale: a
    } = f();
    return (0, Q.jsx)(`div`, {
        className: `rounded-2xl border border-border bg-card p-5 sm:p-6 ${t}`,
        children: n(e)
    })
}

function Ge({
    enlace: e,
    ok: t,
    onNext: n
}) {
    let {
        _tx: r,
        _intl: i,
        number: a,
        locale: o
    } = f();
    return (0, Q.jsxs)(We, {
        className: `grid items-center gap-6 sm:grid-cols-[auto_1fr_auto]`,
        children: [(0, Q.jsx)(`div`, {
            className: `grid h-16 w-16 place-items-center rounded-2xl ${t?`bg-profit/15 text-profit`:`bg-primary/15 text-primary`}`,
            children: r(t ? (0, Q.jsx)(_, {
                className: `h-8 w-8`
            }) : (0, Q.jsx)(te, {
                className: `h-8 w-8`
            }))
        }), (0, Q.jsxs)(`div`, {
            children: [(0, Q.jsx)(`h3`, {
                className: `text-lg font-semibold`,
                children: r(t ? d.s20537a966dd9 : d.s655a8a9a504e)
            }), (0, Q.jsx)(`p`, {
                className: `mt-1 text-sm text-muted-foreground`,
                children: r(t ? d.s96273c8e5f9b : d.s93fe43e7a5d5)
            }), r(!t && (0, Q.jsxs)(`p`, {
                className: `mt-2 flex items-center gap-2 text-xs text-muted-foreground`,
                children: [(0, Q.jsx)(`span`, {
                    className: `h-2 w-2 animate-pulse rounded-full bg-gold`
                }), ` `, ` `, r(d.s8204c121d9c9)]
            }))]
        }), r(t ? (0, Q.jsxs)(F, {
            onClick: n,
            children: [r(d.sb8cb6f8bec0b), ` `, (0, Q.jsx)(y, {
                className: `h-4 w-4`
            })]
        }) : e ? (0, Q.jsx)(F, {
            asChild: !0,
            size: `lg`,
            children: (0, Q.jsxs)(`a`, {
                href: e,
                target: `_blank`,
                rel: `noreferrer`,
                children: [(0, Q.jsx)(te, {
                    className: `h-4 w-4`
                }), ` `, ` `, r(d.se64c4755fdae)]
            })
        }) : (0, Q.jsx)(`span`, {
            className: `text-sm text-loss`,
            children: r(d.s994085e205a5)
        }))]
    })
}
var Ke = {
    Deriv: {
        logo: be.url,
        border: `border-broker-deriv/40`,
        bar: `bg-broker-deriv`,
        chip: `bg-broker-deriv/15 text-broker-deriv`
    },
    Weltrade: {
        logo: xe.url,
        border: `border-broker-weltrade/40`,
        bar: `bg-broker-weltrade`,
        chip: `bg-broker-weltrade/15 text-broker-weltrade`
    }
};

function qe(e) {
    let t = [];
    for (let n of e) {
        let e = n[0].split(` · `)[0] ?? n[0],
            r = t.find(t => t.broker === e);
        r || (r = {
            broker: e,
            items: []
        }, t.push(r)), r.items.push(n)
    }
    return t
}

function Je({
    all: e,
    loading: t,
    error: n,
    expired: r,
    sel: i,
    traded: o,
    onChange: s,
    onNext: c
}) {
    let {
        _tx: l,
        _intl: u,
        number: m,
        locale: h
    } = f(), [g, b] = (0, J.useState)(``), [S, C] = (0, J.useState)({}), T = (0, J.useMemo)(() => Ae(e, g), [e, g]), E = e => s(i.includes(e) ? i.filter(t => t !== e) : [...i, e]), D = qe(T), [O, ee] = (0, J.useState)(null), k = D.some(e => e.broker === O) ? O : D[0]?.broker;
    return (0, Q.jsxs)(We, {
        children: [(0, Q.jsxs)(`div`, {
            className: `mb-4 flex flex-wrap items-end justify-between gap-3`,
            children: [(0, Q.jsxs)(`div`, {
                children: [(0, Q.jsx)(`h3`, {
                    className: `text-lg font-semibold`,
                    children: l(d.sec65d5dfb68f)
                }), (0, Q.jsx)(`p`, {
                    className: `text-sm text-muted-foreground`,
                    children: l(o.length ? p(h).instruments.hint : (0, Q.jsxs)(Q.Fragment, {
                        children: [l(d.s6bc8422ad6bc), ` `, (0, Q.jsx)(a, {
                            to: `/dashboard/cuenta`,
                            className: `text-primary underline`,
                            children: l(d.s44bb9374c5f9)
                        }), ` `, ` `, l(d.s24aa6590b1e7)]
                    }))
                })]
            }), (0, Q.jsxs)(`div`, {
                className: `relative w-full sm:w-64`,
                children: [(0, Q.jsx)(j, {
                    className: `absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground`
                }), (0, Q.jsx)(ae, {
                    value: g,
                    onChange: e => b(e.target.value),
                    placeholder: l(d.s26c123bdaaa9),
                    className: `pl-9`
                })]
            })]
        }), l(t ? (0, Q.jsx)(`div`, {
            className: `h-40 animate-pulse rounded-xl bg-muted/40`
        }) : r ? (0, Q.jsxs)(`div`, {
            className: `text-sm text-muted-foreground`,
            children: [l(d.sc2ff30c8ee45), ` `, (0, Q.jsx)(F, {
                asChild: !0,
                size: `sm`,
                variant: `outline`,
                className: `ml-2`,
                children: (0, Q.jsxs)(a, {
                    to: `/auth`,
                    children: [(0, Q.jsx)(w, {
                        className: `h-4 w-4`
                    }), l(d.s1b6d1defbdb6)]
                })
            })]
        }) : n ? (0, Q.jsxs)(`div`, {
            className: `text-sm text-loss`,
            children: [l(d.s40d9107bfad6), ` `, (0, Q.jsx)(F, {
                size: `sm`,
                variant: `outline`,
                className: `ml-2`,
                onClick: n,
                children: l(d.sadec7b4f2351)
            })]
        }) : (0, Q.jsxs)(`div`, {
            className: `space-y-4`,
            children: [l(!g.trim() && (0, Q.jsx)(`div`, {
                role: `tablist`,
                "aria-label": l(d.sa882cca9d54f),
                className: `flex gap-2 overflow-x-auto pb-1`,
                children: l(D.map(({
                    broker: e,
                    items: t
                }) => {
                    let n = Ke[e],
                        r = e === k,
                        a = t.reduce((e, [, t]) => e + t.filter(e => i.includes(e.simbolo)).length, 0);
                    return (0, Q.jsxs)(`button`, {
                        role: `tab`,
                        "aria-selected": r,
                        onClick: () => ee(e),
                        className: `flex min-h-11 shrink-0 items-center gap-2 rounded-xl border px-3 text-sm font-medium transition ${r?(n?.border??`border-primary`)+` bg-muted/40 text-foreground`:`border-border text-muted-foreground hover:text-foreground`}`,
                        children: [l(n ? (0, Q.jsx)(`img`, {
                            src: n.logo,
                            alt: l(d.sda39a3ee5e6b),
                            className: `h-6 w-6 rounded-md`
                        }) : (0, Q.jsx)(x, {
                            className: `h-4 w-4`
                        })), l(e), l(a > 0 && (0, Q.jsx)(`span`, {
                            className: `rounded-full px-1.5 text-xs ${n?.chip??`bg-primary/15 text-primary`}`,
                            children: l(a)
                        }))]
                    }, e)
                }))
            })), l(D.filter(e => g.trim() || e.broker === k).map(({
                broker: e,
                items: t
            }) => {
                let n = Ke[e],
                    r = t.reduce((e, [, t]) => e + t.filter(e => i.includes(e.simbolo)).length, 0);
                return (0, Q.jsxs)(`section`, {
                    className: `rounded-2xl border bg-muted/20 p-4 ${n?.border??`border-border`}`,
                    children: [(0, Q.jsxs)(`header`, {
                        className: `mb-4 flex items-center gap-3`,
                        children: [l(n ? (0, Q.jsx)(`img`, {
                            src: n.logo,
                            alt: l(e),
                            className: `h-9 w-9 shrink-0 rounded-lg`
                        }) : (0, Q.jsx)(`span`, {
                            className: `grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground`,
                            children: (0, Q.jsx)(j, {
                                className: `h-4 w-4`
                            })
                        })), (0, Q.jsxs)(`div`, {
                            className: `min-w-0 flex-1`,
                            children: [(0, Q.jsx)(`h4`, {
                                className: `truncate font-semibold`,
                                children: l(e)
                            }), (0, Q.jsxs)(`p`, {
                                className: `text-xs text-muted-foreground`,
                                children: [l(t.reduce((e, [, t]) => e + t.length, 0)), ` `, ` `, l(d.s346e9d909787)]
                            })]
                        }), l(r > 0 && (0, Q.jsxs)(`span`, {
                            className: `shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${n?.chip??`bg-primary/15 text-primary`}`,
                            children: [l(r), ` `, ` `, l(d.s4dc86447f350)]
                        }))]
                    }), (0, Q.jsx)(`div`, {
                        className: `grid gap-3 lg:grid-cols-2`,
                        children: l(t.map(([e, t]) => {
                            let r = S[e] ?? (!je(e) || !!g.trim() || t.some(e => i.includes(e.simbolo))),
                                a = t.filter(e => i.includes(e.simbolo)).length,
                                s = e.split(` · `).slice(1).join(` · `) || e;
                            return (0, Q.jsxs)(`div`, {
                                className: `rounded-xl border border-border bg-card p-3`,
                                children: [(0, Q.jsxs)(`button`, {
                                    type: `button`,
                                    onClick: () => C({
                                        ...S,
                                        [e]: !r
                                    }),
                                    "aria-expanded": r,
                                    className: `flex min-h-9 w-full items-center gap-2 text-left text-sm font-medium`,
                                    children: [(0, Q.jsx)(`span`, {
                                        className: `h-4 w-1 shrink-0 rounded-full ${n?.bar??`bg-muted-foreground`}`
                                    }), (0, Q.jsx)(`span`, {
                                        className: `min-w-0 flex-1 truncate`,
                                        children: l(s)
                                    }), l(a > 0 && (0, Q.jsxs)(`span`, {
                                        className: `shrink-0 text-xs text-primary`,
                                        children: [l(a), ` ✓`]
                                    })), (0, Q.jsx)(`span`, {
                                        className: `shrink-0 font-mono text-xs text-muted-foreground`,
                                        children: l(t.length)
                                    }), (0, Q.jsx)(v, {
                                        className: `h-4 w-4 shrink-0 text-muted-foreground transition ${r?`rotate-180`:``}`
                                    })]
                                }), l(r && (0, Q.jsx)(`div`, {
                                    className: `mt-3 flex flex-wrap gap-2`,
                                    children: l(t.map(e => {
                                        let t = i.includes(e.simbolo);
                                        return (0, Q.jsxs)(`button`, {
                                            onClick: () => E(e.simbolo),
                                            className: `flex min-h-9 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm transition ${t?`border-primary bg-primary/15 text-foreground`:`border-border text-muted-foreground hover:border-primary/50 hover:text-foreground`}`,
                                            children: [l(t && (0, Q.jsx)(_, {
                                                className: `h-3.5 w-3.5 text-primary`
                                            })), l(e.nombre), l(o.includes(e.simbolo) && (0, Q.jsx)(`span`, {
                                                className: `h-1.5 w-1.5 rounded-full bg-profit`,
                                                title: p(h).instruments.traded
                                            })), l(e.estrategias > 0 && (0, Q.jsx)(`span`, {
                                                className: `rounded-full bg-profit/15 px-1.5 font-mono text-[10px] text-profit`,
                                                title: l(d.s4c78ab298751),
                                                children: l(e.estrategias)
                                            }))]
                                        }, e.simbolo)
                                    }))
                                }))]
                            }, e)
                        }))
                    })]
                }, e)
            }))]
        })), (0, Q.jsxs)(`div`, {
            className: `sticky bottom-0 z-30 mt-5 flex items-center justify-between gap-3 rounded-lg border-t border-border bg-card/95 px-5 py-3 backdrop-blur`,
            children: [(0, Q.jsxs)(`span`, {
                className: `text-sm text-muted-foreground`,
                children: [l(i.length), ` `, ` `, l(d.s568aa442bfc2)]
            }), (0, Q.jsxs)(F, {
                disabled: !i.length,
                onClick: c,
                children: [l(d.sc212fee842af), ` `, (0, Q.jsx)(y, {
                    className: `h-4 w-4`
                })]
            })]
        })]
    })
}

function Ye({
    familias: e,
    sel: t,
    instruments: n,
    onBack: r,
    onPick: i
}) {
    let {
        _tx: a,
        _intl: o,
        number: s,
        locale: c,
        t: l
    } = f(), [u, p] = (0, J.useState)(null), m = e.map(e => ({
        f: e,
        n: e.indices.filter(e => t.includes(e.simbolo)).length
    })), g = Ne(n, t);
    return (0, Q.jsxs)(`div`, {
        className: `space-y-4`,
        children: [(0, Q.jsx)(`div`, {
            children: (0, Q.jsxs)(F, {
                type: `button`,
                variant: `outline`,
                size: `sm`,
                onClick: r,
                className: `gap-2`,
                children: [(0, Q.jsx)(h, {
                    className: `h-4 w-4`
                }), a(d.s3e13721f4563)]
            })
        }), a(g.length > 0 && (0, Q.jsxs)(`div`, {
            className: `rounded-xl border border-gold/40 bg-gold/10 p-3 text-sm`,
            children: [a(d.s9dd38294a0c6), ` `, a(g.join(`, `)), ` `, ` `, a(d.s4899104d449a)]
        })), (0, Q.jsx)(`div`, {
            className: `grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3`,
            children: a(m.map(({
                f: e,
                n
            }, r) => {
                let o = Te(e.indices).map(K),
                    s = Array.isArray(e.como_se_toma) ? e.como_se_toma : e.como_se_toma ? e.como_se_toma.split(/(?<=\.)\s+/) : [],
                    c = Oe(e, n),
                    f = u === e.familia,
                    m = `detalles-estrategia-${r}`,
                    h = e.slug === `elastico-con-corte` ? l.strategyCreator.catalog.elasticoSubtitle : e.slug === `oro-nocturna` ? l.strategyCreator.catalog.oroSubtitle : null,
                    g = e.slug === `caza-spike` ? l.strategyCreator.catalog.cazaNotice : e.slug === `oro-nocturna` ? l.strategyCreator.catalog.oroNotice : e.slug === `elastico-con-corte` ? l.strategyCreator.catalog.elasticoNotice : null;
                return (0, Q.jsxs)(`article`, {
                    "data-testid": `catalog-strategy-card`,
                    className: `dash-enter flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--card-glow-border)] bg-[var(--card-bg)] shadow-card transition hover:-translate-y-1 hover:border-primary/60`,
                    children: [(0, Q.jsx)(`div`, {
                        className: `relative aspect-video shrink-0 overflow-hidden bg-black`,
                        children: (0, Q.jsx)(ve, {
                            title: a(e.familia),
                            slug: e.slug,
                            videoUrl: e.video_url,
                            posterUrl: e.poster_url
                        })
                    }), (0, Q.jsxs)(`div`, {
                        className: `flex flex-1 flex-col p-5`,
                        children: [(0, Q.jsxs)(`div`, {
                            className: `flex flex-wrap items-center justify-between gap-2`,
                            children: [(0, Q.jsx)(`h4`, {
                                className: `text-lg font-semibold`,
                                children: a(e.familia)
                            }), a(Y(e) && (0, Q.jsx)(`span`, {
                                className: `rounded-full bg-muted px-2.5 py-1 font-mono text-xs text-muted-foreground`,
                                children: a(o.join(` · `))
                            }))]
                        }), (0, Q.jsx)(`p`, {
                            className: `mt-1 h-5 truncate text-sm text-primary`,
                            title: h ?? void 0,
                            children: h ?? `\xA0`
                        }), (0, Q.jsx)(`p`, {
                            className: `mt-2 line-clamp-4 min-h-[5.7rem] text-sm leading-relaxed text-muted-foreground`,
                            children: a(e.resumen ?? e.descripcion)
                        }), (0, Q.jsx)(`p`, {
                            className: `mt-3 flex min-h-[4.75rem] items-center rounded-xl border p-3 text-xs leading-relaxed ${g?`border-gold/30 bg-gold/5 text-gold`:`border-transparent`}`,
                            "aria-hidden": !g || void 0,
                            children: g ?? ``
                        }), (0, Q.jsxs)(`button`, {
                            type: `button`,
                            "aria-expanded": f,
                            "aria-controls": m,
                            onClick: () => p(f ? null : e.familia),
                            className: `mt-4 flex min-h-11 w-full items-center justify-between rounded-xl border border-border px-4 text-left text-sm font-medium transition hover:border-primary/50 hover:bg-primary/5`,
                            children: [a(f ? d.s59068e52f687 : d.scbbb0a761559), (0, Q.jsx)(v, {
                                className: `h-4 w-4 shrink-0 text-primary transition-transform ${f?`rotate-180`:``}`
                            })]
                        }), a(f && (0, Q.jsxs)(`div`, {
                            id: m,
                            className: `space-y-4 pt-4`,
                            children: [a(e.filtros && (0, Q.jsx)(`p`, {
                                className: `border-l-2 border-primary/50 pl-3 text-xs leading-relaxed text-muted-foreground`,
                                children: a(e.filtros)
                            })), a(s.length > 0 && (0, Q.jsxs)(`div`, {
                                children: [(0, Q.jsx)(`h5`, {
                                    className: `mb-2 text-sm font-semibold`,
                                    children: a(d.se645346740f8)
                                }), (0, Q.jsx)(`ul`, {
                                    className: `space-y-2 text-sm`,
                                    children: a(s.slice(0, 3).map((e, t) => (0, Q.jsxs)(`li`, {
                                        className: `flex gap-2`,
                                        children: [(0, Q.jsx)(_, {
                                            className: `mt-0.5 h-4 w-4 shrink-0 text-primary`
                                        }), (0, Q.jsx)(`span`, {
                                            children: a(e)
                                        })]
                                    }, t)))
                                })]
                            })), a((c || e.mercados) && (0, Q.jsxs)(`div`, {
                                className: `space-y-2 text-xs leading-relaxed text-muted-foreground`,
                                children: [a(c && (0, Q.jsx)(`p`, {
                                    children: a(c)
                                })), a(e.mercados && (0, Q.jsx)(`p`, {
                                    children: a(e.mercados)
                                }))]
                            })), a(e.medicion && (0, Q.jsxs)(`div`, {
                                className: `border-t border-border pt-4`,
                                children: [(0, Q.jsx)(`h5`, {
                                    className: `mb-2 text-sm font-semibold`,
                                    children: a(d.s859873e655bc)
                                }), (0, Q.jsx)(`p`, {
                                    className: `text-xs leading-relaxed text-muted-foreground`,
                                    children: a(e.medicion)
                                })]
                            }))]
                        })), (0, Q.jsx)(`div`, {
                            className: `mt-5`,
                            "aria-hidden": `true`
                        }), (0, Q.jsxs)(`div`, {
                            className: `mt-auto flex items-center justify-between gap-3 border-t border-border pt-4`,
                            children: [(0, Q.jsxs)(`span`, {
                                className: `text-xs text-muted-foreground`,
                                children: [a(d.s9db565e65f94), ` `, (0, Q.jsx)(`b`, {
                                    className: `text-profit`,
                                    children: a(n)
                                }), ` `, ` `, a(d.s1312ebb181be), ` `, a(t.length), ` `, ` `, a(d.s346e9d909787)]
                            }), (0, Q.jsx)(F, {
                                size: `sm`,
                                disabled: !n,
                                onClick: () => i(e),
                                children: a(d.s1c4c8859ae7e)
                            })]
                        })]
                    })]
                }, e.familia)
            }))
        })]
    })
}

function Xe(e) {
    if (!e || typeof window > `u`) return {};
    try {
        let t = JSON.parse(localStorage.getItem(e) ?? `null`);
        return t && typeof t == `object` ? t : {}
    } catch {
        return {}
    }
}

function Ze({
    familia: e,
    sel: t,
    riesgo: n,
    draftKey: i,
    onDone: s,
    onNeedTelegram: l
}) {
    let {
        _tx: m,
        _intl: h,
        number: g,
        locale: _,
        t: y
    } = f(), b = o(le), x = he().can(`vigia_alerts`) === !1, S = e.indices.filter(e => t.includes(e.simbolo)), C = p(_).risk, [w] = (0, J.useState)(() => Xe(i)), [T, E] = (0, J.useState)(() => Array.isArray(w.picked) ? S.map(e => e.simbolo).filter(e => w.picked.includes(e)) : S.map(e => e.simbolo)), D = S.filter(e => T.includes(e.simbolo)), O = Ce(D), ee = O, k = !Y(e), A = e.slug === `oro-canal` || e.familia === `Oro canal`, j = e.slug === `vela-de-cuerpo` || e.familia === d.s329743c5e1ab, te = e.slug === `caza-spike` || e.familia === `Caza spike`, M = Te(e.indices), [N, re] = (0, J.useState)(() => Array.isArray(w.timeframes) ? w.timeframes.filter(e => M.includes(e)) : X(e.indices)), [L, oe] = (0, J.useState)(w.useHours === !0), [R, z] = (0, J.useState)(typeof w.from == `number` ? w.from : 8), [B, se] = (0, J.useState)(typeof w.to == `number` ? w.to : 17), [V, ce] = (0, J.useState)(typeof w.manage == `boolean` ? w.manage : n != null);
    (0, J.useEffect)(() => {
        i && localStorage.setItem(i, JSON.stringify({
            picked: T,
            timeframes: N,
            useHours: L,
            from: R,
            to: B,
            manage: V
        }))
    }, [i, T, N, L, R, B, V]);
    let ue = () => {
            i && localStorage.removeItem(i)
        },
        H = Ee(S, T, ee, N),
        U = De(H),
        W = c({
            mutationFn: () => b({
                data: {
                    familia: e.familia,
                    items: H,
                    horario: L ? [R, B] : void 0
                }
            }),
            onSuccess: e => {
                e.errores.length && r.error(m(u(d.s2a06527d11dc, {
                    v0: e.errores.slice(0, 2).join(` · `)
                })));
                let t = Z(e.pruebas);
                e.ok && r.success(m(t && t.tone !== d.s53a5687cb26d ? d.scd14c00e274a : d.s0ede32c542ca)), t && r[t.tone](t.text), e.ok && (ue(), t?.goToTelegram ? l() : s())
            },
            onError: e => r.error(m(e.message))
        });
    return (0, Q.jsxs)(We, {
        children: [(0, Q.jsxs)(`h3`, {
            className: `text-lg font-semibold`,
            children: [m(d.s770cedc38ef9), m(e.familia), `»`]
        }), (0, Q.jsx)(`p`, {
            className: `mb-5 text-sm text-muted-foreground`,
            children: m(e.resumen ?? e.descripcion)
        }), (0, Q.jsxs)(`div`, {
            className: `grid gap-6 lg:grid-cols-3`,
            children: [(0, Q.jsxs)(`div`, {
                children: [(0, Q.jsx)(`div`, {
                    className: `mb-2 text-sm font-medium`,
                    children: m(d.s42370f8a25e3)
                }), (0, Q.jsx)(`div`, {
                    className: `flex flex-wrap gap-2`,
                    children: m(S.map(t => {
                        let n = T.includes(t.simbolo);
                        return (0, Q.jsxs)(`button`, {
                            onClick: () => E(n ? T.filter(e => e !== t.simbolo) : [...T, t.simbolo]),
                            className: `rounded-full border px-3 py-1.5 text-sm font-medium transition ${n?`border-primary bg-primary text-primary-foreground shadow-sm`:`border-border text-muted-foreground hover:border-primary hover:text-primary`}`,
                            children: [m(q(t.simbolo)), ` `, m(Y(e) && (0, Q.jsx)(`span`, {
                                className: `font-mono text-[10px] ${n?`text-primary-foreground/80`:`text-muted-foreground`}`,
                                children: m(we(t).map(K).join(` / `))
                            }))]
                        }, t.simbolo)
                    }))
                })]
            }), (0, Q.jsxs)(`div`, {
                children: [(0, Q.jsx)(`div`, {
                    className: `mb-2 text-sm font-medium`,
                    children: m(d.s04f478b2e661)
                }), (0, Q.jsx)(`p`, {
                    className: `mb-2 text-xs leading-relaxed text-muted-foreground`,
                    children: m(O.length ? d.s6a02d0dbd077 : d.s3d2e72ed7c66)
                }), (0, Q.jsx)(`div`, {
                    className: `space-y-2`,
                    children: m(D.map(e => (0, Q.jsxs)(`div`, {
                        className: `rounded-lg border border-border/70 bg-background/35 p-2`,
                        children: [(0, Q.jsx)(`p`, {
                            className: `mb-2 text-xs text-muted-foreground`,
                            children: m(q(e.simbolo))
                        }), (0, Q.jsx)(`div`, {
                            className: `flex gap-2`,
                            children: m(Ce([e]).map(e => (0, Q.jsxs)(`span`, {
                                className: `flex flex-1 items-center justify-center gap-1.5 rounded-md border py-2 text-sm font-semibold shadow-sm ${e===`COMPRA`?`border-profit bg-profit text-profit-foreground`:`border-loss bg-loss text-loss-foreground`}`,
                                children: [m(e === d.s011d1ebc5a3c ? (0, Q.jsx)(ne, {
                                    className: `h-4 w-4`
                                }) : (0, Q.jsx)(P, {
                                    className: `h-4 w-4`
                                })), m(e === d.s011d1ebc5a3c ? d.se1fa565895ef : d.s3b19a7dfbff6)]
                            }, e)))
                        })]
                    }, e.simbolo)))
                })]
            }), (0, Q.jsxs)(`div`, {
                children: [(0, Q.jsxs)(`div`, {
                    className: `mb-1 flex items-center justify-between gap-2 text-sm font-medium`,
                    children: [m(d.saa349f2fbf1e), m(!k && (0, Q.jsx)(I, {
                        "aria-label": m(d.s8edae7049ee2),
                        checked: L,
                        onCheckedChange: oe
                    }))]
                }), (0, Q.jsx)(`p`, {
                    className: `mb-2 text-xs leading-relaxed text-muted-foreground`,
                    children: m(k ? d.sc01fe27d68f5 : d.s421db2bc7c6e)
                }), m(k ? (0, Q.jsx)(`p`, {
                    className: `text-sm text-muted-foreground`,
                    children: y.strategyCreator.catalog.oroNotice
                }) : L ? (0, Q.jsxs)(`div`, {
                    className: `flex items-center gap-2 text-sm`,
                    children: [(0, Q.jsx)(ae, {
                        type: `number`,
                        min: 0,
                        max: 23,
                        value: R,
                        onChange: e => z(Number(e.target.value)),
                        className: `w-20`
                    }), ` `, ` `, m(d.s86f7e437faa5), ` `, (0, Q.jsx)(ae, {
                        type: `number`,
                        min: 1,
                        max: 24,
                        value: B,
                        onChange: e => se(Number(e.target.value)),
                        className: `w-20`
                    }), ` `, ` `, m(d.s27d5482eebd0)]
                }) : (0, Q.jsx)(`p`, {
                    className: `text-sm text-muted-foreground`,
                    children: m(d.s0d39b5afd7b2)
                }))]
            })]
        }), m(M.length > 1 && (0, Q.jsxs)(`fieldset`, {
            className: `mt-5 border-t border-border pt-4`,
            children: [(0, Q.jsx)(`legend`, {
                className: `text-sm font-medium`,
                children: m(d.s7eb60360cc00)
            }), (0, Q.jsx)(`div`, {
                className: `mt-2 flex flex-wrap gap-3`,
                children: m(M.map(e => (0, Q.jsxs)(`label`, {
                    className: `flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 font-mono text-sm ${N.includes(e)?`border-primary bg-primary/10`:`border-border text-muted-foreground`}`,
                    children: [(0, Q.jsx)(ge, {
                        checked: N.includes(e),
                        onCheckedChange: t => re(t === !0 ? [...N, e] : N.filter(t => t !== e))
                    }), m(K(e))]
                }, e)))
            }), (0, Q.jsx)(`p`, {
                className: `mt-2 text-xs text-muted-foreground`,
                children: m(d.s87dbe9c4b143)
            })]
        })), (0, Q.jsxs)(`div`, {
            className: `mt-5 rounded-xl border border-primary/30 bg-primary/5 p-4 text-sm`,
            children: [(0, Q.jsxs)(`div`, {
                className: `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3`,
                children: [(0, Q.jsx)(`p`, {
                    className: `font-semibold`,
                    children: C.manage
                }), (0, Q.jsx)(I, {
                    "aria-label": C.manage,
                    checked: V,
                    onCheckedChange: ce
                })]
            }), V ? (0, Q.jsxs)(Q.Fragment, {
                children: [(0, Q.jsx)(`p`, {
                    className: `mt-2 text-sm`,
                    children: n == null ? C.missing : u(C.current, {
                        v: n.toLocaleString(h, {
                            maximumFractionDigits: 2
                        })
                    })
                }), (0, Q.jsx)(F, {
                    asChild: !0,
                    variant: `outline`,
                    size: `sm`,
                    className: `mt-3`,
                    children: (0, Q.jsx)(a, {
                        to: `/dashboard/riesgo`,
                        target: `_blank`,
                        rel: `noopener`,
                        children: C.configure
                    })
                }), (0, Q.jsx)(`p`, {
                    className: `mt-2 text-xs text-muted-foreground`,
                    children: C.back
                })]
            }) : (0, Q.jsxs)(`p`, {
                className: `mt-2 text-xs text-muted-foreground`,
                children: [C.off, n == null ? `` : ` ${C.shared}`]
            })]
        }), m(A && e.medicion && (0, Q.jsxs)(`div`, {
            className: `mt-5 rounded-xl border border-gold/40 bg-gold/10 p-4 text-sm`,
            children: [(0, Q.jsx)(`p`, {
                className: `mb-2 font-semibold text-gold`,
                children: m(d.s64c8804f979e)
            }), (0, Q.jsx)(`p`, {
                className: `leading-relaxed`,
                children: m(e.medicion)
            })]
        })), m(j && (0, Q.jsxs)(`div`, {
            className: `mt-5 rounded-xl border border-gold/40 bg-gold/10 p-4 text-sm`,
            children: [(0, Q.jsx)(`p`, {
                className: `mb-2 font-semibold text-gold`,
                children: m(d.s5ca99cef3c19)
            }), (0, Q.jsx)(`p`, {
                className: `leading-relaxed`,
                children: m(d.sfdd61adf69b7)
            })]
        })), m(te && (0, Q.jsxs)(`div`, {
            className: `mt-5 rounded-xl border border-gold/40 bg-gold/10 p-4 text-sm`,
            children: [(0, Q.jsx)(`p`, {
                className: `mb-2 font-semibold text-gold`,
                children: m(d.s955143e8626b)
            }), (0, Q.jsx)(`p`, {
                className: `leading-relaxed`,
                children: y.strategyCreator.catalog.cazaNotice
            })]
        })), m(k && (0, Q.jsx)(`p`, {
            className: `mt-5 text-sm font-medium text-gold`,
            children: y.strategyCreator.catalog.oroNotice
        })), m(H.length > 0 && (0, Q.jsxs)(`div`, {
            className: `mt-5 rounded-xl border border-border bg-muted/20 p-4`,
            children: [(0, Q.jsxs)(`p`, {
                className: `text-sm text-muted-foreground`,
                children: [m(d.saedb82fc07a9), ` `, (0, Q.jsxs)(`span`, {
                    className: `font-semibold text-foreground`,
                    children: [m(H.length), ` `, m(H.length === 1 ? d.s0e988798d190 : d.s23168677b92b)]
                }), ` `, ` `, m(d.s98a17d274113), ` `, m(U.length), ` `, m(U.length === 1 ? d.s400d98abaf49 : d.s346e9d909787), m(Y(e) && N.length ? u(y.strategyCreator.inTimeframes, {
                    timeframes: N.map(K).join(d.s5fc6488d77fd)
                }) : ``), m(d.s1b537c75e949)]
            }), m(N.length === 1 && (0, Q.jsxs)(`p`, {
                className: `mt-2 text-sm leading-relaxed text-muted-foreground`,
                children: [(0, Q.jsxs)(`strong`, {
                    className: `text-foreground`,
                    children: [m(U.length), ` `, m(U.length === 1 ? y.strategyCreator.ownDirectionSingular : y.strategyCreator.ownDirectionPlural), ` `, m(H.length), ` `, m(H.length === 1 ? y.strategyCreator.alertSingular : y.strategyCreator.alertPlural), `.`]
                }), ` `, ` `, m(d.s70df7e386450)]
            })), (0, Q.jsxs)(`details`, {
                className: `group mt-3 border-t border-border pt-3`,
                children: [(0, Q.jsxs)(`summary`, {
                    className: `flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-primary [&::-webkit-details-marker]:hidden`,
                    children: [m(d.s59fe6702263d), ` `, m(H.length), ` `, ` `, m(d.s4b01a4700c75), (0, Q.jsx)(v, {
                        className: `h-4 w-4 shrink-0 transition-transform group-open:rotate-180`
                    })]
                }), (0, Q.jsx)(`ol`, {
                    className: `mt-2 grid gap-2 sm:grid-cols-2`,
                    children: m(H.map((t, n) => (0, Q.jsxs)(`li`, {
                        className: `flex items-center gap-2 rounded-lg bg-background px-3 py-2 text-sm`,
                        children: [(0, Q.jsxs)(`span`, {
                            className: `font-mono text-xs text-muted-foreground`,
                            children: [m(n + 1), `.`]
                        }), (0, Q.jsxs)(`span`, {
                            children: [m(q(t.simbolo)), ` · `, (0, Q.jsx)(`span`, {
                                className: t.lado === `COMPRA` ? `text-profit` : `text-loss`,
                                children: m(t.lado === d.s011d1ebc5a3c ? d.se1fa565895ef : d.s3b19a7dfbff6)
                            }), m(Y(e) ? ` · ${K(t.tf)}` : ``)]
                        })]
                    }, `${t.simbolo}-${t.lado}-${t.tf}`)))
                })]
            })]
        })), x && (0, Q.jsxs)(`p`, {
            role: `note`,
            className: `mt-3 rounded-lg border border-warn/40 bg-warn/10 p-3 text-sm`,
            children: [`Los avisos del Vigía a tu Telegram son de Premium. Con VIP puedes ver las estrategias de TradeCampus y sus mediciones. `, (0, Q.jsx)(a, {
                to: `/dashboard/suscripcion`,
                className: `font-semibold text-primary underline`,
                children: `Ver planes`
            })]
        }), (0, Q.jsxs)(`div`, {
            className: `mt-3 flex justify-end gap-2`,
            children: [(0, Q.jsx)(F, {
                variant: `ghost`,
                onClick: s,
                children: m(d.s84a715a785a9)
            }), (0, Q.jsxs)(F, {
                disabled: !H.length || W.isPending || x,
                onClick: () => W.mutate(),
                children: [(0, Q.jsx)(ie, {
                    className: `h-4 w-4`
                }), m(W.isPending ? d.sc9e226589a12 : `${y.strategyCreator.activate} ${H.length} ${H.length===1?y.strategyCreator.alertSingular:y.strategyCreator.alertPlural}`)]
            })]
        })]
    })
}

function Qe({
    list: e
}) {
    let {
        _tx: t,
        _intl: n,
        number: i,
        locale: a
    } = f(), s = l(), u = o(B), p = o(z), m = () => s.invalidateQueries({
        queryKey: [`vigia-panel`]
    }), h = c({
        mutationFn: e => u({
            data: e
        }),
        onSuccess: m,
        onError: e => r.error(t(e.message))
    }), g = c({
        mutationFn: e => p({
            data: {
                id: e
            }
        }),
        onSuccess: () => {
            r.success(t(d.sec9b36b3a4eb)), m()
        },
        onError: e => r.error(t(e.message))
    });
    if (!e.length) return (0, Q.jsx)(He, {
        icon: x,
        text: t(d.s6cf8d9fe3d0b)
    });
    let _ = e.filter(e => e.activa).map(e => e.id);
    return (0, Q.jsxs)(`div`, {
        className: `space-y-3`,
        children: [(0, Q.jsx)(`div`, {
            className: `flex justify-end`,
            children: (0, Q.jsxs)(F, {
                variant: `outline`,
                size: `sm`,
                disabled: !_.length || h.isPending,
                onClick: () => h.mutate({
                    ids: _,
                    activa: !1
                }),
                children: [(0, Q.jsx)(D, {
                    className: `h-4 w-4`
                }), t(d.sd75299f7b1e4)]
            })
        }), t(e.map(e => (0, Q.jsxs)(`div`, {
            className: `flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-card p-4`,
            children: [(0, Q.jsx)(`div`, {
                className: `grid h-10 w-10 place-items-center rounded-xl ${e.lado===`COMPRA`?`bg-profit/10 text-profit`:`bg-loss/10 text-loss`}`,
                children: t(e.lado === d.s011d1ebc5a3c ? (0, Q.jsx)(ne, {
                    className: `h-5 w-5`
                }) : (0, Q.jsx)(P, {
                    className: `h-5 w-5`
                }))
            }), (0, Q.jsxs)(`div`, {
                className: `min-w-0 flex-1`,
                children: [(0, Q.jsxs)(`div`, {
                    className: `font-semibold`,
                    children: [t(e.familia), ` · `, t(q(e.simbolo)), ` · `, t(Y(e) ? `${K(e.tf)} · ` : ``), t(e.familia === d.sb335b99b33aa ? e.lado === d.s011d1ebc5a3c ? d.sd207634dcba3 : d.sfce3fedf61a5 : e.lado.toLowerCase())]
                }), (0, Q.jsxs)(`div`, {
                    className: `font-mono text-xs text-muted-foreground`,
                    children: [t(q(e.simbolo)), ` · `, t(Y(e) ? `${K(e.tf)} · ` : ``), t(e.lado), t(e.lote == null ? `` : ` · ${e.lote} lot`), t(e.horario ? ` · ${e.horario[0]}–${e.horario[1]} h` : ``)]
                })]
            }), (0, Q.jsxs)(`span`, {
                className: `flex items-center gap-1 text-xs ${e.activa?`text-profit`:`text-muted-foreground`}`,
                children: [t(e.activa ? (0, Q.jsx)(k, {
                    className: `h-3 w-3`
                }) : (0, Q.jsx)(D, {
                    className: `h-3 w-3`
                })), t(e.activa ? d.sec42b1bb4e61 : d.s144ffd9ba321)]
            }), (0, Q.jsx)(I, {
                checked: e.activa,
                onCheckedChange: t => h.mutate({
                    ids: [e.id],
                    activa: t
                })
            }), (0, Q.jsx)(F, {
                variant: `ghost`,
                size: `icon`,
                "aria-label": t(d.sbe78bcf6d43b),
                onClick: () => g.mutate(e.id),
                children: (0, Q.jsx)(N, {
                    className: `h-4 w-4`
                })
            })]
        }, e.id)))]
    })
}
export {
    Re as component
};