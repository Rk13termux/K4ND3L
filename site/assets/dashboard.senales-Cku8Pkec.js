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
    c as i,
    m as a
} from "./locale-C6Q0WA3I.js";
import {
    a as o
} from "./i18n-2qSmU8WZ.js";
import {
    t as s
} from "./radio-D81zWVUc.js";
import {
    t as c
} from "./button-D_zBAAAP.js";
import {
    n as l
} from "./use-academy-DGQGQ2iS.js";
import {
    a as u,
    i as d,
    o as f,
    r as p,
    s as m
} from "./MentorSignals-BZuqI2cW.js";
import {
    n as h
} from "./StatCard-D2tzAnDU.js";
var g = e(t()),
    _ = n();

function v() {
    let {
        _tx: e,
        _intl: t,
        number: n,
        locale: v
    } = o(), {
        data: y,
        isLoading: b
    } = l(), x = y?.belongs, {
        data: S = []
    } = f(x?.id);
    if (u(x?.id), (0, g.useEffect)(() => {
            let e = window.location.hash.slice(1);
            e && S.length && document.getElementById(e)?.scrollIntoView({
                block: `center`
            })
        }, [S.length]), b) return null;
    if (!x) return (0, _.jsxs)(_.Fragment, {
        children: [(0, _.jsx)(h, {
            title: e(a.s83ce3a1de83b),
            subtitle: e(a.se6031a2687ed)
        }), (0, _.jsxs)(`div`, {
            className: `rounded-2xl border border-dashed p-8 text-center`,
            children: [(0, _.jsx)(s, {
                className: `mx-auto h-8 w-8 text-primary`
            }), (0, _.jsx)(`p`, {
                className: `mt-3 text-sm text-muted-foreground`,
                children: e(a.sa754d0c74cfb)
            }), (0, _.jsx)(c, {
                asChild: !0,
                className: `mt-4`,
                children: (0, _.jsx)(r, {
                    to: `/dashboard/perfil`,
                    children: e(a.sff8387eca255)
                })
            })]
        })]
    });
    let C = S.filter(e => m(e.status)),
        w = S.filter(e => !m(e.status));
    return (0, _.jsxs)(_.Fragment, {
        children: [(0, _.jsx)(h, {
            title: e(a.s83ce3a1de83b),
            subtitle: e(i(a.sfe24aae50915, {
                v0: x.name
            }))
        }), (0, _.jsx)(d, {
            list: S
        }), (0, _.jsx)(`h2`, {
            className: `mt-8 mb-3 font-semibold`,
            children: e(a.se70f78c1f839)
        }), e(C.length === 0 ? (0, _.jsx)(`p`, {
            className: `rounded-2xl border border-dashed p-6 text-sm text-muted-foreground`,
            children: e(a.sf0357cd25d91)
        }) : (0, _.jsx)(`div`, {
            className: `grid grid-cols-1 gap-4 lg:grid-cols-2`,
            children: e(C.map(e => (0, _.jsx)(p, {
                s: e
            }, e.id)))
        })), e(w.length > 0 && (0, _.jsxs)(_.Fragment, {
            children: [(0, _.jsx)(`h2`, {
                className: `mt-8 mb-3 font-semibold`,
                children: e(a.s302027905ce5)
            }), (0, _.jsx)(`div`, {
                className: `grid grid-cols-1 gap-4 lg:grid-cols-2`,
                children: e(w.map(e => (0, _.jsx)(p, {
                    s: e
                }, e.id)))
            })]
        })), (0, _.jsx)(`p`, {
            className: `mt-8 text-xs text-muted-foreground`,
            children: e(a.sf1cb2526248d)
        })]
    })
}
export {
    v as component
};