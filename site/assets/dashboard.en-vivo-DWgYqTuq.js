import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t as r
} from "./link-7VJ9-hJf.js";
import {
    t as i
} from "./useSelector-DZeiFFIE.js";
import {
    t as a
} from "./useRouter-BKyEUoUu.js";
import {
    t as o
} from "./useServerFn-DeGsIdPT.js";
import {
    t as s
} from "./useQuery-DZX1ORc6.js";
import {
    c as ee,
    m as c
} from "./locale-C6Q0WA3I.js";
import {
    a as l
} from "./i18n-2qSmU8WZ.js";
import {
    t as u
} from "./panel-B45SdA5N.js";
import {
    t as te
} from "./arrow-left-C5iNi338.js";
import {
    t as d
} from "./circle-play-YPA13Ixv.js";
import {
    t as f
} from "./lock-BRLSzuRK.js";
import {
    t as p
} from "./WhepPlayer-D2A9jLIe.js";
import {
    t as m
} from "./radio-D81zWVUc.js";
import {
    t as h
} from "./button-D_zBAAAP.js";
import {
    n as g
} from "./use-academy-DGQGQ2iS.js";
import {
    t as ne
} from "./dashboard.en-vivo-uwxaHI3X.js";
import {
    t as re
} from "./use-profile-DHP0gbI3.js";
import {
    n as _
} from "./StatCard-D2tzAnDU.js";
import {
    t as ie
} from "./use-entitlement-5Ezer2vJ.js";
import {
    c as ae
} from "./live-stream.functions-1ssHhZcB.js";
import {
    n as v
} from "./use-stage-ping-CcftNXBS.js";
import {
    c as y,
    f as b,
    h as x,
    i as S,
    l as C,
    m as w,
    n as T,
    p as E,
    r as D,
    s as O
} from "./StageViewer-LK6tYHfx.js";
import {
    t as k
} from "./LiveStatusBadge-B9kB3NaK.js";
import {
    t as A
} from "./use-live-now-DXe-JmCL.js";

function j() {
    let e = a();
    return i(e.stores.location, e => e.state.__TSR_index !== 0)
}
var M = e(t()),
    N = n();

