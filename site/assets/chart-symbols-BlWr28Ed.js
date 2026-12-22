import {
    m as e
} from "./locale-C6Q0WA3I.js";
var t = [{
        id: `1m`,
        label: e.sf6d00f67258b,
        granularity: 60
    }, {
        id: `5m`,
        label: e.sc5c26dc8122f,
        granularity: 300
    }, {
        id: `15m`,
        label: e.s7337fe476bf2,
        granularity: 900
    }, {
        id: `30m`,
        label: e.saf7af5d4e934,
        granularity: 1800
    }, {
        id: `1h`,
        label: e.s9667e8ea5791,
        granularity: 3600
    }, {
        id: `4h`,
        label: e.s19a441149160,
        granularity: 14400
    }, {
        id: `1d`,
        label: e.scc9a0d848145,
        granularity: 86400
    }],
    n = (e, t, n = 2) => ({
        id: e,
        name: t,
        broker: `Deriv`,
        precision: n
    }),
    r = (e, t, n = 2) => ({
        id: e,
        name: t,
        broker: `Weltrade`,
        precision: n
    }),
    i = [n(`BOOM1000`, `Boom 1000 Index`), n(`BOOM500`, `Boom 500 Index`), n(`CRASH1000`, `Crash 1000 Index`), n(`CRASH500`, `Crash 500 Index`), n(`R_10`, `Volatility 10 Index`), n(`R_25`, `Volatility 25 Index`), n(`R_50`, `Volatility 50 Index`), n(`R_75`, `Volatility 75 Index`), n(`R_100`, `Volatility 100 Index`), n(`stpRNG`, `Step Index 100`, 4), r(`WT_FLIPX1`, `FlipX 1`), r(`WT_FLIPX2`, `FlipX 2`), r(`WT_FLIPX3`, `FlipX 3`), r(`WT_FLIPX4`, `FlipX 4`), r(`WT_GAINX400`, `GainX 400`), r(`WT_GAINX600`, `GainX 600`), r(`WT_GAINX800`, `GainX 800`), r(`WT_GAINX999`, `GainX 999`), r(`WT_PAINX400`, `PainX 400`), r(`WT_PAINX600`, `PainX 600`), r(`WT_PAINX800`, `PainX 800`), r(`WT_PAINX999`, `PainX 999`), r(`WT_FXVOL20`, `FX Vol 20`), r(`WT_FXVOL40`, `FX Vol 40`), r(`WT_FXVOL60`, `FX Vol 60`), r(`WT_FXVOL80`, `FX Vol 80`), r(`WT_FXVOL99`, `FX Vol 99`)];

function a(e, t) {
    let n = new Map(e.map(e => [e.id, e]));
    for (let e of t) {
        if (!/^(flipx|gainx|painx|s?fx\s*vol)/i.test(e.nombre)) continue;
        let t = `WT_${e.nombre.toUpperCase().replace(/[^A-Z0-9]/g,``)}`;
        n.has(t) || n.set(t, r(t, e.nombre))
    }
    return [...n.values()]
}

function o(e) {
    return i.find(t => t.id === e) || (e.startsWith(`WT_`) ? r(e, e.slice(3)) : n(e, e))
}

function s(e) {
    return t.find(t => t.id === e) ?? t[1]
}

function c(e) {
    return s(e).granularity * 1e3
}

function l(e) {
    return o(e).broker === `Deriv`
}
export {
    c as a, s as i, t as n, l as o, o as r, a as s, i as t
};