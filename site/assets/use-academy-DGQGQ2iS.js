import {
    r as e
} from "./dist-u0zabGr-.js";
import {
    t
} from "./useQuery-DZX1ORc6.js";
import {
    t as n
} from "./queryOptions-Dfvzj6n2.js";
import {
    t as r
} from "./session-user-DFndHF35.js";
var i = {
    owned: null,
    belongs: null,
    isOwner: !1
};
async function a() {
    let t = await r();
    if (!t) return i;
    let {
        data: n
    } = await e.from(`academies`).select(`*`).eq(`owner_id`, t.id).maybeSingle();
    if (n) {
        let e = n;
        return {
            owned: e,
            belongs: e,
            isOwner: !0
        }
    }
    let {
        data: a
    } = await e.from(`profiles`).select(`academy_id`).eq(`id`, t.id).maybeSingle(), o = a?.academy_id;
    if (!o) return i;
    let {
        data: s
    } = await e.from(`academies`).select(`*`).eq(`id`, o).maybeSingle();
    return {
        owned: null,
        belongs: s ?? null,
        isOwner: !1
    }
}
var o = n({
    queryKey: [`academy`],
    queryFn: a
});

function s() {
    return t(o)
}
export {
    s as n, o as t
};