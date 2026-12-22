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
    n as o
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    t as s
} from "./locale-C6Q0WA3I.js";
import {
    i as c
} from "./i18n-2qSmU8WZ.js";
import {
    a as l,
    n as u,
    o as d,
    t as f
} from "./assist-FHrYZTfF.js";
import {
    t as p
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as m
} from "./circle-check-IMNTL8B6.js";
import {
    t as h
} from "./message-circle-BQi9DCnG.js";
import {
    t as g
} from "./video-CPQQkrM8.js";
import {
    t as _
} from "./button-D_zBAAAP.js";
import {
    i as v,
    n as y
} from "./academy-requests-ja8AVxQB.js";
import {
    a as b,
    r as x,
    s as S,
    t as C
} from "./assistance-HlvF221I.js";
import {
    a as w,
    c as T,
    i as E,
    n as D,
    o as O,
    s as k,
    t as A
} from "./calendar-DJ6Zz5tz.js";
var j = p(`calendar-plus`, [
        [`path`, {
            d: `M16 19h6`,
            key: `xwg31i`
        }],
        [`path`, {
            d: `M16 2v4`,
            key: `4m81vk`
        }],
        [`path`, {
            d: `M19 16v6`,
            key: `tddt3s`
        }],
        [`path`, {
            d: `M21 12.598V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.5`,
            key: `1glfrc`
        }],
        [`path`, {
            d: `M3 10h18`,
            key: `8toen8`
        }],
        [`path`, {
            d: `M8 2v4`,
            key: `1cmpym`
        }]
    ]),
    M = {
        lessThanXSeconds: {
            one: `menos de um segundo`,
            other: `menos de {{count}} segundos`
        },
        xSeconds: {
            one: `1 segundo`,
            other: `{{count}} segundos`
        },
        halfAMinute: `meio minuto`,
        lessThanXMinutes: {
            one: `menos de um minuto`,
            other: `menos de {{count}} minutos`
        },
        xMinutes: {
            one: `1 minuto`,
            other: `{{count}} minutos`
        },
        aboutXHours: {
            one: `cerca de 1 hora`,
            other: `cerca de {{count}} horas`
        },
        xHours: {
            one: `1 hora`,
            other: `{{count}} horas`
        },
        xDays: {
            one: `1 dia`,
            other: `{{count}} dias`
        },
        aboutXWeeks: {
            one: `cerca de 1 semana`,
            other: `cerca de {{count}} semanas`
        },
        xWeeks: {
            one: `1 semana`,
            other: `{{count}} semanas`
        },
        aboutXMonths: {
            one: `cerca de 1 mês`,
            other: `cerca de {{count}} meses`
        },
        xMonths: {
            one: `1 mês`,
            other: `{{count}} meses`
        },
        aboutXYears: {
            one: `cerca de 1 ano`,
            other: `cerca de {{count}} anos`
        },
        xYears: {
            one: `1 ano`,
            other: `{{count}} anos`
        },
        overXYears: {
            one: `mais de 1 ano`,
            other: `mais de {{count}} anos`
        },
        almostXYears: {
            one: `quase 1 ano`,
            other: `quase {{count}} anos`
        }
    },
    N = (e, t, n) => {
        let r, i = M[e];
        return r = typeof i == `string` ? i : t === 1 ? i.one : i.other.replace(`{{count}}`, String(t)), n?.addSuffix ? n.comparison && n.comparison > 0 ? `em ` + r : `há ` + r : r
    },
    P = {
        date: T({
            formats: {
                full: `EEEE, d 'de' MMMM 'de' y`,
                long: `d 'de' MMMM 'de' y`,
                medium: `d MMM y`,
                short: `dd/MM/yyyy`
            },
            defaultWidth: `full`
        }),
        time: T({
            formats: {
                full: `HH:mm:ss zzzz`,
                long: `HH:mm:ss z`,
                medium: `HH:mm:ss`,
                short: `HH:mm`
            },
            defaultWidth: `full`
        }),
        dateTime: T({
            formats: {
                full: `{{date}} 'às' {{time}}`,
                long: `{{date}} 'às' {{time}}`,
                medium: `{{date}}, {{time}}`,
                short: `{{date}}, {{time}}`
            },
            defaultWidth: `full`
        })
    },
    F = {
        lastWeek: e => {
            let t = e.getDay();
            return `'` + (t === 0 || t === 6 ? `último` : `última`) + `' eeee 'às' p`
        },
        yesterday: `'ontem às' p`,
        today: `'hoje às' p`,
        tomorrow: `'amanhã às' p`,
        nextWeek: `eeee 'às' p`,
        other: `P`
    },
    I = {
        code: `pt-BR`,
        formatDistance: N,
        formatLong: P,
        formatRelative: (e, t, n, r) => {
            let i = F[e];
            return typeof i == `function` ? i(t) : i
        },
        localize: {
            ordinalNumber: (e, t) => {
                let n = Number(e);
                return t?.unit === `week` ? n + `ª` : n + `º`
            },
            era: k({
                values: {
                    narrow: [`AC`, `DC`],
                    abbreviated: [`AC`, `DC`],
                    wide: [`antes de cristo`, `depois de cristo`]
                },
                defaultWidth: `wide`
            }),
            quarter: k({
                values: {
                    narrow: [`1`, `2`, `3`, `4`],
                    abbreviated: [`T1`, `T2`, `T3`, `T4`],
                    wide: [`1º trimestre`, `2º trimestre`, `3º trimestre`, `4º trimestre`]
                },
                defaultWidth: `wide`,
                argumentCallback: e => e - 1
            }),
            month: k({
                values: {
                    narrow: [`j`, `f`, `m`, `a`, `m`, `j`, `j`, `a`, `s`, `o`, `n`, `d`],
                    abbreviated: [`jan`, `fev`, `mar`, `abr`, `mai`, `jun`, `jul`, `ago`, `set`, `out`, `nov`, `dez`],
                    wide: [`janeiro`, `fevereiro`, `março`, `abril`, `maio`, `junho`, `julho`, `agosto`, `setembro`, `outubro`, `novembro`, `dezembro`]
                },
                defaultWidth: `wide`
            }),
            day: k({
                values: {
                    narrow: [`D`, `S`, `T`, `Q`, `Q`, `S`, `S`],
                    short: [`dom`, `seg`, `ter`, `qua`, `qui`, `sex`, `sab`],
                    abbreviated: [`domingo`, `segunda`, `terça`, `quarta`, `quinta`, `sexta`, `sábado`],
                    wide: [`domingo`, `segunda-feira`, `terça-feira`, `quarta-feira`, `quinta-feira`, `sexta-feira`, `sábado`]
                },
                defaultWidth: `wide`
            }),
            dayPeriod: k({
                values: {
                    narrow: {
                        am: `a`,
                        pm: `p`,
                        midnight: `mn`,
                        noon: `md`,
                        morning: `manhã`,
                        afternoon: `tarde`,
                        evening: `tarde`,
                        night: `noite`
                    },
                    abbreviated: {
                        am: `AM`,
                        pm: `PM`,
                        midnight: `meia-noite`,
                        noon: `meio-dia`,
                        morning: `manhã`,
                        afternoon: `tarde`,
                        evening: `tarde`,
                        night: `noite`
                    },
                    wide: {
                        am: `a.m.`,
                        pm: `p.m.`,
                        midnight: `meia-noite`,
                        noon: `meio-dia`,
                        morning: `manhã`,
                        afternoon: `tarde`,
                        evening: `tarde`,
                        night: `noite`
                    }
                },
                defaultWidth: `wide`,
                formattingValues: {
                    narrow: {
                        am: `a`,
                        pm: `p`,
                        midnight: `mn`,
                        noon: `md`,
                        morning: `da manhã`,
                        afternoon: `da tarde`,
                        evening: `da tarde`,
                        night: `da noite`
                    },
                    abbreviated: {
                        am: `AM`,
                        pm: `PM`,
                        midnight: `meia-noite`,
                        noon: `meio-dia`,
                        morning: `da manhã`,
                        afternoon: `da tarde`,
                        evening: `da tarde`,
                        night: `da noite`
                    },
                    wide: {
                        am: `a.m.`,
                        pm: `p.m.`,
                        midnight: `meia-noite`,
                        noon: `meio-dia`,
                        morning: `da manhã`,
                        afternoon: `da tarde`,
                        evening: `da tarde`,
                        night: `da noite`
                    }
                },
                defaultFormattingWidth: `wide`
            })
        },
        match: {
            ordinalNumber: w({
                matchPattern: /^(\d+)[ºªo]?/i,
                parsePattern: /\d+/i,
                valueCallback: e => parseInt(e, 10)
            }),
            era: O({
                matchPatterns: {
                    narrow: /^(ac|dc|a|d)/i,
                    abbreviated: /^(a\.?\s?c\.?|d\.?\s?c\.?)/i,
                    wide: /^(antes de cristo|depois de cristo)/i
                },
                defaultMatchWidth: `wide`,
                parsePatterns: {
                    any: [/^ac/i, /^dc/i],
                    wide: [/^antes de cristo/i, /^depois de cristo/i]
                },
                defaultParseWidth: `any`
            }),
            quarter: O({
                matchPatterns: {
                    narrow: /^[1234]/i,
                    abbreviated: /^T[1234]/i,
                    wide: /^[1234](º)? trimestre/i
                },
                defaultMatchWidth: `wide`,
                parsePatterns: {
                    any: [/1/i, /2/i, /3/i, /4/i]
                },
                defaultParseWidth: `any`,
                valueCallback: e => e + 1
            }),
            month: O({
                matchPatterns: {
                    narrow: /^[jfmajsond]/i,
                    abbreviated: /^(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)/i,
                    wide: /^(janeiro|fevereiro|março|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)/i
                },
                defaultMatchWidth: `wide`,
                parsePatterns: {
                    narrow: [/^j/i, /^f/i, /^m/i, /^a/i, /^m/i, /^j/i, /^j/i, /^a/i, /^s/i, /^o/i, /^n/i, /^d/i],
                    any: [/^ja/i, /^fev/i, /^mar/i, /^abr/i, /^mai/i, /^jun/i, /^jul/i, /^ago/i, /^set/i, /^out/i, /^nov/i, /^dez/i]
                },
                defaultParseWidth: `any`
            }),
            day: O({
                matchPatterns: {
                    narrow: /^(dom|[23456]ª?|s[aá]b)/i,
                    short: /^(dom|[23456]ª?|s[aá]b)/i,
                    abbreviated: /^(dom|seg|ter|qua|qui|sex|s[aá]b)/i,
                    wide: /^(domingo|(segunda|ter[cç]a|quarta|quinta|sexta)([- ]feira)?|s[aá]bado)/i
                },
                defaultMatchWidth: `wide`,
                parsePatterns: {
                    short: [/^d/i, /^2/i, /^3/i, /^4/i, /^5/i, /^6/i, /^s[aá]/i],
                    narrow: [/^d/i, /^2/i, /^3/i, /^4/i, /^5/i, /^6/i, /^s[aá]/i],
                    any: [/^d/i, /^seg/i, /^t/i, /^qua/i, /^qui/i, /^sex/i, /^s[aá]b/i]
                },
                defaultParseWidth: `any`
            }),
            dayPeriod: O({
                matchPatterns: {
                    narrow: /^(a|p|mn|md|(da) (manhã|tarde|noite))/i,
                    any: /^([ap]\.?\s?m\.?|meia[-\s]noite|meio[-\s]dia|(da) (manhã|tarde|noite))/i
                },
                defaultMatchWidth: `any`,
                parsePatterns: {
                    any: {
                        am: /^a/i,
                        pm: /^p/i,
                        midnight: /^mn|^meia[-\s]noite/i,
                        noon: /^md|^meio[-\s]dia/i,
                        morning: /manhã/i,
                        afternoon: /tarde/i,
                        evening: /tarde/i,
                        night: /noite/i
                    }
                },
                defaultParseWidth: `any`
            })
        },
        options: {
            weekStartsOn: 0,
            firstWeekContainsDate: 1
        }
    },
    L = e(t(), 1),
    R = n(),
    z = {
        es: D,
        en: E,
        "pt-BR": I
    },
    B = [`assistance-slots`],
    V = e => `${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`,
    H = e => {
        let [t, n, r] = e.split(`-`).map(Number);
        return new Date(t ?? 1970, (n ?? 1) - 1, r ?? 1)
    },
    U = (e, t) => new Intl.DateTimeFormat(s[t], {
        weekday: `long`,
        day: `numeric`,
        month: `long`,
        hour: `numeric`,
        minute: `2-digit`,
        timeZone: x
    }).format(new Date(e));

