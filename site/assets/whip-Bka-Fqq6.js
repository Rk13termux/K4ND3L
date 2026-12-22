import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    r
} from "./dist-u0zabGr-.js";
import {
    t as i
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as a
} from "./volume-2-BBXT4cnv.js";
import {
    t as o
} from "./button-D_zBAAAP.js";
var s = i(`hand`, [
        [`path`, {
            d: `M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2`,
            key: `1fvzgz`
        }],
        [`path`, {
            d: `M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2`,
            key: `1kc0my`
        }],
        [`path`, {
            d: `M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8`,
            key: `10h0bg`
        }],
        [`path`, {
            d: `M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15`,
            key: `1s1gnw`
        }]
    ]),
    c = e(t(), 1),
    l = `host`,
    u = 1e4,
    d = 4e3,
    f = 15e3,
    p = (e, t) => e < t;

function m(e) {
    return e.relay ? {
        relay: !1,
        reason: `relay_failed`
    } : e.hasTurn ? {
        relay: !0,
        reason: null
    } : {
        relay: !1,
        reason: `blocked`
    }
}

function h(e) {
    let t = e;
    return !t || typeof t != `object` || typeof t.from != `string` || t.from.length > 60 ? !1 : t.t === `hello` ? typeof t.name == `string` && t.name.length <= 80 && [`host`, `cohost`, `student`].includes(t.role) && typeof t.camera == `boolean` : t.t === `sdp` ? typeof t.to == `string` && typeof t.gen == `number` && !!t.description && (t.description.type === `offer` || t.description.type === `answer`) : t.t === `ice` ? typeof t.to == `string` && typeof t.gen == `number` && !!t.candidate : t.t === `drop` ? typeof t.id == `string` : t.t === `bye`
}
var g = class {
        options;
        links = new Map;
        channel = null;
        hello = null;
        closed = !1;
        self;
        constructor(e) {
            this.options = e, this.self = {
                ...e.self
            }
        }
        start() {
            let e = this.options.client.channel(`live-mesh-${this.options.key}`, {
                config: {
                    broadcast: {
                        self: !1
                    }
                }
            });
            this.channel = e, e.on(`broadcast`, {
                event: `sig`
            }, ({
                payload: e
            }) => {
                h(e) && this.receive(e)
            }), e.subscribe(e => {
                e === `SUBSCRIBED` && this.sayHello()
            }), this.hello = setInterval(() => {
                this.sayHello(), this.sweep()
            }, d)
        }
        setCamera(e) {
            this.self.camera = e, this.sayHello()
        }
        drop(e) {
            this.send({
                t: `drop`,
                from: this.self.id,
                id: e
            }), this.remove(e)
        }
        peers() {
            return [...this.links.values()].map(e => e.peer)
        }
        close() {
            if (this.closed) return;
            this.closed = !0, this.send({
                t: `bye`,
                from: this.self.id
            }), this.hello && clearInterval(this.hello);
            for (let e of [...this.links.keys()]) this.remove(e, !1);
            let e = this.channel;
            this.channel = null, e && this.options.client.removeChannel(e)
        }
        send(e) {
            this.channel?.send({
                type: `broadcast`,
                event: `sig`,
                payload: e
            })
        }
        sayHello() {
            this.closed || this.send({
                t: `hello`,
                from: this.self.id,
                name: this.self.name,
                role: this.self.role,
                camera: this.self.camera
            })
        }
        emit() {
            this.closed || this.options.onPeers(this.peers())
        }
        allowed(e) {
            return e !== this.self.id && (this.options.allow?.(e) ?? !0)
        }
        sweep() {
            let e = Date.now();
            for (let [t, n] of this.links) n.peer.state !== `connected` && e - n.seen > f && this.remove(t)
        }
        remove(e, t = !0) {
            let n = this.links.get(e);
            n && (n.timer && clearTimeout(n.timer), n.pc?.close(), n.pc = null, this.links.delete(e), t && this.emit())
        }
        link(e, t) {
            let n = this.links.get(e);
            if (!n) {
                if (this.links.size >= 3) return null;
                n = {
                    peer: {
                        id: e,
                        name: t?.name ?? ``,
                        role: t?.role ?? (e === `host` ? `host` : `student`),
                        camera: t?.camera ?? !1,
                        state: `connecting`,
                        reason: null,
                        relay: !1,
                        stream: new MediaStream
                    },
                    pc: null,
                    gen: 0,
                    pending: [],
                    timer: null,
                    seen: Date.now()
                }, this.links.set(e, n)
            }
            return t && (n.peer = {
                ...n.peer,
                name: t.name,
                role: t.role,
                camera: t.camera
            }), n.seen = Date.now(), n
        }
        async receive(e) {
            if (this.closed || e.from === this.self.id) return;
            if (e.t === `bye`) {
                this.remove(e.from);
                return
            }
            if (e.t === `drop`) {
                if (e.from === `host`) {
                    if (e.id === this.self.id) return;
                    this.remove(e.id)
                }
                return
            }
            if (!this.allowed(e.from)) return;
            if (e.t === `hello`) {
                let t = this.links.has(e.from),
                    n = this.link(e.from, e);
                if (!n) return;
                this.emit(), t || (this.sayHello(), p(this.self.id, e.from) && await this.offer(n, !1));
                return
            }
            if (e.to !== this.self.id) return;
            let t = this.link(e.from);
            if (t) try {
                if (e.t === `sdp`)
                    if (e.description.type === `offer`) {
                        let n = this.connect(t, e.gen, e.relay);
                        await n.setRemoteDescription(e.description), await this.flush(t), await n.setLocalDescription(await n.createAnswer()), this.send({
                            t: `sdp`,
                            from: this.self.id,
                            to: t.peer.id,
                            gen: t.gen,
                            relay: e.relay,
                            description: n.localDescription.toJSON()
                        })
                    } else t.pc && e.gen === t.gen && t.pc.signalingState === `have-local-offer` && (await t.pc.setRemoteDescription(e.description), await this.flush(t));
                else e.gen === t.gen && t.pc && (t.pc.remoteDescription ? await t.pc.addIceCandidate(e.candidate) : t.pending.push(e.candidate))
            } catch (e) {
                console.error(`live mesh`, e instanceof Error ? e.message : e)
            }
        }
        async flush(e) {
            let t = e.pending;
            e.pending = [];
            for (let n of t) try {
                await e.pc?.addIceCandidate(n)
            } catch {}
        }
        connect(e, t, n) {
            e.timer && clearTimeout(e.timer), e.pc?.close(), e.gen = t, e.pending = [];
            let r = new MediaStream;
            e.peer = {
                ...e.peer,
                state: `connecting`,
                relay: n,
                stream: r
            };
            let i = new RTCPeerConnection({
                iceServers: this.options.iceServers,
                iceTransportPolicy: n ? `relay` : `all`,
                bundlePolicy: `max-bundle`
            });
            e.pc = i;
            let a = this.options.localStream(e.peer);
            for (let e of a.getTracks()) i.addTrack(e, a);
            return i.addEventListener(`icecandidate`, n => {
                n.candidate && e.pc === i && this.send({
                    t: `ice`,
                    from: this.self.id,
                    to: e.peer.id,
                    gen: t,
                    candidate: n.candidate.toJSON()
                })
            }), i.addEventListener(`track`, t => {
                e.pc === i && (r.getTracks().includes(t.track) || r.addTrack(t.track), e.peer = {
                    ...e.peer,
                    stream: r
                }, this.emit())
            }), i.addEventListener(`connectionstatechange`, () => {
                e.pc === i && (i.connectionState === `connected` ? (e.timer && clearTimeout(e.timer), e.timer = null, e.peer = {
                    ...e.peer,
                    state: `connected`,
                    reason: null
                }, this.emit()) : (i.connectionState === `failed` || i.connectionState === `disconnected`) && (e.peer = {
                    ...e.peer,
                    state: `lost`
                }, this.emit(), e.timer ||= setTimeout(() => this.retry(e), i.connectionState === `failed` ? 500 : 4e3)))
            }), e.timer = setTimeout(() => this.retry(e), u), this.emit(), i
        }
        retry(e) {
            if (e.timer = null, this.closed || this.links.get(e.peer.id) !== e || e.pc?.connectionState === `connected`) return;
            let t = m({
                relay: e.peer.relay,
                hasTurn: this.options.hasTurn
            });
            e.peer = {
                ...e.peer,
                state: `lost`,
                reason: t.reason ?? e.peer.reason
            }, this.emit(), p(this.self.id, e.peer.id) ? this.offer(e, t.relay) : e.timer = setTimeout(() => this.retry(e), u)
        }
        async offer(e, t) {
            try {
                let n = this.connect(e, e.gen + 1, t);
                await n.setLocalDescription(await n.createOffer()), this.send({
                    t: `sdp`,
                    from: this.self.id,
                    to: e.peer.id,
                    gen: e.gen,
                    relay: t,
                    description: n.localDescription.toJSON()
                })
            } catch (e) {
                console.error(`live mesh offer`, e instanceof Error ? e.message : e)
            }
        }
    },
    _ = n();

