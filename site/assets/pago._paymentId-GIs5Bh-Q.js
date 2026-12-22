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
    n as a
} from "./useNavigate-DZKTlhbu.js";
import {
    t as o
} from "./useServerFn-DeGsIdPT.js";
import {
    t as s
} from "./useQuery-DZX1ORc6.js";
import {
    m as c
} from "./locale-C6Q0WA3I.js";
import {
    a as l
} from "./i18n-2qSmU8WZ.js";
import {
    t as u
} from "./circle-check-IMNTL8B6.js";
import {
    t as d
} from "./circle-x-DQeQ-d9w.js";
import {
    t as f
} from "./clock-DUr4FZmr.js";
import {
    t as p
} from "./copy-lYOH-T7J.js";
import {
    t as m
} from "./search-58ec5HxR.js";
import {
    t as h
} from "./triangle-alert-C8-780wK.js";
import {
    t as g
} from "./upload-CTOnM6lB.js";
import {
    t as _
} from "./button-D_zBAAAP.js";
import {
    t as v
} from "./input-Dd2LDwMy.js";
import {
    t as y
} from "./pago._paymentId-DZZ1i7yc.js";
import {
    t as b
} from "./label-CV-cQwek.js";
import {
    i as x,
    n as S,
    r as C
} from "./vigia-pay.functions-CXsJSC6c.js";
import {
    t as w
} from "./esm-kPXZEgxX.js";
var T = e(t()),
    E = n(),
    D = [`image/jpeg`, `image/png`, `application/pdf`];

function O(e, t) {
    navigator.clipboard.writeText(e).then(() => r.success(`${t} copiado`), () => r.error(c.s2f74d16dfc16))
}

function k(e) {
    let [t, n] = (0, T.useState)(() => Date.now());
    return (0, T.useEffect)(() => {
        let e = setInterval(() => n(Date.now()), 1e3);
        return () => clearInterval(e)
    }, []), e ? Math.max(0, Math.floor((Date.parse(e) - t) / 1e3)) : null
}

function A(e) {
    return new Promise((t, n) => {
        let r = new FileReader;
        r.onload = () => t(String(r.result).split(`,`)[1] ?? ``), r.onerror = () => n(r.error), r.readAsDataURL(e)
    })
}

