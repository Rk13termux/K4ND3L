import {
    l as e,
    n as t,
    o as n,
    p as r,
    r as i,
    u as a
} from "./types-BUT_bzqT.js";
import {
    n as o
} from "./academy-requests-ja8AVxQB.js";
var s = 18e6,
    c = `America/Bogota`,
    l = [`windows`, `mac`, `celular`],
    u = [`reservada`, `realizada`, `no_asistio`, `cancelada`],
    d = /^([01]\d|2[0-3]):([0-5]\d)$/,
    f = e => {
        let t = d.exec(e);
        return t ? Number(t[1]) * 60 + Number(t[2]) : null
    },
    p = a({
        from: r().regex(d),
        to: r().regex(d)
    }).refine(e => (f(e.from) ?? 0) < (f(e.to) ?? 0)),
    m = a({
        enabled: i(),
        weekdays: t(e().int().min(0).max(6)).max(7),
        windows: t(p).max(8),
        duration_min: e().int().min(10).max(240),
        capacity: e().int().min(1).max(50),
        blocked_dates: t(r().regex(/^\d{4}-\d{2}-\d{2}$/)).max(200),
        min_notice_hours: e().int().min(0).max(168),
        horizon_days: e().int().min(1).max(90)
    });

function h(e) {
    let t = m.safeParse(e);
    return t.success ? t.data : null
}
var g = e => new Date(e.getTime() - s).toISOString().slice(0, 10),
    _ = a({
        start: r().datetime(),
        full_name: r().trim().min(2).max(120),
        country: r().refine(e => o.some(([t]) => t === e)),
        dial: r().regex(/^\d{1,4}$/),
        number: r().transform(e => e.replace(/[\s().-]/g, ``)).pipe(r().regex(/^\d{6,14}$/)),
        email: r().trim().toLowerCase().email().max(200),
        has_deriv: i(),
        device: n(l),
        locale: n([`es`, `en`, `pt-BR`]).default(`es`)
    }),
    v = e => e.toISOString().replace(/[-:]/g, ``).replace(/\.\d{3}/, ``),
    y = e => e.replace(/\\/g, `\\\\`).replace(/\r?\n/g, `\\n`).replace(/([,;])/g, `\\$1`);

function b(e) {
    let t = new Date(e.start),
        n = new Date(t.getTime() + e.durationMin * 6e4);
    return [`BEGIN:VCALENDAR`, `VERSION:2.0`, `PRODID:-//TradeCampus//Asistencia//ES`, `CALSCALE:GREGORIAN`, `METHOD:PUBLISH`, `BEGIN:VEVENT`, `UID:${e.uid}@tradecampus.app`, `DTSTAMP:${v(e.now??new Date)}`, `DTSTART:${v(t)}`, `DTEND:${v(n)}`, `SUMMARY:${y(e.title)}`, `DESCRIPTION:${y(e.description)}`, ...e.url ? [`URL:${e.url}`, `LOCATION:${y(e.url)}`] : [], `BEGIN:VALARM`, `TRIGGER:-PT1H`, `ACTION:DISPLAY`, `DESCRIPTION:${y(e.title)}`, `END:VALARM`, `END:VEVENT`, `END:VCALENDAR`].join(`\r
`) + `\r
`
}
export {
    _ as a, h as c, m as i, u as n, g as o, c as r, b as s, l as t
};