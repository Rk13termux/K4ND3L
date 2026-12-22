import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t
} from "./jsx-runtime-BpzPEenQ.js";
import {
    m as n
} from "./locale-C6Q0WA3I.js";
import {
    a as r
} from "./i18n-2qSmU8WZ.js";
import {
    t as i
} from "./createLucideIcon-BIMOWRte.js";
var a = i(`pencil-line`, [
        [`path`, {
            d: `M13 21h8`,
            key: `1jsn5i`
        }],
        [`path`, {
            d: `m15 5 4 4`,
            key: `1mk7zo`
        }],
        [`path`, {
            d: `M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,
            key: `1a8usu`
        }]
    ]),
    o = e(t(), 1);

function s(e, t, n = !0) {
    let r = [],
        i = [];
    for (let e = 0; e < t.length; e++) {
        let n = t[e],
            a = n?.transcript.trim();
        !n || !a || (n.isFinal ? r : i).push(a)
    }
    let a = [...r, ...n ? i : []].join(` `);
    return [e.trim(), a].filter(Boolean).join(` `).replace(/\s+/g, ` `)
}

function c(e) {
    let {
        _intl: t,
        _tx: i
    } = r(), [a, c] = (0, o.useState)(!1), l = (0, o.useRef)(null), u = (0, o.useRef)(e);
    u.current = e;
    let d = (0, o.useRef)(``),
        f = () => {
            let e = l.current;
            e && (e.onresult = null, e.onerror = null, e.onend = null, e.abort(), l.current = null)
        };
    return (0, o.useEffect)(() => () => f(), []), {
        listening: a,
        toggle: (0, o.useCallback)(() => {
            if (l.current) {
                l.current.stop();
                return
            }
            let e = window,
                r = e.SpeechRecognition ?? e.webkitSpeechRecognition;
            if (!r) {
                u.current.onError?.(n.s0f9c3205334d);
                return
            }
            let i = u.current.value;
            d.current = i;
            let a = new r;
            a.lang = t, a.continuous = !1, a.interimResults = !0, a.onresult = e => {
                let t = Array.from(e.results, e => ({
                    isFinal: e.isFinal,
                    transcript: e[0]?.transcript ?? ``
                }));
                d.current = s(i, t, !1), u.current.onChange(s(i, t, !0))
            }, a.onerror = () => u.current.onError?.(n.sfbe00fc50222), a.onend = () => {
                l.current = null, c(!1), u.current.onChange(d.current);
                let e = u.current.inputRef?.current;
                e && requestAnimationFrame(() => {
                    e.focus();
                    let t = e.value.length;
                    e.setSelectionRange(t, t)
                })
            }, l.current = a, c(!0);
            try {
                a.start()
            } catch {
                f(), c(!1)
            }
        }, [t])
    }
}
export {
    a as n, c as t
};