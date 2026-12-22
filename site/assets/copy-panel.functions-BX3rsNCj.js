import {
    n as e,
    t
} from "./createServerFn-1WoW48TW.js";
import {
    t as n
} from "./auth-middleware-JDjVgB0Q.js";
var r = t({
        method: `GET`
    }).handler(e(`c39fc38ca9671d19a125577d9bb995168bca000b8c0dae0f84d0096eddd98baa`)),
    i = t({
        method: `GET`
    }).middleware([n]).handler(e(`8df9684a4ad32000229889a577675a85dc44e5f460c20fafef1e0cea662eb453`)),
    a = t({
        method: `GET`
    }).middleware([n]).handler(e(`2df4726934a82337020c7c952f136dd088e77e309f152f5997c3353f056a4d39`)),
    o = t({
        method: `GET`
    }).middleware([n]).handler(e(`9ca6f1effc7c2d1cd39b73232921c62dbac1339b8e93fc96c0c4ebe04ffc5cae`)),
    s = t({
        method: `POST`
    }).middleware([n]).handler(e(`5b28d04c4aa33a0ab85d82720f5b64a71615bd4f7e9fb6f896923a947a7f8945`)),
    c = t({
        method: `POST`
    }).middleware([n]).handler(e(`b89841ce74455062e2f328f8ae9d4ab0234a881ef0a34f2630747b598e115d86`)),
    l = t({
        method: `POST`
    }).middleware([n]).handler(e(`7d5c619cfdcec718647d4659f9f5b29099687aa6d937ec570e3e923d7f800fa5`)),
    u = t({
        method: `POST`
    }).middleware([n]).handler(e(`92e3468a8d28cd4a8784d98ed2f42415063b90265b83df95d0bd05e96626109e`)),
    d = t({
        method: `POST`
    }).middleware([n]).handler(e(`cbcddd763d33d6ca4295ab80270c1530700639754e47f1f4a6c652aa9398adde`));
export {
    r as a, c, a as i, d as l, i as n, u as o, o as r, s, l as t
};