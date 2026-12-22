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
    a as c
} from "./i18n-2qSmU8WZ.js";
import {
    t as l
} from "./panel-B45SdA5N.js";
import {
    t as u
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as d
} from "./bell-CDn1uUX_.js";
import {
    t as f
} from "./download-DxkM6OZh.js";
import {
    t as p
} from "./smartphone-D6tb1E6c.js";
import {
    t as m
} from "./button-D_zBAAAP.js";
import {
    t as h
} from "./switch-8LafqpRW.js";
import {
    a as g,
    i as _,
    o as v,
    s as y,
    t as b
} from "./push.functions-DNZ_Qd00.js";
var x = u(`bell-off`, [
        [`path`, {
            d: `M10.268 21a2 2 0 0 0 3.464 0`,
            key: `vwvbt9`
        }],
        [`path`, {
            d: `M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742`,
            key: `178tsu`
        }],
        [`path`, {
            d: `m2 2 20 20`,
            key: `1ooewy`
        }],
        [`path`, {
            d: `M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05`,
            key: `1hqiys`
        }]
    ]),
    S = e(t(), 1),
    C = () => window.matchMedia(`(display-mode: standalone)`).matches || navigator.standalone === !0,
    w = () => /iphone|ipad|ipod/i.test(navigator.userAgent);

function T(e) {
    return e.ios && !e.standalone ? `ios-install` : e.serviceWorker && e.pushManager && e.notification ? `ok` : `unsupported`
}

function E() {
    return T({
        ios: w(),
        standalone: C(),
        serviceWorker: `serviceWorker` in navigator,
        pushManager: `PushManager` in window,
        notification: `Notification` in window
    })
}
var D = `/push-sw.js`,
    O = e => {
        let t = atob(e.replace(/-/g, `+`).replace(/_/g, `/`).padEnd(Math.ceil(e.length / 4) * 4, `=`));
        return Uint8Array.from(t, e => e.charCodeAt(0))
    };
async function k() {
    return await (await navigator.serviceWorker.getRegistration(D))?.pushManager.getSubscription() ?? null
}
async function A(e) {
    if (await Notification.requestPermission() !== `granted`) return null;
    let t = await navigator.serviceWorker.register(D, {
        scope: `/`
    });
    await navigator.serviceWorker.ready;
    let n = (await t.pushManager.getSubscription() ?? await t.pushManager.subscribe({
        userVisibleOnly: !0,
        applicationServerKey: O(e)
    })).toJSON();
    return !n.endpoint || !n.keys?.p256dh || !n.keys.auth ? null : {
        endpoint: n.endpoint,
        p256dh: n.keys.p256dh,
        auth: n.keys.auth
    }
}
async function j() {
    let e = await k(),
        t = e?.endpoint ?? null;
    return await e?.unsubscribe(), t
}

function M() {
    let e = navigator.userAgent,
        t = /iphone|ipad/i.test(e) ? `iPhone` : /android/i.test(e) ? `Android` : /windows/i.test(e) ? `Windows` : /mac/i.test(e) ? `Mac` : `Linux`,
        n = /edg\//i.test(e) ? `Edge` : /chrome|crios/i.test(e) ? `Chrome` : /firefox|fxios/i.test(e) ? `Firefox` : /safari/i.test(e) ? `Safari` : ``;
    return `${t}${n?` · ${n}`:``}`
}
var N = n(),
    P = [`signals`, `lives`, `membership`],
    F = `tradecampus-live-push-explained-v1`;