function P() {
    let {
        _tx: e,
        _intl: t,
        number: n,
        locale: i
    } = l(), {
        data: P
    } = g(), {
        data: F
    } = re(), I = A(!!P?.belongs), [L, R] = (0, M.useState)(null), z = ne.useSearch().stream, B = I.data ?? [], V = B.find(e => e.id === L) ?? B.find(e => e.id === z) ?? I.live ?? B.find(e => e.status === `scheduled` && Date.parse(e.scheduled_at) > Date.now() - 36e5) ?? B.find(e => e.has_recording) ?? null, H = o(ae), [U, W] = (0, M.useState)(!1), G = !!V && V.status !== `ended`, [K, q] = (0, M.useState)(null), J = x(G ? null : K), Y = w(G), X = a(), oe = j(), se = () => {
        oe ? X.history.back() : X.navigate({
            to: `/dashboard`
        })
    }, Z = ie(), Q = s({
        queryKey: [`live-player`, V?.id, V?.status, V?.has_recording],
        enabled: !!V && (V.status === `live` || V.has_recording),
        queryFn: () => H({
            data: {
                streamId: V.id
            }
        })
    }), ce = D(V && V.status === `live` && Q.data?.whep && !Q.data.locked ? V.id : null, !0);
    if (!P?.belongs) return (0, N.jsxs)(N.Fragment, {
        children: [(0, N.jsx)(_, {
            title: e(c.s7a981c2defc3),
            subtitle: e(c.s1b1475849c11)
        }), (0, N.jsx)(`p`, {
            className: `text-sm text-muted-foreground`,
            children: e(c.s683c31801a27)
        })]
    });
    let $ = B.filter(e => e.id !== V?.id && (e.has_recording || e.status !== `ended`));
    return (0, N.jsxs)(N.Fragment, {
        children: [(0, N.jsx)(`div`, {
            className: V ? `max-lg:hidden` : void 0,
            children: (0, N.jsx)(_, {
                title: e(c.s7a981c2defc3),
                subtitle: e(ee(c.s714d421900cc, {
                    v0: P.belongs.name
                }))
            })
        }), e(V ? (0, N.jsxs)(`div`, {
            ref: q,
            style: G ? Y?.style : J,
            "data-testid": `live-room`,
            ...G ? {
                "data-live-immersive": ``,
                "data-keyboard": Y?.keyboard ? `true` : `false`
            } : {},
            className: C + (G ? ` ` + S : ` max-lg:min-h-[calc(100dvh-8.5rem-env(safe-area-inset-bottom))]`),
            children: [(0, N.jsx)(`div`, {
                className: `relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-background ` + E + (G ? ` ` + y : ``),
                children: e(Q.data?.locked ? (0, N.jsx)(`div`, {
                    className: `absolute inset-0 grid place-items-center p-6 text-center`,
                    children: (0, N.jsxs)(`div`, {
                        children: [(0, N.jsx)(f, {
                            className: `mx-auto h-10 w-10 text-primary`
                        }), (0, N.jsx)(`p`, {
                            className: `mt-2 font-semibold`,
                            children: u(i).live.watchLocked
                        }), (0, N.jsx)(h, {
                            asChild: !0,
                            size: `sm`,
                            className: `mt-3`,
                            children: (0, N.jsx)(r, {
                                to: `/dashboard/suscripcion`,
                                children: u(i).live.watchLockedGo
                            })
                        })]
                    })
                }) : Q.data?.whep ? (0, N.jsx)(p, {
                    url: Q.data.whep,
                    title: V.title,
                    silenced: U,
                    hostMuted: ce,
                    hostName: V.host_name
                }) : Q.data?.url ? (0, N.jsx)(`iframe`, {
                    title: e(V.title),
                    src: `${Q.data.url}?autoplay=true&muted=false`,
                    className: `absolute inset-0 h-full w-full`,
                    allow: `accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture`,
                    allowFullScreen: !0
                }) : (0, N.jsx)(`div`, {
                    className: `absolute inset-0 grid place-items-center p-6 text-center`,
                    children: (0, N.jsxs)(`div`, {
                        children: [(0, N.jsx)(d, {
                            className: `mx-auto h-10 w-10 text-primary`
                        }), (0, N.jsx)(`p`, {
                            className: `mt-2 font-semibold`,
                            children: e(V.status === c.se891e3709fb4 ? `Empieza ${new Date(V.scheduled_at).toLocaleString(t,{dateStyle:c.s20af41865769,timeStyle:c.sa0f4ea7d9149})}` : V.status === c.s98aadb37083e ? c.s8949a4ae7292 : c.s87b40988aa9c)
                        }), (0, N.jsx)(`p`, {
                            className: `text-xs text-muted-foreground`,
                            children: e(c.sf4f16b68875d)
                        })]
                    })
                }))
            }), (0, N.jsxs)(`div`, {
                "data-testid": `live-info`,
                className: b + (G ? ` ` + O : ``),
                children: [G && (0, N.jsx)(`button`, {
                    type: `button`,
                    "data-testid": `live-back`,
                    onClick: se,
                    "aria-label": u(i).live.leaveLive,
                    title: u(i).live.leaveLive,
                    className: `grid h-8 w-8 shrink-0 place-items-center rounded-md text-muted-foreground hover:text-foreground lg:hidden`,
                    children: (0, N.jsx)(te, {
                        className: `h-5 w-5`,
                        "aria-hidden": `true`
                    })
                }), (0, N.jsxs)(`div`, {
                    className: `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3` + (G ? ` max-lg:min-w-0 max-lg:flex-1 max-lg:gap-2` : ``),
                    children: [(0, N.jsxs)(`div`, {
                        className: `min-w-0`,
                        children: [(0, N.jsxs)(`h2`, {
                            className: `truncate font-semibold` + (G ? ` max-lg:text-sm` : ``),
                            children: [e(V.title), V.intensive ? ` · Intensivo` : V.premium_only ? ` · Premium` : ``]
                        }), V.host_name && (0, N.jsx)(`p`, {
                            className: `truncate text-xs text-muted-foreground` + (G ? ` max-lg:hidden` : ``),
                            children: V.host_name
                        }), e(V.instrument && (0, N.jsx)(`p`, {
                            className: `text-xs text-muted-foreground` + (G ? ` max-lg:hidden` : ``),
                            children: e(V.instrument)
                        }))]
                    }), (0, N.jsx)(k, {
                        status: V.status
                    })]
                }), V.status === `live` && Q.data?.whep && !Q.data.locked && (0, N.jsx)(T, {
                    streamId: V.id,
                    onFloor: W,
                    locked: !Z.can(`live_hand`) || !!Q.data?.locked
                }, `stage-${V.id}`)]
            }), e(F?.profile && (!Q.data?.locked || V.status !== `ended`) && (0, N.jsx)(`div`, {
                className: `relative flex min-h-[240px] min-w-0 flex-1 flex-col lg:col-start-2 lg:row-start-1 lg:block lg:min-h-0` + (G ? ` max-lg:min-h-[120px]` : ``),
                children: (0, N.jsx)(v, {
                    className: `min-h-0 flex-1 lg:absolute lg:inset-0` + (G ? ` max-lg:rounded-none max-lg:border-x-0 max-lg:border-b-0` : ``),
                    moderator: !!P.isOwner,
                    streamId: V.id,
                    academyId: P.belongs.id,
                    userId: F.profile.id,
                    authorName: F.profile.full_name ?? c.s7a3b082a0f69,
                    open: V.status !== `ended`,
                    canWrite: Z.can(`live_chat`) && !Q.data?.locked
                }, V.id)
            }))]
        }) : (0, N.jsxs)(`div`, {
            className: `rounded-xl border border-border bg-card p-8 text-center`,
            children: [(0, N.jsx)(m, {
                className: `mx-auto h-8 w-8 text-primary`
            }), (0, N.jsx)(`p`, {
                className: `mt-3 font-semibold`,
                children: e(c.seaf956e6fa02)
            }), (0, N.jsx)(`p`, {
                className: `text-sm text-muted-foreground`,
                children: e(c.sb05a787b5600)
            })]
        })), e($.length > 0 && (0, N.jsxs)(`section`, {
            className: `mt-8`,
            children: [(0, N.jsx)(`h3`, {
                className: `mb-3 text-sm font-semibold`,
                children: e(c.s3db63c9ec359)
            }), (0, N.jsx)(`div`, {
                className: `grid gap-2 sm:grid-cols-2 lg:grid-cols-3`,
                children: e($.map(n => (0, N.jsxs)(`button`, {
                    type: `button`,
                    onClick: () => R(n.id),
                    className: `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-lg border border-border bg-card p-3 text-left hover:border-primary`,
                    children: [(0, N.jsxs)(`span`, {
                        className: `min-w-0`,
                        children: [(0, N.jsxs)(`span`, {
                            className: `block truncate text-sm font-medium`,
                            children: [e(n.title), n.intensive ? ` · Intensivo` : n.premium_only ? ` · Premium` : ``, (n.premium_only || n.intensive) && !Z.can(`intensives`) && (0, N.jsx)(f, {
                                className: `ml-1 inline size-3`
                            })]
                        }), (0, N.jsx)(`span`, {
                            className: `text-xs text-muted-foreground`,
                            children: e(new Date(n.scheduled_at).toLocaleDateString(t))
                        })]
                    }), (0, N.jsx)(k, {
                        status: n.status
                    })]
                }, n.id)))
            })]
        }))]
    })
}
export {
    P as component
};