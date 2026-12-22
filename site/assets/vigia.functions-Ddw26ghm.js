import {
    n as e,
    t
} from "./createServerFn-1WoW48TW.js";
import {
    t as n
} from "./auth-middleware-JDjVgB0Q.js";
import {
    n as r,
    o as i,
    p as a,
    u as o
} from "./types-BUT_bzqT.js";
import {
    t as s
} from "./member-middleware-Cr8mUQlh.js";
var c = t({
        method: `GET`
    }).middleware([s]).handler(e(`89a70b79df92e3185792ef2422ecc75da5e0dc62115d228e2c3ce08e4f817575`)),
    l = t({
        method: `GET`
    }).middleware([s]).handler(e(`d63b6a1c6acf4fb065e9e6e2604bc22a4dfdd88f7218fcec6f50edee09f4801b`)),
    u = t({
        method: `POST`
    }).middleware([s]).handler(e(`92af80ca5ec601cc6e2d6658d860ce3740f120332f9bfcdd2e4f4eb3dea3b953`)),
    d = t({
        method: `GET`
    }).middleware([s]).handler(e(`f9a940ece2d74251f343e988a7b2fa565da3af09264501b934a95d593ab094eb`)),
    f = t({
        method: `POST`
    }).middleware([s]).handler(e(`ed14512e402ed80412e3c3e34c4b4ba06b2a4c4c55c476355b9bda9eb6fdbf4c`)),
    p = t({
        method: `POST`
    }).middleware([s]).handler(e(`10eff0a4142e2c9d740c3db59d06d1c0d3cdcfd692454941c3a8a5e784b632a3`)),
    m = t({
        method: `POST`
    }).middleware([s]).handler(e(`d09ae725f538e1cd4930f8d3a217d08dc7884af77941ce44f0db1ce4cca90b06`)),
    h = t({
        method: `POST`
    }).middleware([s]).handler(e(`79fe16c9113f07d9cc5eede8311fb5e62a399b6328fd315eb4b13b5b74419df5`)),
    g = t({
        method: `GET`
    }).middleware([n]).handler(e(`c0f6ee4a98d6baafedb698133f77ad1db0f40f8de1c34d6546adeb4aa0416c4e`)),
    _ = t({
        method: `GET`
    }).middleware([s]).handler(e(`5989fd9f90fe26c68274a1e2ad4f4e8644696f7410078bbf80e132fdb1481d57`)),
    v = t({
        method: `GET`
    }).middleware([s]).handler(e(`a596f8e6dcb4eeb561eb3c8ba96b7e6d822289a610d62eea7898ea55c7edc0ee`)),
    y = o({
        name: a().min(1).max(120),
        type: a().regex(/^image\/(png|jpeg|jpg|webp)$/),
        data: a().regex(/^data:image\/(png|jpeg|jpg|webp);base64,/).max(7e6)
    }),
    b = o({
        role: i([`user`, `assistant`]),
        content: a().max(4e3)
    }),
    x = o({
        name: a().trim().min(1).max(120),
        symbol: a().trim().min(1).max(60),
        timeframe: a().trim().min(1).max(60),
        side: i([`COMPRA`, `VENTA`, `AMBOS`]),
        entry_rules: r(a().trim().min(1).max(500)).min(1).max(12),
        stop: a().trim().min(1).max(800),
        exit: a().trim().min(1).max(800),
        schedule: a().max(500),
        limitations: a().max(1e3),
        filters: a().max(800).default(``),
        risk: a().max(300).default(``),
        assumed: r(a().max(40)).max(12).default([])
    });
o({
    spec: x,
    messages: r(b).max(50),
    images: r(y).max(4)
});
var S = t({
        method: `GET`
    }).middleware([s]).handler(e(`960974a0c64823e39d15795f76733cac12856d2c05495125c697475f996f501e`)),
    C = t({
        method: `POST`
    }).middleware([s]).handler(e(`f54329969c54ad82e3e17f18067603a6dc2421591be1b31a8d8d310095b5848f`)),
    w = t({
        method: `POST`
    }).middleware([s]).handler(e(`0057c65bf26bf3d8217296a80942c4c1f522818e4e682eb686d1842ac466c000`)),
    T = t({
        method: `POST`
    }).middleware([s]).handler(e(`c232d7a4ea7121e15fb0c790268c300840c2ab62452a0da49f11c33f33114935`));
export {
    c as a, S as c, h as d, u as f, m as h, g as i, d as l, w as m, p as n, _ as o, f as p, C as r, l as s, T as t, v as u
};