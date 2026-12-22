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
} from "./useMutation-CPeVjqYG.js";
import {
    n as o
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    m as s
} from "./locale-C6Q0WA3I.js";
import {
    a as c
} from "./i18n-2qSmU8WZ.js";
import {
    r as l
} from "./OwnerAcademyContext-f1Tcm-OK.js";
import {
    a as u,
    i as d,
    n as f,
    o as p,
    r as m,
    s as h
} from "./CommunityCoach-630AVQCT.js";
import {
    t as g
} from "./loader-circle-Dqkxx04a.js";
import {
    t as _
} from "./save-DGlje8Z4.js";
import {
    t as v
} from "./sliders-horizontal-BF4Xx3EO.js";
import {
    t as y
} from "./button-D_zBAAAP.js";
import {
    t as b
} from "./input-Dd2LDwMy.js";
import {
    t as x
} from "./MentorSignals-BZuqI2cW.js";
import {
    t as S
} from "./label-CV-cQwek.js";
import {
    n as C
} from "./StatCard-D2tzAnDU.js";
import {
    t as w
} from "./textarea-CgVLPPN2.js";
var T = e(t(), 1),
    E = n();

function D({
    academyId: e
}) {
    let {
        _tx: t,
        _intl: n,
        number: l,
        locale: b
    } = c(), x = m(e), C = o(), D = i(h), [k, A] = (0, T.useState)({
        drawdownPercent: 5,
        overleveragePercent: 1,
        inactiveDays: 7,
        offlineHours: 24,
        lossStreak: 3
    }), [j, M] = (0, T.useState)(() => Object.fromEntries(u.map(e => [e, p(e, `{nombre}`)])));
    (0, T.useEffect)(() => {
        let e = x.data?.settings;
        if (!e) return;
        A({
            drawdownPercent: Number(e.drawdown_percent),
            overleveragePercent: Number(e.overleverage_percent),
            inactiveDays: e.inactive_days,
            offlineHours: e.offline_hours,
            lossStreak: e.loss_streak
        });
        let t = e.templates;
        M(Object.fromEntries(u.map(e => [e, t[e] || p(e, `{nombre}`)])))
    }, [x.data]);
    let N = a({
            mutationFn: () => D({
                data: {
                    academyId: e,
                    ...k,
                    templates: j
                }
            }),
            onSuccess: () => {
                r.success(t(s.s5bce2385c987)), C.invalidateQueries({
                    queryKey: f(e).queryKey
                })
            },
            onError: e => r.error(t(e.message))
        }),
        P = e => t => A(n => ({
            ...n,
            [e]: Number(t)
        }));
    return (0, E.jsxs)(`section`, {
        className: `min-w-0 space-y-5 rounded-2xl border bg-card p-6 shadow-card`,
        "aria-labelledby": `coach-rules-title`,
        children: [(0, E.jsxs)(`div`, {
            children: [(0, E.jsxs)(`h2`, {
                id: `coach-rules-title`,
                className: `flex items-center gap-2 font-semibold`,
                children: [(0, E.jsx)(v, {
                    className: `h-4 w-4 text-primary`
                }), t(s.s617adb4b07a6)]
            }), (0, E.jsx)(`p`, {
                className: `mt-1 text-sm text-muted-foreground`,
                children: t(s.s3846a55e19da)
            })]
        }), (0, E.jsxs)(`div`, {
            className: `grid grid-cols-2 gap-4 lg:grid-cols-5`,
            children: [(0, E.jsx)(O, {
                label: t(s.sff78efe45121),
                value: k.drawdownPercent,
                onChange: P(`drawdownPercent`),
                max: 100,
                step: `0.1`
            }), (0, E.jsx)(O, {
                label: t(s.sb963cd0718da),
                value: k.overleveragePercent,
                onChange: P(`overleveragePercent`),
                max: 100,
                step: `0.1`
            }), (0, E.jsx)(O, {
                label: t(s.sfbb2fb9b7a35),
                value: k.inactiveDays,
                onChange: P(`inactiveDays`),
                max: 90
            }), (0, E.jsx)(O, {
                label: t(s.s709a6683cadb),
                value: k.offlineHours,
                onChange: P(`offlineHours`),
                max: 168
            }), (0, E.jsx)(O, {
                label: t(s.scd8d397220d9),
                value: k.lossStreak,
                onChange: P(`lossStreak`),
                max: 20
            })]
        }), (0, E.jsxs)(`details`, {
            className: `rounded-xl border`,
            children: [(0, E.jsx)(`summary`, {
                className: `cursor-pointer p-4 text-sm font-medium`,
                children: t(s.sa9ad9ee7fa4c)
            }), (0, E.jsx)(`div`, {
                className: `grid gap-4 border-t p-4 lg:grid-cols-2`,
                children: t(u.map(e => (0, E.jsxs)(`div`, {
                    children: [(0, E.jsx)(S, {
                        htmlFor: `template-${e}`,
                        children: t(d[e])
                    }), (0, E.jsx)(w, {
                        id: `template-${e}`,
                        rows: 4,
                        maxLength: 500,
                        className: `mt-2 text-sm`,
                        value: j[e],
                        onChange: t => M(n => ({
                            ...n,
                            [e]: t.target.value
                        }))
                    }), (0, E.jsxs)(`p`, {
                        className: `mt-1 text-xs text-muted-foreground`,
                        children: [t(s.s299716bc1a92), ` `, t(s.sc9b6a534bb90), ` `, ` `, t(s.s2956ed10a148)]
                    })]
                }, e)))
            })]
        }), (0, E.jsx)(`div`, {
            className: `flex justify-end`,
            children: (0, E.jsxs)(y, {
                onClick: () => N.mutate(),
                disabled: N.isPending || x.isPending,
                children: [t(N.isPending ? (0, E.jsx)(g, {
                    className: `animate-spin`
                }) : (0, E.jsx)(_, {})), t(s.s7fd045c796ee)]
            })
        })]
    })
}

function O({
    label: e,
    value: t,
    onChange: n,
    max: r,
    step: i = `1`
}) {
    let {
        _tx: a,
        _intl: o,
        number: s,
        locale: l
    } = c();
    return (0, E.jsxs)(`div`, {
        children: [(0, E.jsx)(S, {
            children: a(e)
        }), (0, E.jsx)(b, {
            className: `mt-2`,
            type: `number`,
            min: i === `1` ? 1 : .1,
            max: r,
            step: i,
            value: t,
            onChange: e => n(e.target.value)
        })]
    })
}

function k() {
    let {
        _tx: e,
        _intl: t,
        number: n,
        locale: r
    } = c(), i = l();
    return (0, E.jsxs)(E.Fragment, {
        children: [(0, E.jsx)(C, {
            title: e(s.s6173fade21b6),
            subtitle: e(s.s7edbf6b66126)
        }), (0, E.jsxs)(`div`, {
            className: `space-y-6`,
            children: [(0, E.jsx)(x, {
                academyId: i.id,
                initial: i.ai_instructions
            }), (0, E.jsx)(D, {
                academyId: i.id
            })]
        })]
    })
}
export {
    k as component
};