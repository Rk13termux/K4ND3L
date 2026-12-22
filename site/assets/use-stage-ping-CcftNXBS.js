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
} from "./useQuery-DZX1ORc6.js";
import {
    t as s
} from "./useMutation-CPeVjqYG.js";
import {
    n as c
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    c as l,
    m as u
} from "./locale-C6Q0WA3I.js";
import {
    a as d
} from "./i18n-2qSmU8WZ.js";
import {
    t as f
} from "./panel-B45SdA5N.js";
import {
    t as p
} from "./arrow-down-BOEIEcDc.js";
import {
    n as m,
    t as h
} from "./pin-C9kzqA32.js";
import {
    t as g
} from "./send-ISLLsZFH.js";
import {
    t as _
} from "./EmojiPicker-tm7TECcO.js";
import {
    t as v
} from "./trash-2-CuubWxA9.js";
import {
    t as y
} from "./users-bMEexXBR.js";
import {
    t as b
} from "./utils-B6KiDbIe.js";
import {
    t as x
} from "./button-D_zBAAAP.js";
import {
    t as S
} from "./input-Dd2LDwMy.js";
import {
    t as C
} from "./access-CDGqCeEK.js";
var w = e(t(), 1);

function T(e, t = 48) {
    return e.scrollHeight - e.scrollTop - e.clientHeight <= t
}

function E(e, t) {
    if (!e.length) return 0;
    if (t === null) return e.length;
    let n = e.lastIndexOf(t);
    return n < 0 ? e.length : e.length - 1 - n
}

function D(e) {
    return e.atBottom || e.lastIsMine && e.lastChanged
}
var O = n();

function k({
    messages: e,
    empty: t,
    actions: n
}) {
    let {
        locale: r
    } = d(), i = f(r).live, a = (0, w.useRef)(null), o = (0, w.useRef)(!0), s = (0, w.useRef)(null), c = (0, w.useRef)(null), [u, m] = (0, w.useState)(0), h = e[e.length - 1], g = h?.id ?? null, _ = () => {
        let e = a.current;
        e && (e.scrollTop = e.scrollHeight), o.current = !0, s.current = g, m(0)
    };
    return (0, w.useLayoutEffect)(() => {
        let t = c.current !== g;
        c.current = g, D({
            atBottom: o.current,
            lastIsMine: !!h?.mine,
            lastChanged: t
        }) ? _() : m(E(e.map(e => e.id), s.current))
    }, [g, e.length]), (0, O.jsxs)(`div`, {
        className: `relative min-h-0 flex-1`,
        children: [(0, O.jsxs)(`div`, {
            ref: a,
            "data-testid": `live-chat-list`,
            role: `log`,
            "aria-live": `polite`,
            className: `absolute inset-0 space-y-2 overflow-y-auto overscroll-contain px-4 py-3`,
            onScroll: e => {
                o.current = T(e.currentTarget), o.current && (s.current = g, m(0))
            },
            children: [!e.length && t, e.map(e => (0, O.jsxs)(`p`, {
                "data-master": e.master ? `true` : void 0,
                className: `text-sm break-words`,
                children: [(0, O.jsx)(`span`, {
                    className: e.master ? `live-chat-master font-semibold` : `live-chat-name font-semibold`,
                    children: e.author_name
                }), e.mine && (0, O.jsx)(`span`, {
                    "data-testid": `live-chat-you`,
                    className: `ml-1 text-[11px] text-muted-foreground`,
                    children: i.youTag
                }), e.master && (0, O.jsx)(`span`, {
                    className: `live-chat-master live-chat-tag ml-1.5 rounded border px-1 py-px align-middle text-[10px] font-semibold uppercase tracking-wide`,
                    children: i.masterTag
                }), ` `, (0, O.jsx)(`span`, {
                    className: e.master ? `live-chat-master` : `live-chat-text`,
                    children: e.body
                }), n?.(e)]
            }, e.id))]
        }), u > 0 && (0, O.jsxs)(`button`, {
            type: `button`,
            "data-testid": `live-chat-new`,
            onClick: _,
            className: `absolute bottom-2 left-1/2 flex max-w-[calc(100%-1rem)] -translate-x-1/2 items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-lg`,
            children: [(0, O.jsx)(p, {
                className: `h-3.5 w-3.5 shrink-0`,
                "aria-hidden": `true`
            }), (0, O.jsx)(`span`, {
                className: `truncate`,
                children: l(i.newMessages, {
                    n: u
                })
            })]
        })]
    })
}

