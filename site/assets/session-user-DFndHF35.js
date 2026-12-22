import {
    r as e
} from "./dist-u0zabGr-.js";
var t = 3e5,
    n = 0,
    r = null;
async function i(i = !1) {
    let {
        data: a
    } = await e.auth.getSession(), o = a.session?.user ?? null;
    if (!o) return r = null, null;
    if (i && (r !== o.id || Date.now() - n > t)) {
        let t = await e.auth.getUser();
        return t.data.user ? (n = Date.now(), r = t.data.user.id, t.data.user) : null
    }
    return o
}
export {
    i as t
};