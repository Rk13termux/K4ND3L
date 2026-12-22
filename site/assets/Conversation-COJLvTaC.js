import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t as r
} from "./send-ISLLsZFH.js";
import {
    t as i
} from "./EmojiPicker-tm7TECcO.js";
import {
    t as a
} from "./button-D_zBAAAP.js";
import {
    t as o
} from "./textarea-CgVLPPN2.js";
var s = e(t(), 1),
    c = n(),
    l = e => new Date(e).toLocaleString(`es-CO`, {
        day: `2-digit`,
        month: `2-digit`,
        hour: `2-digit`,
        minute: `2-digit`,
        timeZone: `America/Bogota`
    });

function u({
    lines: e,
    peer: t,
    sending: n,
    onSend: u,
    empty: d
}) {
    let [f, p] = (0, s.useState)(``), m = (0, s.useRef)(null), [h, g] = (0, s.useState)(null), _ = (0, s.useRef)(null);
    (0, s.useEffect)(() => {
        _.current?.scrollIntoView({
            block: `nearest`
        })
    }, [e.length]);
    let v = () => {
        let e = f.trim();
        !e || n || u(e).then(() => p(``)).catch(() => void 0)
    };
    return (0, c.jsxs)(`div`, {
        className: `flex min-h-0 flex-col gap-3`,
        children: [(0, c.jsxs)(`div`, {
            className: `flex max-h-[55svh] min-h-40 flex-col gap-3 overflow-y-auto rounded-xl border p-4`,
            role: `log`,
            "aria-label": `Conversación con ${t}`,
            "data-testid": `conversation`,
            children: [e.map(e => (0, c.jsxs)(`div`, {
                className: `max-w-[85%] rounded-xl p-3 text-sm ${e.mine?`self-end bg-primary/15`:`self-start bg-muted`}`,
                children: [(0, c.jsx)(`p`, {
                    className: `whitespace-pre-wrap break-words`,
                    children: e.body
                }), (0, c.jsxs)(`small`, {
                    className: `mt-1 block text-muted-foreground`,
                    children: [e.mine ? `Tú` : t, ` · `, l(e.at)]
                })]
            }, e.id)), !e.length && (0, c.jsx)(`p`, {
                className: `text-sm text-muted-foreground`,
                children: d
            }), (0, c.jsx)(`div`, {
                ref: _
            })]
        }), (0, c.jsxs)(`form`, {
            className: `grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2`,
            onSubmit: e => {
                e.preventDefault(), v()
            },
            children: [(0, c.jsxs)(`div`, {
                className: `relative min-w-0`,
                children: [(0, c.jsx)(o, {
                    ref: m,
                    className: `pr-11`,
                    rows: 2,
                    maxLength: 2e3,
                    value: f,
                    onChange: e => p(e.target.value),
                    onKeyDown: e => {
                        e.key === `Enter` && !e.shiftKey && (e.preventDefault(), v())
                    },
                    placeholder: `Escribe tu mensaje`,
                    "aria-label": `Mensaje para ${t}`
                }), (0, c.jsx)(i, {
                    className: `absolute bottom-1 right-1`,
                    field: m,
                    value: f,
                    onChange: p,
                    max: 2e3,
                    dock: h
                })]
            }), (0, c.jsxs)(a, {
                type: `submit`,
                disabled: !f.trim() || n,
                children: [(0, c.jsx)(r, {}), `Enviar`]
            })]
        }), (0, c.jsx)(`div`, {
            ref: g,
            className: `-mt-1 overflow-hidden rounded-xl border empty:hidden`
        })]
    })
}
export {
    u as t
};