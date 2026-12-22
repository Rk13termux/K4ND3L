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
    p as o,
    t as s
} from "./useQuery-DZX1ORc6.js";
import {
    t as c
} from "./useMutation-CPeVjqYG.js";
import {
    n as ee
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    c as te
} from "./locale-C6Q0WA3I.js";
import {
    a as ne
} from "./i18n-2qSmU8WZ.js";
import {
    t as l
} from "./panel-B45SdA5N.js";
import {
    a as re,
    c as ie,
    l as ae,
    n as oe,
    r as se,
    t as u,
    u as ce
} from "./LiveDrawLayer-iPd4rc_P.js";
import {
    f as le,
    l as d,
    p as f,
    u as ue
} from "./whip-Bka-Fqq6.js";
import {
    t as de
} from "./mic-off-QjolITWi.js";
import {
    t as fe
} from "./mic-DSCdmTtT.js";
import {
    n as pe,
    t as me
} from "./WhepPlayer-D2A9jLIe.js";
import {
    t as he
} from "./users-bMEexXBR.js";
import {
    t as p
} from "./button-D_zBAAAP.js";
import {
    t as ge
} from "./input-Dd2LDwMy.js";
import {
    t as _e
} from "./switch-8LafqpRW.js";
import {
    a as ve,
    i as ye,
    n as be,
    o as xe,
    s as Se
} from "./live-guests.functions-NTwp4oj7.js";
import {
    t as m
} from "./live.co._token-C7O5K9qQ.js";
import {
    n as h,
    p as g,
    r as _
} from "./class-recorder-CIk8RvZ8.js";
var v = e(t(), 1),
    y = n();

function Ce(e, t = {
    top: 0,
    bottom: 0
}) {
    let n = g(e * 1e3, 1e3, {
        x: 0,
        y: 64 + t.top,
        w: _,
        h: h - 64 - t.top - t.bottom
    });
    return {
        left: n.x / _ * 100,
        top: n.y / h * 100,
        width: n.w / _ * 100,
        height: n.h / h * 100
    }
}

