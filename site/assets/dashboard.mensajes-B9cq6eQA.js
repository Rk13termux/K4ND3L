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
    t as l
} from "./message-circle-BQi9DCnG.js";
import {
    a as u,
    r as d
} from "./messages.functions-Fv778MiB.js";
import {
    t as f
} from "./Conversation-COJLvTaC.js";
var p = e(t(), 1),
    m = n();

function h() {
    let e = c(),
        t = a(d),
        n = a(u),
        h = o({
            queryKey: [`my-messages`],
            queryFn: () => t(),
            refetchInterval: 3e4
        }),
        g = h.data?.master?.academy;
    (0, p.useEffect)(() => {
        h.dataUpdatedAt && e.invalidateQueries({
            queryKey: [`messages-unread`]
        })
    }, [h.dataUpdatedAt, e]), (0, p.useEffect)(() => {
        if (!g) return;
        let t = i.channel(`my-messages-${g}-${crypto.randomUUID()}`).on(`postgres_changes`, {
            event: `INSERT`,
            schema: `public`,
            table: `community_messages`,
            filter: `academy_id=eq.${g}`
        }, () => void e.invalidateQueries({
            queryKey: [`my-messages`]
        })).subscribe();
        return () => {
            i.removeChannel(t)
        }
    }, [g, e]);
    let _ = s({
        mutationFn: e => n({
            data: {
                body: e
            }
        }),
        onSuccess: () => void e.invalidateQueries({
            queryKey: [`my-messages`]
        }),
        onError: e => r.error(e.message)
    });
    return (0, m.jsxs)(`section`, {
        className: `space-y-5`,
        "data-testid": `messages-page`,
        children: [(0, m.jsxs)(`header`, {
            children: [(0, m.jsx)(`span`, {
                className: `dash-label`,
                children: `TU MASTER`
            }), (0, m.jsxs)(`h1`, {
                className: `mt-1 flex items-center gap-2 text-2xl font-semibold`,
                children: [(0, m.jsx)(l, {
                    className: `h-6 w-6 text-primary`
                }), `Mensajes`]
            }), (0, m.jsx)(`p`, {
                className: `mt-1 text-sm text-muted-foreground`,
                children: h.data?.master ? `Conversación privada con ${h.data.master.name} · ${h.data.master.academyName}` : `Aquí lees lo que te escribe tu master y le respondes.`
            })]
        }), h.isPending ? (0, m.jsx)(`div`, {
            className: `h-40 animate-pulse rounded-xl bg-muted/40`
        }) : h.isError ? (0, m.jsx)(`p`, {
            role: `alert`,
            className: `text-sm text-destructive`,
            children: `No se pudieron leer tus mensajes.`
        }) : h.data.master ? (0, m.jsx)(`div`, {
            className: `dash-card p-5`,
            children: (0, m.jsx)(f, {
                lines: h.data.messages,
                peer: h.data.master.name,
                sending: _.isPending,
                onSend: e => _.mutateAsync(e),
                empty: `Tu master todavía no te ha escrito. Puedes escribirle tú primero.`
            })
        }) : (0, m.jsx)(`p`, {
            className: `dash-card p-5 text-sm text-muted-foreground`,
            children: `Todavía no tienes un master asignado.`
        })]
    })
}
var g = h;
export {
    g as component
};