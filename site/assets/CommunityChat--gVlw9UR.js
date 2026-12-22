import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    n as r,
    r as i
} from "./dist-u0zabGr-.js";
import {
    t as a
} from "./useServerFn-DeGsIdPT.js";
import {
    t as o
} from "./useQuery-DZX1ORc6.js";
import {
    t as s
} from "./useMutation-CPeVjqYG.js";
import {
    n as c
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    h as l,
    r as u
} from "./plans.functions-IsCUfBpa.js";
import {
    t as d
} from "./button-D_zBAAAP.js";
import {
    t as f
} from "./input-Dd2LDwMy.js";
import {
    t as p
} from "./use-profile-DHP0gbI3.js";
var m = e(t(), 1),
    h = n();

function g({
    academy: e,
    recipient: t,
    name: n = `Grupo Premium`
}) {
    let g = p().data?.user.id,
        _ = c(),
        v = a(u),
        y = a(l),
        [b, x] = (0, m.useState)(``),
        S = [`community-chat`, e, t],
        C = o({
            queryKey: S,
            queryFn: () => v({
                data: {
                    academy: e,
                    recipient: t
                }
            })
        });
    (0, m.useEffect)(() => {
        let n = i.channel(`community-${e}-${t??`group`}-${crypto.randomUUID()}`).on(`postgres_changes`, {
            event: `INSERT`,
            schema: `public`,
            table: `community_messages`,
            filter: `academy_id=eq.${e}`
        }, () => void _.invalidateQueries({
            queryKey: [`community-chat`, e, t]
        })).subscribe();
        return () => {
            i.removeChannel(n)
        }
    }, [e, t, _]);
    let w = s({
        mutationFn: () => y({
            data: {
                academy: e,
                recipient: t,
                body: b
            }
        }),
        onSuccess: () => {
            x(``), _.invalidateQueries({
                queryKey: S
            })
        },
        onError: e => r.error(e.message)
    });
    return (0, h.jsxs)(`section`, {
        className: `space-y-4`,
        children: [(0, h.jsx)(`h2`, {
            className: `text-lg font-semibold`,
            children: n
        }), (0, h.jsxs)(`div`, {
            className: `flex max-h-80 min-h-32 flex-col gap-3 overflow-y-auto rounded-xl border p-4`,
            children: [C.data?.map(e => (0, h.jsxs)(`div`, {
                className: `max-w-[85%] rounded-xl p-3 text-sm ${e.sender_id===g?`self-end bg-primary/15`:`self-start bg-muted`}`,
                children: [(0, h.jsx)(`p`, {
                    className: `whitespace-pre-wrap break-words`,
                    children: e.body
                }), (0, h.jsx)(`small`, {
                    className: `mt-1 block text-muted-foreground`,
                    children: e.sender_id === g ? `Tú` : `Mi comunidad`
                })]
            }, e.id)), !C.data?.length && (0, h.jsx)(`p`, {
                className: `text-sm text-muted-foreground`,
                children: `Aquí empieza la conversación.`
            })]
        }), (0, h.jsxs)(`form`, {
            className: `flex gap-2`,
            onSubmit: e => {
                e.preventDefault(), w.mutate()
            },
            children: [(0, h.jsx)(f, {
                "aria-label": `Mensaje para mi comunidad`,
                maxLength: 2e3,
                value: b,
                onChange: e => x(e.target.value),
                placeholder: `Escribe un mensaje`
            }), (0, h.jsx)(d, {
                disabled: !b.trim() || w.isPending,
                children: `Enviar`
            })]
        }), C.isError && (0, h.jsx)(`p`, {
            role: `alert`,
            children: `No se pudo cargar el chat.`
        })]
    })
}
export {
    g as t
};