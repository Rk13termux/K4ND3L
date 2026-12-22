import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    r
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
    c as s
} from "./locale-C6Q0WA3I.js";
import {
    a as c
} from "./i18n-2qSmU8WZ.js";
import {
    t as l
} from "./panel-B45SdA5N.js";
import {
    n as u,
    r as d,
    t as f
} from "./live-public.functions-I4CJO3SV.js";
import {
    t as p
} from "./live._slug-DBlHrjGB.js";
import {
    t as m
} from "./lock-BRLSzuRK.js";
import {
    t as h
} from "./log-in-Ci6deTDe.js";
import {
    t as g
} from "./WhepPlayer-D2A9jLIe.js";
import {
    t as _
} from "./pin-C9kzqA32.js";
import {
    t as v
} from "./radio-D81zWVUc.js";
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
} from "./use-entitlement-5Ezer2vJ.js";
import {
    c as C
} from "./live-stream.functions-1ssHhZcB.js";
import {
    n as ee,
    r as w
} from "./use-stage-ping-CcftNXBS.js";
import {
    d as T,
    f as te,
    h as ne,
    l as E,
    n as D,
    p as O,
    r as k,
    t as A,
    u as j
} from "./StageViewer-LK6tYHfx.js";
import {
    t as M
} from "./DerivAccountButton-DfLVxguz.js";
import {
    t as N
} from "./live._slug-BxxbWenk.js";
var P = e(t(), 1),
    F = n();

function re(e) {
    let [t, n] = (0, P.useState)(void 0);
    (0, P.useEffect)(() => {
        r.auth.getSession().then(({
            data: e
        }) => n(e.session?.user.id ?? null));
        let {
            data: e
        } = r.auth.onAuthStateChange((e, t) => n(t?.user.id ?? null));
        return () => e.subscription.unsubscribe()
    }, []);
    let i = o({
        queryKey: [`public-live-viewer`, t, e],
        enabled: !!t,
        queryFn: async () => {
            let [n, i] = await Promise.all([r.from(`profiles`).select(`full_name`).eq(`id`, t).maybeSingle(), e ? r.from(`live_streams`).select(`academy_id`).eq(`id`, e).maybeSingle() : Promise.resolve({
                data: null
            })]);
            return {
                id: t,
                name: n.data?.full_name ?? ``,
                academyId: i.data?.academy_id ?? null
            }
        }
    });
    return {
        ready: t !== void 0 && (!t || !i.isPending),
        viewer: t ? i.data ?? null : null,
        signedIn: !!t
    }
}

