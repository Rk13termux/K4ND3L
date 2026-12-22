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
} from "./link-7VJ9-hJf.js";
import {
    t as a
} from "./useServerFn-DeGsIdPT.js";
import {
    t as o
} from "./useQuery-DZX1ORc6.js";
import {
    n as s
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    a as c
} from "./i18n-2qSmU8WZ.js";
import {
    t as l
} from "./panel-B45SdA5N.js";
import {
    f as u,
    l as d,
    m as f,
    u as ee
} from "./whip-Bka-Fqq6.js";
import {
    t as te
} from "./mic-off-QjolITWi.js";
import {
    t as p
} from "./mic-DSCdmTtT.js";
import {
    n as m
} from "./WhepPlayer-D2A9jLIe.js";
import {
    t as h
} from "./button-D_zBAAAP.js";
import {
    d as g,
    g as _,
    h as v,
    m as y,
    t as ne
} from "./live-guests.functions-NTwp4oj7.js";
import {
    t as re
} from "./checkbox-KUCfBMDi.js";
import {
    a as ie,
    c as ae,
    i as oe,
    o as b,
    r as x,
    s as se,
    t as ce
} from "./alert-dialog-cCa2y569.js";
import {
    t as S
} from "./access-CDGqCeEK.js";
import {
    t as C
} from "./use-stage-ping-CcftNXBS.js";
var w = e(t(), 1),
    T = `flex min-w-0 flex-col gap-3 lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:grid-rows-[auto_auto] lg:gap-4`,
    E = `shrink-0 lg:col-start-1 lg:row-start-1`,
    D = `min-w-0 shrink-0 space-y-3 lg:col-start-1 lg:row-start-2`,
    O = `relative flex min-h-[240px] min-w-0 flex-1 flex-col lg:col-start-2 lg:row-start-1 lg:block lg:min-h-0`,
    k = `min-h-0 flex-1 lg:absolute lg:inset-0`;

function A(e) {
    let [t, n] = (0, w.useState)(null);
    return (0, w.useEffect)(() => {
        if (!e) return;
        let t = window.matchMedia(`(max-width: 1023.98px)`),
            r = () => {
                if (!t.matches) {
                    n(null);
                    return
                }
                let r = document.querySelector(`[data-testid="bottom-nav"]`)?.offsetHeight ?? 0,
                    i = e.getBoundingClientRect().top + window.scrollY;
                n(Math.max(0, Math.round(window.innerHeight - i - r - 8)))
            };
        r();
        let i = new ResizeObserver(r);
        return i.observe(document.body), window.addEventListener(`resize`, r), t.addEventListener(`change`, r), () => {
            i.disconnect(), window.removeEventListener(`resize`, r), t.removeEventListener(`change`, r)
        }
    }, [e]), t === null ? void 0 : t >= 480 ? {
        height: `${t}px`,
        minHeight: 0
    } : {
        minHeight: `${t}px`
    }
}
var j = 120;

function M(e) {
    return {
        top: Math.max(0, Math.round(e.viewTop)),
        height: Math.max(0, Math.round(e.viewHeight)),
        keyboard: e.innerHeight - e.viewHeight > j
    }
}

function N(e) {
    let [t, n] = (0, w.useState)(null);
    return (0, w.useEffect)(() => {
        if (!e) {
            n(null);
            return
        }
        let t = window.matchMedia(`(max-width: 1023.98px)`),
            r = window.visualViewport,
            i = () => n(t.matches ? M({
                innerHeight: window.innerHeight,
                viewHeight: r?.height ?? window.innerHeight,
                viewTop: r?.offsetTop ?? 0
            }) : null);
        return i(), r?.addEventListener(`resize`, i), r?.addEventListener(`scroll`, i), window.addEventListener(`resize`, i), t.addEventListener(`change`, i), () => {
            r?.removeEventListener(`resize`, i), r?.removeEventListener(`scroll`, i), window.removeEventListener(`resize`, i), t.removeEventListener(`change`, i)
        }
    }, [e]), t ? {
        style: {
            top: `${t.top}px`,
            height: `${t.height}px`
        },
        keyboard: t.keyboard
    } : null
}
var P = `max-lg:fixed max-lg:inset-x-0 max-lg:top-0 max-lg:z-50 max-lg:h-dvh max-lg:gap-0 max-lg:overflow-hidden max-lg:bg-background max-lg:pt-[env(safe-area-inset-top)] max-lg:pb-[env(safe-area-inset-bottom)] max-lg:data-[keyboard=true]:pb-0`,
    F = `max-lg:min-h-[96px] max-lg:shrink max-lg:rounded-none max-lg:border-0 max-lg:bg-black`,
    I = `max-lg:flex max-lg:flex-wrap max-lg:items-center max-lg:gap-x-2 max-lg:gap-y-1 max-lg:space-y-0 max-lg:px-2 max-lg:py-1 max-lg:*:my-0`,
    L = `max-lg:min-h-[120px]`,
    R = `max-lg:rounded-none max-lg:border-x-0 max-lg:border-b-0`,
    z = n();

