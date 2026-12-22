import {
    i as e,
    n as t
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n,
    t as r
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t as i
} from "./chevron-down-B_KkDbyl.js";
import {
    t as a
} from "./chevron-left-CNCxSDz6.js";
import {
    t as o
} from "./chevron-right-_STh4osj.js";
import {
    t as s
} from "./utils-B6KiDbIe.js";
import {
    n as c,
    t as l
} from "./button-D_zBAAAP.js";
import {
    a as u,
    i as d,
    n as f,
    o as p,
    r as m,
    s as h,
    t as g
} from "./startOfMonth-DMbscYK6.js";

function _(e, t, n) {
    let r = d(e, n?.in);
    if (isNaN(t)) return u(n?.in || e, NaN);
    if (!t) return r;
    let i = r.getDate(),
        a = u(n?.in || e, r.getTime());
    return a.setMonth(r.getMonth() + t + 1, 0), i >= a.getDate() ? a : (r.setFullYear(a.getFullYear(), a.getMonth(), i), r)
}
var v = {};

function y() {
    return v
}

function b(e, t) {
    let n = y(),
        r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0,
        i = d(e, t?.in),
        a = i.getDay(),
        o = (a < r ? 7 : 0) + a - r;
    return i.setDate(i.getDate() - o), i.setHours(0, 0, 0, 0), i
}

function x(e, t) {
    return b(e, {
        ...t,
        weekStartsOn: 1
    })
}

function S(e, t) {
    let n = d(e, t?.in),
        r = n.getFullYear(),
        i = u(n, 0);
    i.setFullYear(r + 1, 0, 4), i.setHours(0, 0, 0, 0);
    let a = x(i),
        o = u(n, 0);
    o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0);
    let s = x(o);
    return n.getTime() >= a.getTime() ? r + 1 : n.getTime() >= s.getTime() ? r : r - 1
}

function ee(e) {
    let t = d(e),
        n = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours(), t.getMinutes(), t.getSeconds(), t.getMilliseconds()));
    return n.setUTCFullYear(t.getFullYear()), e - +n
}

function C(e, ...t) {
    let n = u.bind(null, e || t.find(e => typeof e == `object`));
    return t.map(n)
}

function w(e, t, n) {
    let [r, i] = C(n?.in, e, t), a = f(r), o = f(i), s = +a - ee(a), c = +o - ee(o);
    return Math.round((s - c) / p)
}

function te(e, t) {
    let n = S(e, t),
        r = u(t?.in || e, 0);
    return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), x(r)
}

function ne(e, t, n) {
    return m(e, t * 7, n)
}

function re(e, t, n) {
    return _(e, t * 12, n)
}

function ie(e, t) {
    let n, r = t?.in;
    return e.forEach(e => {
        !r && typeof e == `object` && (r = u.bind(null, e));
        let t = d(e, r);
        (!n || n < t || isNaN(+t)) && (n = t)
    }), u(r, n || NaN)
}

function ae(e, t) {
    let n, r = t?.in;
    return e.forEach(e => {
        !r && typeof e == `object` && (r = u.bind(null, e));
        let t = d(e, r);
        (!n || n > t || isNaN(+t)) && (n = t)
    }), u(r, n || NaN)
}

function oe(e, t, n) {
    let [r, i] = C(n?.in, e, t);
    return +f(r) == +f(i)
}

function se(e) {
    return e instanceof Date || typeof e == `object` && Object.prototype.toString.call(e) === `[object Date]`
}

function ce(e) {
    return !(!se(e) && typeof e != `number` || isNaN(+d(e)))
}

function le(e, t, n) {
    let [r, i] = C(n?.in, e, t), a = r.getFullYear() - i.getFullYear(), o = r.getMonth() - i.getMonth();
    return a * 12 + o
}

function T(e, t) {
    let n = d(e, t?.in),
        r = n.getMonth();
    return n.setFullYear(n.getFullYear(), r + 1, 0), n.setHours(23, 59, 59, 999), n
}

function E(e, t) {
    let [n, r] = C(e, t.start, t.end);
    return {
        start: n,
        end: r
    }
}

function D(e, t) {
    let {
        start: n,
        end: r
    } = E(t?.in, e), i = +n > +r, a = i ? +n : +r, o = i ? r : n;
    o.setHours(0, 0, 0, 0), o.setDate(1);
    let s = t?.step ?? 1;
    if (!s) return [];
    s < 0 && (s = -s, i = !i);
    let c = [];
    for (; + o <= a;) c.push(u(n, o)), o.setMonth(o.getMonth() + s);
    return i ? c.reverse() : c
}

function ue(e, t) {
    let n = d(e, t?.in),
        r = n.getFullYear();
    return n.setFullYear(r + 1, 0, 0), n.setHours(23, 59, 59, 999), n
}

function O(e, t) {
    let n = d(e, t?.in);
    return n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n
}

function de(e, t) {
    let {
        start: n,
        end: r
    } = E(t?.in, e), i = +n > +r, a = i ? +n : +r, o = i ? r : n;
    o.setHours(0, 0, 0, 0), o.setMonth(0, 1);
    let s = t?.step ?? 1;
    if (!s) return [];
    s < 0 && (s = -s, i = !i);
    let c = [];
    for (; + o <= a;) c.push(u(n, o)), o.setFullYear(o.getFullYear() + s);
    return i ? c.reverse() : c
}

function k(e, t) {
    let n = y(),
        r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0,
        i = d(e, t?.in),
        a = i.getDay(),
        o = (a < r ? -7 : 0) + 6 - (a - r);
    return i.setDate(i.getDate() + o), i.setHours(23, 59, 59, 999), i
}

