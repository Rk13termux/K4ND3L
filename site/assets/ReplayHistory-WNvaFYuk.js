import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t
} from "./useServerFn-DeGsIdPT.js";
import {
    t as n
} from "./useQuery-DZX1ORc6.js";
import {
    m as r
} from "./locale-C6Q0WA3I.js";
import {
    a as i
} from "./i18n-2qSmU8WZ.js";
import {
    l as a,
    n as o,
    p as s,
    r as c,
    u as l
} from "./types-BUT_bzqT.js";
import {
    r as u
} from "./chart-symbols-BlWr28Ed.js";
import {
    n as d
} from "./replay.functions-DKOcGGNs.js";
var f = e(),
    p = l({
        count: a(),
        wins: a(),
        losses: a(),
        winRate: a(),
        profitFactor: a().nullable(),
        noLosses: c(),
        netUsd: a(),
        netR: a(),
        maxWins: a(),
        maxLosses: a(),
        outsideMethod: o(s()),
        methodChecked: c()
    });

function m({
    courseId: e,
    academyId: a
}) {
    let {
        _tx: o,
        _intl: s,
        number: c,
        locale: l
    } = i(), m = t(d), h = e ? {
        courseId: e
    } : a ? {
        academyId: a
    } : {}, g = n({
        queryKey: [`replay-sessions`, h],
        queryFn: () => m({
            data: h
        }),
        refetchInterval: 6e4
    }), _ = (g.data ?? []).flatMap(e => {
        let t = p.safeParse(e.report);
        return t.success ? [{
            ...e,
            report: t.data
        }] : []
    }), v = _.length ? _.reduce((e, t) => e + t.report.winRate, 0) / _.length : 0;
    return (0, f.jsxs)(`section`, {
        className: `mt-6 min-w-0 border-t border-border pt-5`,
        "aria-label": o(r.s07b84f6316ba),
        children: [(0, f.jsxs)(`div`, {
            className: `mb-3 flex flex-wrap items-center justify-between gap-2`,
            children: [(0, f.jsx)(`h2`, {
                className: `text-lg font-semibold`,
                children: o(e || a ? r.saba1348061a1 : r.s07b84f6316ba)
            }), (0, f.jsxs)(`span`, {
                className: `text-xs text-muted-foreground`,
                children: [o(_.length), ` `, ` `, o(r.s25881caa233e), o((e || a) && _.length > 0 ? ` · acierto medio ${c(v,1)} %` : ``)]
            })]
        }), o(g.isPending ? (0, f.jsx)(`p`, {
            className: `text-sm text-muted-foreground`,
            children: o(r.s59322363ea69)
        }) : g.isError ? (0, f.jsx)(`p`, {
            role: `alert`,
            className: `text-sm text-destructive`,
            children: o(r.s60746282576f)
        }) : _.length ? (0, f.jsx)(`div`, {
            className: `overflow-x-auto`,
            children: (0, f.jsxs)(`table`, {
                className: `w-full min-w-[560px] text-left text-xs`,
                children: [(0, f.jsx)(`thead`, {
                    className: `text-muted-foreground`,
                    children: (0, f.jsx)(`tr`, {
                        children: o([e || a ? r.s7a3b082a0f69 : r.sbcc476092dcf, r.s3b535d1ca8be, r.s5d75e579d86a, r.scfc12b76fde6, r.s5e412d287b17, r.s5252365e0a43, r.s6df265f35fc9].map(e => (0, f.jsx)(`th`, {
                            className: `border-b py-3 pr-4 font-medium`,
                            children: o(e)
                        }, e)))
                    })
                }), (0, f.jsx)(`tbody`, {
                    children: o(_.map(t => (0, f.jsxs)(`tr`, {
                        children: [(0, f.jsx)(`td`, {
                            className: `border-b py-3 pr-4`,
                            children: o(e || a ? t.student : new Date(t.created_at).toLocaleDateString(s))
                        }), (0, f.jsxs)(`td`, {
                            className: `border-b pr-4`,
                            children: [u(t.symbol).name, ` · `, o(t.timeframe)]
                        }), (0, f.jsxs)(`td`, {
                            className: `border-b pr-4`,
                            children: [o(t.report.count), ` · `, o(t.report.wins), ` `, ` `, o(r.s4c1d94c0d801), ` `, o(t.report.losses), ` `, ` `, o(r.s511993d3c997)]
                        }), (0, f.jsxs)(`td`, {
                            className: `border-b pr-4`,
                            children: [o(c(t.report.winRate, 1)), ` %`]
                        }), (0, f.jsx)(`td`, {
                            className: `border-b pr-4`,
                            children: o(t.report.noLosses ? `∞` : c(t.report.profitFactor, 2) ?? `—`)
                        }), (0, f.jsxs)(`td`, {
                            className: `border-b pr-4 font-mono ${t.report.netUsd>=0?`text-profit`:`text-loss`}`,
                            children: [o(c(t.report.netUsd, 2)), ` / `, o(c(t.report.netR, 2)), ` `, ` `, o(r.s06576556d1ad)]
                        }), (0, f.jsx)(`td`, {
                            className: `border-b`,
                            children: o(t.report.methodChecked ? t.report.outsideMethod.length : r.s782bf81284dc)
                        })]
                    }, t.id)))
                })]
            })
        }) : (0, f.jsx)(`p`, {
            className: `text-sm text-muted-foreground`,
            children: o(r.sfa99fd275f6a)
        }))]
    })
}
export {
    m as t
};