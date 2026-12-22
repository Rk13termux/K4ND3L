import {
    r as e
} from "./dist-u0zabGr-.js";
import {
    t
} from "./queryOptions-Dfvzj6n2.js";
import {
    m as n
} from "./locale-C6Q0WA3I.js";
import {
    p as r
} from "./vigia.functions-Ddw26ghm.js";

function i(n) {
    return t({
        queryKey: [`academy-roster`, n],
        queryFn: async () => {
            let {
                data: t,
                error: r
            } = await e.rpc(`academy_roster`, {
                _academy: n
            });
            if (r) throw r;
            return t ?? []
        }
    })
}

function a(i) {
    return t({
        queryKey: [`academy-command`, i],
        queryFn: async () => {
            await r();
            let {
                data: t,
                error: a
            } = await e.rpc(`academy_command_center`, {
                _academy: i
            }).abortSignal(AbortSignal.timeout(15e3));
            if (a) throw a;
            if (!t || typeof t != `object` || Array.isArray(t)) throw Error(n.s236e3b73d490);
            return t
        },
        retry: 1,
        staleTime: 15e3,
        refetchInterval: 6e4
    })
}
export {
    i as n, a as t
};