function I({
    className: e = ``,
    liveOnly: t = !1
}) {
    let {
        locale: n
    } = c(), u = l(n).app, T = s(), [D, O] = (0, S.useState)({
        state: `loading`
    }), [I, L] = (0, S.useState)(null), [R, z] = (0, S.useState)(!0), B = async () => {
        let e = E(),
            t = e === `ok` ? await k().catch(() => null) : null;
        O({
            state: `ready`,
            support: e,
            permission: e === `ok` ? Notification.permission : `default`,
            endpoint: t?.endpoint ?? null,
            standalone: C(),
            ios: w()
        })
    };
    (0, S.useEffect)(() => {
        try {
            z(window.localStorage.getItem(F) !== null)
        } catch {
            z(!1)
        }
        B();
        let e = e => {
                e.preventDefault(), L(e)
            },
            t = () => {
                L(null), B()
            };
        return window.addEventListener(`beforeinstallprompt`, e), window.addEventListener(`appinstalled`, t), () => {
            window.removeEventListener(`beforeinstallprompt`, e), window.removeEventListener(`appinstalled`, t)
        }
    }, []);
    let V = i(b),
        H = i(g),
        U = i(y),
        W = i(_),
        G = i(v),
        K = a({
            queryKey: [`push-state`],
            queryFn: () => V(),
            enabled: D.state === `ready` && D.support === `ok`
        }),
        q = o({
            mutationFn: async () => {
                if (!K.data) throw Error(u.failed);
                let e = await A(K.data.publicKey);
                return e ? (await H({
                    data: {
                        ...e,
                        device: M(),
                        locale: n
                    }
                }), !0) : !1
            },
            onSuccess: async e => {
                await B(), await T.invalidateQueries({
                    queryKey: [`push-state`]
                }), e && r.success(u.on)
            },
            onError: () => {
                B(), r.error(u.failed)
            }
        }),
        J = o({
            mutationFn: async () => {
                let e = await j();
                e && await W({
                    data: {
                        endpoint: e
                    }
                })
            },
            onSuccess: async () => {
                await B(), await T.invalidateQueries({
                    queryKey: [`push-state`]
                }), r.success(u.offDone)
            },
            onError: () => r.error(u.failed)
        }),
        Y = o({
            mutationFn: () => G(),
            onSuccess: e => e.sent ? r.success(u.testSent) : r.error(u.testNone),
            onError: () => r.error(u.testNone)
        });
    if (D.state === `loading`) return null;
    let X = K.data?.devices.find(e => e.endpoint === D.endpoint) ?? null,
        Z = D.permission === `granted` && !!X,
        Q = t ? [`lives`] : P,
        $ = e => {
            try {
                window.localStorage.setItem(F, e ? `accepted` : `later`)
            } catch {}
            z(!0), e && q.mutate()
        },
        ee = (e, t) => {
            if (!X) return;
            let n = {
                signals: X.signals,
                lives: X.lives,
                membership: X.membership,
                [e]: t
            };
            T.setQueryData([`push-state`], e => e && {
                ...e,
                devices: e.devices.map(e => e.id === X.id ? {
                    ...e,
                    ...n
                } : e)
            }), U({
                data: {
                    endpoint: X.endpoint,
                    ...n
                }
            }).then(() => r.success(u.saved), () => {
                r.error(u.failed), T.invalidateQueries({
                    queryKey: [`push-state`]
                })
            })
        };
    return (0, N.jsxs)(`section`, {
        "aria-label": u.title,
        className: `grid gap-5 rounded-2xl border border-primary/30 bg-card p-5 shadow-card md:grid-cols-2 ${D.standalone?`md:grid-cols-1`:``} ${e}`,
        children: [!D.standalone && (0, N.jsxs)(`div`, {
            className: `min-w-0`,
            children: [(0, N.jsxs)(`h2`, {
                className: `flex items-center gap-2 font-semibold`,
                children: [(0, N.jsx)(p, {
                    className: `h-5 w-5 shrink-0 text-primary`
                }), u.title]
            }), (0, N.jsx)(`p`, {
                className: `mt-1 text-sm text-muted-foreground`,
                children: u.sub
            }), I ? (0, N.jsxs)(m, {
                className: `mt-4`,
                onClick: async () => {
                    await I.prompt(), await I.userChoice, L(null), B()
                },
                children: [(0, N.jsx)(f, {}), u.install]
            }) : D.ios ? (0, N.jsxs)(`div`, {
                className: `mt-3 text-sm`,
                children: [(0, N.jsx)(`p`, {
                    className: `font-medium`,
                    children: u.iosTitle
                }), (0, N.jsx)(`ol`, {
                    className: `mt-2 grid gap-1.5`,
                    children: u.ios.map((e, t) => (0, N.jsxs)(`li`, {
                        className: `flex items-start gap-2`,
                        children: [(0, N.jsx)(`span`, {
                            className: `grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary font-mono text-[11px] text-primary-foreground`,
                            children: t + 1
                        }), e]
                    }, e))
                })]
            }) : (0, N.jsx)(`p`, {
                className: `mt-3 text-sm text-muted-foreground`,
                children: u.otherHint
            })]
        }), (0, N.jsxs)(`div`, {
            className: `min-w-0`,
            children: [(0, N.jsxs)(`h2`, {
                className: `flex items-center gap-2 font-semibold`,
                children: [Z ? (0, N.jsx)(d, {
                    className: `h-5 w-5 shrink-0 text-profit`
                }) : (0, N.jsx)(x, {
                    className: `h-5 w-5 shrink-0 text-muted-foreground`
                }), u.notifTitle]
            }), D.support === `ok` ? D.permission === `denied` ? (0, N.jsxs)(N.Fragment, {
                children: [(0, N.jsx)(`p`, {
                    role: `status`,
                    className: `mt-2 text-sm font-medium text-loss`,
                    children: u.blocked
                }), (0, N.jsx)(`p`, {
                    className: `mt-1 text-sm text-muted-foreground`,
                    children: u.unblock
                })]
            }) : Z ? (0, N.jsxs)(N.Fragment, {
                children: [(0, N.jsx)(`p`, {
                    role: `status`,
                    className: `mt-1 text-sm text-profit`,
                    children: u.on
                }), (0, N.jsx)(`p`, {
                    className: `mt-3 text-xs font-medium text-muted-foreground`,
                    children: u.choose
                }), (0, N.jsx)(`ul`, {
                    className: `mt-2 grid gap-2`,
                    children: Q.map(e => (0, N.jsx)(`li`, {
                        children: (0, N.jsxs)(`label`, {
                            className: `flex min-h-10 cursor-pointer items-center justify-between gap-3 text-sm`,
                            children: [u[e], (0, N.jsx)(h, {
                                checked: X[e],
                                onCheckedChange: t => ee(e, t)
                            })]
                        })
                    }, e))
                }), (0, N.jsxs)(`div`, {
                    className: `mt-3 flex flex-wrap gap-2`,
                    children: [(0, N.jsx)(m, {
                        size: `sm`,
                        variant: `outline`,
                        disabled: Y.isPending,
                        onClick: () => Y.mutate(),
                        children: u.test
                    }), !t && (0, N.jsx)(m, {
                        size: `sm`,
                        variant: `ghost`,
                        disabled: J.isPending,
                        onClick: () => J.mutate(),
                        children: u.off
                    })]
                })]
            }) : !R && D.permission === "default" ? (0, N.jsxs)(`div`, {
                className: `mt-3 rounded-xl border border-primary/30 bg-primary/5 p-4`,
                children: [(0, N.jsx)(`p`, {
                    className: `text-sm font-medium`,
                    children: u.livePrompt
                }), (0, N.jsxs)(`div`, {
                    className: `mt-3 flex flex-wrap gap-2`,
                    children: [(0, N.jsx)(m, {
                        size: `sm`,
                        disabled: q.isPending || !K.data,
                        onClick: () => $(!0),
                        children: q.isPending ? u.enabling : u.yes
                    }), (0, N.jsx)(m, {
                        size: `sm`,
                        variant: `ghost`,
                        disabled: q.isPending,
                        onClick: () => $(!1),
                        children: u.notNow
                    })]
                })]
            }) : (0, N.jsxs)(m, {
                className: `mt-3`,
                disabled: q.isPending || !K.data,
                onClick: () => q.mutate(),
                children: [(0, N.jsx)(d, {}), q.isPending ? u.enabling : u.enable]
            }) : (0, N.jsx)(`p`, {
                className: `mt-2 text-sm text-muted-foreground`,
                children: D.support === `ios-install` ? u.iosNeedsInstall : u.unsupported
            })]
        })]
    })
}
export {
    I as t
};