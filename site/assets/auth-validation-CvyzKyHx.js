import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t
} from "./link-7VJ9-hJf.js";
import {
    t as n
} from "./Logo-DgDO-61x.js";
var r = e();

function i({
    academy: e
}) {
    return e ? (0, r.jsxs)(t, {
        to: `/a/$slug`,
        params: {
            slug: e.slug
        },
        className: `flex flex-col items-start gap-3`,
        children: [e.logo_url && (0, r.jsx)(`img`, {
            src: e.logo_url,
            alt: e.name,
            className: `h-16 w-auto max-w-full object-contain`
        }), (0, r.jsx)(`span`, {
            className: `text-xl font-semibold text-primary`,
            children: e.name
        })]
    }) : (0, r.jsx)(t, {
        to: `/`,
        children: (0, r.jsx)(n, {})
    })
}

function a(e, t) {
    return e === t
}
export {
    i as n, a as t
};