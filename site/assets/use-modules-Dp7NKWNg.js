import {
    t as e
} from "./useServerFn-DeGsIdPT.js";
import {
    t
} from "./useQuery-DZX1ORc6.js";
import {
    i as n,
    n as r
} from "./modules-fn56J2rH.js";

function i() {
    let i = e(n),
        {
            data: a
        } = t({
            queryKey: [`modules`],
            queryFn: () => i(),
            staleTime: 6e4
        });
    return a ?? r
}
export {
    i as t
};