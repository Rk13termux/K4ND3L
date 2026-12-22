import {
    m as e
} from "./locale-C6Q0WA3I.js";
import {
    t
} from "./preload-helper-Czpn1I53.js";
import {
    o as n
} from "./live-stream-YQNFf1qH.js";
var r = `https://unpkg.com/@ffmpeg/core@0.12.10/dist/esm`;

function i(e, t, n) {
    let r = [],
        i = ``;
    for (let a of t.split(/\s+/).filter(Boolean)) {
        let t = i ? `${i} ${a}` : a;
        e.measureText(t).width > n && i ? (r.push(i), i = a) : i = t
    }
    return i && r.push(i), r.slice(0, 4)
}
async function a(t, n) {
    let r = document.createElement(`canvas`);
    r.width = 1080, r.height = 1920;
    let a = r.getContext(`2d`);
    a.textAlign = `center`;
    let o = (e, t, n) => {
        let r = a.createLinearGradient(0, e, 0, e + t);
        r.addColorStop(+!n, `rgba(5,10,25,0.82)`), r.addColorStop(+!!n, `rgba(5,10,25,0)`), a.fillStyle = r, a.fillRect(0, e, 1080, t)
    };
    if (t && (o(0, 420, !0), a.font = `700 68px Sora, system-ui, sans-serif`, a.fillStyle = `#ffffff`, i(a, t, 940).forEach((e, t) => a.fillText(e, 540, 170 + t * 82))), n) {
        o(1440, 480, !1), a.font = `600 52px Sora, system-ui, sans-serif`;
        let e = i(a, n, 940);
        e.forEach((t, n) => {
            let r = 1760 - (e.length - 1 - n) * 66;
            a.fillStyle = `#ffffff`, a.fillText(t, 540, r)
        })
    }
    let s = await new Promise((t, n) => r.toBlob(r => r ? t(r) : n(Error(e.s0deb2212fc78)), `image/png`));
    return new Uint8Array(await s.arrayBuffer())
}
async function o(i) {
    let [{
        FFmpeg: o
    }, {
        fetchFile: s,
        toBlobURL: c
    }] = await Promise.all([t(() => import(`./esm-Dw8BTlmn.js`), []), t(() => import(`./esm-DnWjBR4N.js`), [])]), l = new o;
    i.onProgress?.(0, e.s0f7c31f01415), await l.load({
        coreURL: await c(`${r}/ffmpeg-core.js`, `text/javascript`),
        wasmURL: await c(`${r}/ffmpeg-core.wasm`, `application/wasm`)
    }), l.on(`progress`, ({
        progress: e
    }) => i.onProgress?.(Math.min(99, Math.round(e * 100)), `Generando clip…`)), i.onProgress?.(0, e.s47014febf605);
    let u;
    try {
        u = await s(i.sourceUrl)
    } catch {
        throw Error(e.sd5e29a752a99)
    }
    await l.writeFile(`in.mp4`, u), await l.writeFile(`overlay.png`, await a(i.title, i.text));
    let d = n(i.width, i.height);
    if (await l.exec([`-ss`, String(i.start), `-i`, `in.mp4`, `-i`, `overlay.png`, `-t`, String(i.end - i.start), `-filter_complex`, `[0:v]crop=${d.w}:${d.h}:${d.x}:${d.y},scale=1080:1920,setsar=1[v];[v][1:v]overlay=0:0[out]`, `-map`, `[out]`, `-map`, `0:a?`, `-c:v`, `libx264`, `-preset`, `ultrafast`, `-crf`, `26`, `-pix_fmt`, `yuv420p`, `-c:a`, `aac`, `-b:a`, `128k`, `-movflags`, `+faststart`, `out.mp4`]) !== 0) throw Error(e.s73ad2319c087);
    let f = await l.readFile(`out.mp4`);
    return l.terminate(), i.onProgress?.(100, `Listo`), new Blob([f], {
        type: `video/mp4`
    })
}
export {
    o as renderVerticalClip
};