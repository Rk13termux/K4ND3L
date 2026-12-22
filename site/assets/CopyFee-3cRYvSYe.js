import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    n as t,
    t as n
} from "./createServerFn-1WoW48TW.js";
import {
    t as r
} from "./auth-middleware-JDjVgB0Q.js";
import {
    t as i
} from "./locale-C6Q0WA3I.js";
import {
    i as a
} from "./i18n-2qSmU8WZ.js";
import {
    t as o
} from "./copy-mUiKIENH.js";
import {
    n as s,
    t as c
} from "./copy-fee-Du2bSDSO.js";
var l = n({
        method: `GET`
    }).middleware([r]).handler(t(`0bba5931829cddfec1160cb99fad07bb255f5ba2172265efc49a1445fc8b7aca`)),
    u = n({
        method: `POST`
    }).middleware([r]).handler(t(`fa911b1a473c2ed1d1e1fbeadc16b6c370585e0088b40f2a60fc1bb1fa59c8d1`)),
    d = n({
        method: `POST`
    }).middleware([r]).handler(t(`52dae35473be39b877c3dce40a5f3b40b26af582b5b2a96af145a3a501acb95e`)),
    f = n({
        method: `POST`
    }).middleware([r]).handler(t(`93a773f9f283ccd6b207de4cadd96afa7e2f4b1304903623e0fa695a11623afb`)),
    p = n({
        method: `POST`
    }).middleware([r]).handler(t(`1ff87dd89a90f018718a4f8fb9575a99b3e65ec0e7e90e9d9d862e278755ac55`)),
    m = n({
        method: `POST`
    }).middleware([r]).handler(t(`cef85f03b828ad75d42537cf1a07d61128ec0f601aba14c3bf54d83bc3d467bd`)),
    h = n({
        method: `POST`
    }).middleware([r]).handler(t(`0e4db03c52c472eece1cf6935da4a2efcb77d46e2597e3f1fa5999670e8d9b74`)),
    g = n({
        method: `POST`
    }).middleware([r]).handler(t(`06cf0362d849b9f191d73ef8cd7f34cf331b8143b54649b4ddc9f90f885a4e71`)),
    _ = n({
        method: `POST`
    }).middleware([r]).handler(t(`16199e74697b7457bd5e5455e4665aabcf74b9633f0114169b1199cb461cf9e2`)),
    v = n({
        method: `POST`
    }).middleware([r]).handler(t(`4ffc5332cb759ac837c95f0fa4e7968ed33ad0e72ddd20d8e759ab1479237448`)),
    y = n({
        method: `POST`
    }).middleware([r]).handler(t(`defcbf8f4d22c9976ba9bafdfbbf8bb5287569c9997966d8915a347ed5776d64`)),
    b = n({
        method: `POST`
    }).middleware([r]).handler(t(`f74730f0bffb9afcf858875fb624b16db9c74b5ba957cbadcc074886778abbf6`)),
    x = n({
        method: `POST`
    }).middleware([r]).handler(t(`e906086387a7d51f819c6c5c8266a0105e10b33c8af9f10146592570f72df53f`)),
    S = n({
        method: `POST`
    }).middleware([r]).handler(t(`44f2bc8ce7f50e758ee49ef8ec73ad5454d712c87f7b0322d1a01a549085dafc`)),
    C = n({
        method: `POST`
    }).middleware([r]).handler(t(`eff70ef5b60ad4b79c3f567d199b382a6fb18e003ba60a356645f7438a5d67f5`)),
    w = n({
        method: `GET`
    }).middleware([r]).handler(t(`04f229dfda94ea40059351ff9a84bc29199857223b93a582ab61657beef067b3`)),
    T = n({
        method: `POST`
    }).middleware([r]).handler(t(`0d9046dd65b3a59ed8522e334ee00d239d2f78eeeb1b87e7430cebb0b3479bc8`)),
    E = n({
        method: `POST`
    }).middleware([r]).handler(t(`6732f4bbb26d78deb70534cc3f9cdf5ab396e63e0669cb922ef1f0b4c6082567`)),
    D = e();

function O({
    feePct: e
}) {
    let {
        locale: t,
        fill: n
    } = a(), r = o(t), c = new Intl.NumberFormat(i[t], {
        maximumFractionDigits: 2
    });
    return (0, D.jsxs)(`div`, {
        className: `max-w-3xl space-y-3`,
        children: [(0, D.jsx)(`h2`, {
            className: `text-2xl font-medium leading-relaxed`,
            children: n(r.fee, {
                keep: c.format(s(e))
            })
        }), (0, D.jsx)(`p`, {
            className: `text-sm leading-relaxed text-muted-foreground`,
            children: n(r.feeSupport, {
                pct: c.format(e)
            })
        })]
    })
}

function k({
    invoice: e
}) {
    let {
        locale: t,
        fill: n
    } = a(), r = o(t), s = c(e), l = new Intl.NumberFormat(i[t], {
        style: `currency`,
        currency: `USD`
    }), u = new Intl.NumberFormat(i[t], {
        maximumFractionDigits: 2
    });
    return (0, D.jsx)(`p`, {
        className: `text-sm leading-relaxed`,
        children: n(r.invoiceSplit, {
            net: l.format(s.net),
            keep: u.format(s.retainedPct),
            retained: l.format(s.retained),
            pct: u.format(s.feePct),
            commission: l.format(s.commission)
        })
    })
}
export {
    x as _, l as a, E as b, f as c, C as d, p as f, y as g, u as h, d as i, g as l, m, k as n, w as o, T as p, b as r, v as s, O as t, h as u, _ as v, S as y
};