function A({
    streamId: e,
    academyId: t,
    authorName: n,
    userId: l,
    open: p,
    canWrite: T = !0,
    moderator: E = !1,
    onViewers: D,
    onPresence: A,
    className: j
}) {
    let {
        _tx: M,
        _intl: N,
        number: P,
        locale: F
    } = d(), I = c(), L = [`live-messages`, e], [R, z] = (0, w.useState)(1), [B, V] = (0, w.useState)(``), H = (0, w.useRef)(null), [U, W] = (0, w.useState)(null), G = o({
        queryKey: [`live-host`, e],
        staleTime: 1 / 0,
        queryFn: async () => (await i.from(`live_streams`).select(`created_by`).eq(`id`, e).maybeSingle()).data?.created_by ?? null
    }), K = o({
        queryKey: L,
        queryFn: async () => {
            let {
                data: t,
                error: n
            } = await i.from(`live_messages`).select(`id,user_id,author_name,body,created_at,pinned`).eq(`stream_id`, e).order(`created_at`, {
                ascending: !1
            }).limit(150);
            if (n) throw n;
            return t.reverse()
        }
    }), q = (0, w.useRef)(D);
    q.current = D;
    let J = (0, w.useRef)(A);
    J.current = A;
    let Y = f(F).live,
        X = s({
            mutationFn: async e => {
                if ((e.pin === void 0 ? await i.from(`live_messages`).delete().eq(`id`, e.id) : await i.from(`live_messages`).update({
                        pinned: e.pin
                    }).eq(`id`, e.id)).error) throw Error(u.s343dd9171979)
            },
            onSuccess: () => I.invalidateQueries({
                queryKey: L
            }),
            onError: e => r.error(M(e.message))
        }),
        Z = (K.data ?? []).filter(e => e.pinned);
    (0, w.useEffect)(() => {
        let t, n = i.channel(`live-chat-${e}-${Math.random().toString(36).slice(2)}`).on(`postgres_changes`, {
                event: `INSERT`,
                schema: `public`,
                table: `live_messages`,
                filter: `stream_id=eq.${e}`
            }, () => {
                clearTimeout(t), t = setTimeout(() => I.invalidateQueries({
                    queryKey: L
                }), 250)
            }).on(`postgres_changes`, {
                event: `UPDATE`,
                schema: `public`,
                table: `live_messages`,
                filter: `stream_id=eq.${e}`
            }, () => {
                clearTimeout(t), t = setTimeout(() => I.invalidateQueries({
                    queryKey: L
                }), 250)
            }).on(`postgres_changes`, {
                event: `DELETE`,
                schema: `public`,
                table: `live_messages`
            }, () => {
                clearTimeout(t), t = setTimeout(() => I.invalidateQueries({
                    queryKey: L
                }), 250)
            }).subscribe(),
            r = i.channel(`live-room-${e}`, {
                config: {
                    presence: {
                        key: l
                    }
                }
            });
        return r.on(`presence`, {
            event: `sync`
        }, () => {
            let e = r.presenceState(),
                t = Math.max(1, Object.keys(e).length);
            z(t), q.current?.(t), J.current?.(Object.entries(e).map(([e, t]) => ({
                key: e,
                at: Math.min(...t.map(e => typeof e.at == `number` ? e.at : Date.now()))
            })))
        }).subscribe(e => {
            e === `SUBSCRIBED` && r.track({
                at: Date.now()
            })
        }), () => {
            clearTimeout(t), i.removeChannel(n), i.removeChannel(r)
        }
    }, [e, l]);
    let Q = s({
        mutationFn: async () => {
            let r = B.trim().slice(0, 500);
            if (r && (await i.from(`live_messages`).insert({
                    stream_id: e,
                    academy_id: t,
                    user_id: l,
                    author_name: n.slice(0, 60) || u.s7a3b082a0f69,
                    body: r
                })).error) throw Error(u.s343dd9171979)
        },
        onSuccess: () => {
            V(``), I.invalidateQueries({
                queryKey: L
            })
        },
        onError: e => r.error(M(e.message))
    });
    return (0, O.jsxs)(`aside`, {
        "data-testid": `live-chat`,
        className: b(`flex min-h-0 min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card`, j),
        children: [(0, O.jsxs)(`div`, {
            className: `flex shrink-0 items-center justify-between border-b border-border px-4 py-3 max-lg:py-1.5`,
            children: [(0, O.jsx)(`p`, {
                className: `text-sm font-semibold`,
                children: M(u.sc200170c5ccb)
            }), (0, O.jsxs)(`span`, {
                className: `flex items-center gap-1 text-xs text-muted-foreground`,
                "aria-label": M(u.s73977ded54fc),
                children: [(0, O.jsx)(y, {
                    className: `h-3.5 w-3.5`
                }), M(R)]
            })]
        }), Z.length > 0 && (0, O.jsx)(`div`, {
            className: `max-h-24 shrink-0 space-y-1 overflow-y-auto border-b border-border bg-primary/5 px-4 py-2`,
            children: Z.map(e => (0, O.jsxs)(`p`, {
                className: `flex items-start gap-2 text-sm break-words`,
                children: [(0, O.jsx)(h, {
                    className: `mt-0.5 h-3.5 w-3.5 shrink-0 text-primary`,
                    "aria-label": Y.pinned
                }), (0, O.jsxs)(`span`, {
                    className: `min-w-0`,
                    children: [(0, O.jsx)(`span`, {
                        className: G.data && e.user_id === G.data ? `live-chat-master font-semibold` : `live-chat-name font-semibold`,
                        children: e.author_name
                    }), ` `, (0, O.jsx)(`span`, {
                        className: G.data && e.user_id === G.data ? `live-chat-master` : void 0,
                        children: e.body
                    })]
                })]
            }, e.id))
        }), (0, O.jsx)(k, {
            messages: (K.data ?? []).map(e => ({
                id: e.id,
                author_name: e.author_name,
                body: e.body,
                mine: e.user_id === l,
                master: !!G.data && e.user_id === G.data
            })),
            empty: (0, O.jsx)(`p`, {
                className: `text-xs text-muted-foreground`,
                children: M(u.s0e4c1c371138)
            }),
            ...E ? {
                actions: e => {
                    let t = Z.some(t => t.id === e.id);
                    return (0, O.jsxs)(`span`, {
                        className: `ml-2 inline-flex gap-1 align-middle`,
                        children: [(0, O.jsx)(`button`, {
                            type: `button`,
                            "aria-label": t ? Y.unpin : Y.pin,
                            title: t ? Y.unpin : Y.pin,
                            className: `text-muted-foreground hover:text-primary`,
                            onClick: () => X.mutate({
                                id: e.id,
                                pin: !t
                            }),
                            children: t ? (0, O.jsx)(m, {
                                className: `h-3.5 w-3.5`
                            }) : (0, O.jsx)(h, {
                                className: `h-3.5 w-3.5`
                            })
                        }), (0, O.jsx)(`button`, {
                            type: `button`,
                            "aria-label": Y.remove,
                            title: Y.remove,
                            className: `text-muted-foreground hover:text-loss`,
                            onClick: () => X.mutate({
                                id: e.id
                            }),
                            children: (0, O.jsx)(v, {
                                className: `h-3.5 w-3.5`
                            })
                        })]
                    })
                }
            } : {}
        }), (0, O.jsx)(`div`, {
            ref: W,
            "data-testid": `emoji-dock`,
            className: `flex min-h-0 shrink flex-col empty:hidden`
        }), p && !T ? (0, O.jsxs)(`div`, {
            className: `shrink-0 space-y-2 border-t border-border p-3`,
            "data-testid": `live-chat-locked`,
            children: [(0, O.jsxs)(`div`, {
                className: `flex gap-2`,
                children: [(0, O.jsx)(S, {
                    "aria-label": M(u.sf57c7be183c0),
                    disabled: !0,
                    placeholder: C(F).participate
                }), (0, O.jsx)(x, {
                    type: `button`,
                    size: `icon`,
                    disabled: !0,
                    "aria-label": M(u.sa91a95517c03),
                    children: (0, O.jsx)(g, {})
                })]
            }), (0, O.jsxs)(`p`, {
                className: `text-xs text-muted-foreground`,
                children: [C(F).participate, ` · `, (0, O.jsx)(a, {
                    to: `/dashboard/suscripcion`,
                    className: `font-semibold text-primary hover:underline`,
                    children: C(F).participateGo
                })]
            })]
        }) : null, M(p && !T ? null : p ? (0, O.jsxs)(`form`, {
            "data-testid": `live-chat-form`,
            className: `flex shrink-0 gap-2 border-t border-border p-3 max-lg:p-2`,
            onSubmit: e => {
                e.preventDefault(), Q.mutate()
            },
            children: [(0, O.jsxs)(`div`, {
                className: `relative min-w-0 flex-1`,
                children: [(0, O.jsx)(S, {
                    ref: H,
                    className: `pr-11`,
                    "aria-label": M(u.sf57c7be183c0),
                    maxLength: 500,
                    value: B,
                    onChange: e => V(e.target.value),
                    placeholder: M(u.sf57c7be183c0)
                }), (0, O.jsx)(_, {
                    className: `absolute right-1 top-1`,
                    field: H,
                    value: B,
                    onChange: V,
                    max: 500,
                    dock: U
                })]
            }), (0, O.jsx)(x, {
                type: `submit`,
                size: `icon`,
                "aria-label": M(u.sa91a95517c03),
                disabled: !B.trim() || Q.isPending,
                children: (0, O.jsx)(g, {})
            })]
        }) : (0, O.jsx)(`p`, {
            className: `shrink-0 border-t border-border p-3 text-xs text-muted-foreground`,
            children: M(u.s127cf72d96e7)
        }))]
    })
}

function j(e, t) {
    let n = (0, w.useRef)(t);
    n.current = t;
    let r = (0, w.useRef)(null);
    return (0, w.useEffect)(() => {
        if (!e) return;
        let t = i.channel(`live-stage-${e}`, {
            config: {
                broadcast: {
                    self: !1
                }
            }
        });
        return t.on(`broadcast`, {
            event: `changed`
        }, () => n.current()).subscribe(), r.current = t, () => {
            r.current = null, i.removeChannel(t)
        }
    }, [e]), () => {
        r.current?.send({
            type: `broadcast`,
            event: `changed`,
            payload: {}
        })
    }
}
export {
    A as n, k as r, j as t
};