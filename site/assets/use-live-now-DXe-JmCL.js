import {
    t as e
} from "./useServerFn-DeGsIdPT.js";
import {
    t
} from "./useQuery-DZX1ORc6.js";
import {
    u as n
} from "./live-stream.functions-1ssHhZcB.js";

function r(r = !0) {
    let i = e(n),
        a = t({
            queryKey: [`academy-live`],
            queryFn: () => i(),
            enabled: r,
            refetchInterval: 45e3,
            staleTime: 2e4
        });
    return {
        ...a,
        live: a.data?.find(e => e.status === `live`) ?? null
    }
}
export {
    r as t
};