function W({
    value: e,
    onChange: t
}) {
    let {
        locale: n
    } = c(), r = f(n).book, o = i(d), l = a({
        queryKey: B,
        queryFn: () => o(),
        staleTime: 3e4
    }), u = l.data?.days ?? [], [p, m] = (0, L.useState)(null), h = (0, L.useMemo)(() => new Set(u.map(e => e.date)), [u]), g = u[0]?.date ?? null;
    (0, L.useEffect)(() => {
        g && (!p || !h.has(p)) && m(g)
    }, [g, p, h]);
    let _ = u.find(e => e.date === p)?.slots ?? [],
        v = new Intl.DateTimeFormat(s[n], {
            hour: `numeric`,
            minute: `2-digit`,
            timeZone: x
        });
    return l.isPending ? (0, R.jsx)(`p`, {
        className: `text-sm text-muted-foreground`,
        children: r.loading
    }) : u.length ? (0, R.jsxs)(`div`, {
        className: `grid gap-6 md:grid-cols-[auto_minmax(0,1fr)]`,
        children: [(0, R.jsxs)(`div`, {
            className: `min-w-0`,
            children: [(0, R.jsx)(`p`, {
                className: `mb-2 text-sm font-medium`,
                children: r.pickDay
            }), (0, R.jsx)(A, {
                mode: `single`,
                locale: z[n],
                weekStartsOn: 1,
                showOutsideDays: !1,
                ...p ? {
                    selected: H(p),
                    defaultMonth: H(p)
                } : {},
                startMonth: g ? H(g) : new Date,
                endMonth: H(u[u.length - 1]?.date ?? g ?? V(new Date)),
                onSelect: e => {
                    e && h.has(V(e)) && (m(V(e)), t(null))
                },
                disabled: e => !h.has(V(e)),
                className: `pointer-events-auto rounded-2xl border border-white/10 !bg-transparent p-3 [--cell-size:2.5rem]`
            })]
        }), (0, R.jsxs)(`div`, {
            className: `min-w-0`,
            children: [(0, R.jsxs)(`p`, {
                className: `mb-2 text-sm font-medium`,
                children: [r.pickTime, ` `, (0, R.jsxs)(`span`, {
                    className: `font-normal text-muted-foreground`,
                    children: [`· `, r.zone]
                })]
            }), (0, R.jsx)(`div`, {
                role: `radiogroup`,
                "aria-label": r.pickTime,
                className: `grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-3`,
                children: _.map(n => (0, R.jsx)(`button`, {
                    type: `button`,
                    role: `radio`,
                    "aria-checked": e === n,
                    onClick: () => t(n),
                    className: `min-h-11 rounded-xl border px-2 text-sm font-medium transition ${e===n?`border-primary bg-primary text-primary-foreground`:`border-white/15 bg-white/5 hover:border-primary`}`,
                    children: v.format(new Date(n))
                }, n))
            })]
        })]
    }) : (0, R.jsx)(`p`, {
        role: `status`,
        className: `text-base text-muted-foreground`,
        children: r.noSlots
    })
}
async function G(e) {
    let t = new Blob([e], {
            type: `text/calendar;charset=utf-8`
        }),
        n = `asistencia-tradecampus.ics`,
        r = new File([t], n, {
            type: t.type
        });
    if (/iPad|iPhone|iPod/.test(navigator.userAgent) && navigator.canShare?.({
            files: [r]
        })) try {
        await navigator.share({
            files: [r]
        });
        return
    } catch {}
    let i = URL.createObjectURL(t),
        a = document.createElement(`a`);
    a.href = i, a.download = n, document.body.appendChild(a), a.click(), a.remove(), setTimeout(() => URL.revokeObjectURL(i), 3e4)
}

