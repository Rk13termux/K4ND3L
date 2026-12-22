import {
    m as e
} from "./locale-C6Q0WA3I.js";

function t(t, n) {
    return t ? n ? {
        title: e.sdef7e3afb109,
        label: e.s61f896e98645,
        to: `/dashboard/mi-academia`
    } : {
        title: e.sb7af529909a1,
        label: e.s40f7eec11c78,
        to: `/dashboard`
    } : null
}

function n(e, t) {
    let n = new URL(`/auth/restablecer`, e);
    return t && n.searchParams.set(`academia`, t), n.href
}

function r(e, t) {
    return [`pricing`, `closing`, `header`].includes(e) ? `/auth?registro=true&academia=${encodeURIComponent(t)}` : `#precio`
}
export {
    t as n, n as r, r as t
};