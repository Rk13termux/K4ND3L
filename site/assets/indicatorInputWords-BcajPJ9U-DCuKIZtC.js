import {
    a as e,
    i as t
} from "./i18n-99vhGyOJ-Cw3ewHFr.js";
import {
    n,
    t as r
} from "./indicatorLabel-DBpOplOo-Bq98CWz9.js";

function i(e) {
    return Object.prototype.hasOwnProperty.call(t, e)
}

function a(e, t) {
    let n = `indicatorInput.${e}`;
    return i(n) ? t(n) : null
}

function o(e, t, n) {
    let r = `indicatorInput.${e}.${t}`;
    return i(r) ? n(r) : null
}

function s(t) {
    return (n, a, o) => {
        let s = `indicatorSwitch.${n}`,
            c = i(s) ? t(s) : r(n, a, !0);
        return o ? c : e(t(`indicatorSwitch.off`), {
            name: c
        })
    }
}

function c(e, t) {
    let {
        defaultConfig: r,
        shortName: i,
        inputs: a
    } = e.descriptor, c = Object.entries(a ?? {}).flatMap(([n, i]) => {
        let a = e.params[n];
        if (!i.options || typeof a != `string` && typeof a != `number` || a === r[n]) return [];
        let s = i.options.find(e => typeof e == `object` && !!e && String(e.value) === String(a));
        return (typeof s == `object` ? s.label : void 0) ?? o(n, a, t) ?? []
    });
    return [n(e.id, e.params, r, i, a, s(t)), ...c].join(` `)
}
export {
    c as n, o as r, a as t
};