function K({
    booking: e,
    manageLink: t = !0
}) {
    let {
        locale: n
    } = c(), i = f(n).book;
    return (0, R.jsxs)(`div`, {
        className: `grid gap-3`,
        children: [(0, R.jsxs)(`div`, {
            className: `flex flex-wrap gap-3`,
            children: [(0, R.jsxs)(_, {
                type: `button`,
                onClick: () => void G(S({
                    uid: e.token,
                    start: e.start,
                    durationMin: e.durationMin,
                    title: i.icsTitle,
                    description: i.icsDescription,
                    ...e.meetingLink ? {
                        url: e.meetingLink
                    } : {}
                })),
                className: `home-copy-cta min-h-12 rounded-full px-6`,
                children: [(0, R.jsx)(j, {}), i.addCalendar]
            }), e.meetingLink && (0, R.jsx)(_, {
                asChild: !0,
                variant: `outline`,
                className: `min-h-12 rounded-full bg-transparent px-6`,
                children: (0, R.jsxs)(`a`, {
                    href: e.meetingLink,
                    target: `_blank`,
                    rel: `noopener noreferrer`,
                    children: [(0, R.jsx)(g, {}), i.meeting]
                })
            }), e.whatsapp && (0, R.jsx)(_, {
                asChild: !0,
                variant: `outline`,
                className: `min-h-12 rounded-full bg-transparent px-6`,
                children: (0, R.jsxs)(`a`, {
                    href: e.whatsapp,
                    target: `_blank`,
                    rel: `noopener noreferrer`,
                    children: [(0, R.jsx)(h, {}), i.whatsapp]
                })
            })]
        }), !e.meetingLink && (0, R.jsx)(`p`, {
            className: `text-sm text-white/80`,
            children: i.meetingPending
        }), t && (0, R.jsxs)(`p`, {
            className: `text-sm text-white/80`,
            children: [i.keepLink, ` `, (0, R.jsx)(r, {
                to: `/copy/asistencia/$token`,
                params: {
                    token: e.token
                },
                className: `font-medium text-white underline`,
                children: i.manage
            })]
        })]
    })
}
var q = {
    full_name: `name`,
    country: `country`,
    dial: `phone`,
    number: `phone`,
    email: `email`,
    has_deriv: `hasDeriv`,
    device: `device`
};

