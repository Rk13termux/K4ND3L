import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t
} from "./jsx-runtime-BpzPEenQ.js";
var n = e(t(), 1),
    r = `(orientation: landscape) and (max-height: 500px)`,
    i = `(max-width: 767px), ${r}`;

function a(e) {
    let [t, r] = (0, n.useState)(!1);
    return (0, n.useEffect)(() => {
        let t = window.matchMedia(e),
            n = () => r(t.matches);
        return n(), t.addEventListener(`change`, n), () => t.removeEventListener(`change`, n)
    }, [e]), t
}
export {
    r as n, a as r, i as t
};