function B({
    names: e
}) {
    let {
        locale: t
    } = c();
    return e.length ? (0, z.jsxs)(`p`, {
        role: `status`,
        "data-testid": `live-speaking`,
        className: `inline-flex max-w-full items-center gap-2 rounded-full border border-profit/40 bg-profit/10 px-3 py-1 text-xs font-medium`,
        children: [(0, z.jsx)(`span`, {
            className: `h-2 w-2 shrink-0 rounded-full bg-profit`
        }), (0, z.jsxs)(`span`, {
            className: `truncate`,
            children: [l(t).live.stage.speaking, `: `, e.join(`, `)]
        })]
    }) : null
}

function V(e, t) {
    let n = a(y),
        r = a(v),
        i = o({
            queryKey: [`live-stage-viewer`, e],
            enabled: !!e && t,
            queryFn: () => n({
                data: {
                    streamId: e
                }
            }),
            refetchInterval: 2e4
        }),
        s = o({
            queryKey: [`live-stage-public`, e],
            enabled: !!e && !t,
            queryFn: () => r({
                data: {
                    streamId: e
                }
            }),
            refetchInterval: 3e4
        });
    return !!e && ((t ? i.data?.hostMuted : s.data?.hostMuted) ?? !1)
}

function H({
    streamId: e
}) {
    let t = a(v),
        n = s(),
        r = o({
            queryKey: [`live-stage-public`, e],
            queryFn: () => t({
                data: {
                    streamId: e
                }
            }),
            refetchInterval: 3e4
        });
    return C(e, () => {
        n.invalidateQueries({
            queryKey: [`live-stage-public`, e]
        })
    }), (0, z.jsx)(B, {
        names: r.data?.speaking ?? []
    })
}

