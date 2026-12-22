import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    n as r,
    t as i
} from "./createServerFn-1WoW48TW.js";
import {
    t as a
} from "./auth-middleware-JDjVgB0Q.js";
import {
    n as o,
    r as s
} from "./class-recorder-CIk8RvZ8.js";
var c = e(t(), 1),
    l = {
        on: !0,
        where: `bottom`,
        items: [{
            kind: `text`,
            text: `TradeCampus · tradecampus.app`
        }],
        link: ``,
        bg: `#0b1220`,
        speed: 60
    },
    u = /^#[0-9a-f]{6}$/i,
    d = (e, t) => typeof e == `string` && e.length <= t && /^https?:\/\/[^\s]+$/i.test(e) ? e : ``;

function f(e, t = l) {
    let n = e;
    if (!n || typeof n != `object`) return t;
    let r = [];
    for (let e of Array.isArray(n.items) ? n.items : []) {
        let t = e;
        if (t?.kind === `text` && typeof t.text == `string` && t.text.trim() ? r.push({
                kind: `text`,
                text: t.text.trim().replace(/\s+/g, ` `).slice(0, 120)
            }) : t?.kind === `logo` && d(t.url, 2e3) && r.push({
                kind: `logo`,
                url: d(t.url, 2e3)
            }), r.length >= 8) break
    }
    let i = typeof n.speed == `number` && Number.isFinite(n.speed) ? Math.min(200, Math.max(0, Math.round(n.speed))) : t.speed;
    return {
        on: typeof n.on == `boolean` ? n.on : t.on,
        where: n.where === `top` || n.where === `bottom` || n.where === `both` ? n.where : t.where,
        items: Array.isArray(n.items) ? r : t.items,
        link: n.link === void 0 ? t.link : d(n.link, 200),
        bg: typeof n.bg == `string` && u.test(n.bg) ? n.bg.toLowerCase() : t.bg,
        speed: i
    }
}

function p(e) {
    let t = e.link.replace(/^https?:\/\//i, ``).replace(/\/$/, ``);
    return t ? [...e.items, {
        kind: `text`,
        text: t
    }] : e.items
}
var m = e => !!e && e.on && p(e).length > 0;

function h(e) {
    return m(e) ? {
        top: e.where === `bottom` ? 0 : 56,
        bottom: e.where === `top` ? 0 : 56
    } : {
        top: 0,
        bottom: 0
    }
}

function g(e, t = s, n = o, r = 64) {
    let i = h(e);
    return {
        x: 0,
        y: r + i.top,
        w: t,
        h: n - r - i.top - i.bottom
    }
}

function _(e) {
    let t = parseInt(e.slice(1), 16),
        n = t >> 16,
        r = t >> 8 & 255,
        i = t & 255;
    return (.299 * n + .587 * r + .114 * i) / 255 > .6 ? `#0b1220` : `#ffffff`
}

function v(e, t, n) {
    return !(t > 0) || !(n > 0) ? 0 : e / 1e3 * t % n
}
var y = i({
        method: `POST`
    }).middleware([a]).handler(r(`46dcfd04a51189c9631bde6a502922ab9646764f903df31333511706c5536629`)),
    b = i({
        method: `POST`
    }).middleware([a]).handler(r(`df800942365feba358bb930516ec439f6c62755793ef7f1e55eea9b332cfc2e8`)),
    x = i({
        method: `POST`
    }).middleware([a]).handler(r(`c68fb6261c3173e54bcb0dd5e9abc87337bdc492cc87610b39729145204c1364`)),
    S = i({
        method: `POST`
    }).middleware([a]).handler(r(`e8d4abb7a5fb6dc7278a17ddebccbaf7e7c67cfc30c52e5bbb9d5d2e88e54015`)),
    C = i({
        method: `POST`
    }).middleware([a]).handler(r(`5a4505cc141586122a56d648aec92b771344bf4cdd7b7fc50626b5cb4167b3f4`)),
    w = i({
        method: `POST`
    }).middleware([a]).handler(r(`316be0f08a72d04f3ceb9010d92d89add34b70a9441e15afdca3b70601acdbfc`)),
    T = i({
        method: `POST`
    }).middleware([a]).handler(r(`2574d3a3e245b083e49dc3fa9b511cdb1cf7c80b4c1f9c70414eb60a7bd7bd9a`));

function E(e, t, n, r, i, a) {
    e.save(), e.beginPath(), e.rect(0, r, i, 56), e.clip(), e.fillStyle = t.bg, e.fillRect(0, r, i, 56), e.font = `600 26px Sora, system-ui, sans-serif`, e.textBaseline = `middle`, e.textAlign = `left`, e.fillStyle = _(t.bg);
    let o = p(t).map(t => {
            if (t.kind === `text`) return {
                text: t.text,
                img: null,
                w: Math.ceil(e.measureText(t.text).width)
            };
            let r = n.get(t.url);
            return r && r.complete && r.naturalWidth > 0 ? {
                text: ``,
                img: r,
                w: Math.round(r.naturalWidth / r.naturalHeight * 40)
            } : null
        }).filter(e => !!e && e.w > 0),
        s = o.reduce((e, t) => e + t.w + 72, 0);
    if (s > 0) {
        let n = t => {
            let n = t;
            for (let t of o) {
                if (n + t.w > 0 && n < i)
                    if (t.img) try {
                        e.drawImage(t.img, n, r + 8, t.w, 40)
                    } catch {} else e.fillText(t.text, n, r + 56 / 2 + 1);
                n += t.w + 72
            }
        };
        if (t.speed > 0)
            for (let e = -v(a, t.speed, s); e < i; e += s) n(e);
        else n(Math.max(16, (i - (s - 72)) / 2))
    }
    e.restore()
}

function D(e, t) {
    for (let n of e?.items ?? []) {
        if (n.kind !== `logo` || t.has(n.url)) continue;
        let e = new Image;
        e.crossOrigin = `anonymous`, e.decoding = `async`, e.src = n.url, t.set(n.url, e)
    }
}
var O = n();

function k({
    bands: e,
    className: t = ``,
    label: n
}) {
    let r = (0, c.useRef)(null),
        i = (0, c.useRef)(new Map),
        a = (0, c.useRef)(e);
    return a.current = e, (0, c.useEffect)(() => {
        D(e, i.current)
    }, [e]), (0, c.useEffect)(() => {
        let e = r.current;
        if (!e) return;
        let t = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
            n = performance.now(),
            o = 0,
            c = () => {
                let r = e.clientWidth,
                    l = window.devicePixelRatio || 1,
                    u = Math.max(24, Math.min(56, r * 56 / s)) / 56;
                if (r > 0) {
                    let o = Math.round(r * l),
                        s = Math.max(1, Math.round(56 * u * l));
                    (e.width !== o || e.height !== s) && (e.width = o, e.height = s);
                    let c = e.getContext(`2d`);
                    c && (c.setTransform(u * l, 0, 0, u * l, 0, 0), E(c, t ? {
                        ...a.current,
                        speed: 0
                    } : a.current, i.current, 0, r / u, performance.now() - n))
                }
                o = requestAnimationFrame(c)
            };
        return c(), () => cancelAnimationFrame(o)
    }, []), (0, O.jsx)(`canvas`, {
        ref: r,
        role: `img`,
        "aria-label": n,
        "data-testid": `live-band`,
        className: `block w-full ${t}`,
        style: {
            height: `clamp(24px, 2.9167vw, 56px)`
        }
    })
}
export {
    y as a, w as c, h as d, m as f, S as i, b as l, g as m, D as n, T as o, f as p, E as r, C as s, k as t, x as u
};