function I({
    streamId: e,
    slug: t,
    signedIn: n,
    onViewers: s,
    className: d
}) {
    let {
        locale: f
    } = c(), p = l(f).live.pub, m = l(f).live, g = a(u), v = o({
        queryKey: [`public-live-chat`, e],
        queryFn: () => g({
            data: {
                streamId: e
            }
        }),
        refetchInterval: 5e3
    }), y = (0, P.useRef)(s);
    y.current = s, (0, P.useEffect)(() => {
        let t = r.channel(`live-room-${e}`, {
            config: {
                presence: {
                    key: `anon-${Math.random().toString(36).slice(2)}`
                }
            }
        });
        return t.on(`presence`, {
            event: `sync`
        }, () => y.current(Object.keys(t.presenceState()).length)).subscribe(e => {
            e === `SUBSCRIBED` && t.track({
                at: Date.now()
            })
        }), () => {
            r.removeChannel(t)
        }
    }, [e]);
    let S = (v.data ?? []).filter(e => e.pinned);
    return (0, F.jsxs)(`aside`, {
        "data-testid": `live-chat`,
        className: b(`flex min-h-0 min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card`, d),
        children: [(0, F.jsxs)(`div`, {
            className: `flex items-center justify-between border-b border-border px-4 py-3`,
            children: [(0, F.jsx)(`p`, {
                className: `text-sm font-semibold`,
                children: m.chat
            }), (0, F.jsx)(`span`, {
                className: `text-xs text-muted-foreground`,
                children: p.readOnly
            })]
        }), S.length > 0 && (0, F.jsx)(`div`, {
            className: `max-h-24 shrink-0 space-y-1 overflow-y-auto border-b border-border bg-primary/5 px-4 py-2`,
            children: S.map(e => (0, F.jsxs)(`p`, {
                className: `flex items-start gap-2 text-sm break-words`,
                children: [(0, F.jsx)(_, {
                    className: `mt-0.5 h-3.5 w-3.5 shrink-0 text-primary`,
                    "aria-label": m.pinned
                }), (0, F.jsxs)(`span`, {
                    className: `min-w-0`,
                    children: [(0, F.jsx)(`span`, {
                        className: e.master ? `live-chat-master font-semibold` : `live-chat-name font-semibold`,
                        children: e.author_name
                    }), ` `, (0, F.jsx)(`span`, {
                        className: e.master ? `live-chat-master` : void 0,
                        children: e.body
                    })]
                })]
            }, e.id))
        }), (0, F.jsx)(w, {
            messages: v.data ?? [],
            empty: v.data ? (0, F.jsx)(`p`, {
                className: `text-xs text-muted-foreground`,
                children: p.noMessages
            }) : null
        }), (0, F.jsx)(`div`, {
            className: `shrink-0 border-t border-border p-3`,
            children: n ? (0, F.jsx)(`p`, {
                className: `text-xs text-muted-foreground`,
                children: p.commentHint
            }) : (0, F.jsx)(x, {
                asChild: !0,
                size: `sm`,
                className: `w-full`,
                children: (0, F.jsxs)(i, {
                    to: `/auth`,
                    search: {
                        academia: t
                    },
                    onClick: () => localStorage.setItem(`vigia-next`, `/live/${t}`),
                    children: [(0, F.jsx)(h, {
                        className: `h-4 w-4`
                    }), p.loginToComment]
                })
            })
        })]
    })
}

function L({
    data: e
}) {
    let {
        locale: t
    } = c(), n = l(t).live.pub;
    return (0, F.jsxs)(`section`, {
        className: `rounded-xl border border-border bg-card p-5 sm:p-6`,
        children: [(0, F.jsx)(`h2`, {
            className: `text-lg font-semibold sm:text-xl`,
            children: s(n.joinTitle, {
                name: e.academy.mentor || e.academy.name
            })
        }), (0, F.jsx)(`p`, {
            className: `mt-1 text-sm text-muted-foreground`,
            children: n.joinText
        }), (0, F.jsxs)(`div`, {
            className: `mt-4 grid gap-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-start`,
            children: [(0, F.jsx)(x, {
                asChild: !0,
                children: (0, F.jsx)(i, {
                    to: `/auth`,
                    search: {
                        registro: !0,
                        academia: e.academy.slug
                    },
                    children: n.join
                })
            }), (0, F.jsx)(M, {
                variant: `outline`
            })]
        })]
    })
}

