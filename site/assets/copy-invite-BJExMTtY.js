import {
    r as e
} from "./dist-u0zabGr-.js";
import {
    t
} from "./membership-BUsk65Wy.js";
var n = null;

function r() {
    if (n) return n;
    let r = localStorage.getItem(t);
    return r ? (localStorage.removeItem(t), n = Promise.resolve(e.rpc(`copy_invite_redeem`, {
        _code: r
    })).then(({
        error: e
    }) => !e, () => !1).finally(() => {
        n = null
    }), n) : Promise.resolve(null)
}
export {
    r as t
};