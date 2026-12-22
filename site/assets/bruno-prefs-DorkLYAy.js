import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t
} from "./jsx-runtime-BpzPEenQ.js";
import {
    r as n
} from "./dist-u0zabGr-.js";
var r = e(t(), 1),
    i = new Map,
    a = Promise.resolve(),
    o = e => new Promise(t => setTimeout(t, e)),
    s = null;
async function c(e, t, r) {
    let {
        data: i
    } = await n.auth.getSession();
    if (!i.session) return null;
    for (let n = 0; n < (r ? 3 : 1); n++) {
        let n = await fetch(`/api/bruno-voz`, {
            method: `POST`,
            headers: {
                "Content-Type": `application/json`,
                Authorization: `Bearer ${i.session.access_token}`
            },
            body: JSON.stringify({
                texto: e,
                locale: t
            })
        });
        if (n.ok) return s = null, URL.createObjectURL(await n.blob());
        if (s = n.status === 503 ? `unset` : `unavailable`, n.status !== 429 || !r) return null;
        await o(Math.min(60, Number(n.headers.get(`Retry-After`)) || 10) * 1e3)
    }
    return null
}

function l(e, t, n = !1) {
    let r = `${t}|${e}`,
        o = i.get(r);
    if (o) return o;
    let l = a.then(() => c(e, t, n)).catch(() => (s = `unavailable`, null));
    return a = l, i.set(r, l), l.then(e => {
        e || i.delete(r)
    }), l
}
var u = null,
    d = null,
    f = null,
    p = null,
    m = null,
    h = ``;

function g() {
    if (h) return h;
    let e = new ArrayBuffer(844),
        t = new DataView(e),
        n = (e, n) => [...n].forEach((n, r) => t.setUint8(e + r, n.charCodeAt(0)));
    return n(0, `RIFF`), t.setUint32(4, 836, !0), n(8, `WAVEfmt `), t.setUint32(16, 16, !0), t.setUint16(20, 1, !0), t.setUint16(22, 1, !0), t.setUint32(24, 8e3, !0), t.setUint32(28, 16e3, !0), t.setUint16(32, 2, !0), t.setUint16(34, 16, !0), n(36, `data`), t.setUint32(40, 800, !0), h = URL.createObjectURL(new Blob([e], {
        type: `audio/wav`
    }))
}
var _ = !1,
    v = !1,
    y = !1,
    b = new Set;

function x(e) {
    v !== e && (v = e, b.forEach(e => e()))
}

function S() {
    return (0, r.useSyncExternalStore)(e => (b.add(e), () => {
        b.delete(e)
    }), () => v, () => !1)
}

function C() {
    if (y || typeof document > `u`) return;
    y = !0;
    let e = () => {
        (!_ || v || f && f.state !== `running`) && w()
    };
    document.addEventListener(`pointerdown`, e, {
        capture: !0,
        passive: !0
    }), document.addEventListener(`keydown`, e, {
        capture: !0,
        passive: !0
    })
}

function w() {
    try {
        d ??= new Audio, u || (d.src = g(), d.play().then(() => {
            _ = !0, x(!1)
        }).catch(() => void 0));
        let e = window.AudioContext ?? window.webkitAudioContext;
        e && !f && (f = new e, p = f.createAnalyser(), p.fftSize = 1024, m = new Uint8Array(p.fftSize), f.createMediaElementSource(d).connect(p), p.connect(f.destination)), f?.resume().catch(() => void 0)
    } catch {}
}

function T() {
    if (!p || !m || f?.state !== `running` || !u) return null;
    p.getByteTimeDomainData(m);
    let e = 0;
    for (let t of m) e += ((t - 128) / 128) ** 2;
    return Math.sqrt(e / m.length)
}
var E = () => u && u.duration > 0 ? u.currentTime / u.duration : null,
    D = () => !!u && !u.paused && !u.ended;

function O() {
    u &&= (u.onended = null, u.onerror = null, u.pause(), null)
}
async function k(e, t, n = 1) {
    O();
    let r = d ?? new Audio;
    r.src = e, r.defaultPlaybackRate = n, r.playbackRate = n, u = r;
    let i = () => {
        r.onended = null, r.onerror = null, u === r && (u = null), t()
    };
    r.onended = i, r.onerror = i, f && f.state !== `running` && await Promise.race([f.resume().catch(() => void 0), o(400)]);
    try {
        return await r.play(), _ = !0, x(!!f && f.state !== `running`), !0
    } catch {
        return u === r && (u = null), x(!0), !1
    }
}
var A = {
        hidden: !1,
        voice: !0,
        greeted: ``,
        mic: !1,
        v: 2
    },
    j = e => `tc-bruno-${e}`,
    M = `tc-bruno-prefs`,
    N = new Map;

function P(e) {
    let t = N.get(e);
    if (t) return t;
    let n = A;
    try {
        let t = JSON.parse(window.localStorage.getItem(j(e)) ?? `{}`);
        if (t && typeof t == `object`) {
            let r = t;
            n = {
                hidden: !!r.hidden,
                voice: r.v !== 2 || r.voice !== !1,
                greeted: typeof r.greeted == `string` ? r.greeted : ``,
                mic: r.mic === !0,
                v: 2
            }, r.v !== 2 && r.voice === !1 && window.localStorage.setItem(j(e), JSON.stringify(n))
        }
    } catch {}
    return N.set(e, n), n
}

function F(e) {
    C();
    try {
        return P(e).voice
    } catch {
        return !0
    }
}

function I(e) {
    let [t, n] = (0, r.useState)(null);
    return (0, r.useEffect)(() => {
        if (!e) {
            n(null);
            return
        }
        C();
        let t = () => n(P(e));
        return t(), window.addEventListener(M, t), () => window.removeEventListener(M, t)
    }, [e]), {
        prefs: t,
        save: (0, r.useCallback)(t => {
            if (!e) return;
            let n = {
                ...P(e),
                ...t
            };
            N.set(e, n);
            try {
                window.localStorage.setItem(j(e), JSON.stringify(n))
            } catch {}
            window.dispatchEvent(new Event(M))
        }, [e])
    }
}
export {
    E as a, k as c, S as d, D as i, O as l, I as n, l as o, T as r, s, F as t, w as u
};