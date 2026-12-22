import {
    n as e,
    t
} from "./createServerFn-1WoW48TW.js";
import {
    t as n
} from "./auth-middleware-JDjVgB0Q.js";
var r = t({
        method: `GET`
    }).middleware([n]).handler(e(`928a7c454375a027eea81e50c80c4efb0eeb1b54213e468b1253053c60068747`)),
    i = t({
        method: `POST`
    }).middleware([n]).handler(e(`8c93ec485a4dd525240af67b344581848f2ec079df59cf4d9be8ed9c31cce77b`)),
    a = [{
        key: `operar`,
        path: `/dashboard/operar`
    }, {
        key: `objetivos`,
        path: `/dashboard/objetivos`
    }],
    o = {
        operar: !1,
        objetivos: !1
    };

function s(e, t) {
    return a.some(n => !t[n.key] && (e === n.path || e.startsWith(`${n.path}/`)))
}
export {
    i as a, r as i, o as n, s as r, a as t
};