function b({
    token: e,
    invite: t
}) {
    let {
        locale: n
    } = ne(), m = l(n).live.stage, h = m.co, g = a(ye), _ = a(Se), b = a(ve), [x, S] = (0, v.useState)(``), [C, we] = (0, v.useState)(!0), [w, T] = (0, v.useState)(!1), [E, D] = (0, v.useState)(null), [O, k] = (0, v.useState)(null), [A, Te] = (0, v.useState)(!1), [j, Ee] = (0, v.useState)(!1), [M, De] = (0, v.useState)(!0), [Oe, ke] = (0, v.useState)(16 / 9), N = (0, v.useRef)(null), [Ae, P] = (0, v.useState)(!1), F = (0, v.useRef)(null);
    (0, v.useEffect)(() => {
        i.auth.getSession().then(async ({
            data: e
        }) => {
            let t = e.session?.user.id;
            if (!t) return;
            let [n, r] = await Promise.all([i.from(`academies`).select(`name,live_alias`).eq(`owner_id`, t).maybeSingle(), i.from(`profiles`).select(`full_name`).eq(`id`, t).maybeSingle()]);
            S(e => e || n.data?.live_alias || n.data?.name || r.data?.full_name || ``)
        })
    }, []);
    let I = () => {
        let e = N.current;
        N.current = null, e?.media.getTracks().forEach(e => e.stop())
    };
    (0, v.useEffect)(() => I, []);
    let L = s({
        queryKey: [`cohost-state`, E?.guestId],
        enabled: !!E,
        refetchInterval: 5e3,
        queryFn: () => _({
            data: {
                guestId: E.guestId,
                key: E.key
            }
        })
    });
    (0, v.useEffect)(() => {
        E && L.data && !L.data.on && (I(), D(null), k(h.closed))
    }, [E, L.data, h.closed]);
    let je = async () => {
        T(!0);
        let t = null;
        try {
            try {
                t = await navigator.mediaDevices.getUserMedia({
                    audio: {
                        echoCancellation: !0,
                        noiseSuppression: !0
                    },
                    video: C ? {
                        width: 640,
                        height: 480,
                        frameRate: 24
                    } : !1
                })
            } catch {
                r.error(m.micFailed);
                return
            }
            let n = await g({
                data: {
                    token: e,
                    name: x.trim(),
                    camera: C
                }
            });
            if (!n.ok) {
                k(n.status === `used` ? h.used : n.status === `expired` ? h.expired : n.status === `full` ? h.full : n.status === `ended` ? h.ended : h.missing);
                return
            }
            N.current = {
                media: t
            }, t = null, D({
                guestId: n.guestId,
                streamId: n.streamId,
                band: n.band,
                key: n.key,
                mainWhep: n.mainWhep,
                drawKey: n.drawKey,
                title: n.title,
                mesh: {
                    key: n.meshKey,
                    iceServers: n.iceServers,
                    hasTurn: n.hasTurn
                }
            })
        } catch {
            r.error(m.joinFailed)
        } finally {
            t?.getTracks().forEach(e => e.stop()), T(!1)
        }
    };
    (0, v.useEffect)(() => {
        E && F.current && N.current && C && (F.current.srcObject = N.current.media, F.current.play().catch(() => void 0))
    }, [E, C]);
    let Me = () => {
            let e = E;
            I(), D(null), k(h.closed), e && b({
                data: {
                    guestId: e.guestId,
                    key: e.key
                }
            }).catch(() => void 0)
        },
        {
            peers: R,
            mesh: Ne
        } = le(E ? {
            ...E.mesh,
            self: {
                id: E.guestId,
                name: x.trim(),
                role: `cohost`,
                camera: C
            },
            localStream: () => N.current?.media ?? new MediaStream
        } : null),
        z = L.data?.muted ?? !1;
    (0, v.useEffect)(() => {
        N.current?.media.getAudioTracks().forEach(e => {
            e.enabled = !A && !z
        })
    }, [A, z, E]);
    let Pe = () => Te(e => !e),
        Fe = () => {
            let e = !j;
            Ee(e), N.current?.media.getVideoTracks().forEach(t => {
                t.enabled = !e
            }), Ne.current?.setCamera(!e)
        },
        B = l(n).live.aud,
        Ie = a(be),
        Le = a(xe),
        Re = ee(),
        [V, ze] = (0, v.useState)([]),
        [H, U] = (0, v.useState)(!1),
        [Be, W] = (0, v.useState)(() => Date.now()),
        G = E?.streamId ?? null;
    (0, v.useEffect)(() => {
        if (!G) return;
        let e = i.channel(`live-room-${G}`);
        e.on(`presence`, {
            event: `sync`
        }, () => {
            let t = e.presenceState();
            ze(Object.entries(t).map(([e, t]) => ({
                key: e,
                at: Math.min(...t.map(e => typeof e.at == `number` ? e.at : Date.now()))
            }))), W(Date.now())
        }).subscribe();
        let t = setInterval(() => W(Date.now()), 3e4);
        return () => {
            clearInterval(t), i.removeChannel(e)
        }
    }, [G]);
    let K = V.map(e => e.key).filter(e => /^[0-9a-f]{8}-[0-9a-f-]{27}$/i.test(e)).sort().slice(0, 300),
        q = s({
            queryKey: [`cohost-audience`, E?.guestId, K.join(`,`)],
            enabled: !!E && H && K.length > 0,
            refetchInterval: 6e4,
            placeholderData: o,
            queryFn: () => Ie({
                data: {
                    guestId: E.guestId,
                    key: E.key,
                    ids: K
                }
            })
        }),
        J = c({
            mutationFn: e => Le({
                data: {
                    guestId: E.guestId,
                    key: E.key,
                    ...e
                }
            }),
            onSuccess: e => {
                e.ok || r.error(e.reason === `expired` ? B.expiredNo : m.full), Re.invalidateQueries({
                    queryKey: [`cohost-audience`]
                })
            },
            onError: () => r.error(m.joinFailed)
        }),
        Ve = new Map((q.data?.guests ?? []).filter(e => e.user_id).map(e => [e.user_id, {
            id: e.id,
            state: e.state,
            muted: e.muted
        }])),
        Y = re(V, K.length ? q.data?.people ?? [] : [], q.data?.hostId ?? ``, Be, B.guest),
        X = `grid min-h-screen place-items-center bg-background p-6 text-foreground`;
    if (O) return (0, y.jsx)(`main`, {
        className: X,
        children: (0, y.jsx)(`p`, {
            role: `status`,
            className: `max-w-sm text-center text-sm text-muted-foreground`,
            children: O
        })
    });
    if (!E) {
        let e = t.status === `ok` ? null : t.status === `used` ? h.used : t.status === `expired` ? h.expired : t.status === `ended` ? h.ended : h.missing;
        return (0, y.jsx)(`main`, {
            className: X,
            children: (0, y.jsxs)(`section`, {
                className: `w-full max-w-md space-y-4 rounded-xl border border-border bg-card p-6`,
                children: [(0, y.jsx)(`h1`, {
                    className: `text-xl font-semibold`,
                    children: h.title
                }), e ? (0, y.jsx)(`p`, {
                    role: `status`,
                    className: `text-sm text-muted-foreground`,
                    children: e
                }) : (0, y.jsxs)(y.Fragment, {
                    children: [(0, y.jsx)(`p`, {
                        className: `text-sm text-muted-foreground`,
                        children: te(h.intro, {
                            title: t.title ?? ``,
                            host: t.host ?? ``
                        })
                    }), (0, y.jsx)(ge, {
                        "aria-label": h.name,
                        placeholder: h.name,
                        value: x,
                        maxLength: 60,
                        onChange: e => S(e.target.value)
                    }), (0, y.jsxs)(`label`, {
                        className: `flex items-center gap-2 text-sm`,
                        children: [(0, y.jsx)(_e, {
                            checked: C,
                            onCheckedChange: we,
                            "aria-label": h.camera
                        }), h.camera]
                    }), (0, y.jsx)(p, {
                        className: `w-full`,
                        disabled: w || x.trim().length < 2,
                        onClick: () => void je(),
                        children: w ? h.entering : h.enter
                    })]
                })]
            })
        })
    }
    let Z = Ce(Oe, E.band),
        He = L.data?.canDraw ?? !0,
        Q = R.find(e => e.id === f),
        Ue = R.filter(e => e.id !== f),
        $ = Q?.state === `connected` && Q.stream.getVideoTracks().length > 0;
    return (0, y.jsxs)(`main`, {
        className: `flex min-h-screen flex-col bg-background text-foreground`,
        children: [(0, y.jsxs)(`header`, {
            className: `flex flex-wrap items-center gap-2 border-b border-border bg-card px-3 py-2 text-sm`,
            children: [(0, y.jsx)(`p`, {
                className: `min-w-0 flex-1 truncate font-semibold`,
                children: E.title
            }), L.data?.muted && (0, y.jsx)(`span`, {
                role: `status`,
                className: `text-xs font-medium text-gold`,
                children: m.mutedByHost
            }), (0, y.jsxs)(p, {
                size: `sm`,
                variant: M ? `secondary` : `outline`,
                "aria-pressed": M,
                onClick: () => De(e => !e),
                children: [(0, y.jsx)(ie, {
                    className: `h-4 w-4`
                }), m.draw]
            }), (0, y.jsx)(p, {
                size: `icon`,
                variant: `outline`,
                "aria-label": h.mic,
                "aria-pressed": A,
                onClick: Pe,
                children: A ? (0, y.jsx)(de, {
                    className: `h-4 w-4 text-loss`
                }) : (0, y.jsx)(fe, {
                    className: `h-4 w-4`
                })
            }), C && (0, y.jsx)(p, {
                size: `icon`,
                variant: `outline`,
                "aria-label": h.cam,
                "aria-pressed": j,
                onClick: Fe,
                children: j ? (0, y.jsx)(ce, {
                    className: `h-4 w-4 text-loss`
                }) : (0, y.jsx)(ae, {
                    className: `h-4 w-4`
                })
            }), (0, y.jsxs)(p, {
                size: `sm`,
                variant: H ? `secondary` : `outline`,
                "aria-pressed": H,
                "aria-expanded": H,
                "aria-label": H ? B.collapse : B.expand,
                onClick: () => U(e => !e),
                children: [(0, y.jsx)(he, {
                    className: `h-4 w-4`
                }), (0, y.jsx)(`span`, {
                    className: `hidden sm:inline`,
                    children: B.title
                })]
            }), (0, y.jsxs)(p, {
                size: `sm`,
                variant: `destructive`,
                onClick: Me,
                children: [(0, y.jsx)(pe, {
                    className: `h-4 w-4`
                }), h.leave]
            })]
        }), (0, y.jsxs)(`div`, {
            className: `flex min-h-0 flex-1 flex-col md:flex-row`,
            children: [(0, y.jsx)(`div`, {
                className: `grid min-w-0 flex-1 place-items-center p-2 sm:p-4`,
                children: (0, y.jsxs)(`div`, {
                    className: `relative aspect-video w-full max-w-[min(100%,calc((100dvh-7rem)*16/9))] overflow-hidden rounded-lg border border-border bg-black`,
                    "data-testid": `cohost-frame`,
                    children: [!$ && (E.mainWhep ? (0, y.jsx)(me, {
                        url: E.mainWhep,
                        title: E.title,
                        silenced: !0
                    }) : (0, y.jsx)(`p`, {
                        className: `absolute inset-0 grid place-items-center text-sm text-white/80`,
                        children: h.waitingVideo
                    })), Q && (0, y.jsx)(d, {
                        peer: Q,
                        video: !0,
                        testId: `cohost-host-video`,
                        className: `absolute inset-0 h-full w-full object-contain ${$?``:`opacity-0`}`,
                        onBlocked: P
                    }), (0, y.jsx)(`div`, {
                        className: `absolute`,
                        style: {
                            left: `${Z.left}%`,
                            top: `${Z.top}%`,
                            width: `${Z.width}%`,
                            height: `${Z.height}%`
                        },
                        children: (0, y.jsx)(u, {
                            channelKey: E.drawKey,
                            me: {
                                id: E.guestId,
                                color: se[1]
                            },
                            active: M,
                            canDraw: He,
                            onAspect: ke,
                            className: `z-10`
                        })
                    }), C && (0, y.jsx)(`video`, {
                        ref: F,
                        muted: !0,
                        playsInline: !0,
                        "aria-hidden": `true`,
                        className: `absolute bottom-2 right-2 z-20 w-[14%] rounded-lg border-2 border-primary bg-background object-cover ${j?`opacity-30`:``}`
                    })]
                })
            }), H && (0, y.jsx)(oe, {
                rows: Y.rows,
                total: Y.total,
                active: Y.active,
                words: B,
                guests: Ve,
                busy: J.isPending,
                actions: {
                    give: e => {
                        e.userId && J.mutate({
                            action: `give`,
                            userId: e.userId
                        })
                    },
                    take: e => J.mutate({
                        action: `take`,
                        target: e.id
                    }),
                    mute: e => J.mutate({
                        action: `mute`,
                        target: e.id
                    })
                },
                onCollapse: () => U(!1),
                className: `max-md:h-64 max-md:w-full max-md:border-l-0 max-md:border-t`
            })]
        }), Ue.map(e => (0, y.jsx)(d, {
            peer: e,
            onBlocked: P
        }, e.id)), (0, y.jsx)(ue, {
            blocked: Ae,
            label: m.enableSound,
            hint: m.soundBlocked,
            onEnabled: () => P(!1)
        })]
    })
}

function x() {
    let e = m.useLoaderData(),
        {
            token: t
        } = m.useParams();
    return (0, y.jsx)(b, {
        token: t,
        invite: e
    })
}
export {
    x as component
};