function fe(e, t) {
    return k(e, {
        ...t,
        weekStartsOn: 1
    })
}
var pe = {
        lessThanXSeconds: {
            one: `less than a second`,
            other: `less than {{count}} seconds`
        },
        xSeconds: {
            one: `1 second`,
            other: `{{count}} seconds`
        },
        halfAMinute: `half a minute`,
        lessThanXMinutes: {
            one: `less than a minute`,
            other: `less than {{count}} minutes`
        },
        xMinutes: {
            one: `1 minute`,
            other: `{{count}} minutes`
        },
        aboutXHours: {
            one: `about 1 hour`,
            other: `about {{count}} hours`
        },
        xHours: {
            one: `1 hour`,
            other: `{{count}} hours`
        },
        xDays: {
            one: `1 day`,
            other: `{{count}} days`
        },
        aboutXWeeks: {
            one: `about 1 week`,
            other: `about {{count}} weeks`
        },
        xWeeks: {
            one: `1 week`,
            other: `{{count}} weeks`
        },
        aboutXMonths: {
            one: `about 1 month`,
            other: `about {{count}} months`
        },
        xMonths: {
            one: `1 month`,
            other: `{{count}} months`
        },
        aboutXYears: {
            one: `about 1 year`,
            other: `about {{count}} years`
        },
        xYears: {
            one: `1 year`,
            other: `{{count}} years`
        },
        overXYears: {
            one: `over 1 year`,
            other: `over {{count}} years`
        },
        almostXYears: {
            one: `almost 1 year`,
            other: `almost {{count}} years`
        }
    },
    me = (e, t, n) => {
        let r, i = pe[e];
        return r = typeof i == `string` ? i : t === 1 ? i.one : i.other.replace(`{{count}}`, t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? `in ` + r : r + ` ago` : r
    };

function A(e) {
    return (t = {}) => {
        let n = t.width ? String(t.width) : e.defaultWidth;
        return e.formats[n] || e.formats[e.defaultWidth]
    }
}
var he = {
        date: A({
            formats: {
                full: `EEEE, MMMM do, y`,
                long: `MMMM do, y`,
                medium: `MMM d, y`,
                short: `MM/dd/yyyy`
            },
            defaultWidth: `full`
        }),
        time: A({
            formats: {
                full: `h:mm:ss a zzzz`,
                long: `h:mm:ss a z`,
                medium: `h:mm:ss a`,
                short: `h:mm a`
            },
            defaultWidth: `full`
        }),
        dateTime: A({
            formats: {
                full: `{{date}} 'at' {{time}}`,
                long: `{{date}} 'at' {{time}}`,
                medium: `{{date}}, {{time}}`,
                short: `{{date}}, {{time}}`
            },
            defaultWidth: `full`
        })
    },
    ge = {
        lastWeek: `'last' eeee 'at' p`,
        yesterday: `'yesterday at' p`,
        today: `'today at' p`,
        tomorrow: `'tomorrow at' p`,
        nextWeek: `eeee 'at' p`,
        other: `P`
    },
    _e = (e, t, n, r) => ge[e];

function j(e) {
    return (t, n) => {
        let r = n?.context ? String(n.context) : `standalone`,
            i;
        if (r === `formatting` && e.formattingValues) {
            let t = e.defaultFormattingWidth || e.defaultWidth,
                r = n?.width ? String(n.width) : t;
            i = e.formattingValues[r] || e.formattingValues[t]
        } else {
            let t = e.defaultWidth,
                r = n?.width ? String(n.width) : e.defaultWidth;
            i = e.values[r] || e.values[t]
        }
        let a = e.argumentCallback ? e.argumentCallback(t) : t;
        return i[a]
    }
}
var ve = {
    ordinalNumber: (e, t) => {
        let n = Number(e),
            r = n % 100;
        if (r > 20 || r < 10) switch (r % 10) {
            case 1:
                return n + `st`;
            case 2:
                return n + `nd`;
            case 3:
                return n + `rd`
        }
        return n + `th`
    },
    era: j({
        values: {
            narrow: [`B`, `A`],
            abbreviated: [`BC`, `AD`],
            wide: [`Before Christ`, `Anno Domini`]
        },
        defaultWidth: `wide`
    }),
    quarter: j({
        values: {
            narrow: [`1`, `2`, `3`, `4`],
            abbreviated: [`Q1`, `Q2`, `Q3`, `Q4`],
            wide: [`1st quarter`, `2nd quarter`, `3rd quarter`, `4th quarter`]
        },
        defaultWidth: `wide`,
        argumentCallback: e => e - 1
    }),
    month: j({
        values: {
            narrow: [`J`, `F`, `M`, `A`, `M`, `J`, `J`, `A`, `S`, `O`, `N`, `D`],
            abbreviated: [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`],
            wide: [`January`, `February`, `March`, `April`, `May`, `June`, `July`, `August`, `September`, `October`, `November`, `December`]
        },
        defaultWidth: `wide`
    }),
    day: j({
        values: {
            narrow: [`S`, `M`, `T`, `W`, `T`, `F`, `S`],
            short: [`Su`, `Mo`, `Tu`, `We`, `Th`, `Fr`, `Sa`],
            abbreviated: [`Sun`, `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`],
            wide: [`Sunday`, `Monday`, `Tuesday`, `Wednesday`, `Thursday`, `Friday`, `Saturday`]
        },
        defaultWidth: `wide`
    }),
    dayPeriod: j({
        values: {
            narrow: {
                am: `a`,
                pm: `p`,
                midnight: `mi`,
                noon: `n`,
                morning: `morning`,
                afternoon: `afternoon`,
                evening: `evening`,
                night: `night`
            },
            abbreviated: {
                am: `AM`,
                pm: `PM`,
                midnight: `midnight`,
                noon: `noon`,
                morning: `morning`,
                afternoon: `afternoon`,
                evening: `evening`,
                night: `night`
            },
            wide: {
                am: `a.m.`,
                pm: `p.m.`,
                midnight: `midnight`,
                noon: `noon`,
                morning: `morning`,
                afternoon: `afternoon`,
                evening: `evening`,
                night: `night`
            }
        },
        defaultWidth: `wide`,
        formattingValues: {
            narrow: {
                am: `a`,
                pm: `p`,
                midnight: `mi`,
                noon: `n`,
                morning: `in the morning`,
                afternoon: `in the afternoon`,
                evening: `in the evening`,
                night: `at night`
            },
            abbreviated: {
                am: `AM`,
                pm: `PM`,
                midnight: `midnight`,
                noon: `noon`,
                morning: `in the morning`,
                afternoon: `in the afternoon`,
                evening: `in the evening`,
                night: `at night`
            },
            wide: {
                am: `a.m.`,
                pm: `p.m.`,
                midnight: `midnight`,
                noon: `noon`,
                morning: `in the morning`,
                afternoon: `in the afternoon`,
                evening: `in the evening`,
                night: `at night`
            }
        },
        defaultFormattingWidth: `wide`
    })
};

function M(e) {
    return (t, n = {}) => {
        let r = n.width,
            i = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth],
            a = t.match(i);
        if (!a) return null;
        let o = a[0],
            s = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth],
            c = Array.isArray(s) ? be(s, e => e.test(o)) : ye(s, e => e.test(o)),
            l;
        l = e.valueCallback ? e.valueCallback(c) : c, l = n.valueCallback ? n.valueCallback(l) : l;
        let u = t.slice(o.length);
        return {
            value: l,
            rest: u
        }
    }
}

function ye(e, t) {
    for (let n in e)
        if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n
}

function be(e, t) {
    for (let n = 0; n < e.length; n++)
        if (t(e[n])) return n
}

function xe(e) {
    return (t, n = {}) => {
        let r = t.match(e.matchPattern);
        if (!r) return null;
        let i = r[0],
            a = t.match(e.parsePattern);
        if (!a) return null;
        let o = e.valueCallback ? e.valueCallback(a[0]) : a[0];
        o = n.valueCallback ? n.valueCallback(o) : o;
        let s = t.slice(i.length);
        return {
            value: o,
            rest: s
        }
    }
}
var N = {
    code: `en-US`,
    formatDistance: me,
    formatLong: he,
    formatRelative: _e,
    localize: ve,
    match: {
        ordinalNumber: xe({
            matchPattern: /^(\d+)(th|st|nd|rd)?/i,
            parsePattern: /\d+/i,
            valueCallback: e => parseInt(e, 10)
        }),
        era: M({
            matchPatterns: {
                narrow: /^(b|a)/i,
                abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
                wide: /^(before christ|before common era|anno domini|common era)/i
            },
            defaultMatchWidth: `wide`,
            parsePatterns: {
                any: [/^b/i, /^(a|c)/i]
            },
            defaultParseWidth: `any`
        }),
        quarter: M({
            matchPatterns: {
                narrow: /^[1234]/i,
                abbreviated: /^q[1234]/i,
                wide: /^[1234](th|st|nd|rd)? quarter/i
            },
            defaultMatchWidth: `wide`,
            parsePatterns: {
                any: [/1/i, /2/i, /3/i, /4/i]
            },
            defaultParseWidth: `any`,
            valueCallback: e => e + 1
        }),
        month: M({
            matchPatterns: {
                narrow: /^[jfmasond]/i,
                abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
                wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
            },
            defaultMatchWidth: `wide`,
            parsePatterns: {
                narrow: [/^j/i, /^f/i, /^m/i, /^a/i, /^m/i, /^j/i, /^j/i, /^a/i, /^s/i, /^o/i, /^n/i, /^d/i],
                any: [/^ja/i, /^f/i, /^mar/i, /^ap/i, /^may/i, /^jun/i, /^jul/i, /^au/i, /^s/i, /^o/i, /^n/i, /^d/i]
            },
            defaultParseWidth: `any`
        }),
        day: M({
            matchPatterns: {
                narrow: /^[smtwf]/i,
                short: /^(su|mo|tu|we|th|fr|sa)/i,
                abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
                wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
            },
            defaultMatchWidth: `wide`,
            parsePatterns: {
                narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
                any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i]
            },
            defaultParseWidth: `any`
        }),
        dayPeriod: M({
            matchPatterns: {
                narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
                any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
            },
            defaultMatchWidth: `any`,
            parsePatterns: {
                any: {
                    am: /^a/i,
                    pm: /^p/i,
                    midnight: /^mi/i,
                    noon: /^no/i,
                    morning: /morning/i,
                    afternoon: /afternoon/i,
                    evening: /evening/i,
                    night: /night/i
                }
            },
            defaultParseWidth: `any`
        })
    },
    options: {
        weekStartsOn: 0,
        firstWeekContainsDate: 1
    }
};

function Se(e, t) {
    let n = d(e, t?.in);
    return w(n, O(n)) + 1
}

function Ce(e, t) {
    let n = d(e, t?.in),
        r = x(n) - +te(n);
    return Math.round(r / h) + 1
}

function we(e, t) {
    let n = d(e, t?.in),
        r = n.getFullYear(),
        i = y(),
        a = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? i.firstWeekContainsDate ?? i.locale?.options?.firstWeekContainsDate ?? 1,
        o = u(t?.in || e, 0);
    o.setFullYear(r + 1, 0, a), o.setHours(0, 0, 0, 0);
    let s = b(o, t),
        c = u(t?.in || e, 0);
    c.setFullYear(r, 0, a), c.setHours(0, 0, 0, 0);
    let l = b(c, t);
    return +n >= +s ? r + 1 : +n >= +l ? r : r - 1
}

function Te(e, t) {
    let n = y(),
        r = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? n.firstWeekContainsDate ?? n.locale?.options?.firstWeekContainsDate ?? 1,
        i = we(e, t),
        a = u(t?.in || e, 0);
    return a.setFullYear(i, 0, r), a.setHours(0, 0, 0, 0), b(a, t)
}

function P(e, t) {
    let n = d(e, t?.in),
        r = b(n, t) - +Te(n, t);
    return Math.round(r / h) + 1
}

function F(e, t) {
    return (e < 0 ? `-` : ``) + Math.abs(e).toString().padStart(t, `0`)
}
var I = {
        y(e, t) {
            let n = e.getFullYear(),
                r = n > 0 ? n : 1 - n;
            return F(t === `yy` ? r % 100 : r, t.length)
        },
        M(e, t) {
            let n = e.getMonth();
            return t === `M` ? String(n + 1) : F(n + 1, 2)
        },
        d(e, t) {
            return F(e.getDate(), t.length)
        },
        a(e, t) {
            let n = e.getHours() / 12 >= 1 ? `pm` : `am`;
            switch (t) {
                case `a`:
                case `aa`:
                    return n.toUpperCase();
                case `aaa`:
                    return n;
                case `aaaaa`:
                    return n[0];
                default:
                    return n === `am` ? `a.m.` : `p.m.`
            }
        },
        h(e, t) {
            return F(e.getHours() % 12 || 12, t.length)
        },
        H(e, t) {
            return F(e.getHours(), t.length)
        },
        m(e, t) {
            return F(e.getMinutes(), t.length)
        },
        s(e, t) {
            return F(e.getSeconds(), t.length)
        },
        S(e, t) {
            let n = t.length,
                r = e.getMilliseconds();
            return F(Math.trunc(r * 10 ** (n - 3)), t.length)
        }
    },
    L = {
        am: `am`,
        pm: `pm`,
        midnight: `midnight`,
        noon: `noon`,
        morning: `morning`,
        afternoon: `afternoon`,
        evening: `evening`,
        night: `night`
    },
    Ee = {
        G: function(e, t, n) {
            let r = +(e.getFullYear() > 0);
            switch (t) {
                case `G`:
                case `GG`:
                case `GGG`:
                    return n.era(r, {
                        width: `abbreviated`
                    });
                case `GGGGG`:
                    return n.era(r, {
                        width: `narrow`
                    });
                default:
                    return n.era(r, {
                        width: `wide`
                    })
            }
        },
        y: function(e, t, n) {
            if (t === `yo`) {
                let t = e.getFullYear(),
                    r = t > 0 ? t : 1 - t;
                return n.ordinalNumber(r, {
                    unit: `year`
                })
            }
            return I.y(e, t)
        },
        Y: function(e, t, n, r) {
            let i = we(e, r),
                a = i > 0 ? i : 1 - i;
            return t === `YY` ? F(a % 100, 2) : t === `Yo` ? n.ordinalNumber(a, {
                unit: `year`
            }) : F(a, t.length)
        },
        R: function(e, t) {
            return F(S(e), t.length)
        },
        u: function(e, t) {
            return F(e.getFullYear(), t.length)
        },
        Q: function(e, t, n) {
            let r = Math.ceil((e.getMonth() + 1) / 3);
            switch (t) {
                case `Q`:
                    return String(r);
                case `QQ`:
                    return F(r, 2);
                case `Qo`:
                    return n.ordinalNumber(r, {
                        unit: `quarter`
                    });
                case `QQQ`:
                    return n.quarter(r, {
                        width: `abbreviated`,
                        context: `formatting`
                    });
                case `QQQQQ`:
                    return n.quarter(r, {
                        width: `narrow`,
                        context: `formatting`
                    });
                default:
                    return n.quarter(r, {
                        width: `wide`,
                        context: `formatting`
                    })
            }
        },
        q: function(e, t, n) {
            let r = Math.ceil((e.getMonth() + 1) / 3);
            switch (t) {
                case `q`:
                    return String(r);
                case `qq`:
                    return F(r, 2);
                case `qo`:
                    return n.ordinalNumber(r, {
                        unit: `quarter`
                    });
                case `qqq`:
                    return n.quarter(r, {
                        width: `abbreviated`,
                        context: `standalone`
                    });
                case `qqqqq`:
                    return n.quarter(r, {
                        width: `narrow`,
                        context: `standalone`
                    });
                default:
                    return n.quarter(r, {
                        width: `wide`,
                        context: `standalone`
                    })
            }
        },
        M: function(e, t, n) {
            let r = e.getMonth();
            switch (t) {
                case `M`:
                case `MM`:
                    return I.M(e, t);
                case `Mo`:
                    return n.ordinalNumber(r + 1, {
                        unit: `month`
                    });
                case `MMM`:
                    return n.month(r, {
                        width: `abbreviated`,
                        context: `formatting`
                    });
                case `MMMMM`:
                    return n.month(r, {
                        width: `narrow`,
                        context: `formatting`
                    });
                default:
                    return n.month(r, {
                        width: `wide`,
                        context: `formatting`
                    })
            }
        },
        L: function(e, t, n) {
            let r = e.getMonth();
            switch (t) {
                case `L`:
                    return String(r + 1);
                case `LL`:
                    return F(r + 1, 2);
                case `Lo`:
                    return n.ordinalNumber(r + 1, {
                        unit: `month`
                    });
                case `LLL`:
                    return n.month(r, {
                        width: `abbreviated`,
                        context: `standalone`
                    });
                case `LLLLL`:
                    return n.month(r, {
                        width: `narrow`,
                        context: `standalone`
                    });
                default:
                    return n.month(r, {
                        width: `wide`,
                        context: `standalone`
                    })
            }
        },
        w: function(e, t, n, r) {
            let i = P(e, r);
            return t === `wo` ? n.ordinalNumber(i, {
                unit: `week`
            }) : F(i, t.length)
        },
        I: function(e, t, n) {
            let r = Ce(e);
            return t === `Io` ? n.ordinalNumber(r, {
                unit: `week`
            }) : F(r, t.length)
        },
        d: function(e, t, n) {
            return t === `do` ? n.ordinalNumber(e.getDate(), {
                unit: `date`
            }) : I.d(e, t)
        },
        D: function(e, t, n) {
            let r = Se(e);
            return t === `Do` ? n.ordinalNumber(r, {
                unit: `dayOfYear`
            }) : F(r, t.length)
        },
        E: function(e, t, n) {
            let r = e.getDay();
            switch (t) {
                case `E`:
                case `EE`:
                case `EEE`:
                    return n.day(r, {
                        width: `abbreviated`,
                        context: `formatting`
                    });
                case `EEEEE`:
                    return n.day(r, {
                        width: `narrow`,
                        context: `formatting`
                    });
                case `EEEEEE`:
                    return n.day(r, {
                        width: `short`,
                        context: `formatting`
                    });
                default:
                    return n.day(r, {
                        width: `wide`,
                        context: `formatting`
                    })
            }
        },
        e: function(e, t, n, r) {
            let i = e.getDay(),
                a = (i - r.weekStartsOn + 8) % 7 || 7;
            switch (t) {
                case `e`:
                    return String(a);
                case `ee`:
                    return F(a, 2);
                case `eo`:
                    return n.ordinalNumber(a, {
                        unit: `day`
                    });
                case `eee`:
                    return n.day(i, {
                        width: `abbreviated`,
                        context: `formatting`
                    });
                case `eeeee`:
                    return n.day(i, {
                        width: `narrow`,
                        context: `formatting`
                    });
                case `eeeeee`:
                    return n.day(i, {
                        width: `short`,
                        context: `formatting`
                    });
                default:
                    return n.day(i, {
                        width: `wide`,
                        context: `formatting`
                    })
            }
        },
        c: function(e, t, n, r) {
            let i = e.getDay(),
                a = (i - r.weekStartsOn + 8) % 7 || 7;
            switch (t) {
                case `c`:
                    return String(a);
                case `cc`:
                    return F(a, t.length);
                case `co`:
                    return n.ordinalNumber(a, {
                        unit: `day`
                    });
                case `ccc`:
                    return n.day(i, {
                        width: `abbreviated`,
                        context: `standalone`
                    });
                case `ccccc`:
                    return n.day(i, {
                        width: `narrow`,
                        context: `standalone`
                    });
                case `cccccc`:
                    return n.day(i, {
                        width: `short`,
                        context: `standalone`
                    });
                default:
                    return n.day(i, {
                        width: `wide`,
                        context: `standalone`
                    })
            }
        },
        i: function(e, t, n) {
            let r = e.getDay(),
                i = r === 0 ? 7 : r;
            switch (t) {
                case `i`:
                    return String(i);
                case `ii`:
                    return F(i, t.length);
                case `io`:
                    return n.ordinalNumber(i, {
                        unit: `day`
                    });
                case `iii`:
                    return n.day(r, {
                        width: `abbreviated`,
                        context: `formatting`
                    });
                case `iiiii`:
                    return n.day(r, {
                        width: `narrow`,
                        context: `formatting`
                    });
                case `iiiiii`:
                    return n.day(r, {
                        width: `short`,
                        context: `formatting`
                    });
                default:
                    return n.day(r, {
                        width: `wide`,
                        context: `formatting`
                    })
            }
        },
        a: function(e, t, n) {
            let r = e.getHours() / 12 >= 1 ? `pm` : `am`;
            switch (t) {
                case `a`:
                case `aa`:
                    return n.dayPeriod(r, {
                        width: `abbreviated`,
                        context: `formatting`
                    });
                case `aaa`:
                    return n.dayPeriod(r, {
                        width: `abbreviated`,
                        context: `formatting`
                    }).toLowerCase();
                case `aaaaa`:
                    return n.dayPeriod(r, {
                        width: `narrow`,
                        context: `formatting`
                    });
                default:
                    return n.dayPeriod(r, {
                        width: `wide`,
                        context: `formatting`
                    })
            }
        },
        b: function(e, t, n) {
            let r = e.getHours(),
                i;
            switch (i = r === 12 ? L.noon : r === 0 ? L.midnight : r / 12 >= 1 ? `pm` : `am`, t) {
                case `b`:
                case `bb`:
                    return n.dayPeriod(i, {
                        width: `abbreviated`,
                        context: `formatting`
                    });
                case `bbb`:
                    return n.dayPeriod(i, {
                        width: `abbreviated`,
                        context: `formatting`
                    }).toLowerCase();
                case `bbbbb`:
                    return n.dayPeriod(i, {
                        width: `narrow`,
                        context: `formatting`
                    });
                default:
                    return n.dayPeriod(i, {
                        width: `wide`,
                        context: `formatting`
                    })
            }
        },
        B: function(e, t, n) {
            let r = e.getHours(),
                i;
            switch (i = r >= 17 ? L.evening : r >= 12 ? L.afternoon : r >= 4 ? L.morning : L.night, t) {
                case `B`:
                case `BB`:
                case `BBB`:
                    return n.dayPeriod(i, {
                        width: `abbreviated`,
                        context: `formatting`
                    });
                case `BBBBB`:
                    return n.dayPeriod(i, {
                        width: `narrow`,
                        context: `formatting`
                    });
                default:
                    return n.dayPeriod(i, {
                        width: `wide`,
                        context: `formatting`
                    })
            }
        },
        h: function(e, t, n) {
            if (t === `ho`) {
                let t = e.getHours() % 12;
                return t === 0 && (t = 12), n.ordinalNumber(t, {
                    unit: `hour`
                })
            }
            return I.h(e, t)
        },
        H: function(e, t, n) {
            return t === `Ho` ? n.ordinalNumber(e.getHours(), {
                unit: `hour`
            }) : I.H(e, t)
        },
        K: function(e, t, n) {
            let r = e.getHours() % 12;
            return t === `Ko` ? n.ordinalNumber(r, {
                unit: `hour`
            }) : F(r, t.length)
        },
        k: function(e, t, n) {
            let r = e.getHours();
            return r === 0 && (r = 24), t === `ko` ? n.ordinalNumber(r, {
                unit: `hour`
            }) : F(r, t.length)
        },
        m: function(e, t, n) {
            return t === `mo` ? n.ordinalNumber(e.getMinutes(), {
                unit: `minute`
            }) : I.m(e, t)
        },
        s: function(e, t, n) {
            return t === `so` ? n.ordinalNumber(e.getSeconds(), {
                unit: `second`
            }) : I.s(e, t)
        },
        S: function(e, t) {
            return I.S(e, t)
        },
        X: function(e, t, n) {
            let r = e.getTimezoneOffset();
            if (r === 0) return `Z`;
            switch (t) {
                case `X`:
                    return Oe(r);
                case `XXXX`:
                case `XX`:
                    return R(r);
                default:
                    return R(r, `:`)
            }
        },
        x: function(e, t, n) {
            let r = e.getTimezoneOffset();
            switch (t) {
                case `x`:
                    return Oe(r);
                case `xxxx`:
                case `xx`:
                    return R(r);
                default:
                    return R(r, `:`)
            }
        },
        O: function(e, t, n) {
            let r = e.getTimezoneOffset();
            switch (t) {
                case `O`:
                case `OO`:
                case `OOO`:
                    return `GMT` + De(r, `:`);
                default:
                    return `GMT` + R(r, `:`)
            }
        },
        z: function(e, t, n) {
            let r = e.getTimezoneOffset();
            switch (t) {
                case `z`:
                case `zz`:
                case `zzz`:
                    return `GMT` + De(r, `:`);
                default:
                    return `GMT` + R(r, `:`)
            }
        },
        t: function(e, t, n) {
            return F(Math.trunc(e / 1e3), t.length)
        },
        T: function(e, t, n) {
            return F(+e, t.length)
        }
    };

function De(e, t = ``) {
    let n = e > 0 ? `-` : `+`,
        r = Math.abs(e),
        i = Math.trunc(r / 60),
        a = r % 60;
    return a === 0 ? n + String(i) : n + String(i) + t + F(a, 2)
}

function Oe(e, t) {
    return e % 60 == 0 ? (e > 0 ? `-` : `+`) + F(Math.abs(e) / 60, 2) : R(e, t)
}

function R(e, t = ``) {
    let n = e > 0 ? `-` : `+`,
        r = Math.abs(e),
        i = F(Math.trunc(r / 60), 2),
        a = F(r % 60, 2);
    return n + i + t + a
}
var ke = (e, t) => {
        switch (e) {
            case `P`:
                return t.date({
                    width: `short`
                });
            case `PP`:
                return t.date({
                    width: `medium`
                });
            case `PPP`:
                return t.date({
                    width: `long`
                });
            default:
                return t.date({
                    width: `full`
                })
        }
    },
    Ae = (e, t) => {
        switch (e) {
            case `p`:
                return t.time({
                    width: `short`
                });
            case `pp`:
                return t.time({
                    width: `medium`
                });
            case `ppp`:
                return t.time({
                    width: `long`
                });
            default:
                return t.time({
                    width: `full`
                })
        }
    },
    je = {
        p: Ae,
        P: (e, t) => {
            let n = e.match(/(P+)(p+)?/) || [],
                r = n[1],
                i = n[2];
            if (!i) return ke(e, t);
            let a;
            switch (r) {
                case `P`:
                    a = t.dateTime({
                        width: `short`
                    });
                    break;
                case `PP`:
                    a = t.dateTime({
                        width: `medium`
                    });
                    break;
                case `PPP`:
                    a = t.dateTime({
                        width: `long`
                    });
                    break;
                default:
                    a = t.dateTime({
                        width: `full`
                    })
            }
            return a.replace(`{{date}}`, ke(r, t)).replace(`{{time}}`, Ae(i, t))
        }
    },
    Me = /^D+$/,
    Ne = /^Y+$/,
    Pe = [`D`, `DD`, `YY`, `YYYY`];

function Fe(e) {
    return Me.test(e)
}

function Ie(e) {
    return Ne.test(e)
}

function Le(e, t, n) {
    let r = Re(e, t, n);
    if (console.warn(r), Pe.includes(e)) throw RangeError(r)
}

function Re(e, t, n) {
    let r = e[0] === `Y` ? `years` : `days of the month`;
    return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`
}
var ze = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,
    Be = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,
    Ve = /^'([^]*?)'?$/,
    He = /''/g,
    Ue = /[a-zA-Z]/;

function We(e, t, n) {
    let r = y(),
        i = n?.locale ?? r.locale ?? N,
        a = n?.firstWeekContainsDate ?? n?.locale?.options?.firstWeekContainsDate ?? r.firstWeekContainsDate ?? r.locale?.options?.firstWeekContainsDate ?? 1,
        o = n?.weekStartsOn ?? n?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0,
        s = d(e, n?.in);
    if (!ce(s)) throw RangeError(`Invalid time value`);
    let c = t.match(Be).map(e => {
        let t = e[0];
        if (t === `p` || t === `P`) {
            let n = je[t];
            return n(e, i.formatLong)
        }
        return e
    }).join(``).match(ze).map(e => {
        if (e === `''`) return {
            isToken: !1,
            value: `'`
        };
        let t = e[0];
        if (t === `'`) return {
            isToken: !1,
            value: Ge(e)
        };
        if (Ee[t]) return {
            isToken: !0,
            value: e
        };
        if (t.match(Ue)) throw RangeError("Format string contains an unescaped latin alphabet character `" + t + "`");
        return {
            isToken: !1,
            value: e
        }
    });
    i.localize.preprocessor && (c = i.localize.preprocessor(s, c));
    let l = {
        firstWeekContainsDate: a,
        weekStartsOn: o,
        locale: i
    };
    return c.map(r => {
        if (!r.isToken) return r.value;
        let a = r.value;
        (!n?.useAdditionalWeekYearTokens && Ie(a) || !n?.useAdditionalDayOfYearTokens && Fe(a)) && Le(a, t, String(e));
        let o = Ee[a[0]];
        return o(s, a, i.localize, l)
    }).join(``)
}

function Ge(e) {
    let t = e.match(Ve);
    return t ? t[1].replace(He, `'`) : e
}

function Ke(e, t) {
    let n = d(e, t?.in),
        r = n.getFullYear(),
        i = n.getMonth(),
        a = u(n, 0);
    return a.setFullYear(r, i + 1, 0), a.setHours(0, 0, 0, 0), a.getDate()
}

function qe(e, t) {
    return d(e, t?.in).getMonth()
}

function Je(e, t) {
    return d(e, t?.in).getFullYear()
}

function Ye(e, t) {
    return +d(e) > +d(t)
}

function Xe(e, t) {
    return +d(e) < +d(t)
}

function Ze(e, t, n) {
    let [r, i] = C(n?.in, e, t);
    return r.getFullYear() === i.getFullYear() && r.getMonth() === i.getMonth()
}

function Qe(e, t, n) {
    let [r, i] = C(n?.in, e, t);
    return r.getFullYear() === i.getFullYear()
}

function $e(e, t, n) {
    let r = d(e, n?.in),
        i = r.getFullYear(),
        a = r.getDate(),
        o = u(n?.in || e, 0);
    o.setFullYear(i, t, 15), o.setHours(0, 0, 0, 0);
    let s = Ke(o);
    return r.setMonth(t, Math.min(a, s)), r
}

function et(e, t, n) {
    let r = d(e, n?.in);
    return isNaN(+r) ? u(n?.in || e, NaN) : (r.setFullYear(t), r)
}
var tt = {
        lessThanXSeconds: {
            one: `menos de un segundo`,
            other: `menos de {{count}} segundos`
        },
        xSeconds: {
            one: `1 segundo`,
            other: `{{count}} segundos`
        },
        halfAMinute: `medio minuto`,
        lessThanXMinutes: {
            one: `menos de un minuto`,
            other: `menos de {{count}} minutos`
        },
        xMinutes: {
            one: `1 minuto`,
            other: `{{count}} minutos`
        },
        aboutXHours: {
            one: `alrededor de 1 hora`,
            other: `alrededor de {{count}} horas`
        },
        xHours: {
            one: `1 hora`,
            other: `{{count}} horas`
        },
        xDays: {
            one: `1 día`,
            other: `{{count}} días`
        },
        aboutXWeeks: {
            one: `alrededor de 1 semana`,
            other: `alrededor de {{count}} semanas`
        },
        xWeeks: {
            one: `1 semana`,
            other: `{{count}} semanas`
        },
        aboutXMonths: {
            one: `alrededor de 1 mes`,
            other: `alrededor de {{count}} meses`
        },
        xMonths: {
            one: `1 mes`,
            other: `{{count}} meses`
        },
        aboutXYears: {
            one: `alrededor de 1 año`,
            other: `alrededor de {{count}} años`
        },
        xYears: {
            one: `1 año`,
            other: `{{count}} años`
        },
        overXYears: {
            one: `más de 1 año`,
            other: `más de {{count}} años`
        },
        almostXYears: {
            one: `casi 1 año`,
            other: `casi {{count}} años`
        }
    },
    nt = (e, t, n) => {
        let r, i = tt[e];
        return r = typeof i == `string` ? i : t === 1 ? i.one : i.other.replace(`{{count}}`, t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? `en ` + r : `hace ` + r : r
    },
    rt = {
        date: A({
            formats: {
                full: `EEEE, d 'de' MMMM 'de' y`,
                long: `d 'de' MMMM 'de' y`,
                medium: `d MMM y`,
                short: `dd/MM/y`
            },
            defaultWidth: `full`
        }),
        time: A({
            formats: {
                full: `HH:mm:ss zzzz`,
                long: `HH:mm:ss z`,
                medium: `HH:mm:ss`,
                short: `HH:mm`
            },
            defaultWidth: `full`
        }),
        dateTime: A({
            formats: {
                full: `{{date}} 'a las' {{time}}`,
                long: `{{date}} 'a las' {{time}}`,
                medium: `{{date}}, {{time}}`,
                short: `{{date}}, {{time}}`
            },
            defaultWidth: `full`
        })
    },
    it = {
        lastWeek: `'el' eeee 'pasado a la' p`,
        yesterday: `'ayer a la' p`,
        today: `'hoy a la' p`,
        tomorrow: `'mañana a la' p`,
        nextWeek: `eeee 'a la' p`,
        other: `P`
    },
    at = {
        lastWeek: `'el' eeee 'pasado a las' p`,
        yesterday: `'ayer a las' p`,
        today: `'hoy a las' p`,
        tomorrow: `'mañana a las' p`,
        nextWeek: `eeee 'a las' p`,
        other: `P`
    },
    ot = {
        code: `es`,
        formatDistance: nt,
        formatLong: rt,
        formatRelative: (e, t, n, r) => t.getHours() === 1 ? it[e] : at[e],
        localize: {
            ordinalNumber: (e, t) => Number(e) + `º`,
            era: j({
                values: {
                    narrow: [`AC`, `DC`],
                    abbreviated: [`AC`, `DC`],
                    wide: [`antes de cristo`, `después de cristo`]
                },
                defaultWidth: `wide`
            }),
            quarter: j({
                values: {
                    narrow: [`1`, `2`, `3`, `4`],
                    abbreviated: [`T1`, `T2`, `T3`, `T4`],
                    wide: [`1º trimestre`, `2º trimestre`, `3º trimestre`, `4º trimestre`]
                },
                defaultWidth: `wide`,
                argumentCallback: e => Number(e) - 1
            }),
            month: j({
                values: {
                    narrow: [`e`, `f`, `m`, `a`, `m`, `j`, `j`, `a`, `s`, `o`, `n`, `d`],
                    abbreviated: [`ene`, `feb`, `mar`, `abr`, `may`, `jun`, `jul`, `ago`, `sep`, `oct`, `nov`, `dic`],
                    wide: [`enero`, `febrero`, `marzo`, `abril`, `mayo`, `junio`, `julio`, `agosto`, `septiembre`, `octubre`, `noviembre`, `diciembre`]
                },
                defaultWidth: `wide`
            }),
            day: j({
                values: {
                    narrow: [`d`, `l`, `m`, `m`, `j`, `v`, `s`],
                    short: [`do`, `lu`, `ma`, `mi`, `ju`, `vi`, `sá`],
                    abbreviated: [`dom`, `lun`, `mar`, `mié`, `jue`, `vie`, `sáb`],
                    wide: [`domingo`, `lunes`, `martes`, `miércoles`, `jueves`, `viernes`, `sábado`]
                },
                defaultWidth: `wide`
            }),
            dayPeriod: j({
                values: {
                    narrow: {
                        am: `a`,
                        pm: `p`,
                        midnight: `mn`,
                        noon: `md`,
                        morning: `mañana`,
                        afternoon: `tarde`,
                        evening: `tarde`,
                        night: `noche`
                    },
                    abbreviated: {
                        am: `AM`,
                        pm: `PM`,
                        midnight: `medianoche`,
                        noon: `mediodia`,
                        morning: `mañana`,
                        afternoon: `tarde`,
                        evening: `tarde`,
                        night: `noche`
                    },
                    wide: {
                        am: `a.m.`,
                        pm: `p.m.`,
                        midnight: `medianoche`,
                        noon: `mediodia`,
                        morning: `mañana`,
                        afternoon: `tarde`,
                        evening: `tarde`,
                        night: `noche`
                    }
                },
                defaultWidth: `wide`,
                formattingValues: {
                    narrow: {
                        am: `a`,
                        pm: `p`,
                        midnight: `mn`,
                        noon: `md`,
                        morning: `de la mañana`,
                        afternoon: `de la tarde`,
                        evening: `de la tarde`,
                        night: `de la noche`
                    },
                    abbreviated: {
                        am: `AM`,
                        pm: `PM`,
                        midnight: `medianoche`,
                        noon: `mediodia`,
                        morning: `de la mañana`,
                        afternoon: `de la tarde`,
                        evening: `de la tarde`,
                        night: `de la noche`
                    },
                    wide: {
                        am: `a.m.`,
                        pm: `p.m.`,
                        midnight: `medianoche`,
                        noon: `mediodia`,
                        morning: `de la mañana`,
                        afternoon: `de la tarde`,
                        evening: `de la tarde`,
                        night: `de la noche`
                    }
                },
                defaultFormattingWidth: `wide`
            })
        },
        match: {
            ordinalNumber: xe({
                matchPattern: /^(\d+)(º)?/i,
                parsePattern: /\d+/i,
                valueCallback: function(e) {
                    return parseInt(e, 10)
                }
            }),
            era: M({
                matchPatterns: {
                    narrow: /^(ac|dc|a|d)/i,
                    abbreviated: /^(a\.?\s?c\.?|a\.?\s?e\.?\s?c\.?|d\.?\s?c\.?|e\.?\s?c\.?)/i,
                    wide: /^(antes de cristo|antes de la era com[uú]n|despu[eé]s de cristo|era com[uú]n)/i
                },
                defaultMatchWidth: `wide`,
                parsePatterns: {
                    any: [/^ac/i, /^dc/i],
                    wide: [/^(antes de cristo|antes de la era com[uú]n)/i, /^(despu[eé]s de cristo|era com[uú]n)/i]
                },
                defaultParseWidth: `any`
            }),
            quarter: M({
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
            month: M({
                matchPatterns: {
                    narrow: /^[efmajsond]/i,
                    abbreviated: /^(ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic)/i,
                    wide: /^(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)/i
                },
                defaultMatchWidth: `wide`,
                parsePatterns: {
                    narrow: [/^e/i, /^f/i, /^m/i, /^a/i, /^m/i, /^j/i, /^j/i, /^a/i, /^s/i, /^o/i, /^n/i, /^d/i],
                    any: [/^en/i, /^feb/i, /^mar/i, /^abr/i, /^may/i, /^jun/i, /^jul/i, /^ago/i, /^sep/i, /^oct/i, /^nov/i, /^dic/i]
                },
                defaultParseWidth: `any`
            }),
            day: M({
                matchPatterns: {
                    narrow: /^[dlmjvs]/i,
                    short: /^(do|lu|ma|mi|ju|vi|s[áa])/i,
                    abbreviated: /^(dom|lun|mar|mi[ée]|jue|vie|s[áa]b)/i,
                    wide: /^(domingo|lunes|martes|mi[ée]rcoles|jueves|viernes|s[áa]bado)/i
                },
                defaultMatchWidth: `wide`,
                parsePatterns: {
                    narrow: [/^d/i, /^l/i, /^m/i, /^m/i, /^j/i, /^v/i, /^s/i],
                    any: [/^do/i, /^lu/i, /^ma/i, /^mi/i, /^ju/i, /^vi/i, /^sa/i]
                },
                defaultParseWidth: `any`
            }),
            dayPeriod: M({
                matchPatterns: {
                    narrow: /^(a|p|mn|md|(de la|a las) (mañana|tarde|noche))/i,
                    any: /^([ap]\.?\s?m\.?|medianoche|mediodia|(de la|a las) (mañana|tarde|noche))/i
                },
                defaultMatchWidth: `any`,
                parsePatterns: {
                    any: {
                        am: /^a/i,
                        pm: /^p/i,
                        midnight: /^mn/i,
                        noon: /^md/i,
                        morning: /mañana/i,
                        afternoon: /tarde/i,
                        evening: /tarde/i,
                        night: /noche/i
                    }
                },
                defaultParseWidth: `any`
            })
        },
        options: {
            weekStartsOn: 1,
            firstWeekContainsDate: 1
        }
    };

function st(e, t, n = `long`) {
    return new Intl.DateTimeFormat(`en-US`, {
        hour: `numeric`,
        timeZone: e,
        timeZoneName: n
    }).format(t).split(/\s/g).slice(2).join(` `)
}
var ct = {},
    lt = {};

function z(e, t) {
    try {
        let n = (ct[e] ||= new Intl.DateTimeFormat(`en-US`, {
            timeZone: e,
            timeZoneName: `longOffset`
        }).format)(t).split(`GMT`)[1];
        return n in lt ? lt[n] : dt(n, n.split(`:`))
    } catch {
        if (e in lt) return lt[e];
        let t = e?.match(ut);
        return t ? dt(e, t.slice(1)) : NaN
    }
}
var ut = /([+-]\d\d):?(\d\d)?/;

function dt(e, t) {
    let n = +(t[0] || 0),
        r = +(t[1] || 0),
        i = (t[2] || 0) / 60;
    return lt[e] = n * 60 + r > 0 ? n * 60 + r + i : n * 60 - r - i
}
var ft = class e extends Date {
        constructor(...e) {
            super(), e.length > 1 && typeof e[e.length - 1] == `string` && (this.timeZone = e.pop()), this.internal = new Date, isNaN(z(this.timeZone, this)) ? this.setTime(NaN) : e.length ? typeof e[0] == `number` && (e.length === 1 || e.length === 2 && typeof e[1] != `number`) ? this.setTime(e[0]) : typeof e[0] == `string` ? this.setTime(+new Date(e[0])) : e[0] instanceof Date ? this.setTime(+e[0]) : (this.setTime(+new Date(...e)), gt(this, e)) : this.setTime(Date.now())
        }
        static tz(t, ...n) {
            return n.length ? new e(...n, t) : new e(Date.now(), t)
        }
        withTimeZone(t) {
            return new e(+this, t)
        }
        getTimezoneOffset() {
            let e = -z(this.timeZone, this);
            return e > 0 ? Math.floor(e) : Math.ceil(e)
        }
        setTime(e) {
            return Date.prototype.setTime.apply(this, arguments), mt(this), +this
        } [Symbol.for(`constructDateFrom`)](t) {
            return new e(+new Date(t), this.timeZone)
        }
    },
    pt = /^(get|set)(?!UTC)/;
Object.getOwnPropertyNames(Date.prototype).forEach(e => {
    if (!pt.test(e)) return;
    let t = e.replace(pt, `$1UTC`);
    ft.prototype[t] && (e.startsWith(`get`) ? ft.prototype[e] = function() {
        return this.internal[t]()
    } : (ft.prototype[e] = function() {
        return Date.prototype[t].apply(this.internal, arguments), ht(this), +this
    }, ft.prototype[t] = function() {
        return Date.prototype[t].apply(this, arguments), mt(this), +this
    }))
});

function mt(e) {
    e.internal.setTime(+e), e.internal.setUTCSeconds(e.internal.getUTCSeconds() - Math.round(-z(e.timeZone, e) * 60))
}

function ht(e) {
    Date.prototype.setFullYear.call(e, e.internal.getUTCFullYear(), e.internal.getUTCMonth(), e.internal.getUTCDate()), Date.prototype.setHours.call(e, e.internal.getUTCHours(), e.internal.getUTCMinutes(), e.internal.getUTCSeconds(), e.internal.getUTCMilliseconds()), gt(e)
}

function gt(e, t) {
    let n = Array.isArray(t) ? _t(t) : +e.internal,
        r = z(e.timeZone, e),
        i = r > 0 ? Math.floor(r) : Math.ceil(r),
        a = new Date(+e);
    a.setUTCHours(a.getUTCHours() - 1);
    let o = -new Date(+e).getTimezoneOffset(),
        s = -new Date(+a).getTimezoneOffset(),
        c = o - s,
        l = o;
    if (c && o !== i && Date.prototype.getHours.apply(e) !== (Array.isArray(t) ? t[3] || 0 : e.internal.getUTCHours())) {
        let t = new Date(+e),
            n = o - i;
        n && t.setUTCMinutes(t.getUTCMinutes() + n);
        let r = z(e.timeZone, t);
        (r > 0 ? Math.floor(r) : Math.ceil(r)) === i && (l = s)
    }
    let u = l - i;
    u && Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + u);
    let d = new Date(+e);
    d.setUTCSeconds(0);
    let f = o > 0 ? d.getSeconds() : (d.getSeconds() - 60) % 60,
        p = Math.round(-(z(e.timeZone, e) * 60)) % 60;
    (p || f) && Date.prototype.setUTCSeconds.call(e, Date.prototype.getUTCSeconds.call(e) + p + f);
    let m = z(e.timeZone, e),
        h = m > 0 ? Math.floor(m) : Math.ceil(m),
        g = -new Date(+e).getTimezoneOffset() - h,
        _ = h !== i,
        v = g - u,
        y = h - i,
        b = n - h * 60 * 1e3,
        x = y > 0 && vt(e) - n === y * 60 * 1e3 && vt(e, b) !== n;
    if (_ && v && !x) {
        Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + v);
        let t = z(e.timeZone, e),
            n = h - (t > 0 ? Math.floor(t) : Math.ceil(t));
        n && v < 0 && Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + n)
    }
    mt(e);
    let S = (t ? n : n + p * 1e3) - +e.internal;
    S && Math.abs(S) < 18e5 && (Date.prototype.setTime.call(e, +e + S), mt(e))
}

function _t(e) {
    return Date.UTC(e[0], e.length > 1 ? e[1] : 0, e.length > 2 ? e[2] : 1, ...e.slice(3))
}

function vt(e, t) {
    let n = new Date(t ?? +e);
    return n.setUTCSeconds(n.getUTCSeconds() - Math.round(-z(e.timeZone, n) * 60)), +n
}
var B = class e extends ft {
        static tz(t, ...n) {
            return n.length ? new e(...n, t) : new e(Date.now(), t)
        }
        toISOString() {
            let [e, t, n] = this.tzComponents(), r = `${e}${t}:${n}`;
            return this.internal.toISOString().slice(0, -1) + r
        }
        toString() {
            return `${this.toDateString()} ${this.toTimeString()}`
        }
        toDateString() {
            let [e, t, n, r] = this.internal.toUTCString().split(` `);
            return `${e?.slice(0,-1)} ${n} ${t} ${r}`
        }
        toTimeString() {
            let e = this.internal.toUTCString().split(` `)[4],
                [t, n, r] = this.tzComponents();
            return `${e} GMT${t}${n}${r} (${st(this.timeZone,this)})`
        }
        toLocaleString(e, t) {
            return Date.prototype.toLocaleString.call(this, e, {
                ...t,
                timeZone: t?.timeZone || this.timeZone
            })
        }
        toLocaleDateString(e, t) {
            return Date.prototype.toLocaleDateString.call(this, e, {
                ...t,
                timeZone: t?.timeZone || this.timeZone
            })
        }
        toLocaleTimeString(e, t) {
            return Date.prototype.toLocaleTimeString.call(this, e, {
                ...t,
                timeZone: t?.timeZone || this.timeZone
            })
        }
        tzComponents() {
            let e = this.getTimezoneOffset();
            return [e > 0 ? `-` : `+`, String(Math.floor(Math.abs(e) / 60)).padStart(2, `0`), String(Math.abs(e) % 60).padStart(2, `0`)]
        }
        withTimeZone(t) {
            return new e(+this, t)
        } [Symbol.for(`constructDateFrom`)](t) {
            return new e(+new Date(t), this.timeZone)
        }
    },
    yt = 5,
    bt = 4;

function xt(e, t) {
    let n = t.startOfMonth(e),
        r = n.getDay() > 0 ? n.getDay() : 7,
        i = t.addDays(e, -r + 1),
        a = t.addDays(i, 34);
    return t.getMonth(e) === t.getMonth(a) ? yt : bt
}

function St(e, t) {
    let n = t.startOfMonth(e),
        r = n.getDay();
    return r === 1 ? n : r === 0 ? t.addDays(n, -6) : t.addDays(n, -1 * (r - 1))
}

function Ct(e, t) {
    let n = St(e, t),
        r = xt(e, t);
    return t.addDays(n, r * 7 - 1)
}
var wt = {
        ...N,
        labels: {
            labelDayButton: (e, t, n, r) => {
                let i;
                i = r && typeof r.format == `function` ? r.format.bind(r) : (e, t) => We(e, t, {
                    locale: N,
                    ...n
                });
                let a = i(e, `PPPP`);
                return t.today && (a = `Today, ${a}`), t.selected && (a = `${a}, selected`), a
            },
            labelMonthDropdown: `Choose the Month`,
            labelNext: `Go to the Next Month`,
            labelPrevious: `Go to the Previous Month`,
            labelWeekNumber: e => `Week ${e}`,
            labelYearDropdown: `Choose the Year`,
            labelGrid: (e, t, n) => {
                let r;
                return r = n && typeof n.format == `function` ? n.format.bind(n) : (e, n) => We(e, n, {
                    locale: N,
                    ...t
                }), r(e, `LLLL yyyy`)
            },
            labelGridcell: (e, t, n, r) => {
                let i;
                i = r && typeof r.format == `function` ? r.format.bind(r) : (e, t) => We(e, t, {
                    locale: N,
                    ...n
                });
                let a = i(e, `PPPP`);
                return t?.today && (a = `Today, ${a}`), a
            },
            labelNav: `Navigation bar`,
            labelWeekNumberHeader: `Week Number`,
            labelWeekday: (e, t, n) => {
                let r;
                return r = n && typeof n.format == `function` ? n.format.bind(n) : (e, n) => We(e, n, {
                    locale: N,
                    ...t
                }), r(e, `cccc`)
            }
        }
    },
    V = class e {
        constructor(e, t) {
            this.Date = Date, this.today = () => this.overrides?.today ? this.overrides.today() : this.options.timeZone ? B.tz(this.options.timeZone) : new this.Date, this.newDate = (e, t, n) => this.overrides?.newDate ? this.overrides.newDate(e, t, n) : this.options.timeZone ? new B(e, t, n, this.options.timeZone) : new Date(e, t, n), this.addDays = (e, t) => this.overrides?.addDays ? this.overrides.addDays(e, t) : m(e, t), this.addMonths = (e, t) => this.overrides?.addMonths ? this.overrides.addMonths(e, t) : _(e, t), this.addWeeks = (e, t) => this.overrides?.addWeeks ? this.overrides.addWeeks(e, t) : ne(e, t), this.addYears = (e, t) => this.overrides?.addYears ? this.overrides.addYears(e, t) : re(e, t), this.differenceInCalendarDays = (e, t) => this.overrides?.differenceInCalendarDays ? this.overrides.differenceInCalendarDays(e, t) : w(e, t), this.differenceInCalendarMonths = (e, t) => this.overrides?.differenceInCalendarMonths ? this.overrides.differenceInCalendarMonths(e, t) : le(e, t), this.eachMonthOfInterval = e => this.overrides?.eachMonthOfInterval ? this.overrides.eachMonthOfInterval(e) : D(e), this.eachYearOfInterval = e => {
                let t = this.overrides?.eachYearOfInterval ? this.overrides.eachYearOfInterval(e) : de(e),
                    n = new Set(t.map(e => this.getYear(e)));
                if (n.size === t.length) return t;
                let r = [];
                return n.forEach(e => {
                    r.push(new Date(e, 0, 1))
                }), r
            }, this.endOfBroadcastWeek = e => this.overrides?.endOfBroadcastWeek ? this.overrides.endOfBroadcastWeek(e) : Ct(e, this), this.endOfISOWeek = e => this.overrides?.endOfISOWeek ? this.overrides.endOfISOWeek(e) : fe(e), this.endOfMonth = e => this.overrides?.endOfMonth ? this.overrides.endOfMonth(e) : T(e), this.endOfWeek = (e, t) => this.overrides?.endOfWeek ? this.overrides.endOfWeek(e, t) : k(e, this.options), this.endOfYear = e => this.overrides?.endOfYear ? this.overrides.endOfYear(e) : ue(e), this.format = (e, t, n) => {
                let r = this.overrides?.format ? this.overrides.format(e, t, this.options) : We(e, t, this.options);
                return this.options.numerals && this.options.numerals !== `latn` ? this.replaceDigits(r) : r
            }, this.getISOWeek = e => this.overrides?.getISOWeek ? this.overrides.getISOWeek(e) : Ce(e), this.getMonth = (e, t) => this.overrides?.getMonth ? this.overrides.getMonth(e, this.options) : qe(e, this.options), this.getYear = (e, t) => this.overrides?.getYear ? this.overrides.getYear(e, this.options) : Je(e, this.options), this.getWeek = (e, t) => this.overrides?.getWeek ? this.overrides.getWeek(e, this.options) : P(e, this.options), this.isAfter = (e, t) => this.overrides?.isAfter ? this.overrides.isAfter(e, t) : Ye(e, t), this.isBefore = (e, t) => this.overrides?.isBefore ? this.overrides.isBefore(e, t) : Xe(e, t), this.isDate = e => this.overrides?.isDate ? this.overrides.isDate(e) : se(e), this.isSameDay = (e, t) => this.overrides?.isSameDay ? this.overrides.isSameDay(e, t) : oe(e, t), this.isSameMonth = (e, t) => this.overrides?.isSameMonth ? this.overrides.isSameMonth(e, t) : Ze(e, t), this.isSameYear = (e, t) => this.overrides?.isSameYear ? this.overrides.isSameYear(e, t) : Qe(e, t), this.max = e => this.overrides?.max ? this.overrides.max(e) : ie(e), this.min = e => this.overrides?.min ? this.overrides.min(e) : ae(e), this.setMonth = (e, t) => this.overrides?.setMonth ? this.overrides.setMonth(e, t) : $e(e, t), this.setYear = (e, t) => this.overrides?.setYear ? this.overrides.setYear(e, t) : et(e, t), this.startOfBroadcastWeek = (e, t) => this.overrides?.startOfBroadcastWeek ? this.overrides.startOfBroadcastWeek(e, this) : St(e, this), this.startOfDay = e => this.overrides?.startOfDay ? this.overrides.startOfDay(e) : f(e), this.startOfISOWeek = e => this.overrides?.startOfISOWeek ? this.overrides.startOfISOWeek(e) : x(e), this.startOfMonth = e => this.overrides?.startOfMonth ? this.overrides.startOfMonth(e) : g(e), this.startOfWeek = (e, t) => this.overrides?.startOfWeek ? this.overrides.startOfWeek(e, this.options) : b(e, this.options), this.startOfYear = e => this.overrides?.startOfYear ? this.overrides.startOfYear(e) : O(e), this.options = {
                locale: wt,
                ...e
            }, this.overrides = t
        }
        getDigitMap() {
            let {
                numerals: e = `latn`
            } = this.options, t = new Intl.NumberFormat(`en-US`, {
                numberingSystem: e
            }), n = {};
            for (let e = 0; e < 10; e++) n[e.toString()] = t.format(e);
            return n
        }
        replaceDigits(e) {
            let t = this.getDigitMap();
            return e.replace(/\d/g, e => t[e] || e)
        }
        formatNumber(e) {
            return this.replaceDigits(e.toString())
        }
        getMonthYearOrder() {
            let t = this.options.locale?.code;
            return t && e.yearFirstLocales.has(t) ? `year-first` : `month-first`
        }
        formatMonthYear(t) {
            let {
                locale: n,
                timeZone: r,
                numerals: i
            } = this.options, a = n?.code;
            if (a && e.yearFirstLocales.has(a)) try {
                return new Intl.DateTimeFormat(a, {
                    month: `long`,
                    year: `numeric`,
                    timeZone: r,
                    numberingSystem: i
                }).format(t)
            } catch {}
            let o = this.getMonthYearOrder() === `year-first` ? `y LLLL` : `LLLL y`;
            return this.format(t, o)
        }
    };
V.yearFirstLocales = new Set([`eu`, `hu`, `ja`, `ja-Hira`, `ja-JP`, `ko`, `ko-KR`, `lt`, `lt-LT`, `lv`, `lv-LV`, `mn`, `mn-MN`, `zh`, `zh-CN`, `zh-HK`, `zh-TW`]);
var H = new V,
    Tt = class {
        constructor(e, t, n = H) {
            this.date = e, this.displayMonth = t, this.outside = !!(t && !n.isSameMonth(e, t)), this.dateLib = n, this.isoDate = n.format(e, `yyyy-MM-dd`), this.displayMonthId = n.format(t, `yyyy-MM`), this.dateMonthId = n.format(e, `yyyy-MM`)
        }
        isEqualTo(e) {
            return this.dateLib.isSameDay(e.date, this.date) && this.dateLib.isSameMonth(e.displayMonth, this.displayMonth)
        }
    },
    Et = class {
        constructor(e, t) {
            this.date = e, this.weeks = t
        }
    },
    Dt = class {
        constructor(e, t) {
            this.days = t, this.weekNumber = e
        }
    },
    U = e(n(), 1);

function Ot(e) {
    return U.createElement(`button`, {
        ...e
    })
}

function kt(e) {
    return U.createElement(`span`, {
        ...e
    })
}

function At(e) {
    let {
        size: t = 24,
        orientation: n = `left`,
        className: r
    } = e;
    return U.createElement(`svg`, {
        className: r,
        width: t,
        height: t,
        viewBox: `0 0 24 24`
    }, n === `up` && U.createElement(`polygon`, {
        points: `6.77 17 12.5 11.43 18.24 17 20 15.28 12.5 8 5 15.28`
    }), n === `down` && U.createElement(`polygon`, {
        points: `6.77 8 12.5 13.57 18.24 8 20 9.72 12.5 17 5 9.72`
    }), n === `left` && U.createElement(`polygon`, {
        points: `16 18.112 9.81111111 12 16 5.87733333 14.0888889 4 6 12 14.0888889 20`
    }), n === `right` && U.createElement(`polygon`, {
        points: `8 18.112 14.18888889 12 8 5.87733333 9.91111111 4 18 12 9.91111111 20`
    }))
}

function jt(e) {
    let {
        day: t,
        modifiers: n,
        ...r
    } = e;
    return U.createElement(`td`, {
        ...r
    })
}

function Mt(e) {
    let {
        day: t,
        modifiers: n,
        ...r
    } = e, i = U.useRef(null);
    return U.useEffect(() => {
        n.focused && i.current?.focus()
    }, [n.focused]), U.createElement(`button`, {
        ref: i,
        ...r
    })
}
var W;
(function(e) {
    e.Root = `root`, e.Chevron = `chevron`, e.Day = `day`, e.DayButton = `day_button`, e.CaptionLabel = `caption_label`, e.Dropdowns = `dropdowns`, e.Dropdown = `dropdown`, e.DropdownRoot = `dropdown_root`, e.Footer = `footer`, e.MonthGrid = `month_grid`, e.MonthCaption = `month_caption`, e.MonthsDropdown = `months_dropdown`, e.Month = `month`, e.Months = `months`, e.Nav = `nav`, e.NextMonthButton = `button_next`, e.PreviousMonthButton = `button_previous`, e.Week = `week`, e.Weeks = `weeks`, e.Weekday = `weekday`, e.Weekdays = `weekdays`, e.WeekNumber = `week_number`, e.WeekNumberHeader = `week_number_header`, e.YearsDropdown = `years_dropdown`
})(W ||= {});
var G;
(function(e) {
    e.disabled = `disabled`, e.hidden = `hidden`, e.outside = `outside`, e.focused = `focused`, e.today = `today`
})(G ||= {});
var K;
(function(e) {
    e.range_end = `range_end`, e.range_middle = `range_middle`, e.range_start = `range_start`, e.selected = `selected`
})(K ||= {});
var q;
(function(e) {
    e.weeks_before_enter = `weeks_before_enter`, e.weeks_before_exit = `weeks_before_exit`, e.weeks_after_enter = `weeks_after_enter`, e.weeks_after_exit = `weeks_after_exit`, e.caption_after_enter = `caption_after_enter`, e.caption_after_exit = `caption_after_exit`, e.caption_before_enter = `caption_before_enter`, e.caption_before_exit = `caption_before_exit`
})(q ||= {});

function Nt(e) {
    let {
        options: t,
        className: n,
        components: r,
        classNames: i,
        ...a
    } = e, o = [i[W.Dropdown], n].join(` `), s = t?.find(({
        value: e
    }) => e === a.value);
    return U.createElement(`span`, {
        "data-disabled": a.disabled,
        className: i[W.DropdownRoot]
    }, U.createElement(r.Select, {
        className: o,
        ...a
    }, t?.map(({
        value: e,
        label: t,
        disabled: n
    }) => U.createElement(r.Option, {
        key: e,
        value: e,
        disabled: n
    }, t))), U.createElement(`span`, {
        className: i[W.CaptionLabel],
        "aria-hidden": !0
    }, s?.label, U.createElement(r.Chevron, {
        orientation: `down`,
        size: 18,
        className: i[W.Chevron]
    })))
}

function Pt(e) {
    return U.createElement(`div`, {
        ...e
    })
}

function Ft(e) {
    return U.createElement(`div`, {
        ...e
    })
}

function It(e) {
    let {
        calendarMonth: t,
        displayIndex: n,
        ...r
    } = e;
    return U.createElement(`div`, {
        ...r
    }, e.children)
}

function Lt(e) {
    let {
        calendarMonth: t,
        displayIndex: n,
        ...r
    } = e;
    return U.createElement(`div`, {
        ...r
    })
}

function Rt(e) {
    return U.createElement(`table`, {
        ...e
    })
}

function zt(e) {
    return U.createElement(`div`, {
        ...e
    })
}
var Bt = (0, U.createContext)(void 0);

function Vt() {
    let e = (0, U.useContext)(Bt);
    if (e === void 0) throw Error(`useDayPicker() must be used within a custom component.`);
    return e
}

function Ht(e) {
    let {
        components: t
    } = Vt();
    return U.createElement(t.Dropdown, {
        ...e
    })
}

function Ut(e) {
    let {
        onPreviousClick: t,
        onNextClick: n,
        previousMonth: r,
        nextMonth: i,
        ...a
    } = e, {
        components: o,
        classNames: s,
        labels: {
            labelPrevious: c,
            labelNext: l
        }
    } = Vt(), u = (0, U.useCallback)(e => {
        i && n?.(e)
    }, [i, n]), d = (0, U.useCallback)(e => {
        r && t?.(e)
    }, [r, t]);
    return U.createElement(`nav`, {
        ...a
    }, U.createElement(o.PreviousMonthButton, {
        type: `button`,
        className: s[W.PreviousMonthButton],
        tabIndex: r ? void 0 : -1,
        "aria-disabled": !r || void 0,
        "aria-label": c(r),
        onClick: d
    }, U.createElement(o.Chevron, {
        disabled: !r || void 0,
        className: s[W.Chevron],
        orientation: `left`
    })), U.createElement(o.NextMonthButton, {
        type: `button`,
        className: s[W.NextMonthButton],
        tabIndex: i ? void 0 : -1,
        "aria-disabled": !i || void 0,
        "aria-label": l(i),
        onClick: u
    }, U.createElement(o.Chevron, {
        disabled: !i || void 0,
        orientation: `right`,
        className: s[W.Chevron]
    })))
}

function Wt(e) {
    let {
        components: t
    } = Vt();
    return U.createElement(t.Button, {
        ...e
    })
}

function Gt(e) {
    return U.createElement(`option`, {
        ...e
    })
}

function Kt(e) {
    let {
        components: t
    } = Vt();
    return U.createElement(t.Button, {
        ...e
    })
}

function qt(e) {
    let {
        rootRef: t,
        ...n
    } = e;
    return U.createElement(`div`, {
        ...n,
        ref: t
    })
}

function Jt(e) {
    return U.createElement(`select`, {
        ...e
    })
}

function Yt(e) {
    let {
        week: t,
        ...n
    } = e;
    return U.createElement(`tr`, {
        ...n
    })
}

function Xt(e) {
    return U.createElement(`th`, {
        ...e
    })
}

function Zt(e) {
    return U.createElement(`thead`, {
        "aria-hidden": !0
    }, U.createElement(`tr`, {
        ...e
    }))
}

function Qt(e) {
    let {
        week: t,
        ...n
    } = e;
    return U.createElement(`th`, {
        ...n
    })
}

function $t(e) {
    return U.createElement(`th`, {
        ...e
    })
}

function en(e) {
    return U.createElement(`tbody`, {
        ...e
    })
}

function tn(e) {
    let {
        components: t
    } = Vt();
    return U.createElement(t.Dropdown, {
        ...e
    })
}
var nn = t({
    Button: () => Ot,
    CaptionLabel: () => kt,
    Chevron: () => At,
    Day: () => jt,
    DayButton: () => Mt,
    Dropdown: () => Nt,
    DropdownNav: () => Pt,
    Footer: () => Ft,
    Month: () => It,
    MonthCaption: () => Lt,
    MonthGrid: () => Rt,
    Months: () => zt,
    MonthsDropdown: () => Ht,
    Nav: () => Ut,
    NextMonthButton: () => Wt,
    Option: () => Gt,
    PreviousMonthButton: () => Kt,
    Root: () => qt,
    Select: () => Jt,
    Week: () => Yt,
    WeekNumber: () => Qt,
    WeekNumberHeader: () => $t,
    Weekday: () => Xt,
    Weekdays: () => Zt,
    Weeks: () => en,
    YearsDropdown: () => tn
});

function J(e, t, n = !1, r = H) {
    let {
        from: i,
        to: a
    } = e, {
        differenceInCalendarDays: o,
        isSameDay: s
    } = r;
    return i && a ? (o(a, i) < 0 && ([i, a] = [a, i]), o(t, i) >= +!!n && o(a, t) >= +!!n) : !n && a ? s(a, t) : !n && i ? s(i, t) : !1
}

function rn(e) {
    return !!(e && typeof e == `object` && `before` in e && `after` in e)
}

function an(e) {
    return !!(e && typeof e == `object` && `from` in e)
}

function on(e) {
    return !!(e && typeof e == `object` && `after` in e)
}

function sn(e) {
    return !!(e && typeof e == `object` && `before` in e)
}

function cn(e) {
    return !!(e && typeof e == `object` && `dayOfWeek` in e)
}

function ln(e, t) {
    return Array.isArray(e) && e.every(t.isDate)
}

function Y(e, t, n = H) {
    let r = Array.isArray(t) ? t : [t],
        {
            isSameDay: i,
            differenceInCalendarDays: a,
            isAfter: o
        } = n;
    return r.some(t => {
        if (typeof t == `boolean`) return t;
        if (n.isDate(t)) return i(e, t);
        if (ln(t, n)) return t.some(t => i(e, t));
        if (an(t)) return J(t, e, !1, n);
        if (cn(t)) return Array.isArray(t.dayOfWeek) ? t.dayOfWeek.includes(e.getDay()) : t.dayOfWeek === e.getDay();
        if (rn(t)) {
            let n = a(t.before, e),
                r = a(t.after, e),
                i = n > 0,
                s = r < 0;
            return o(t.before, t.after) ? s && i : i || s
        }
        return on(t) ? a(e, t.after) > 0 : sn(t) ? a(t.before, e) > 0 : typeof t == `function` && t(e)
    })
}

function un(e, t, n, r, i) {
    let {
        disabled: a,
        hidden: o,
        modifiers: s,
        showOutsideDays: c,
        broadcastCalendar: l,
        today: u = i.today()
    } = t, {
        isSameDay: d,
        isSameMonth: f,
        startOfMonth: p,
        isBefore: m,
        endOfMonth: h,
        isAfter: g
    } = i, _ = n && p(n), v = r && h(r), y = {
        [G.focused]: [],
        [G.outside]: [],
        [G.disabled]: [],
        [G.hidden]: [],
        [G.today]: []
    }, b = {};
    for (let t of e) {
        let {
            date: e,
            displayMonth: n
        } = t, r = !!(n && !f(e, n)), p = !!(_ && m(e, _)), h = !!(v && g(e, v)), x = !!(a && Y(e, a, i)), S = !!(o && Y(e, o, i)) || p || h || !l && !c && r || l && c === !1 && r, ee = d(e, u);
        r && y.outside.push(t), x && y.disabled.push(t), S && y.hidden.push(t), ee && y.today.push(t), s && Object.keys(s).forEach(n => {
            let r = s?.[n];
            r && Y(e, r, i) && (b[n] ? b[n].push(t) : b[n] = [t])
        })
    }
    return e => {
        let t = {
                [G.focused]: !1,
                [G.disabled]: !1,
                [G.hidden]: !1,
                [G.outside]: !1,
                [G.today]: !1
            },
            n = {};
        for (let n in y) t[n] = y[n].some(t => t === e);
        for (let t in b) n[t] = b[t].some(t => t === e);
        return {
            ...t,
            ...n
        }
    }
}

function dn(e, t, n = {}) {
    return Object.entries(e).filter(([, e]) => e === !0).reduce((e, [r]) => (n[r] ? e.push(n[r]) : t[G[r]] ? e.push(t[G[r]]) : t[K[r]] && e.push(t[K[r]]), e), [t[W.Day]])
}

function fn(e) {
    return {
        ...nn,
        ...e
    }
}

function pn(e) {
    let t = {
        "data-mode": e.mode ?? void 0,
        "data-required": `required` in e ? e.required : void 0,
        "data-multiple-months": e.numberOfMonths && e.numberOfMonths > 1 || void 0,
        "data-week-numbers": e.showWeekNumber || void 0,
        "data-broadcast-calendar": e.broadcastCalendar || void 0,
        "data-nav-layout": e.navLayout || void 0
    };
    return Object.entries(e).forEach(([e, n]) => {
        e.startsWith(`data-`) && (t[e] = n)
    }), t
}

function mn() {
    let e = {};
    for (let t in W) e[W[t]] = `rdp-${W[t]}`;
    for (let t in G) e[G[t]] = `rdp-${G[t]}`;
    for (let t in K) e[K[t]] = `rdp-${K[t]}`;
    for (let t in q) e[q[t]] = `rdp-${q[t]}`;
    return e
}

function hn(e, t, n) {
    return (n ?? new V(t)).formatMonthYear(e)
}
var gn = hn;

function _n(e, t, n) {
    return (n ?? new V(t)).format(e, `d`)
}

function vn(e, t = H) {
    return t.format(e, `LLLL`)
}

function yn(e, t, n) {
    return (n ?? new V(t)).format(e, `cccccc`)
}

function bn(e, t = H) {
    return e < 10 ? t.formatNumber(`0${e.toLocaleString()}`) : t.formatNumber(`${e.toLocaleString()}`)
}

function xn() {
    return ``
}

function Sn(e, t = H) {
    return t.format(e, `yyyy`)
}
var Cn = Sn,
    wn = t({
        formatCaption: () => hn,
        formatDay: () => _n,
        formatMonthCaption: () => gn,
        formatMonthDropdown: () => vn,
        formatWeekNumber: () => bn,
        formatWeekNumberHeader: () => xn,
        formatWeekdayName: () => yn,
        formatYearCaption: () => Cn,
        formatYearDropdown: () => Sn
    });

function Tn(e) {
    return e?.formatMonthCaption && !e.formatCaption && (e.formatCaption = e.formatMonthCaption), e?.formatYearCaption && !e.formatYearDropdown && (e.formatYearDropdown = e.formatYearCaption), {
        ...wn,
        ...e
    }
}

function En(e, t, n, r) {
    let i = (r ?? new V(n)).format(e, `PPPP`);
    return t.today && (i = `Today, ${i}`), t.selected && (i = `${i}, selected`), i
}
var Dn = En;

function On(e, t, n) {
    return (n ?? new V(t)).formatMonthYear(e)
}
var kn = On;

function An(e, t, n, r) {
    let i = (r ?? new V(n)).format(e, `PPPP`);
    return t?.today && (i = `Today, ${i}`), i
}

function jn(e) {
    return `Choose the Month`
}

function Mn() {
    return ``
}
var Nn = `Go to the Next Month`;

function Pn(e, t) {
    return Nn
}

function Fn(e) {
    return `Go to the Previous Month`
}

function In(e, t, n) {
    return (n ?? new V(t)).format(e, `cccc`)
}

function Ln(e, t) {
    return `Week ${e}`
}

function Rn(e) {
    return `Week Number`
}

function zn(e) {
    return `Choose the Year`
}
var Bn = t({
        labelCaption: () => kn,
        labelDay: () => Dn,
        labelDayButton: () => En,
        labelGrid: () => On,
        labelGridcell: () => An,
        labelMonthDropdown: () => jn,
        labelNav: () => Mn,
        labelNext: () => Pn,
        labelPrevious: () => Fn,
        labelWeekNumber: () => Ln,
        labelWeekNumberHeader: () => Rn,
        labelWeekday: () => In,
        labelYearDropdown: () => zn
    }),
    X = (e, t, n) => t || (n ? typeof n == `function` ? n : (...e) => n : e);

function Vn(e, t) {
    let n = t.locale?.labels ?? {};
    return {
        ...Bn,
        ...e ?? {},
        labelDayButton: X(En, e?.labelDayButton, n.labelDayButton),
        labelMonthDropdown: X(jn, e?.labelMonthDropdown, n.labelMonthDropdown),
        labelNext: X(Pn, e?.labelNext, n.labelNext),
        labelPrevious: X(Fn, e?.labelPrevious, n.labelPrevious),
        labelWeekNumber: X(Ln, e?.labelWeekNumber, n.labelWeekNumber),
        labelYearDropdown: X(zn, e?.labelYearDropdown, n.labelYearDropdown),
        labelGrid: X(On, e?.labelGrid, n.labelGrid),
        labelGridcell: X(An, e?.labelGridcell, n.labelGridcell),
        labelNav: X(Mn, e?.labelNav, n.labelNav),
        labelWeekNumberHeader: X(Rn, e?.labelWeekNumberHeader, n.labelWeekNumberHeader),
        labelWeekday: X(In, e?.labelWeekday, n.labelWeekday)
    }
}

function Hn(e, t, n, r, i) {
    let {
        startOfMonth: a,
        startOfYear: o,
        endOfYear: s,
        eachMonthOfInterval: c,
        getMonth: l
    } = i;
    return c({
        start: o(e),
        end: s(e)
    }).map(e => {
        let o = r.formatMonthDropdown(e, i);
        return {
            value: l(e),
            label: o,
            disabled: t && e < a(t) || n && e > a(n) || !1
        }
    })
}

function Un(e, t = {}, n = {}) {
    let r = {
        ...t?.[W.Day]
    };
    return Object.entries(e).filter(([, e]) => e === !0).forEach(([e]) => {
        r = {
            ...r,
            ...n?.[e]
        }
    }), r
}

function Wn(e, t, n, r) {
    let i = r ?? e.today(),
        a = n ? e.startOfBroadcastWeek(i, e) : t ? e.startOfISOWeek(i) : e.startOfWeek(i),
        o = [];
    for (let t = 0; t < 7; t++) {
        let n = e.addDays(a, t);
        o.push(n)
    }
    return o
}

function Gn(e, t, n, r, i = !1) {
    if (!e || !t) return;
    let {
        startOfYear: a,
        endOfYear: o,
        eachYearOfInterval: s,
        getYear: c
    } = r, l = s({
        start: a(e),
        end: o(t)
    });
    return i && l.reverse(), l.map(e => {
        let t = n.formatYearDropdown(e, r);
        return {
            value: c(e),
            label: t,
            disabled: !1
        }
    })
}

function Kn(e, t = {}) {
    let {
        weekStartsOn: n,
        locale: r
    } = t, i = n ?? r?.options?.weekStartsOn ?? 0, a = t => {
        let n = typeof t == `number` || typeof t == `string` ? new Date(t) : t;
        return new B(n.getFullYear(), n.getMonth(), n.getDate(), 12, 0, 0, e)
    }, o = e => {
        let t = a(e);
        return new Date(t.getFullYear(), t.getMonth(), t.getDate(), 0, 0, 0, 0)
    };
    return {
        today: () => a(B.tz(e)),
        newDate: (t, n, r) => new B(t, n, r, 12, 0, 0, e),
        startOfDay: e => a(e),
        startOfWeek: (e, t) => {
            let n = a(e),
                r = t?.weekStartsOn ?? i,
                o = (n.getDay() - r + 7) % 7;
            return n.setDate(n.getDate() - o), n
        },
        startOfISOWeek: e => {
            let t = a(e),
                n = (t.getDay() - 1 + 7) % 7;
            return t.setDate(t.getDate() - n), t
        },
        startOfMonth: e => {
            let t = a(e);
            return t.setDate(1), t
        },
        startOfYear: e => {
            let t = a(e);
            return t.setMonth(0, 1), t
        },
        endOfWeek: (e, t) => {
            let n = a(e),
                r = (((t?.weekStartsOn ?? i) + 6) % 7 - n.getDay() + 7) % 7;
            return n.setDate(n.getDate() + r), n
        },
        endOfISOWeek: e => {
            let t = a(e),
                n = (7 - t.getDay()) % 7;
            return t.setDate(t.getDate() + n), t
        },
        endOfMonth: e => {
            let t = a(e);
            return t.setMonth(t.getMonth() + 1, 0), t
        },
        endOfYear: e => {
            let t = a(e);
            return t.setMonth(11, 31), t
        },
        eachMonthOfInterval: t => {
            let n = a(t.start),
                r = a(t.end),
                i = [],
                o = new B(n.getFullYear(), n.getMonth(), 1, 12, 0, 0, e),
                s = r.getFullYear() * 12 + r.getMonth();
            for (; o.getFullYear() * 12 + o.getMonth() <= s;) i.push(new B(o, e)), o.setMonth(o.getMonth() + 1, 1);
            return i
        },
        addDays: (e, t) => {
            let n = a(e);
            return n.setDate(n.getDate() + t), n
        },
        addWeeks: (e, t) => {
            let n = a(e);
            return n.setDate(n.getDate() + t * 7), n
        },
        addMonths: (e, t) => {
            let n = a(e);
            return n.setMonth(n.getMonth() + t), n
        },
        addYears: (e, t) => {
            let n = a(e);
            return n.setFullYear(n.getFullYear() + t), n
        },
        eachYearOfInterval: t => {
            let n = a(t.start),
                r = a(t.end),
                i = [],
                o = new B(n.getFullYear(), 0, 1, 12, 0, 0, e);
            for (; o.getFullYear() <= r.getFullYear();) i.push(new B(o, e)), o.setFullYear(o.getFullYear() + 1, 0, 1);
            return i
        },
        getWeek: (e, t) => P(o(e), {
            weekStartsOn: t?.weekStartsOn ?? i,
            firstWeekContainsDate: t?.firstWeekContainsDate ?? r?.options?.firstWeekContainsDate ?? 1
        }),
        getISOWeek: e => Ce(o(e)),
        differenceInCalendarDays: (e, t) => w(o(e), o(t)),
        differenceInCalendarMonths: (e, t) => le(o(e), o(t))
    }
}
var qn = e => e instanceof HTMLElement ? e : null,
    Jn = e => [...e.querySelectorAll(`[data-animated-month]`) ?? []],
    Yn = e => qn(e.querySelector(`[data-animated-month]`)),
    Xn = e => qn(e.querySelector(`[data-animated-caption]`)),
    Zn = e => qn(e.querySelector(`[data-animated-weeks]`)),
    Qn = e => qn(e.querySelector(`[data-animated-nav]`)),
    $n = e => qn(e.querySelector(`[data-animated-weekdays]`));

function er(e, t, {
    classNames: n,
    months: r,
    focused: i,
    dateLib: a
}) {
    let o = (0, U.useRef)(null),
        s = (0, U.useRef)(r),
        c = (0, U.useRef)(!1);
    (0, U.useLayoutEffect)(() => {
        let l = s.current;
        if (s.current = r, !t || !e.current || !(e.current instanceof HTMLElement) || r.length === 0 || l.length === 0 || r.length !== l.length) return;
        let u = a.isSameMonth(r[0].date, l[0].date),
            d = a.isAfter(r[0].date, l[0].date),
            f = d ? n[q.caption_after_enter] : n[q.caption_before_enter],
            p = d ? n[q.weeks_after_enter] : n[q.weeks_before_enter],
            m = o.current,
            h = e.current.cloneNode(!0);
        if (h instanceof HTMLElement ? (Jn(h).forEach(e => {
                if (!(e instanceof HTMLElement)) return;
                let t = Yn(e);
                t && e.contains(t) && e.removeChild(t);
                let n = Xn(e);
                n && n.classList.remove(f);
                let r = Zn(e);
                r && r.classList.remove(p)
            }), o.current = h) : o.current = null, c.current || u || i) return;
        let g = m instanceof HTMLElement ? Jn(m) : [],
            _ = Jn(e.current);
        if (_?.every(e => e instanceof HTMLElement) && g && g.every(e => e instanceof HTMLElement)) {
            c.current = !0;
            let t = [];
            e.current.style.isolation = `isolate`;
            let r = Qn(e.current);
            r && (r.style.zIndex = `1`), _.forEach((i, a) => {
                let o = g[a];
                if (!o) return;
                i.style.position = `relative`, i.style.overflow = `hidden`;
                let s = Xn(i);
                s && s.classList.add(f);
                let l = Zn(i);
                l && l.classList.add(p);
                let u = () => {
                    c.current = !1, e.current && (e.current.style.isolation = ``), r && (r.style.zIndex = ``), s && s.classList.remove(f), l && l.classList.remove(p), i.style.position = ``, i.style.overflow = ``, i.contains(o) && i.removeChild(o)
                };
                t.push(u), o.style.pointerEvents = `none`, o.style.position = `absolute`, o.style.overflow = `hidden`, o.setAttribute(`aria-hidden`, `true`);
                let m = $n(o);
                m && (m.style.opacity = `0`);
                let h = Xn(o);
                h && (h.classList.add(d ? n[q.caption_before_exit] : n[q.caption_after_exit]), h.addEventListener(`animationend`, u));
                let _ = Zn(o);
                _ && _.classList.add(d ? n[q.weeks_before_exit] : n[q.weeks_after_exit]), i.insertBefore(o, i.firstChild)
            })
        }
    })
}

function tr(e, t, n, r) {
    let i = e[0],
        a = e[e.length - 1],
        {
            ISOWeek: o,
            fixedWeeks: s,
            broadcastCalendar: c
        } = n ?? {},
        {
            addDays: l,
            differenceInCalendarDays: u,
            differenceInCalendarMonths: d,
            endOfBroadcastWeek: f,
            endOfISOWeek: p,
            endOfMonth: m,
            endOfWeek: h,
            isAfter: g,
            startOfBroadcastWeek: _,
            startOfISOWeek: v,
            startOfWeek: y
        } = r,
        b = c ? _(i, r) : o ? v(i) : y(i),
        x = c ? f(a) : o ? p(m(a)) : h(m(a)),
        S = t && (c ? f(t) : o ? p(t) : h(t)),
        ee = u(S && g(x, S) ? S : x, b),
        C = d(a, i) + 1,
        w = [];
    for (let e = 0; e <= ee; e++) {
        let t = l(b, e);
        w.push(t)
    }
    let te = (c ? 35 : 42) * C;
    if (s && w.length < te) {
        let e = te - w.length;
        for (let t = 0; t < e; t++) {
            let e = l(w[w.length - 1], 1);
            w.push(e)
        }
    }
    return w
}

function nr(e) {
    let t = [];
    return e.reduce((e, n) => {
        let r = n.weeks.reduce((e, t) => e.concat(t.days.slice()), t.slice());
        return e.concat(r.slice())
    }, t.slice())
}

function rr(e, t, n, r) {
    let {
        numberOfMonths: i = 1
    } = n, a = [];
    for (let n = 0; n < i; n++) {
        let i = r.addMonths(e, n);
        if (t && i > t) break;
        a.push(i)
    }
    return a
}

function ir(e, t, n, r) {
    let {
        month: i,
        defaultMonth: a,
        today: o = r.today(),
        numberOfMonths: s = 1
    } = e, c = i || a || o, {
        differenceInCalendarMonths: l,
        addMonths: u,
        startOfMonth: d
    } = r;
    return n && l(n, c) < s - 1 && (c = u(n, -1 * (s - 1))), t && l(c, t) < 0 && (c = t), d(c)
}

function ar(e, t, n, r) {
    let {
        addDays: i,
        endOfBroadcastWeek: a,
        endOfISOWeek: o,
        endOfMonth: s,
        endOfWeek: c,
        getISOWeek: l,
        getWeek: u,
        startOfBroadcastWeek: d,
        startOfISOWeek: f,
        startOfWeek: p
    } = r, m = e.reduce((e, m) => {
        let h = n.broadcastCalendar ? d(m, r) : n.ISOWeek ? f(m) : p(m),
            g = n.broadcastCalendar ? a(m) : n.ISOWeek ? o(s(m)) : c(s(m)),
            _ = t.filter(e => e >= h && e <= g),
            v = n.broadcastCalendar ? 35 : 42;
        if (n.fixedWeeks && _.length < v) {
            let e = t.filter(e => {
                let t = v - _.length;
                return e > g && e <= i(g, t)
            });
            _.push(...e)
        }
        let y = new Et(m, _.reduce((e, t) => {
            let i = n.ISOWeek ? l(t) : u(t),
                a = e.find(e => e.weekNumber === i),
                o = new Tt(t, m, r);
            return a ? a.days.push(o) : e.push(new Dt(i, [o])), e
        }, []));
        return e.push(y), e
    }, []);
    return n.reverseMonths ? m.reverse() : m
}

function or(e, t) {
    let {
        startMonth: n,
        endMonth: r
    } = e, {
        startOfYear: i,
        startOfDay: a,
        startOfMonth: o,
        endOfMonth: s,
        addYears: c,
        endOfYear: l,
        newDate: u,
        today: d
    } = t, {
        fromYear: f,
        toYear: p,
        fromMonth: m,
        toMonth: h
    } = e;
    !n && m && (n = m), !n && f && (n = t.newDate(f, 0, 1)), !r && h && (r = h), !r && p && (r = u(p, 11, 31));
    let g = e.captionLayout === `dropdown` || e.captionLayout === `dropdown-years`;
    return n ? n = o(n) : f ? n = u(f, 0, 1) : !n && g && (n = i(c(e.today ?? d(), -100))), r ? r = s(r) : p ? r = u(p, 11, 31) : !r && g && (r = l(e.today ?? d())), [n && a(n), r && a(r)]
}

function sr(e, t, n, r) {
    if (n.disableNavigation) return;
    let {
        pagedNavigation: i,
        numberOfMonths: a = 1
    } = n, {
        startOfMonth: o,
        addMonths: s,
        differenceInCalendarMonths: c
    } = r, l = i ? a : 1, u = o(e);
    if (!t || !(c(t, e) < a)) return s(u, l)
}

function cr(e, t, n, r) {
    if (n.disableNavigation) return;
    let {
        pagedNavigation: i,
        numberOfMonths: a
    } = n, {
        startOfMonth: o,
        addMonths: s,
        differenceInCalendarMonths: c
    } = r, l = i ? a ?? 1 : 1, u = o(e);
    if (!t || !(c(u, t) <= 0)) return s(u, -l)
}

function lr(e) {
    return e.reduce((e, t) => e.concat(t.weeks.slice()), [].slice())
}

function ur(e, t) {
    let [n, r] = (0, U.useState)(e);
    return [t === void 0 ? n : t, r]
}

function dr(e, t) {
    let [n, r] = or(e, t), {
        startOfMonth: i,
        endOfMonth: a
    } = t, o = ir(e, n, r, t), [s, c] = ur(o, e.month ? o : void 0);
    (0, U.useEffect)(() => {
        let i = ir(e, n, r, t);
        c(i)
    }, [e.timeZone]);
    let {
        months: l,
        weeks: u,
        days: d,
        previousMonth: f,
        nextMonth: p
    } = (0, U.useMemo)(() => {
        let i = rr(s, r, {
                numberOfMonths: e.numberOfMonths
            }, t),
            o = ar(i, tr(i, e.endMonth ? a(e.endMonth) : void 0, {
                ISOWeek: e.ISOWeek,
                fixedWeeks: e.fixedWeeks,
                broadcastCalendar: e.broadcastCalendar
            }, t), {
                broadcastCalendar: e.broadcastCalendar,
                fixedWeeks: e.fixedWeeks,
                ISOWeek: e.ISOWeek,
                reverseMonths: e.reverseMonths
            }, t);
        return {
            months: o,
            weeks: lr(o),
            days: nr(o),
            previousMonth: cr(s, n, e, t),
            nextMonth: sr(s, r, e, t)
        }
    }, [t, s.getTime(), r?.getTime(), n?.getTime(), e.disableNavigation, e.broadcastCalendar, e.endMonth?.getTime(), e.fixedWeeks, e.ISOWeek, e.numberOfMonths, e.pagedNavigation, e.reverseMonths]), {
        disableNavigation: m,
        onMonthChange: h
    } = e, g = e => u.some(t => t.days.some(t => t.isEqualTo(e))), _ = e => {
        if (m) return;
        let t = i(e);
        n && t < i(n) && (t = i(n)), r && t > i(r) && (t = i(r)), c(t), h?.(t)
    };
    return {
        months: l,
        weeks: u,
        days: d,
        navStart: n,
        navEnd: r,
        previousMonth: f,
        nextMonth: p,
        goToMonth: _,
        goToDay: e => {
            g(e) || _(e.date)
        }
    }
}
var Z;
(function(e) {
    e[e.Today = 0] = `Today`, e[e.Selected = 1] = `Selected`, e[e.LastFocused = 2] = `LastFocused`, e[e.FocusedModifier = 3] = `FocusedModifier`
})(Z ||= {});

function fr(e) {
    return !e[G.disabled] && !e[G.hidden] && !e[G.outside]
}

function pr(e, t, n, r) {
    let i, a = -1;
    for (let o of e) {
        let e = t(o);
        fr(e) && (e[G.focused] && a < Z.FocusedModifier ? (i = o, a = Z.FocusedModifier) : r?.isEqualTo(o) && a < Z.LastFocused ? (i = o, a = Z.LastFocused) : n(o.date) && a < Z.Selected ? (i = o, a = Z.Selected) : e[G.today] && a < Z.Today && (i = o, a = Z.Today))
    }
    return i ||= e.find(e => fr(t(e))), i
}

function mr(e, t, n, r, i, a, o) {
    let {
        ISOWeek: s,
        broadcastCalendar: c
    } = a, {
        addDays: l,
        addMonths: u,
        addWeeks: d,
        addYears: f,
        endOfBroadcastWeek: p,
        endOfISOWeek: m,
        endOfWeek: h,
        max: g,
        min: _,
        startOfBroadcastWeek: v,
        startOfISOWeek: y,
        startOfWeek: b
    } = o, x = {
        day: l,
        week: d,
        month: u,
        year: f,
        startOfWeek: e => c ? v(e, o) : s ? y(e) : b(e),
        endOfWeek: e => c ? p(e) : s ? m(e) : h(e)
    } [e](n, t === `after` ? 1 : -1);
    return t === `before` && r ? x = g([r, x]) : t === `after` && i && (x = _([i, x])), x
}

function hr(e, t, n, r, i, a, o, s = 0) {
    if (s > 365) return;
    let c = mr(e, t, n.date, r, i, a, o),
        l = !!(a.disabled && Y(c, a.disabled, o)),
        u = !!(a.hidden && Y(c, a.hidden, o)),
        d = new Tt(c, c, o);
    return !l && !u ? d : hr(e, t, d, r, i, a, o, s + 1)
}

function gr(e, t, n, r, i) {
    let {
        autoFocus: a
    } = e, [o, s] = (0, U.useState)(), c = pr(t.days, n, r || (() => !1), o), [l, u] = (0, U.useState)(a ? c : void 0);
    return {
        isFocusTarget: e => !!c?.isEqualTo(e),
        setFocused: u,
        focused: l,
        blur: () => {
            s(l), u(void 0)
        },
        moveFocus: (n, r) => {
            if (!l) return;
            let a = hr(n, r, l, t.navStart, t.navEnd, e, i);
            a && (e.disableNavigation && !t.days.some(e => e.isEqualTo(a)) || (t.goToDay(a), u(a)))
        }
    }
}

function _r(e, t) {
    let {
        selected: n,
        required: r,
        onSelect: i
    } = e, [a, o] = ur(n, i ? n : void 0), s = i ? n : a, {
        isSameDay: c
    } = t, l = e => s?.some(t => c(t, e)) ?? !1, {
        min: u,
        max: d
    } = e;
    return {
        selected: s,
        select: (e, t, n) => {
            let a = [...s ?? []];
            if (l(e)) {
                if (s?.length === u || r && s?.length === 1) return;
                a = s?.filter(t => !c(t, e))
            } else a = s?.length === d ? [e] : [...a, e];
            return i || o(a), i?.(a, e, t, n), a
        },
        isSelected: l
    }
}

function vr(e, t, n = 0, r = 0, i = !1, a = H) {
    let {
        from: o,
        to: s
    } = t || {}, {
        isSameDay: c,
        isAfter: l,
        isBefore: u
    } = a, d;
    if (!o && !s) d = {
        from: e,
        to: n > 0 ? void 0 : e
    };
    else if (o && !s) d = c(o, e) ? n === 0 ? {
        from: o,
        to: e
    } : i ? {
        from: o,
        to: void 0
    } : void 0 : u(e, o) ? {
        from: e,
        to: o
    } : {
        from: o,
        to: e
    };
    else if (o && s)
        if (c(o, e) && c(s, e)) d = i ? {
            from: o,
            to: s
        } : void 0;
        else if (c(o, e)) d = {
        from: o,
        to: n > 0 ? void 0 : e
    };
    else if (c(s, e)) d = {
        from: e,
        to: n > 0 ? void 0 : e
    };
    else if (u(e, o)) d = {
        from: e,
        to: s
    };
    else if (l(e, o)) d = {
        from: o,
        to: e
    };
    else if (l(e, s)) d = {
        from: o,
        to: e
    };
    else throw Error(`Invalid range`);
    if (d?.from && d?.to) {
        let t = a.differenceInCalendarDays(d.to, d.from);
        (r > 0 && t > r || n > 1 && t < n) && (d = {
            from: e,
            to: void 0
        })
    }
    return d
}

function yr(e, t, n = H) {
    let r = Array.isArray(t) ? t : [t],
        i = e.from,
        a = n.differenceInCalendarDays(e.to, e.from),
        o = Math.min(a, 6);
    for (let e = 0; e <= o; e++) {
        if (r.includes(i.getDay())) return !0;
        i = n.addDays(i, 1)
    }
    return !1
}

function br(e, t, n = H) {
    return J(e, t.from, !1, n) || J(e, t.to, !1, n) || J(t, e.from, !1, n) || J(t, e.to, !1, n)
}

function xr(e, t, n = H) {
    let r = Array.isArray(t) ? t : [t];
    if (r.filter(e => typeof e != `function`).some(t => typeof t == `boolean` ? t : n.isDate(t) ? J(e, t, !1, n) : ln(t, n) ? t.some(t => J(e, t, !1, n)) : an(t) ? t.from && t.to ? br(e, {
            from: t.from,
            to: t.to
        }, n) : !1 : cn(t) ? yr(e, t.dayOfWeek, n) : rn(t) ? n.isAfter(t.before, t.after) ? br(e, {
            from: n.addDays(t.after, 1),
            to: n.addDays(t.before, -1)
        }, n) : Y(e.from, t, n) || Y(e.to, t, n) : on(t) || sn(t) ? Y(e.from, t, n) || Y(e.to, t, n) : !1)) return !0;
    let i = r.filter(e => typeof e == `function`);
    if (i.length) {
        let t = e.from,
            r = n.differenceInCalendarDays(e.to, e.from);
        for (let e = 0; e <= r; e++) {
            if (i.some(e => e(t))) return !0;
            t = n.addDays(t, 1)
        }
    }
    return !1
}

function Sr(e, t) {
    let {
        disabled: n,
        excludeDisabled: r,
        resetOnSelect: i,
        selected: a,
        required: o,
        onSelect: s
    } = e, [c, l] = ur(a, s ? a : void 0), u = s ? a : c;
    return {
        selected: u,
        select: (a, c, d) => {
            let {
                min: f,
                max: p
            } = e, m;
            if (a) {
                let e = u?.from,
                    n = u?.to,
                    r = !!e && !!n,
                    s = !!e && !!n && t.isSameDay(e, n) && t.isSameDay(a, e);
                m = i && (r || !u?.from) ? !o && s ? void 0 : {
                    from: a,
                    to: void 0
                } : vr(a, u, f, p, o, t)
            }
            return r && n && m?.from && m.to && xr({
                from: m.from,
                to: m.to
            }, n, t) && (m.from = a, m.to = void 0), s || l(m), s?.(m, a, c, d), m
        },
        isSelected: e => u && J(u, e, !1, t)
    }
}

function Cr(e, t) {
    let {
        selected: n,
        required: r,
        onSelect: i
    } = e, [a, o] = ur(n, i ? n : void 0), s = i ? n : a, {
        isSameDay: c
    } = t;
    return {
        selected: s,
        select: (e, t, n) => {
            let a = e;
            return !r && s && s && c(e, s) && (a = void 0), i || o(a), i?.(a, e, t, n), a
        },
        isSelected: e => s ? c(s, e) : !1
    }
}

function wr(e, t) {
    let n = Cr(e, t),
        r = _r(e, t),
        i = Sr(e, t);
    switch (e.mode) {
        case `single`:
            return n;
        case `multiple`:
            return r;
        case `range`:
            return i;
        default:
            return
    }
}

function Q(e, t) {
    return e instanceof B && e.timeZone === t ? e : new B(e, t)
}

function Tr(e, t, n) {
    if (!n) return Q(e, t);
    let r = Q(e, t),
        i = new B(r.getFullYear(), r.getMonth(), r.getDate(), 12, 0, 0, t);
    return new Date(i.getTime())
}

function Er(e, t, n) {
    return typeof e == `boolean` || typeof e == `function` ? e : e instanceof Date ? Tr(e, t, n) : Array.isArray(e) ? e.map(e => e instanceof Date ? Tr(e, t, n) : e) : an(e) ? {
        ...e,
        from: e.from ? Q(e.from, t) : e.from,
        to: e.to ? Q(e.to, t) : e.to
    } : rn(e) ? {
        before: Tr(e.before, t, n),
        after: Tr(e.after, t, n)
    } : on(e) ? {
        after: Tr(e.after, t, n)
    } : sn(e) ? {
        before: Tr(e.before, t, n)
    } : e
}

function Dr(e, t, n) {
    return e && (Array.isArray(e) ? e.map(e => Er(e, t, n)) : Er(e, t, n))
}

function Or(e) {
    let t = e,
        n = t.timeZone;
    if (n && (t = {
            ...e,
            timeZone: n
        }, t.today && (t.today = Q(t.today, n)), t.month && (t.month = Q(t.month, n)), t.defaultMonth && (t.defaultMonth = Q(t.defaultMonth, n)), t.startMonth && (t.startMonth = Q(t.startMonth, n)), t.endMonth && (t.endMonth = Q(t.endMonth, n)), t.mode === `single` && t.selected ? t.selected = Q(t.selected, n) : t.mode === `multiple` && t.selected ? t.selected = t.selected?.map(e => Q(e, n)) : t.mode === `range` && t.selected && (t.selected = {
            from: t.selected.from ? Q(t.selected.from, n) : t.selected.from,
            to: t.selected.to ? Q(t.selected.to, n) : t.selected.to
        }), t.disabled !== void 0 && (t.disabled = Dr(t.disabled, n)), t.hidden !== void 0 && (t.hidden = Dr(t.hidden, n)), t.modifiers)) {
        let e = {};
        Object.keys(t.modifiers).forEach(r => {
            e[r] = Dr(t.modifiers?.[r], n)
        }), t.modifiers = e
    }
    let {
        components: r,
        formatters: i,
        labels: a,
        dateLib: o,
        locale: s,
        classNames: c
    } = (0, U.useMemo)(() => {
        let e = {
                ...wt,
                ...t.locale
            },
            n = t.broadcastCalendar ? 1 : t.weekStartsOn,
            r = t.noonSafe && t.timeZone ? Kn(t.timeZone, {
                weekStartsOn: n,
                locale: e
            }) : void 0,
            i = t.dateLib && r ? {
                ...r,
                ...t.dateLib
            } : t.dateLib ?? r,
            a = new V({
                locale: e,
                weekStartsOn: n,
                firstWeekContainsDate: t.firstWeekContainsDate,
                useAdditionalWeekYearTokens: t.useAdditionalWeekYearTokens,
                useAdditionalDayOfYearTokens: t.useAdditionalDayOfYearTokens,
                timeZone: t.timeZone,
                numerals: t.numerals
            }, i);
        return {
            dateLib: a,
            components: fn(t.components),
            formatters: Tn(t.formatters),
            labels: Vn(t.labels, a.options),
            locale: e,
            classNames: {
                ...mn(),
                ...t.classNames
            }
        }
    }, [t.locale, t.broadcastCalendar, t.weekStartsOn, t.firstWeekContainsDate, t.useAdditionalWeekYearTokens, t.useAdditionalDayOfYearTokens, t.timeZone, t.numerals, t.dateLib, t.noonSafe, t.components, t.formatters, t.labels, t.classNames]);
    t.today || (t = {
        ...t,
        today: o.today()
    });
    let {
        captionLayout: l,
        mode: u,
        navLayout: d,
        numberOfMonths: f = 1,
        onDayBlur: p,
        onDayClick: m,
        onDayFocus: h,
        onDayKeyDown: g,
        onDayMouseEnter: _,
        onDayMouseLeave: v,
        onNextClick: y,
        onPrevClick: b,
        showWeekNumber: x,
        styles: S
    } = t, {
        formatCaption: ee,
        formatDay: C,
        formatMonthDropdown: w,
        formatWeekNumber: te,
        formatWeekNumberHeader: ne,
        formatWeekdayName: re,
        formatYearDropdown: ie
    } = i, ae = dr(t, o), {
        days: oe,
        months: se,
        navStart: ce,
        navEnd: le,
        previousMonth: T,
        nextMonth: E,
        goToMonth: D
    } = ae, ue = un(oe, t, ce, le, o), {
        isSelected: O,
        select: de,
        selected: k
    } = wr(t, o) ?? {}, {
        blur: fe,
        focused: pe,
        isFocusTarget: me,
        moveFocus: A,
        setFocused: he
    } = gr(t, ae, ue, O ?? (() => !1), o), {
        labelDayButton: ge,
        labelGridcell: _e,
        labelGrid: j,
        labelMonthDropdown: ve,
        labelNav: M,
        labelPrevious: ye,
        labelNext: be,
        labelWeekday: xe,
        labelWeekNumber: N,
        labelWeekNumberHeader: Se,
        labelYearDropdown: Ce
    } = a, we = (0, U.useMemo)(() => Wn(o, t.ISOWeek, t.broadcastCalendar, t.today), [o, t.ISOWeek, t.broadcastCalendar, t.today]), Te = u !== void 0 || m !== void 0, P = (0, U.useCallback)(() => {
        T && (D(T), b?.(T))
    }, [T, D, b]), F = (0, U.useCallback)(() => {
        E && (D(E), y?.(E))
    }, [D, E, y]), I = (0, U.useCallback)((e, t) => n => {
        n.preventDefault(), n.stopPropagation(), he(e), !t.disabled && (de?.(e.date, t, n), m?.(e.date, t, n))
    }, [de, m, he]), L = (0, U.useCallback)((e, t) => n => {
        he(e), h?.(e.date, t, n)
    }, [h, he]), Ee = (0, U.useCallback)((e, t) => n => {
        fe(), p?.(e.date, t, n)
    }, [fe, p]), De = (0, U.useCallback)((e, n) => r => {
        let i = {
            ArrowLeft: [r.shiftKey ? `month` : `day`, t.dir === `rtl` ? `after` : `before`],
            ArrowRight: [r.shiftKey ? `month` : `day`, t.dir === `rtl` ? `before` : `after`],
            ArrowDown: [r.shiftKey ? `year` : `week`, `after`],
            ArrowUp: [r.shiftKey ? `year` : `week`, `before`],
            PageUp: [r.shiftKey ? `year` : `month`, `before`],
            PageDown: [r.shiftKey ? `year` : `month`, `after`],
            Home: [`startOfWeek`, `before`],
            End: [`endOfWeek`, `after`]
        };
        if (i[r.key]) {
            r.preventDefault(), r.stopPropagation();
            let [e, t] = i[r.key];
            A(e, t)
        }
        g?.(e.date, n, r)
    }, [A, g, t.dir]), Oe = (0, U.useCallback)((e, t) => n => {
        _?.(e.date, t, n)
    }, [_]), R = (0, U.useCallback)((e, t) => n => {
        v?.(e.date, t, n)
    }, [v]), ke = (0, U.useCallback)(e => t => {
        let n = Number(t.target.value),
            r = o.setMonth(o.startOfMonth(e), n);
        D(r)
    }, [o, D]), Ae = (0, U.useCallback)(e => t => {
        let n = Number(t.target.value),
            r = o.setYear(o.startOfMonth(e), n);
        D(r)
    }, [o, D]), {
        className: je,
        style: Me
    } = (0, U.useMemo)(() => ({
        className: [c[W.Root], t.className].filter(Boolean).join(` `),
        style: {
            ...S?.[W.Root],
            ...t.style
        }
    }), [c, t.className, t.style, S]), Ne = pn(t), Pe = (0, U.useRef)(null);
    er(Pe, !!t.animate, {
        classNames: c,
        months: se,
        focused: pe,
        dateLib: o
    });
    let Fe = {
        dayPickerProps: t,
        selected: k,
        select: de,
        isSelected: O,
        months: se,
        nextMonth: E,
        previousMonth: T,
        goToMonth: D,
        getModifiers: ue,
        components: r,
        classNames: c,
        styles: S,
        labels: a,
        formatters: i
    };
    return U.createElement(Bt.Provider, {
        value: Fe
    }, U.createElement(r.Root, {
        rootRef: t.animate ? Pe : void 0,
        className: je,
        style: Me,
        dir: t.dir,
        id: t.id,
        lang: t.lang ?? s.code,
        nonce: t.nonce,
        title: t.title,
        role: t.role,
        "aria-label": t[`aria-label`],
        "aria-labelledby": t[`aria-labelledby`],
        ...Ne
    }, U.createElement(r.Months, {
        className: c[W.Months],
        style: S?.[W.Months]
    }, !t.hideNavigation && !d && U.createElement(r.Nav, {
        "data-animated-nav": t.animate ? `true` : void 0,
        className: c[W.Nav],
        style: S?.[W.Nav],
        "aria-label": M(),
        onPreviousClick: P,
        onNextClick: F,
        previousMonth: T,
        nextMonth: E
    }), se.map((e, n) => U.createElement(r.Month, {
        "data-animated-month": t.animate ? `true` : void 0,
        className: c[W.Month],
        style: S?.[W.Month],
        key: n,
        displayIndex: n,
        calendarMonth: e
    }, d === `around` && !t.hideNavigation && n === 0 && U.createElement(r.PreviousMonthButton, {
        type: `button`,
        className: c[W.PreviousMonthButton],
        tabIndex: T ? void 0 : -1,
        "aria-disabled": !T || void 0,
        "aria-label": ye(T),
        onClick: P,
        "data-animated-button": t.animate ? `true` : void 0
    }, U.createElement(r.Chevron, {
        disabled: !T || void 0,
        className: c[W.Chevron],
        orientation: t.dir === `rtl` ? `right` : `left`
    })), U.createElement(r.MonthCaption, {
        "data-animated-caption": t.animate ? `true` : void 0,
        className: c[W.MonthCaption],
        style: S?.[W.MonthCaption],
        calendarMonth: e,
        displayIndex: n
    }, l?.startsWith(`dropdown`) ? U.createElement(r.DropdownNav, {
        className: c[W.Dropdowns],
        style: S?.[W.Dropdowns]
    }, (() => {
        let n = l === `dropdown` || l === `dropdown-months` ? U.createElement(r.MonthsDropdown, {
                key: `month`,
                className: c[W.MonthsDropdown],
                "aria-label": ve(),
                classNames: c,
                components: r,
                disabled: !!t.disableNavigation,
                onChange: ke(e.date),
                options: Hn(e.date, ce, le, i, o),
                style: S?.[W.Dropdown],
                value: o.getMonth(e.date)
            }) : U.createElement(`span`, {
                key: `month`
            }, w(e.date, o)),
            a = l === `dropdown` || l === `dropdown-years` ? U.createElement(r.YearsDropdown, {
                key: `year`,
                className: c[W.YearsDropdown],
                "aria-label": Ce(o.options),
                classNames: c,
                components: r,
                disabled: !!t.disableNavigation,
                onChange: Ae(e.date),
                options: Gn(ce, le, i, o, !!t.reverseYears),
                style: S?.[W.Dropdown],
                value: o.getYear(e.date)
            }) : U.createElement(`span`, {
                key: `year`
            }, ie(e.date, o));
        return o.getMonthYearOrder() === `year-first` ? [a, n] : [n, a]
    })(), U.createElement(`span`, {
        role: `status`,
        "aria-live": `polite`,
        style: {
            border: 0,
            clip: `rect(0 0 0 0)`,
            height: `1px`,
            margin: `-1px`,
            overflow: `hidden`,
            padding: 0,
            position: `absolute`,
            width: `1px`,
            whiteSpace: `nowrap`,
            wordWrap: `normal`
        }
    }, ee(e.date, o.options, o))) : U.createElement(r.CaptionLabel, {
        className: c[W.CaptionLabel],
        role: `status`,
        "aria-live": `polite`
    }, ee(e.date, o.options, o))), d === `around` && !t.hideNavigation && n === f - 1 && U.createElement(r.NextMonthButton, {
        type: `button`,
        className: c[W.NextMonthButton],
        tabIndex: E ? void 0 : -1,
        "aria-disabled": !E || void 0,
        "aria-label": be(E),
        onClick: F,
        "data-animated-button": t.animate ? `true` : void 0
    }, U.createElement(r.Chevron, {
        disabled: !E || void 0,
        className: c[W.Chevron],
        orientation: t.dir === `rtl` ? `left` : `right`
    })), n === f - 1 && d === `after` && !t.hideNavigation && U.createElement(r.Nav, {
        "data-animated-nav": t.animate ? `true` : void 0,
        className: c[W.Nav],
        style: S?.[W.Nav],
        "aria-label": M(),
        onPreviousClick: P,
        onNextClick: F,
        previousMonth: T,
        nextMonth: E
    }), U.createElement(r.MonthGrid, {
        role: `grid`,
        "aria-multiselectable": u === `multiple` || u === `range`,
        "aria-label": j(e.date, o.options, o) || void 0,
        className: c[W.MonthGrid],
        style: S?.[W.MonthGrid]
    }, !t.hideWeekdays && U.createElement(r.Weekdays, {
        "data-animated-weekdays": t.animate ? `true` : void 0,
        className: c[W.Weekdays],
        style: S?.[W.Weekdays]
    }, x && U.createElement(r.WeekNumberHeader, {
        "aria-label": Se(o.options),
        className: c[W.WeekNumberHeader],
        style: S?.[W.WeekNumberHeader],
        scope: `col`
    }, ne()), we.map(e => U.createElement(r.Weekday, {
        "aria-label": xe(e, o.options, o),
        className: c[W.Weekday],
        key: String(e),
        style: S?.[W.Weekday],
        scope: `col`
    }, re(e, o.options, o)))), U.createElement(r.Weeks, {
        "data-animated-weeks": t.animate ? `true` : void 0,
        className: c[W.Weeks],
        style: S?.[W.Weeks]
    }, e.weeks.map(e => U.createElement(r.Week, {
        className: c[W.Week],
        key: e.weekNumber,
        style: S?.[W.Week],
        week: e
    }, x && U.createElement(r.WeekNumber, {
        week: e,
        style: S?.[W.WeekNumber],
        "aria-label": N(e.weekNumber, {
            locale: s
        }),
        className: c[W.WeekNumber],
        scope: `row`,
        role: `rowheader`
    }, te(e.weekNumber, o)), e.days.map(e => {
        let {
            date: n
        } = e, i = ue(e);
        if (i[G.focused] = !i.hidden && !!pe?.isEqualTo(e), i[K.selected] = O?.(n) || i.selected, an(k)) {
            let {
                from: e,
                to: t
            } = k;
            i[K.range_start] = !!(e && t && o.isSameDay(n, e)), i[K.range_end] = !!(e && t && o.isSameDay(n, t)), i[K.range_middle] = J(k, n, !0, o)
        }
        let a = Un(i, S, t.modifiersStyles),
            s = dn(i, c, t.modifiersClassNames),
            l = !Te && !i.hidden ? _e(n, i, o.options, o) : void 0;
        return U.createElement(r.Day, {
            key: `${e.isoDate}_${e.displayMonthId}`,
            day: e,
            modifiers: i,
            className: s.join(` `),
            style: a,
            role: `gridcell`,
            "aria-selected": i.selected || void 0,
            "aria-label": l,
            "data-day": e.isoDate,
            "data-month": e.outside ? e.dateMonthId : void 0,
            "data-selected": i.selected || void 0,
            "data-disabled": i.disabled || void 0,
            "data-hidden": i.hidden || void 0,
            "data-outside": e.outside || void 0,
            "data-focused": i.focused || void 0,
            "data-today": i.today || void 0
        }, !i.hidden && Te ? U.createElement(r.DayButton, {
            className: c[W.DayButton],
            style: S?.[W.DayButton],
            type: `button`,
            day: e,
            modifiers: i,
            disabled: !i.focused && i.disabled || void 0,
            "aria-disabled": i.focused && i.disabled || void 0,
            tabIndex: me(e) ? 0 : -1,
            "aria-label": ge(n, i, o.options, o),
            onClick: I(e, i),
            onBlur: Ee(e, i),
            onFocus: L(e, i),
            onKeyDown: De(e, i),
            onMouseEnter: Oe(e, i),
            onMouseLeave: R(e, i)
        }, C(n, o.options, o)) : !i.hidden && C(e.date, o.options, o))
    })))))))), t.footer && U.createElement(r.Footer, {
        className: c[W.Footer],
        style: S?.[W.Footer],
        role: `status`,
        "aria-live": `polite`
    }, t.footer)))
}
var $ = r();

function kr({
    className: e,
    classNames: t,
    showOutsideDays: n = !0,
    captionLayout: r = `label`,
    buttonVariant: l = `ghost`,
    formatters: u,
    components: d,
    ...f
}) {
    let p = mn();
    return (0, $.jsx)(Or, {
        showOutsideDays: n,
        className: s(`bg-background group/calendar p-3 [--cell-size:2rem] [[data-slot=card-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-transparent`, String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`, String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`, e),
        captionLayout: r,
        formatters: {
            formatMonthDropdown: e => e.toLocaleString(`default`, {
                month: `short`
            }),
            ...u
        },
        classNames: {
            root: s(`w-fit`, p.root),
            months: s(`relative flex flex-col gap-4 md:flex-row`, p.months),
            month: s(`flex w-full flex-col gap-4`, p.month),
            nav: s(`absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1`, p.nav),
            button_previous: s(c({
                variant: l
            }), `h-(--cell-size) w-(--cell-size) select-none p-0 aria-disabled:opacity-50`, p.button_previous),
            button_next: s(c({
                variant: l
            }), `h-(--cell-size) w-(--cell-size) select-none p-0 aria-disabled:opacity-50`, p.button_next),
            month_caption: s(`flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)`, p.month_caption),
            dropdowns: s(`flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium`, p.dropdowns),
            dropdown_root: s(`has-focus:border-ring border-input shadow-xs has-focus:ring-ring/50 has-focus:ring-[3px] relative rounded-md border`, p.dropdown_root),
            dropdown: s(`bg-popover absolute inset-0 opacity-0`, p.dropdown),
            caption_label: s(`select-none font-medium`, r === `label` ? `text-sm` : `[&>svg]:text-muted-foreground flex h-8 items-center gap-1 rounded-md pl-2 pr-1 text-sm [&>svg]:size-3.5`, p.caption_label),
            table: `w-full border-collapse`,
            weekdays: s(`flex`, p.weekdays),
            weekday: s(`text-muted-foreground flex-1 select-none rounded-md text-[0.8rem] font-normal`, p.weekday),
            week: s(`mt-2 flex w-full`, p.week),
            week_number_header: s(`w-(--cell-size) select-none`, p.week_number_header),
            week_number: s(`text-muted-foreground select-none text-[0.8rem]`, p.week_number),
            day: s(`group/day relative aspect-square h-full w-full select-none p-0 text-center [&:first-child[data-selected=true]_button]:rounded-l-md [&:last-child[data-selected=true]_button]:rounded-r-md`, p.day),
            range_start: s(`bg-accent rounded-l-md`, p.range_start),
            range_middle: s(`rounded-none`, p.range_middle),
            range_end: s(`bg-accent rounded-r-md`, p.range_end),
            today: s(`bg-accent text-accent-foreground rounded-md data-[selected=true]:rounded-none`, p.today),
            outside: s(`text-muted-foreground aria-selected:text-muted-foreground`, p.outside),
            disabled: s(`text-muted-foreground opacity-50`, p.disabled),
            hidden: s(`invisible`, p.hidden),
            ...t
        },
        components: {
            Root: ({
                className: e,
                rootRef: t,
                ...n
            }) => (0, $.jsx)(`div`, {
                "data-slot": `calendar`,
                ref: t,
                className: s(e),
                ...n
            }),
            Chevron: ({
                className: e,
                orientation: t,
                ...n
            }) => t === `left` ? (0, $.jsx)(a, {
                className: s(`size-4`, e),
                ...n
            }) : t === `right` ? (0, $.jsx)(o, {
                className: s(`size-4`, e),
                ...n
            }) : (0, $.jsx)(i, {
                className: s(`size-4`, e),
                ...n
            }),
            DayButton: Ar,
            WeekNumber: ({
                children: e,
                ...t
            }) => (0, $.jsx)(`td`, {
                ...t,
                children: (0, $.jsx)(`div`, {
                    className: `flex size-(--cell-size) items-center justify-center text-center`,
                    children: e
                })
            }),
            ...d
        },
        ...f
    })
}

function Ar({
    className: e,
    day: t,
    modifiers: n,
    ...r
}) {
    let i = mn(),
        a = U.useRef(null);
    return U.useEffect(() => {
        n.focused && a.current?.focus()
    }, [n]), (0, $.jsx)(l, {
        ref: a,
        variant: `ghost`,
        size: `icon`,
        "data-day": t.date.toLocaleDateString(),
        "data-selected-single": n.selected && !n.range_start && !n.range_end && !n.range_middle,
        "data-range-start": n.range_start,
        "data-range-end": n.range_end,
        "data-range-middle": n.range_middle,
        className: s(`data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[range-middle=true]:bg-accent data-[range-middle=true]:text-accent-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-ring/50 flex aspect-square h-auto w-full min-w-(--cell-size) flex-col gap-1 font-normal leading-none data-[range-end=true]:rounded-md data-[range-middle=true]:rounded-none data-[range-start=true]:rounded-md group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-[3px] [&>span]:text-xs [&>span]:opacity-70`, i.day, e),
        ...r
    })
}
export {
    xe as a, A as c, N as i, O as l, ot as n, M as o, We as r, j as s, kr as t
};