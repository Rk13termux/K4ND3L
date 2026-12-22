import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    r
} from "./dist-u0zabGr-.js";
import {
    t as i
} from "./link-7VJ9-hJf.js";
import {
    t as a
} from "./useServerFn-DeGsIdPT.js";
import {
    t as o
} from "./useQuery-DZX1ORc6.js";
import {
    t as s
} from "./academy-public.functions-ZSxBsyT6.js";
import {
    t as c
} from "./a._slug-Br0OXPDh.js";
import {
    t as l
} from "./AcademyLanding-C26uebj0.js";
import {
    t as u
} from "./button-D_zBAAAP.js";
var d = e(t()),
    f = n();

function p() {
    let e = c.useLoaderData();
    return e ? (0, f.jsx)(l, {
        data: e
    }) : (0, f.jsx)(m, {})
}

function m() {
    let {
        slug: e
    } = c.useParams(), t = a(s), [n, p] = (0, d.useState)(void 0);
    (0, d.useEffect)(() => {
        let e = !0;
        r.auth.getUser().then(({
            data: t
        }) => {
            e && p(t.user?.id ?? null)
        });
        let {
            data: t
        } = r.auth.onAuthStateChange((e, t) => p(t?.user.id ?? null));
        return () => {
            e = !1, t.subscription.unsubscribe()
        }
    }, []);
    let m = o({
        queryKey: [`academy-owner-preview`, e, n],
        queryFn: () => t({
            data: {
                slug: e
            }
        }),
        enabled: !!n,
        retry: !1,
        staleTime: 0
    });
    return n === void 0 || n && m.isPending ? (0, f.jsx)(`p`, {
        className: `p-6 text-muted-foreground`,
        children: `Cargando landing…`
    }) : n && m.data ? (0, f.jsxs)(f.Fragment, {
        children: [!m.data.published && (0, f.jsx)(`div`, {
            className: `sticky top-0 z-50 border-b border-border bg-background px-4 py-3 text-center text-sm font-semibold text-foreground`,
            children: `Vista previa · aún no publicada`
        }), (0, f.jsx)(l, {
            data: m.data.landing,
            preview: !m.data.published
        })]
    }) : m.isError && n ? (0, f.jsxs)(`div`, {
        className: `flex min-h-screen flex-col items-center justify-center gap-4 p-6`,
        children: [(0, f.jsx)(`p`, {
            children: `No pudimos cargar tu vista previa`
        }), (0, f.jsx)(u, {
            onClick: () => void m.refetch(),
            children: `Reintentar`
        })]
    }) : (0, f.jsxs)(`div`, {
        className: `flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-6 text-center`,
        children: [(0, f.jsx)(`p`, {
            className: `text-xl font-semibold`,
            children: `Esta academia no está disponible`
        }), (0, f.jsx)(`p`, {
            className: `text-sm text-muted-foreground`,
            children: `Revisa el enlace que te compartieron.`
        }), (0, f.jsx)(u, {
            asChild: !0,
            children: (0, f.jsx)(i, {
                to: `/`,
                children: `Ir al inicio`
            })
        })]
    })
}
export {
    p as component
};