import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t
} from "./jsx-runtime-BpzPEenQ.js";
import {
    o as n
} from "./createServerFn-1WoW48TW.js";
import {
    t as r
} from "./useRouter-BKyEUoUu.js";
var i = e(t(), 1);

function a(e) {
    let t = r();
    return i.useCallback(async (...r) => {
        try {
            let t = await e(...r);
            if (n(t)) throw t;
            return t
        } catch (e) {
            if (n(e)) return e.options._fromLocation = t.stores.location.get(), t.navigate(t.resolveRedirect(e).options);
            throw e
        }
    }, [t, e])
}
export {
    a as t
};