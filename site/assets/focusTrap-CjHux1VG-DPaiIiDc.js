import {
    Gt as e,
    Hn as t,
    It as n,
    wn as r
} from "./dist-CkmDLZ_z.js";
var i = (e, t) => Object.prototype.hasOwnProperty.call(e, t) ? e[t] : void 0;

function a(e, r = 14) {
    let a = i(n, e);
    return a ? t(a, r) : ``
}

function o(r, a = 16) {
    return t(i(e, r) ?? n.penLine, a)
}

function s(e, a = 14) {
    return t(i(r, e) ?? n.barChart, a)
}
var c = `button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])`;

function l(e, t) {
    if (e.key !== `Tab`) return;
    let n = document.activeElement,
        r = [...t.querySelectorAll(c)].filter(e => e.tabIndex >= 0 && (e.getClientRects().length > 0 || e === n));
    if (r.length === 0) return;
    let i = r[0],
        a = r[r.length - 1],
        o = n instanceof Node && t.contains(n),
        s = (e, t) => (e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_PRECEDING) !== 0;
    e.shiftKey && (!o || n === i || s(i, n)) ? (e.preventDefault(), a.focus()) : !e.shiftKey && (!o || n === a || s(n, a)) && (e.preventDefault(), i.focus())
}
export {
    s as a, o as i, c as n, l as r, a as t
};