import {
    r as e
} from "./dist-u0zabGr-.js";
import {
    t
} from "./useQuery-DZX1ORc6.js";
import {
    t as n
} from "./session-user-DFndHF35.js";

function r() {
    return t({
        queryKey: [`me`],
        queryFn: async () => {
            let t = await n(),
                [{
                    data: r
                }, {
                    data: i
                }] = await Promise.all([e.from(`profiles`).select(`*`).eq(`id`, t.id).maybeSingle(), e.from(`user_roles`).select(`role`).eq(`user_id`, t.id)]);
            return {
                user: t,
                profile: r,
                isAdmin: (i ?? []).some(e => e.role === `admin`)
            }
        }
    })
}
export {
    r as t
};