function R({
    initial: e,
    slug: t
}) {
    let {
        locale: n
    } = c(), r = l(n).live, u = r.pub, p = a(f), _ = a(C), b = a(d), w = o({
        queryKey: [`public-live`, t],
        queryFn: () => p({
            data: {
                slug: t
            }
        }),
        initialData: e,
        refetchInterval: 15e3,
        staleTime: 1e4
    }).data ?? e, M = w.live, N = w.academy, {
        ready: R,
        viewer: z,
        signedIn: B
    } = re(M?.id ?? null), [V, H] = (0, P.useState)(0), [U, W] = (0, P.useState)(!1), [G, K] = (0, P.useState)(null), q = ne(G), J = S(!!z), Y = o({
        queryKey: [`public-live-gated`, M?.id, z?.id],
        enabled: !!M && M.access === `login` && !!z,
        retry: !1,
        queryFn: () => _({
            data: {
                streamId: M.id
            }
        })
    });
    (0, P.useEffect)(() => {
        if (!M || M.access !== `watch`) return;
        let e = `tc-live-enter-${M.id}`;
        sessionStorage.getItem(e) || (sessionStorage.setItem(e, `1`), b({
            data: {
                streamId: M.id
            }
        }).catch(() => void 0))
    }, [M?.id, M?.access, b]);
    let X = M?.access === `watch` ? w.whep : Y.data?.whep ?? null,
        Z = M?.access === `watch` ? w.iframe : Y.data?.url ?? null,
        Q = !!z?.academyId,
        ie = k(M && X ? M.id : null, !!z && Q && !Y.data?.locked),
        ae = !!M && M.access === `login`,
        $ = B ? Y.isError || R && !Q ? u.notMember : Y.data?.locked ? r.watchLocked : null : u.membersHint,
        oe = Math.max(0, V - 1);
    return (0, F.jsxs)(`div`, {
        className: `min-h-screen bg-background text-foreground`,
        children: [(0, F.jsxs)(`header`, {
            className: `mx-auto flex max-w-6xl items-center gap-3 px-4 py-4`,
            children: [N.logo && (0, F.jsx)(`img`, {
                src: N.logo,
                alt: ``,
                width: 40,
                height: 40,
                className: `h-10 w-10 shrink-0 rounded-lg object-contain`
            }), (0, F.jsx)(`p`, {
                className: `min-w-0 flex-1 truncate text-base font-semibold`,
                children: N.name
            }), M && (0, F.jsxs)(`span`, {
                className: `live-badge inline-flex shrink-0 items-center gap-1.5 rounded px-2 py-0.5 text-[11px] font-bold tracking-wide`,
                children: [(0, F.jsx)(`span`, {
                    className: `live-dot h-1.5 w-1.5 rounded-full`
                }), r.onAir.toUpperCase()]
            })]
        }), (0, F.jsxs)(`main`, {
            className: `mx-auto max-w-6xl space-y-5 pb-10 sm:px-4`,
            children: [M ? (0, F.jsx)(F.Fragment, {
                children: (0, F.jsxs)(`div`, {
                    ref: K,
                    style: q,
                    "data-testid": `live-room`,
                    className: E + ` max-lg:min-h-[calc(100dvh-4.5rem)]`,
                    children: [(0, F.jsx)(`div`, {
                        className: `relative aspect-video w-full overflow-hidden bg-black sm:rounded-xl sm:border sm:border-border ` + O,
                        children: X ? (0, F.jsx)(g, {
                            url: X,
                            title: M.title,
                            silenced: U,
                            hostMuted: ie,
                            hostName: M.hostName
                        }) : Z ? (0, F.jsx)(`iframe`, {
                            title: M.title,
                            src: `${Z}?autoplay=true`,
                            className: `absolute inset-0 h-full w-full`,
                            allow: `accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture`,
                            allowFullScreen: !0
                        }) : ae && $ ? (0, F.jsx)(`div`, {
                            className: `absolute inset-0 grid place-items-center p-6 text-center text-white`,
                            children: (0, F.jsxs)(`div`, {
                                children: [(0, F.jsx)(m, {
                                    className: `mx-auto h-10 w-10 text-primary`
                                }), (0, F.jsx)(`p`, {
                                    className: `mt-2 font-semibold`,
                                    children: u.membersOnly
                                }), (0, F.jsx)(`p`, {
                                    className: `mt-1 text-sm text-white/70`,
                                    children: $
                                }), B ? Y.data?.locked ? (0, F.jsx)(x, {
                                    asChild: !0,
                                    size: `sm`,
                                    className: `mt-3`,
                                    children: (0, F.jsx)(i, {
                                        to: `/dashboard/suscripcion`,
                                        children: r.watchLockedGo
                                    })
                                }) : null : (0, F.jsx)(x, {
                                    asChild: !0,
                                    size: `sm`,
                                    className: `mt-3`,
                                    children: (0, F.jsxs)(i, {
                                        to: `/auth`,
                                        search: {
                                            academia: t
                                        },
                                        onClick: () => localStorage.setItem(`vigia-next`, `/live/${t}`),
                                        children: [(0, F.jsx)(h, {
                                            className: `h-4 w-4`
                                        }), u.signIn]
                                    })
                                })]
                            })
                        }) : (0, F.jsx)(`p`, {
                            role: `status`,
                            className: `absolute inset-0 grid place-items-center p-6 text-center text-sm text-white/80`,
                            children: r.connecting
                        })
                    }), (0, F.jsxs)(`div`, {
                        className: te,
                        children: [(0, F.jsxs)(`div`, {
                            className: `grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 px-4 sm:px-0`,
                            children: [(0, F.jsxs)(`div`, {
                                className: `min-w-0`,
                                children: [(0, F.jsx)(`h1`, {
                                    className: `text-lg font-semibold break-words sm:text-xl`,
                                    children: M.title
                                }), M.hostName && (0, F.jsx)(`p`, {
                                    "data-testid": `live-host`,
                                    className: `text-sm text-muted-foreground`,
                                    children: M.hostName
                                })]
                            }), (0, F.jsxs)(`span`, {
                                className: `flex shrink-0 items-center gap-1 text-sm text-muted-foreground`,
                                children: [(0, F.jsx)(y, {
                                    className: `h-4 w-4`
                                }), s(u.watching, {
                                    n: oe
                                })]
                            })]
                        }), X && (0, F.jsx)(`div`, {
                            className: `px-4 sm:px-0`,
                            children: z && Q && !Y.data?.locked ? (0, F.jsx)(D, {
                                streamId: M.id,
                                onFloor: W,
                                locked: J.expired
                            }) : (0, F.jsx)(A, {
                                streamId: M.id
                            })
                        })]
                    }), (0, F.jsx)(`div`, {
                        className: j + ` px-4 pb-3 sm:px-0 lg:pb-0`,
                        children: z && Q ? (0, F.jsx)(ee, {
                            streamId: M.id,
                            academyId: z.academyId,
                            userId: z.id,
                            className: T,
                            authorName: z.name,
                            open: !0,
                            canWrite: !J.expired,
                            onViewers: H
                        }) : M.access === `watch` ? (0, F.jsx)(I, {
                            className: T,
                            streamId: M.id,
                            slug: t,
                            signedIn: B,
                            onViewers: H
                        }) : null
                    })]
                })
            }) : (0, F.jsxs)(`section`, {
                className: `mx-4 rounded-xl border border-border bg-card p-8 text-center sm:mx-0`,
                children: [(0, F.jsx)(v, {
                    className: `mx-auto h-8 w-8 text-primary`
                }), (0, F.jsx)(`h1`, {
                    className: `mt-3 text-xl font-semibold`,
                    children: u.offline
                }), (0, F.jsx)(`p`, {
                    className: `mt-1 text-sm text-muted-foreground`,
                    children: s(u.offlineHint, {
                        name: N.name
                    })
                })]
            }), !M && w.recording && (0, F.jsxs)(`section`, {
                className: `space-y-2`,
                children: [(0, F.jsxs)(`h2`, {
                    className: `px-4 text-sm font-semibold sm:px-0`,
                    children: [u.lastRecording, `: `, w.recording.title]
                }), (0, F.jsx)(`div`, {
                    className: `relative aspect-video w-full overflow-hidden bg-black sm:rounded-xl sm:border sm:border-border`,
                    children: (0, F.jsx)(`iframe`, {
                        title: w.recording.title,
                        src: w.recording.url,
                        loading: `lazy`,
                        className: `absolute inset-0 h-full w-full`,
                        allow: `accelerometer; gyroscope; encrypted-media; picture-in-picture`,
                        allowFullScreen: !0
                    })
                })]
            }), (0, F.jsx)(`div`, {
                className: `px-4 sm:px-0`,
                children: (0, F.jsx)(L, {
                    data: w
                })
            })]
        })]
    })
}

function z() {
    let e = p.useLoaderData(),
        {
            slug: t
        } = p.useParams();
    return e ? (0, F.jsx)(R, {
        initial: e,
        slug: t
    }) : (0, F.jsx)(N, {})
}
export {
    z as component
};