import {
    n as e,
    r as t
} from "./dist-u0zabGr-.js";
import {
    t as n
} from "./useMutation-CPeVjqYG.js";
import {
    n as r
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    m as i
} from "./locale-C6Q0WA3I.js";

function a(a) {
    let o = r();
    return n({
        mutationFn: async e => {
            await navigator.clipboard.writeText(e);
            let {
                error: n
            } = await t.rpc(`academy_copy_invitation`, {
                _academy: a
            });
            if (n) throw Error(i.s8faa09208ec1)
        },
        onSuccess: () => {
            e.success(i.s0fad61e8af75), o.invalidateQueries({
                queryKey: [`academy-command`, a]
            }), o.invalidateQueries({
                queryKey: [`academy`]
            })
        },
        onError: t => e.error(t.message || i.sae018676edc5)
    })
}
export {
    a as t
};