function v(e) {
    let [t, n] = (0, c.useState)([]), i = (0, c.useRef)(null), a = (0, c.useRef)(e);
    a.current = e;
    let o = e ? `${e.key}:${e.self.id}` : ``;
    return (0, c.useEffect)(() => {
        let e = a.current;
        if (!e) return;
        let t = new g({
            client: r,
            key: e.key,
            self: e.self,
            iceServers: e.iceServers,
            hasTurn: e.hasTurn,
            localStream: e => a.current?.localStream(e) ?? new MediaStream,
            allow: e => a.current?.allow?.(e) ?? !0,
            onPeers: n
        });
        return i.current = t, t.start(), () => {
            i.current = null, t.close(), n([])
        }
    }, [o]), {
        peers: t,
        mesh: i
    }
}

function y(e, t) {
    return !e || e.state === `connecting` ? {
        label: t.meshConnecting,
        detail: e?.reason === `blocked` ? t.meshBlocked : e?.reason === `relay_failed` ? t.meshRelayFailed : null,
        tone: `wait`
    } : e.state === `connected` ? {
        label: e.relay ? `${t.meshConnected} · ${t.meshRelay}` : t.meshConnected,
        detail: null,
        tone: `ok`
    } : {
        label: t.meshLost,
        detail: e.reason === `blocked` ? t.meshBlocked : e.reason === `relay_failed` ? t.meshRelayFailed : null,
        tone: `bad`
    }
}

