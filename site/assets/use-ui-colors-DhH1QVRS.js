import {
    n as e,
    t
} from "./createServerFn-1WoW48TW.js";
import {
    t as n
} from "./useServerFn-DeGsIdPT.js";
import {
    t as r
} from "./auth-middleware-JDjVgB0Q.js";
import {
    t as i
} from "./useQuery-DZX1ORc6.js";
import {
    t as a
} from "./ui-colors-6Bmjm_VI.js";
var o = t({
        method: `GET`
    }).handler(e(`053ed16a94c143b31880dc4492159f299bb37c6fa103b9228055f621de7848f5`)),
    s = t({
        method: `POST`
    }).middleware([r]).handler(e(`dcee8d3a24d2e5a1768d90f461aca92661f234f895d60065b2f025fe52b6bd05`));

function c() {
    let e = n(o);
    return i({
        queryKey: [`ui-colors`],
        queryFn: () => e(),
        staleTime: 3e5
    }).data ?? a
}
export {
    o as n, s as r, c as t
};