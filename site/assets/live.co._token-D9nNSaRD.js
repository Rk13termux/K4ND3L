import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    a as t
} from "./i18n-2qSmU8WZ.js";
import {
    t as n
} from "./panel-B45SdA5N.js";
var r = e();

function i({
    kind: e
}) {
    let {
        locale: i
    } = t();
    return (0, r.jsx)(`main`, {
        className: `grid min-h-screen place-items-center bg-background p-6 text-center text-foreground`,
        children: (0, r.jsx)(`p`, {
            className: `text-sm text-muted-foreground`,
            children: n(i).live.stage.co[e]
        })
    })
}
var a = () => (0, r.jsx)(i, {
    kind: `missing`
});
export {
    a as notFoundComponent
};