function U({
    streamId: e,
    onFloor: t,
    locked: n = !1
}) {
    let {
        locale: v
    } = c(), T = l(v).live.stage, E = s(), D = [`live-stage-viewer`, e], O = a(y), k = a(_), A = a(g), j = a(ne), M = o({
        queryKey: D,
        queryFn: () => O({
            data: {
                streamId: e
            }
        }),
        refetchInterval: 2e4
    }), N = C(e, () => {
        E.invalidateQueries({
            queryKey: D
        })
    }), P = () => {
        N(), E.invalidateQueries({
            queryKey: D
        })
    }, F = M.data?.mine ?? null, [I, L] = (0, w.useState)(!1), [R, V] = (0, w.useState)(!1), [H, U] = (0, w.useState)(!1), W = (0, w.useRef)(null), [G, K] = (0, w.useState)(null), [le, q] = (0, w.useState)(!1), J = !!G, Y = () => {
        let e = W.current;
        W.current = null, e?.media.getTracks().forEach(e => e.stop()), K(null), U(!1)
    }, {
        peers: ue
    } = u(G ? {
        key: G.key,
        iceServers: G.iceServers,
        hasTurn: G.hasTurn,
        self: {
            id: G.id,
            name: G.name,
            role: `student`,
            camera: G.camera
        },
        localStream: () => W.current?.media ?? new MediaStream
    } : null), X = (0, w.useRef)(t);
    X.current = t, (0, w.useEffect)(() => {
        X.current?.(J)
    }, [J]);
    let Z = (0, w.useRef)(0);
    (0, w.useEffect)(() => {
        J && M.dataUpdatedAt > Z.current && !M.isFetching && F?.state !== `live` && Y()
    }, [J, M.dataUpdatedAt, M.isFetching, F?.state]), (0, w.useEffect)(() => () => {
        let e = W.current;
        W.current = null, e?.media.getTracks().forEach(e => e.stop())
    }, []);
    let Q = F?.muted ?? !1;
    (0, w.useEffect)(() => {
        W.current?.media.getAudioTracks().forEach(e => {
            e.enabled = !H && !Q
        })
    }, [H, Q, G]);
    let $ = async e => {
        L(!0);
        try {
            await e(), P()
        } catch {
            r.error(T.joinFailed)
        } finally {
            L(!1)
        }
    }, de = async () => {
        L(!0);
        let t = null;
        try {
            try {
                t = await navigator.mediaDevices.getUserMedia({
                    audio: {
                        echoCancellation: !0,
                        noiseSuppression: !0
                    },
                    video: R ? {
                        width: 320,
                        height: 240,
                        frameRate: 15
                    } : !1
                })
            } catch {
                r.error(T.micFailed);
                return
            }
            let n = await j({
                data: {
                    streamId: e,
                    camera: R
                }
            });
            W.current = {
                media: t
            }, t = null, Z.current = Date.now(), K({
                key: n.meshKey,
                iceServers: n.iceServers,
                hasTurn: n.hasTurn,
                id: n.guestId,
                name: n.name,
                camera: R
            }), P()
        } catch {
            r.error(T.joinFailed), A({
                data: {
                    streamId: e
                }
            }).catch(() => void 0).then(P)
        } finally {
            t?.getTracks().forEach(e => e.stop()), L(!1)
        }
    };
    return (0, z.jsxs)(`div`, {
        className: `flex flex-wrap items-center gap-2`,
        "data-testid": `stage-viewer`,
        children: [(0, z.jsx)(B, {
            names: M.data?.speaking ?? []
        }), J ? (0, z.jsxs)(z.Fragment, {
            children: [(0, z.jsx)(`span`, {
                role: `status`,
                className: `text-xs font-semibold text-profit`,
                children: T.youLive
            }), F?.muted && (0, z.jsx)(`span`, {
                role: `status`,
                className: `text-xs font-medium text-gold`,
                children: T.mutedByHost
            }), (0, z.jsxs)(h, {
                size: `sm`,
                variant: `outline`,
                "aria-pressed": H,
                onClick: () => U(e => !e),
                children: [H ? (0, z.jsx)(te, {
                    className: `h-4 w-4 text-loss`
                }) : (0, z.jsx)(p, {
                    className: `h-4 w-4`
                }), H ? T.unmuteMe : T.muteMe]
            }), (0, z.jsxs)(h, {
                size: `sm`,
                variant: `destructive`,
                onClick: () => {
                    Y(), $(() => A({
                        data: {
                            streamId: e
                        }
                    }))
                },
                children: [(0, z.jsx)(m, {
                    className: `h-4 w-4`
                }), T.leave]
            }), ue.map(e => (0, z.jsx)(d, {
                peer: e,
                onBlocked: q
            }, e.id)), (0, z.jsx)(ee, {
                blocked: le,
                label: T.enableSound,
                hint: T.soundBlocked,
                onEnabled: () => q(!1)
            })]
        }) : F?.state === `raised` ? (0, z.jsxs)(z.Fragment, {
            children: [(0, z.jsx)(`span`, {
                role: `status`,
                className: `text-xs text-muted-foreground`,
                children: T.raised
            }), (0, z.jsxs)(h, {
                size: `sm`,
                variant: `outline`,
                disabled: I,
                onClick: () => void $(() => A({
                    data: {
                        streamId: e
                    }
                })),
                children: [(0, z.jsx)(f, {
                    className: `h-4 w-4`
                }), T.lower]
            })]
        }) : !F && n ? (0, z.jsxs)(`span`, {
            className: `flex flex-wrap items-center gap-x-3 gap-y-1`,
            "data-testid": `live-hand-locked`,
            children: [(0, z.jsxs)(h, {
                size: `sm`,
                variant: `outline`,
                disabled: !0,
                children: [(0, z.jsx)(f, {
                    className: `h-4 w-4`
                }), T.raise]
            }), (0, z.jsxs)(`span`, {
                className: `text-xs text-muted-foreground`,
                children: [S(v).participate, ` · `, (0, z.jsx)(i, {
                    to: `/dashboard/suscripcion`,
                    className: `font-semibold text-primary hover:underline`,
                    children: S(v).participateGo
                })]
            })]
        }) : F ? null : (0, z.jsxs)(h, {
            size: `sm`,
            variant: `outline`,
            disabled: I || !M.data,
            onClick: () => void $(() => k({
                data: {
                    streamId: e
                }
            })),
            children: [(0, z.jsx)(f, {
                className: `h-4 w-4`
            }), T.raise]
        }), (0, z.jsx)(ce, {
            open: !!F && (F.state === `invited` || F.state === `live` && !J) && !J,
            children: (0, z.jsxs)(oe, {
                children: [(0, z.jsxs)(se, {
                    children: [(0, z.jsx)(ae, {
                        children: T.invitedTitle
                    }), (0, z.jsx)(ie, {
                        children: T.invitedText
                    })]
                }), (0, z.jsxs)(`label`, {
                    className: `flex items-center gap-2 text-sm`,
                    children: [(0, z.jsx)(re, {
                        checked: R,
                        onCheckedChange: e => V(e === !0)
                    }), T.withCamera]
                }), (0, z.jsxs)(b, {
                    children: [(0, z.jsx)(x, {
                        disabled: I,
                        onClick: () => void $(() => A({
                            data: {
                                streamId: e
                            }
                        })),
                        children: T.decline
                    }), (0, z.jsxs)(h, {
                        disabled: I,
                        onClick: () => void de(),
                        children: [(0, z.jsx)(p, {
                            className: `h-4 w-4`
                        }), T.accept]
                    })]
                })]
            })
        })]
    })
}
export {
    L as a, F as c, k as d, D as f, A as h, P as i, T as l, N as m, U as n, R as o, E as p, V as r, I as s, H as t, O as u
};