function J() {
    let {
        locale: e,
        fill: t
    } = c(), n = f(e).book, r = o(), a = i(u), d = i(l), [p, h] = (0, L.useState)(`pick`), [g, x] = (0, L.useState)(null), [S, w] = (0, L.useState)({
        full_name: ``,
        country: ``,
        dial: ``,
        number: ``,
        email: ``,
        has_deriv: ``,
        device: ``
    }), [T, E] = (0, L.useState)({}), [D, O] = (0, L.useState)(`idle`), [k, A] = (0, L.useState)(null), [j, M] = (0, L.useState)([]);
    (0, L.useEffect)(() => {
        let t = null;
        try {
            t = new Intl.DisplayNames([s[e]], {
                type: `region`
            })
        } catch {
            t = null
        }
        M(y.map(([e]) => [e, t?.of(e) ?? e]).sort((t, n) => t[1].localeCompare(n[1], s[e])))
    }, [e]);
    let N = (0, L.useMemo)(() => [...new Set(y.map(([, e]) => e))].sort((e, t) => Number(e) - Number(t)), []),
        P = (e, t) => w(n => ({
            ...n,
            [e]: t,
            ...e === `country` ? {
                dial: v(t)
            } : {}
        })),
        F = async t => {
            if (t.preventDefault(), !g || D === `sending`) return;
            let i = b.safeParse({
                ...S,
                start: g,
                has_deriv: S.has_deriv === `` ? void 0 : S.has_deriv === `si`,
                locale: e
            });
            if (!i.success) {
                let e = {};
                for (let t of i.error.issues) {
                    let r = q[String(t.path[0])];
                    r && !e[r] && (e[r] = n.errors[r])
                }
                E(e);
                return
            }
            E({}), O(`sending`);
            try {
                let e = await a({
                    data: i.data
                });
                if (!e.ok) {
                    O(e.reason === `taken` ? `taken` : `failed`), e.reason === `taken` && (x(null), h(`pick`), await r.invalidateQueries({
                        queryKey: B
                    }));
                    return
                }
                let t = await d({
                    data: {
                        token: e.token
                    }
                });
                A(t ?? {
                    token: e.token,
                    start: g,
                    durationMin: 30,
                    status: `reservada`,
                    firstName: ``,
                    past: !1,
                    meetingLink: null,
                    whatsapp: null
                }), O(`idle`), r.invalidateQueries({
                    queryKey: B
                })
            } catch {
                O(`failed`)
            }
        }, I = e => T[e] && (0, R.jsx)(`span`, {
            role: `alert`,
            className: `text-sm font-normal text-[var(--p-red)]`,
            children: T[e]
        }), z = (e, t, n, r) => (0, R.jsxs)(`fieldset`, {
            className: `grid gap-2 text-sm font-medium`,
            children: [(0, R.jsx)(`legend`, {
                className: `mb-2`,
                children: t
            }), (0, R.jsx)(`div`, {
                className: `flex flex-wrap gap-2`,
                children: n.map(([t, n]) => (0, R.jsxs)(`label`, {
                    className: `inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border px-4 text-sm ${S[e]===t?`border-primary bg-primary/20`:`border-white/15 bg-white/5`}`,
                    children: [(0, R.jsx)(`input`, {
                        type: `radio`,
                        name: e,
                        value: t,
                        checked: S[e] === t,
                        onChange: () => P(e, t),
                        className: `accent-[var(--p-blue)]`
                    }), n]
                }, t))
            }), I(r)]
        });
    return k ? (0, R.jsxs)(`div`, {
        role: `status`,
        className: `grid gap-5`,
        children: [(0, R.jsx)(m, {
            className: `h-14 w-14 text-[var(--p-green)]`,
            "aria-hidden": `true`
        }), (0, R.jsx)(`h3`, {
            className: `text-2xl font-semibold`,
            children: n.doneTitle
        }), (0, R.jsx)(`p`, {
            className: `text-lg leading-relaxed`,
            children: t(n.done, {
                when: U(k.start, e)
            })
        }), (0, R.jsx)(K, {
            booking: k
        })]
    }) : p === `pick` ? (0, R.jsxs)(`div`, {
        className: `grid gap-6`,
        children: [D === `taken` && (0, R.jsx)(`p`, {
            role: `alert`,
            className: `rounded-xl bg-[var(--p-amber)]/15 p-3 text-sm`,
            children: n.taken
        }), (0, R.jsx)(W, {
            value: g,
            onChange: e => {
                x(e), e && O(`idle`)
            }
        }), (0, R.jsx)(`div`, {
            children: (0, R.jsx)(_, {
                type: `button`,
                disabled: !g,
                onClick: () => h(`form`),
                className: `home-copy-cta min-h-12 rounded-full px-8`,
                children: n.next
            })
        })]
    }) : (0, R.jsxs)(`form`, {
        noValidate: !0,
        onSubmit: F,
        className: `grid gap-5`,
        children: [(0, R.jsxs)(`p`, {
            className: `flex flex-wrap items-center gap-x-3 gap-y-1 text-sm`,
            children: [(0, R.jsxs)(`span`, {
                className: `text-muted-foreground`,
                children: [n.selected, `:`]
            }), (0, R.jsx)(`span`, {
                className: `font-semibold`,
                children: g ? U(g, e) : ``
            }), (0, R.jsxs)(`span`, {
                className: `text-muted-foreground`,
                children: [`(`, n.zone, `)`]
            }), (0, R.jsx)(`button`, {
                type: `button`,
                onClick: () => h(`pick`),
                className: `text-primary underline`,
                children: n.back
            })]
        }), (0, R.jsxs)(`label`, {
            className: `grid gap-2 text-sm font-medium`,
            children: [(0, R.jsx)(`span`, {
                children: n.name
            }), (0, R.jsx)(`input`, {
                className: `home-field`,
                name: `name`,
                autoComplete: `name`,
                maxLength: 120,
                value: S.full_name,
                onChange: e => P(`full_name`, e.target.value)
            }), I(`name`)]
        }), (0, R.jsxs)(`div`, {
            className: `grid gap-5 sm:grid-cols-2`,
            children: [(0, R.jsxs)(`label`, {
                className: `grid gap-2 text-sm font-medium`,
                children: [(0, R.jsx)(`span`, {
                    children: n.country
                }), (0, R.jsxs)(`select`, {
                    className: `home-field`,
                    name: `country`,
                    autoComplete: `country`,
                    value: S.country,
                    onChange: e => P(`country`, e.target.value),
                    children: [(0, R.jsx)(`option`, {
                        value: ``,
                        children: n.chooseCountry
                    }), j.map(([e, t]) => (0, R.jsx)(`option`, {
                        value: e,
                        children: t
                    }, e))]
                }), I(`country`)]
            }), (0, R.jsxs)(`div`, {
                className: `grid gap-2 text-sm font-medium`,
                children: [(0, R.jsx)(`span`, {
                    id: `assist-phone-label`,
                    children: n.phone
                }), (0, R.jsxs)(`div`, {
                    className: `grid grid-cols-[minmax(0,96px)_minmax(0,1fr)] gap-2`,
                    children: [(0, R.jsxs)(`select`, {
                        className: `home-field`,
                        "aria-label": n.dial,
                        value: S.dial,
                        onChange: e => P(`dial`, e.target.value),
                        children: [(0, R.jsx)(`option`, {
                            value: ``,
                            children: `+`
                        }), N.map(e => (0, R.jsxs)(`option`, {
                            value: e,
                            children: [`+`, e]
                        }, e))]
                    }), (0, R.jsx)(`input`, {
                        className: `home-field`,
                        "aria-labelledby": `assist-phone-label`,
                        name: `phone`,
                        type: `tel`,
                        inputMode: `tel`,
                        autoComplete: `tel-national`,
                        maxLength: 20,
                        value: S.number,
                        onChange: e => P(`number`, e.target.value)
                    })]
                }), I(`phone`)]
            })]
        }), (0, R.jsxs)(`label`, {
            className: `grid gap-2 text-sm font-medium`,
            children: [(0, R.jsx)(`span`, {
                children: n.email
            }), (0, R.jsx)(`input`, {
                className: `home-field`,
                name: `email`,
                type: `email`,
                autoComplete: `email`,
                maxLength: 200,
                value: S.email,
                onChange: e => P(`email`, e.target.value)
            }), I(`email`)]
        }), z(`has_deriv`, n.hasDeriv, [
            [`si`, n.yes],
            [`no`, n.no]
        ], `hasDeriv`), z(`device`, n.device, C.map(e => [e, n.devices[e]]), `device`), D === `failed` && (0, R.jsx)(`p`, {
            role: `alert`,
            className: `text-sm text-[var(--p-red)]`,
            children: n.failed
        }), (0, R.jsx)(`div`, {
            children: (0, R.jsx)(_, {
                type: `submit`,
                disabled: D === `sending`,
                className: `home-copy-cta min-h-12 rounded-full px-8`,
                children: D === `sending` ? n.sending : n.confirm
            })
        })]
    })
}
export {
    U as a, W as i, K as n, B as r, J as t
};