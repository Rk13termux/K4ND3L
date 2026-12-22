import {
    m as e
} from "./locale-C6Q0WA3I.js";
var t = [{
        v: e.sde039d3d04ee,
        l: e.s0daca1d04c78
    }, {
        v: e.sbb3bd9987798,
        l: e.s66ca7ed41767
    }, {
        v: e.s5dd25f42ad60,
        l: e.s980a92c1058f
    }],
    n = [{
        v: e.sf6f1bf21188e,
        l: e.s35ef1afec239
    }, {
        v: `analisis`,
        l: e.saa519d4a504e
    }, {
        v: e.s217d85a5f6ba,
        l: e.s9f222541714b
    }, {
        v: `psicologia`,
        l: e.s3dbb709e0747
    }, {
        v: `sinteticos`,
        l: e.s5be77dbfe448
    }, {
        v: e.s34ebc9428b95,
        l: e.sf5db66b77197
    }],
    r = (e, t) => e.find(e => e.v === t)?.l ?? t;

function i(e) {
    let t = e?.trim();
    if (!t || !/^https?:\/\//i.test(t)) return null;
    let n;
    try {
        n = new URL(t)
    } catch {
        return null
    }
    let r = n.hostname.replace(/^www\.|^m\./, ``);
    if (/\.(mp4|webm|ogg|mov|m4v)$/i.test(n.pathname)) return {
        kind: `file`,
        src: t
    };
    if (r === `youtu.be`) return {
        kind: `iframe`,
        src: `https://www.youtube.com/embed/${n.pathname.slice(1)}`
    };
    if (r.endsWith(`youtube.com`)) {
        let e = n.searchParams.get(`v`) ?? n.pathname.match(/^\/(?:embed|shorts|live)\/([^/?]+)/)?.[1];
        return e ? {
            kind: `iframe`,
            src: `https://www.youtube.com/embed/${e}`
        } : null
    }
    if (r === `vimeo.com`) {
        let e = n.pathname.match(/^\/(\d+)/)?.[1];
        return e ? {
            kind: `iframe`,
            src: `https://player.vimeo.com/video/${e}`
        } : null
    }
    if (r === `player.vimeo.com`) return {
        kind: `iframe`,
        src: t
    };
    if (r === `loom.com`) {
        let e = n.pathname.match(/^\/(?:share|embed)\/([^/?]+)/)?.[1];
        return e ? {
            kind: `iframe`,
            src: `https://www.loom.com/embed/${e}`
        } : null
    }
    if (r === `iframe.videodelivery.net` || /^customer-[\w-]+\.cloudflarestream\.com$/.test(r)) return {
        kind: `iframe`,
        src: t
    };
    if (r === `drive.google.com`) {
        let e = n.pathname.match(/\/file\/d\/([^/]+)/)?.[1];
        return e ? {
            kind: `iframe`,
            src: `https://drive.google.com/file/d/${e}/preview`
        } : null
    }
    return null
}

function a(e, t) {
    let n = new Set(t),
        r = e.filter(e => n.has(e)).length,
        i = e.length;
    return {
        completed: r,
        total: i,
        pct: i ? Math.round(r / i * 100) : 0,
        finished: i > 0 && r === i
    }
}

function o(e, t) {
    let n = new Set(t);
    return e.find(e => !n.has(e)) ?? e[0] ?? null
}

function s(e) {
    if (!e) return `—`;
    let t = Math.floor(e / 60),
        n = e % 60;
    return t ? `${t} h${n?` ${n} min`:``}` : `${n} min`
}

function c(e) {
    return !!e.recording_path || !!i(e.video_url) || typeof e.board_data == `object` && e.board_data !== null
}

function l(e, t, n) {
    let r = [...e];
    if (t < 0 || t >= r.length) return r;
    let [i] = r.splice(t, 1);
    return i === void 0 || r.splice(Math.max(0, Math.min(n, r.length)), 0, i), r
}

function u(e, t, n, r) {
    let i = e.find(e => e.lessons.some(e => e.id === t)),
        a = e.find(e => e.id === n);
    if (!i || !a || r === t) return [];
    let o = a.lessons.map(e => e.id).filter(e => e !== t),
        s = r ? o.indexOf(r) : -1;
    o.splice(s < 0 ? o.length : s, 0, t);
    let c = o.map((e, t) => ({
        id: e,
        module_id: a.id,
        position: t
    }));
    return i.id === a.id ? c : [...c, ...i.lessons.map(e => e.id).filter(e => e !== t).map((e, t) => ({
        id: e,
        module_id: i.id,
        position: t
    }))]
}
export {
    r as a, o as c, s as i, u as l, t as n, c as o, a as r, l as s, n as t, i as u
};