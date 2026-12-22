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
} from "./useServerFn-DeGsIdPT.js";
import {
    t as a
} from "./useQuery-DZX1ORc6.js";
import {
    t as o
} from "./locale-C6Q0WA3I.js";
import {
    i as s
} from "./i18n-2qSmU8WZ.js";
import {
    t as c
} from "./arrow-right-B_83Z31W.js";
import {
    t as l
} from "./use-entitlement-5Ezer2vJ.js";
import {
    t as u
} from "./price-format-C3gM1W5A.js";
import {
    t as d
} from "./MembershipCard-Rg9HA03y.js";
import {
    t as f
} from "./use-account-choice-CoPfWvBo.js";
import {
    t as p
} from "./my-month-Bg-U2QR6.js";
import {
    l as m,
    n as h,
    r as g,
    t as _
} from "./BrunoNightSummary-rMKjiVlN.js";
import {
    r as v
} from "./use-media-BTs9hJDV.js";
var y = e(t(), 1),
    b = n(),
    x = 864e5,
    S = {
        steps: [0, 12, 8, 21, 34, 27, 15, 22, 41, 58, 49, 63, 71, 66, 84, 97, 91, 108, 128.4],
        days: 12,
        green: 67,
        streak: 4,
        brake: 38
    };

function C() {
    let {
        locale: e,
        fill: t
    } = s(), n = p(e), C = o[e], {
        ready: w,
        accountId: T,
        accounts: E
    } = f(!1), D = v(`(min-width: 1024px)`), O = (0, y.useMemo)(() => -new Date().getTimezoneOffset(), []), k = l(), A = i(m), j = a({
        queryKey: [`my-month`, T, null, O],
        enabled: !!T && k.can(`my_month`),
        staleTime: 6e4,
        queryFn: () => A({
            data: {
                account_id: T,
                month: null,
                tz: O
            }
        })
    }), M = w && !E.length, N = (0, y.useMemo)(() => {
        let e = Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), 1);
        return {
            curve: {
                total: S.steps[S.steps.length - 1],
                days: S.days,
                points: S.steps.map((t, n) => [e + n * x, t])
            },
            month: new Date(e).toISOString().slice(0, 7)
        }
    }, []), P = j.data ?? null;
    if (k.ready && !k.can(`my_month`)) return (0, b.jsx)(d, {
        compact: !0
    });
    if (!M && j.isError) return null;
    if (!M && !P) return (0, b.jsx)(`section`, {
        className: `mm`,
        "aria-busy": `true`,
        "aria-label": n.title,
        children: (0, b.jsx)(`div`, {
            className: `mm-skeleton is-card`
        })
    });
    let F = M ? N.curve : P.hero.mes,
        I = M ? {
            green: S.green,
            streak: S.streak,
            brake: S.brake
        } : P.rings,
        L = M ? S.days : P.cells.filter(e => e.count).length,
        R = M ? `USD` : P.currency,
        z = new Intl.DateTimeFormat(C, {
            month: `long`,
            year: `numeric`,
            timeZone: `UTC`
        }).format(new Date(`${M?N.month:P.month}-15T12:00:00Z`)),
        B = M ? F.points[F.points.length - 1][0] : Date.now();
    return (0, b.jsxs)(`section`, {
        className: `mm`,
        "aria-label": n.title,
        "data-testid": `home-month`,
        "data-sample": M ? `` : void 0,
        children: [(0, b.jsxs)(`div`, {
            className: `mm-hero is-card`,
            children: [(0, b.jsx)(g, {
                curve: F,
                end: B,
                reach: D ? .7 : .97,
                top: D ? .5 : .62
            }), (0, b.jsxs)(`div`, {
                className: `mm-hero-head`,
                children: [(0, b.jsx)(`span`, {
                    className: `mm-month`,
                    children: M ? n.title : `${n.title} · ${z}`
                }), (0, b.jsx)(`b`, {
                    className: `mm-total`,
                    "data-testid": `home-month-total`,
                    children: u(F.total, e, !0)
                }), (0, b.jsx)(`span`, {
                    className: `mm-sub`,
                    children: t(F.days === 1 ? n.days.one : n.days.other, {
                        cur: R,
                        n: F.days
                    })
                })]
            }), M && (0, b.jsx)(`span`, {
                className: `mm-sample`,
                children: n.sample
            }), (0, b.jsxs)(`div`, {
                className: `mm-rings`,
                children: [(0, b.jsx)(h, {
                    value: I.green === null ? null : I.green / 100,
                    text: I.green === null ? n.none : `${I.green}%`,
                    label: n.rings.green,
                    help: n.ringsHelp.green,
                    tone: `green`
                }), (0, b.jsx)(h, {
                    value: L ? I.streak / L : null,
                    text: String(I.streak),
                    label: n.rings.streak,
                    help: n.ringsHelp.streak,
                    tone: `blue`
                }), (0, b.jsx)(h, {
                    value: I.brake === null ? null : I.brake / 100,
                    text: I.brake === null ? n.none : `${I.brake}%`,
                    label: n.rings.brake,
                    help: n.ringsHelp.brake,
                    tone: I.brake !== null && I.brake >= 70 ? `amber` : `blue`
                })]
            }), (0, b.jsx)(r, {
                to: `/dashboard/mi-mes`,
                className: `mm-open`,
                "aria-label": n.open
            })]
        }), M && (0, b.jsx)(`div`, {
            className: `mm-go`,
            children: (0, b.jsxs)(r, {
                to: `/dashboard/cuenta`,
                className: `mm-link`,
                children: [n.goAccount, (0, b.jsx)(c, {
                    className: `h-4 w-4`
                })]
            })
        }), !M && (0, b.jsx)(_, {})]
    })
}
export {
    C as t
};