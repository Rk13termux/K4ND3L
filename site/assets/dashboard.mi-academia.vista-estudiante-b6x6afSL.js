import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    i as t
} from "./i18n-2qSmU8WZ.js";
import {
    r as n
} from "./OwnerAcademyContext-f1Tcm-OK.js";
import {
    t as r
} from "./CourseCatalog-L8uqdSfG.js";
import {
    t as i
} from "./content-CnwZfsbg.js";
import {
    t as a
} from "./StudentPreviewBar-DjHko6HW.js";
var o = e();

function s() {
    let {
        locale: e
    } = t(), s = i(e).preview, c = n();
    return (0, o.jsxs)(o.Fragment, {
        children: [(0, o.jsx)(a, {}), (0, o.jsx)(`h1`, {
            className: `mb-5 text-2xl font-semibold`,
            children: s.catalogTitle
        }), (0, o.jsx)(r, {
            academyId: c.id,
            preview: !0,
            emptyText: s.empty
        })]
    })
}
export {
    s as component
};