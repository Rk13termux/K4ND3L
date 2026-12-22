import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t
} from "./link-7VJ9-hJf.js";
import {
    i as n
} from "./i18n-2qSmU8WZ.js";
import {
    t as r
} from "./arrow-left-C5iNi338.js";
import {
    t as i
} from "./eye-C9KY8Gv7.js";
import {
    t as a
} from "./button-D_zBAAAP.js";
import {
    t as o
} from "./content-CnwZfsbg.js";
var s = e();

function c({
    courseId: e,
    note: c
}) {
    let {
        locale: l
    } = n(), u = o(l).preview;
    return (0, s.jsxs)(`div`, {
        role: `status`,
        className: `sticky top-0 z-30 mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/50 bg-primary/15 px-4 py-2.5 backdrop-blur`,
        children: [(0, s.jsxs)(`p`, {
            className: `flex min-w-0 items-center gap-2 text-sm font-medium`,
            children: [(0, s.jsx)(i, {
                className: `h-4 w-4 shrink-0 text-primary`,
                "aria-hidden": `true`
            }), (0, s.jsxs)(`span`, {
                children: [u.banner, c ? ` · ${c}` : ``]
            })]
        }), (0, s.jsx)(a, {
            asChild: !0,
            size: `sm`,
            variant: `outline`,
            children: (0, s.jsxs)(t, {
                to: `/dashboard/mi-academia/contenido`,
                search: e ? {
                    vista: `cursos`,
                    curso: e
                } : {
                    vista: `cursos`
                },
                children: [(0, s.jsx)(r, {}), u.back]
            })
        })]
    })
}
export {
    c as t
};