function j() {
    let {
        _tx: e,
        _intl: t,
        number: n,
        locale: j
    } = l(), {
        paymentId: N
    } = y.useParams(), P = a(), F = o(S), I = o(x), L = o(C), R = s({
        queryKey: [`vigia-payment`, N],
        queryFn: () => F({
            data: {
                id: N
            }
        }),
        refetchInterval: e => {
            let t = e.state.data?.payment?.status;
            return t && [`paid`, `rejected`, `expired`].includes(t) ? !1 : 1e4
        }
    }), z = R.data?.payment, B = k(z?.quote_expires_at), [V, H] = (0, T.useState)(null), [U, W] = (0, T.useState)(``), [G, K] = (0, T.useState)(!1);
    async function q() {
        if (V) {
            if (!D.includes(V.type)) {
                r.error(e(`Sube una imagen JPG, PNG o un PDF`));
                return
            }
            if (V.size > 9437184) {
                r.error(e(c.s9fa5e9f8233b));
                return
            }
            K(!0);
            try {
                let t = await I({
                    data: {
                        id: N,
                        imagen_b64: await A(V),
                        tipo: V.type,
                        nombre_archivo: V.name.slice(0, 120),
                        ...U.trim() ? {
                            txid: U.trim()
                        } : {}
                    }
                });
                t.ok ? (r.success(e(c.s712318bf782d)), await R.refetch()) : r.error(e(t.error))
            } catch {
                r.error(e(c.s021722729690))
            } finally {
                K(!1)
            }
        }
    }
    async function J() {
        if (!z) return;
        let t = z.plan_id ?? (Number(z.months) === 12 ? `anual` : `mensual`),
            n = {
                "USDT|TRON (TRC20)": `usdt_trc20`,
                "USDT|Ethereum (ERC20)": `usdt_erc20`,
                BTC: `btc`,
                ETH: `eth`
            } [z.pay_currency === `USDT` ? `USDT|${z.pay_network}` : String(z.pay_currency)];
        if (!n) {
            P({
                to: `/pagar/$planId`,
                params: {
                    planId: t
                }
            });
            return
        }
        K(!0);
        let i = await L({
            data: {
                planId: t,
                medio: n
            }
        }).catch(() => null);
        if (K(!1), !i?.ok) {
            r.error(e(i?.error ?? c.sbc4cd7675cae));
            return
        }
        P({
            to: `/pago/$paymentId`,
            params: {
                paymentId: i.paymentId
            }
        })
    }
    if (!z) return (0, E.jsx)(M, {
        children: (0, E.jsx)(`p`, {
            className: `text-muted-foreground`,
            children: e(R.isLoading ? `Cargando…` : `No encontramos este pago.`)
        })
    });
    let Y = z.status;
    if (Y === `paid`) return (0, E.jsxs)(M, {
        children: [(0, E.jsx)(u, {
            className: `mx-auto h-14 w-14 text-profit`
        }), (0, E.jsx)(`h1`, {
            className: `text-2xl font-extrabold`,
            children: `Pago verificado`
        }), (0, E.jsx)(`p`, {
            className: `text-muted-foreground`,
            children: e(c.sc89cd308217c)
        }), (0, E.jsx)(_, {
            asChild: !0,
            size: `lg`,
            children: (0, E.jsx)(i, {
                to: `/dashboard/suscripcion`,
                children: e(c.sbd467cfa0eec)
            })
        })]
    });
    if (Y === `reported`) return (0, E.jsxs)(M, {
        children: [(0, E.jsx)(f, {
            className: `mx-auto h-14 w-14 animate-pulse text-gold`
        }), (0, E.jsx)(`h1`, {
            className: `text-2xl font-extrabold`,
            children: e(c.sdf1ac299ce0d)
        }), (0, E.jsx)(`p`, {
            className: `text-muted-foreground`,
            children: e(c.s05dd3be382f6)
        })]
    });
    if (Y === `review`) return (0, E.jsxs)(M, {
        children: [(0, E.jsx)(m, {
            className: `mx-auto h-14 w-14 text-gold`
        }), (0, E.jsx)(`h1`, {
            className: `text-2xl font-extrabold`,
            children: e(c.s95115b3c0dbc)
        }), (0, E.jsx)(`p`, {
            className: `text-muted-foreground`,
            children: e(c.s5fca80d28f5c)
        })]
    });
    if (Y === `rejected`) return (0, E.jsxs)(M, {
        children: [(0, E.jsx)(d, {
            className: `mx-auto h-14 w-14 text-loss`
        }), (0, E.jsx)(`h1`, {
            className: `text-2xl font-extrabold`,
            children: e(c.s0410ab53b7ca)
        }), e(z.provider_reason && (0, E.jsx)(`p`, {
            className: `text-muted-foreground`,
            children: e(z.provider_reason)
        })), (0, E.jsx)(`p`, {
            className: `text-sm text-muted-foreground`,
            children: e(c.s9d66855efbae)
        })]
    });
    if (Y === `expired` || Y === `error`) return (0, E.jsxs)(M, {
        children: [(0, E.jsx)(h, {
            className: `mx-auto h-14 w-14 text-gold`
        }), (0, E.jsx)(`h1`, {
            className: `text-2xl font-extrabold`,
            children: e(c.s2b5c89085ece)
        }), (0, E.jsx)(_, {
            size: `lg`,
            disabled: G,
            onClick: J,
            children: e(c.sb526921020c3)
        })]
    });
    let X = B === 0;
    return (0, E.jsxs)(`div`, {
        className: `mx-auto max-w-lg space-y-5 px-4 py-10`,
        children: [(0, E.jsxs)(`div`, {
            className: `text-center`,
            children: [(0, E.jsx)(`p`, {
                className: `text-sm text-muted-foreground`,
                children: e(c.s037b451a1db3)
            }), (0, E.jsxs)(`button`, {
                type: `button`,
                onClick: () => O(String(z.pay_amount), `Monto`),
                className: `mt-1 inline-flex items-center gap-2 font-mono text-4xl font-extrabold text-primary`,
                children: [e(z.pay_amount), ` `, e(z.pay_currency), (0, E.jsx)(p, {
                    className: `h-5 w-5`
                })]
            }), (0, E.jsxs)(`p`, {
                className: `mx-auto mt-2 w-fit rounded-full bg-gold/15 px-3 py-1 text-sm font-bold text-gold`,
                children: [`Red `, e(z.pay_network)]
            })]
        }), (0, E.jsx)(`div`, {
            className: `flex justify-center rounded-2xl bg-card p-5 shadow-card`,
            children: (0, E.jsx)(w, {
                value: String(z.pay_address),
                size: 200,
                marginSize: 2,
                className: `rounded-xl`
            })
        }), (0, E.jsxs)(`div`, {
            className: `space-y-2`,
            children: [(0, E.jsx)(b, {
                children: e(c.s04f478b2e661)
            }), (0, E.jsxs)(`div`, {
                className: `flex gap-2`,
                children: [(0, E.jsx)(v, {
                    readOnly: !0,
                    value: String(z.pay_address),
                    className: `font-mono text-xs`
                }), (0, E.jsx)(_, {
                    variant: `outline`,
                    onClick: () => O(String(z.pay_address), c.s04f478b2e661),
                    children: (0, E.jsx)(p, {
                        className: `h-4 w-4`
                    })
                })]
            })]
        }), e(z.pay_notice && (0, E.jsx)(`p`, {
            className: `rounded-xl border border-gold/40 bg-gold/10 p-4 text-sm`,
            children: e(z.pay_notice)
        })), (0, E.jsx)(`div`, {
            className: `text-center text-sm text-muted-foreground`,
            children: e(X ? (0, E.jsx)(_, {
                disabled: G,
                onClick: J,
                children: e(c.saa11880a2fc4)
            }) : B !== null && (0, E.jsxs)(E.Fragment, {
                children: [e(c.s1e662fa7b0f0), (0, E.jsxs)(`span`, {
                    className: `font-mono font-bold text-foreground`,
                    children: [e(Math.floor(B / 60)), `:`, e(String(B % 60).padStart(2, `0`))]
                })]
            }))
        }), (0, E.jsxs)(`div`, {
            className: `space-y-3 rounded-2xl border bg-card p-5 shadow-card`,
            children: [(0, E.jsx)(`p`, {
                className: `font-bold`,
                children: e(c.s98a71a37de83)
            }), (0, E.jsx)(v, {
                type: `file`,
                accept: `image/jpeg,image/png,application/pdf`,
                onChange: e => H(e.target.files?.[0] ?? null)
            }), (0, E.jsxs)(`div`, {
                className: `space-y-1`,
                children: [(0, E.jsx)(b, {
                    htmlFor: `txid`,
                    children: e(c.s23d5a96a1b65)
                }), (0, E.jsx)(v, {
                    id: `txid`,
                    value: U,
                    onChange: e => W(e.target.value),
                    className: `font-mono text-xs`
                })]
            }), (0, E.jsxs)(_, {
                className: `w-full`,
                size: `lg`,
                disabled: !V || G,
                onClick: q,
                children: [(0, E.jsx)(g, {
                    className: `h-4 w-4`
                }), e(G ? `Enviando…` : c.s37df66aab397)]
            }), (0, E.jsx)(`p`, {
                className: `text-xs text-muted-foreground`,
                children: e(c.sf5c1f5573699)
            })]
        })]
    })
}

function M({
    children: e
}) {
    let {
        _tx: t,
        _intl: n,
        number: r,
        locale: i
    } = l();
    return (0, E.jsx)(`div`, {
        className: `mx-auto flex min-h-screen max-w-md flex-col justify-center gap-4 px-4 text-center`,
        children: t(e)
    })
}
export {
    j as component
};