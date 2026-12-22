import {
    n as e,
    t
} from "./createServerFn-1WoW48TW.js";
import {
    t as n
} from "./auth-middleware-JDjVgB0Q.js";
var r = t({
        method: `GET`
    }).handler(e(`b956971c1e62ea9ad9cf3340e1e53b3286cc77297ce45a85baafce39fda2ed88`)),
    i = t({
        method: `GET`
    }).handler(e(`2976bf29c3c9bc6df17ab30b7a246d5db67d3659b465d5e1ecbeafcefd31c13d`)),
    a = t({
        method: `POST`
    }).handler(e(`d4655984b6ac0400063d4cdd60e694571c27c5b153e3eaa8dd1e64aba4ce367d`)),
    o = t({
        method: `POST`
    }).middleware([n]).handler(e(`e7c561ff93fdb156b7a822ad2023b09d176fadb10c949d6688e455da9d09f706`));
export {
    o as i, i as n, a as r, r as t
};