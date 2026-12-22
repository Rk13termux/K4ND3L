import {
    m as e
} from "./locale-C6Q0WA3I.js";

function t(e, t) {
    return e * t / 100
}
var n = [{
    name: e.s61c5373d36ee,
    daily: 2,
    weekly: 4,
    monthly: 8,
    total: 0
}, {
    name: e.sfd08554d79d3,
    daily: 3,
    weekly: 6,
    monthly: 10,
    total: 0
}, {
    name: `Fondeo`,
    daily: 5,
    weekly: 8,
    monthly: 10,
    total: 0
}, {
    name: e.s2334e73f6cdb,
    daily: 6,
    weekly: 12,
    monthly: 20,
    total: 0
}];

function r(e) {
    return e >= 25 ? `extreme` : e > 10 ? `high` : e > 5 ? `moderate` : `caution`
}

function i(t, n, r = !1) {
    return r ? e.s73866561c5f9 : n.find(e => e.daily === t.daily && e.weekly === t.weekly && e.monthly === t.monthly && e.total === t.total)?.name ?? e.s73866561c5f9
}
export {
    i,
    r as n,
    t as r,
    n as t
};