function b({
    peer: e,
    video: t = !1,
    muted: n = !1,
    className: r,
    onBlocked: i,
    testId: a
}) {
    let o = (0, c.useRef)(null),
        s = e.stream.getTracks().map(e => e.id).join(`,`);
    return (0, c.useEffect)(() => {
        let t = o.current;
        t && (t.srcObject !== e.stream && (t.srcObject = e.stream), t.play().then(() => i?.(!1)).catch(e => {
            e?.name === `NotAllowedError` && i?.(!0)
        }))
    }, [e.stream, s]), (0, _.jsx)(`video`, {
        ref: o,
        "data-testid": a,
        "data-peer": e.id,
        playsInline: !0,
        autoPlay: !0,
        muted: n,
        "aria-hidden": !t,
        className: t ? r : `hidden`
    })
}

function x({
    blocked: e,
    label: t,
    hint: n,
    onEnabled: r
}) {
    return e ? (0, _.jsxs)(`div`, {
        role: `alert`,
        className: `fixed inset-x-0 top-16 z-[95] mx-auto flex w-fit max-w-[calc(100vw-2rem)] flex-wrap items-center gap-3 rounded-xl border border-gold bg-card px-4 py-3 text-sm shadow-card`,
        children: [(0, _.jsx)(`span`, {
            children: n
        }), (0, _.jsxs)(o, {
            size: `sm`,
            onClick: () => {
                document.querySelectorAll(`video[data-peer]`).forEach(e => {
                    e.play().catch(() => void 0)
                }), r()
            },
            children: [(0, _.jsx)(a, {
                className: `h-4 w-4`
            }), t]
        })]
    }) : null
}
var S = 5e3,
    C = 12e3,
    w = .03;

function T(e) {
    return e > S
}

function E(e) {
    return e.muted || e.volume <= 0
}

function D(e) {
    if (e.reconnecting) return [`reconnecting`];
    let t = [];
    return e.soundOff && !e.silenced && t.push(`sound`), e.hostMuted && t.push(`hostMuted`), t
}

function O(e) {
    return e.muted && e.mutedForMs > 6e4 && e.sinceVoiceMs !== null && e.sinceVoiceMs <= 5e3
}
var k = [{
    urls: `stun:stun.cloudflare.com:3478`
}];

function A(e, t = 2500) {
    return e.iceGatheringState === `complete` ? Promise.resolve() : new Promise(n => {
        let r = () => {
                e.removeEventListener(`icegatheringstatechange`, i), n()
            },
            i = () => {
                e.iceGatheringState === `complete` && r()
            };
        e.addEventListener(`icegatheringstatechange`, i), setTimeout(r, t)
    })
}
async function j(e, t, n) {
    await e.setLocalDescription(await e.createOffer()), await A(e);
    let r = await n(t, {
        method: `POST`,
        headers: {
            "Content-Type": `application/sdp`
        },
        body: e.localDescription?.sdp ?? ``
    });
    if (!r.ok) throw Error(`webrtc_${r.status}`);
    await e.setRemoteDescription({
        type: `answer`,
        sdp: await r.text()
    });
    let i = r.headers.get(`Location`);
    return i ? new URL(i, t).toString() : null
}
async function M(e, t, n, r = fetch) {
    let i = new RTCPeerConnection({
        iceServers: k,
        bundlePolicy: `max-bundle`
    });
    n && i.addEventListener(`connectionstatechange`, () => n(i.connectionState));
    for (let e of t.getTracks()) i.addTransceiver(e, {
        direction: `sendonly`,
        streams: [t]
    });
    let a = null;
    try {
        a = await j(i, e, r)
    } catch (e) {
        throw i.close(), e
    }
    return {
        pc: i,
        close: () => {
            a && r(a, {
                method: `DELETE`
            }).catch(() => void 0), i.close()
        }
    }
}
async function N(e, t, n, r = fetch) {
    let i = new RTCPeerConnection({
            iceServers: k,
            bundlePolicy: `max-bundle`
        }),
        a = new MediaStream;
    i.addTransceiver(`video`, {
        direction: `recvonly`
    }), i.addTransceiver(`audio`, {
        direction: `recvonly`
    }), i.addEventListener(`track`, e => {
        a.addTrack(e.track), t(a)
    }), n && i.addEventListener(`connectionstatechange`, () => n(i.connectionState));
    let o = null;
    try {
        o = await j(i, e, r)
    } catch (e) {
        throw i.close(), e
    }
    return {
        pc: i,
        close: () => {
            o && r(o, {
                method: `DELETE`
            }).catch(() => void 0), i.close()
        }
    }
}
export {
    D as a, E as c, y as d, v as f, w as i, b as l, s as m, M as n, O as o, l as p, C as r, T as s, N as t, x as u
};