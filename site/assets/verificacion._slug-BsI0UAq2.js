import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t
} from "./link-7VJ9-hJf.js";
import {
    t as n
} from "./useServerFn-DeGsIdPT.js";
import {
    t as r
} from "./useQuery-DZX1ORc6.js";
import {
    t as i
} from "./verificacion._slug-PbP3DL9z.js";
import {
    t as a
} from "./arrow-left-C5iNi338.js";
import {
    t as o
} from "./EntityDetail-DIjk-gWO.js";
import {
    c as s,
    r as c
} from "./VerificationForms-BL_drK9Z.js";
import {
    t as l
} from "./button-D_zBAAAP.js";
import {
    n as u,
    r as d,
    t as f
} from "./VerificationGate-3mIZTTk5.js";
var p = e();

function m() {
    let {
        t: e
    } = s();
    return (0, p.jsxs)(t, {
        to: `/verificacion`,
        className: `mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground`,
        children: [(0, p.jsx)(a, {
            className: `h-4 w-4`
        }), e.back]
    })
}

function h() {
    let {
        slug: e
    } = i.useParams(), {
        t
    } = s(), a = u(), h = n(c), g = /^[a-z0-9-]{1,80}$/.test(e), _ = r({
        queryKey: [`verification-entity`, e],
        queryFn: () => h({
            data: {
                slug: e
            }
        }),
        enabled: a === `in` && g
    });
    return a === `out` || _.data && !_.data.allowed ? (0, p.jsx)(d, {
        children: (0, p.jsx)(f, {
            signedIn: a === `in`
        })
    }) : !g || _.data && !_.data.entity ? (0, p.jsxs)(d, {
        children: [(0, p.jsx)(m, {}), (0, p.jsx)(`p`, {
            className: `text-muted-foreground`,
            children: t.notFound
        })]
    }) : _.isError ? (0, p.jsxs)(d, {
        children: [(0, p.jsx)(m, {}), (0, p.jsx)(`p`, {
            className: `text-muted-foreground`,
            children: t.loadError
        }), (0, p.jsx)(l, {
            className: `mt-4`,
            variant: `outline`,
            onClick: () => {
                _.refetch()
            },
            children: t.retry
        })]
    }) : _.data?.entity ? (0, p.jsxs)(d, {
        children: [(0, p.jsx)(m, {}), (0, p.jsx)(`div`, {
            className: `mx-auto max-w-4xl`,
            children: (0, p.jsx)(o, {
                entity: _.data.entity
            })
        })]
    }) : (0, p.jsx)(d, {
        children: (0, p.jsx)(`div`, {
            className: `h-40 animate-pulse rounded-xl bg-muted/40`
        })
    })
}
export {
    h as component
};