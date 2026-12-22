import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    m as r
} from "./locale-C6Q0WA3I.js";
import {
    a as i
} from "./i18n-2qSmU8WZ.js";
import {
    t as a
} from "./createLucideIcon-BIMOWRte.js";
import {
    n as o
} from "./StatCard-D2tzAnDU.js";
var s = a(`building-2`, [
        [`path`, {
            d: `M10 12h4`,
            key: `a56b0p`
        }],
        [`path`, {
            d: `M10 8h4`,
            key: `1sr2af`
        }],
        [`path`, {
            d: `M14 21v-3a2 2 0 0 0-4 0v3`,
            key: `1rgiei`
        }],
        [`path`, {
            d: `M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2`,
            key: `secmi2`
        }],
        [`path`, {
            d: `M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16`,
            key: `16ra0t`
        }]
    ]),
    c = e(t(), 1),
    l = n(),
    u = (0, c.createContext)(null);

function d({
    academy: e,
    children: t
}) {
    let {
        _tx: n,
        _intl: r,
        number: a,
        locale: o
    } = i();
    return (0, l.jsx)(u.Provider, {
        value: e,
        children: n(t)
    })
}

function f() {
    let e = (0, c.useContext)(u);
    if (!e) throw Error(r.s25b62bf4ed03);
    return e
}

function p() {
    let {
        _tx: e,
        _intl: t,
        number: n,
        locale: a
    } = i();
    return (0, l.jsxs)(l.Fragment, {
        children: [(0, l.jsx)(o, {
            title: e(r.sb00bc1d406d2),
            subtitle: e(r.s73fa38065eec)
        }), (0, l.jsxs)(`div`, {
            className: `max-w-xl space-y-3 rounded-2xl border bg-card p-6 shadow-card`,
            children: [(0, l.jsxs)(`p`, {
                className: `flex items-center gap-2 font-semibold`,
                children: [(0, l.jsx)(s, {
                    className: `h-4 w-4 text-primary`
                }), e(r.s6bd659d58cd0)]
            }), (0, l.jsx)(`p`, {
                className: `text-sm text-muted-foreground`,
                children: e(r.s201a6a6d4683)
            }), (0, l.jsx)(`p`, {
                className: `text-sm text-muted-foreground`,
                children: e(r.sb25812dd7f67)
            })]
        })]
    })
}
export {
    d as n, f as r, p as t
};