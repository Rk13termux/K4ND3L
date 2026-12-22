import {
    n as e,
    t
} from "./createServerFn-1WoW48TW.js";
import {
    t as n
} from "./auth-middleware-JDjVgB0Q.js";
var r = t({
        method: `GET`
    }).middleware([n]).handler(e(`cafe9b528b46a6526cb7fe26bbc01aef3653de013bbf2cd1a5546b21ba6a9e34`)),
    i = t({
        method: `POST`
    }).middleware([n]).handler(e(`ceebe56a92594fba4948a7b13216cd05bd741441e8fc718b5edcc44a586c6698`)),
    a = t({
        method: `GET`
    }).middleware([n]).handler(e(`31b28a025844929d6b6b9bd0cdde395923cf95fd8dcd5421585715ed689e3847`)),
    o = t({
        method: `POST`
    }).middleware([n]).handler(e(`2d7117c64efc2b87d7e4e7889b3a4f3be9d6199310273bd344e02a5b463616a0`));
export {
    i,
    r as n,
    o as r,
    a as t
};