import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    s as r
} from "./dist-u0zabGr-.js";
import {
    t as i
} from "./useQuery-DZX1ORc6.js";
import {
    a
} from "./i18n-2qSmU8WZ.js";
import {
    t as o
} from "./preload-helper-Czpn1I53.js";
import {
    t as s
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as c
} from "./utils-B6KiDbIe.js";
import {
    n as l,
    r as u,
    t as d
} from "./popover-Dxme93em.js";
var f = s(`smile`, [
        [`circle`, {
            cx: `12`,
            cy: `12`,
            r: `10`,
            key: `1mglay`
        }],
        [`path`, {
            d: `M8 14s1.5 2 4 2 4-2 4-2`,
            key: `1y1vjs`
        }],
        [`line`, {
            x1: `9`,
            x2: `9.01`,
            y1: `9`,
            y2: `9`,
            key: `yxxnd0`
        }],
        [`line`, {
            x1: `15`,
            x2: `15.01`,
            y1: `9`,
            y2: `9`,
            key: `1p4y9e`
        }]
    ]),
    p = e(t(), 1),
    m = e(r(), 1),
    h = [`🚀`, `📈`, `📉`, `🔥`, `💰`, `✅`, `❌`, `👏`, `🙌`, `🐂`, `🐻`, `💪`],
    g = [0, 1, 3, 4, 5, 6, 7, 8, 9],
    _ = e => e.normalize(`NFD`).replace(/[\u0300-\u036f]/g, ``).toLowerCase().trim();

function v(e, t, n, r, i = 1 / 0) {
    let a = Math.max(0, Math.min(n ?? e.length, e.length)),
        o = Math.max(a, Math.min(r ?? a, e.length)),
        s = e.slice(0, a) + t + e.slice(o);
    return s.length > i ? {
        text: e,
        caret: o
    } : {
        text: s,
        caret: a + t.length
    }
}

function y(e) {
    return e.filter(e => e.group !== void 0 && e.group !== 2)
}

function b(e, t) {
    let n = _(t).split(/\s+/).filter(Boolean);
    return n.length ? y(e).filter(e => {
        let t = _([e.label, ...e.tags ?? []].join(` `));
        return n.every(e => t.includes(e))
    }) : []
}

function x(e) {
    let t = y(e);
    return g.map(e => ({
        group: e,
        items: t.filter(t => t.group === e)
    })).filter(e => e.items.length)
}
var S = {
    es: {
        open: `Emojis`,
        close: `Cerrar emojis`,
        search: `Buscar emoji`,
        quick: `Trading`,
        none: `Ningún emoji coincide.`,
        loading: `Cargando emojis…`,
        failed: `No se pudieron cargar todos los emojis.`,
        groups: {
            0: `Caritas y emociones`,
            1: `Personas y gestos`,
            3: `Animales y naturaleza`,
            4: `Comida y bebida`,
            5: `Viajes y lugares`,
            6: `Actividades`,
            7: `Objetos`,
            8: `Símbolos`,
            9: `Banderas`
        }
    },
    en: {
        open: `Emojis`,
        close: `Close emojis`,
        search: `Search emoji`,
        quick: `Trading`,
        none: `No emoji matches.`,
        loading: `Loading emojis…`,
        failed: `Not all emojis could be loaded.`,
        groups: {
            0: `Smileys and emotion`,
            1: `People and gestures`,
            3: `Animals and nature`,
            4: `Food and drink`,
            5: `Travel and places`,
            6: `Activities`,
            7: `Objects`,
            8: `Symbols`,
            9: `Flags`
        }
    },
    "pt-BR": {
        open: `Emojis`,
        close: `Fechar emojis`,
        search: `Buscar emoji`,
        quick: `Trading`,
        none: `Nenhum emoji encontrado.`,
        loading: `Carregando emojis…`,
        failed: `Não foi possível carregar todos os emojis.`,
        groups: {
            0: `Carinhas e emoções`,
            1: `Pessoas e gestos`,
            3: `Animais e natureza`,
            4: `Comida e bebida`,
            5: `Viagens e lugares`,
            6: `Atividades`,
            7: `Objetos`,
            8: `Símbolos`,
            9: `Bandeiras`
        }
    }
};
async function C(e) {
    return (e === `en` ? await o(() => import(`./compact-DCKl25B_.js`), []) : e === `pt-BR` ? await o(() => import(`./compact-Cu7E6qTr.js`), []) : await o(() => import(`./compact-DHvukJEc.js`), [])).default
}
var w = n(),
    T = {
        0: `😀`,
        1: `👋`,
        3: `🐶`,
        4: `🍔`,
        5: `✈️`,
        6: `⚽`,
        7: `💡`,
        8: `💟`,
        9: `🏁`
    },
    E = `grid h-9 w-9 place-items-center rounded-md text-xl leading-none hover:bg-muted focus-visible:bg-muted focus-visible:outline-none`;

function D({
    locale: e,
    onPick: t,
    className: n
}) {
    let r = S[e],
        [a, o] = (0, p.useState)(``),
        s = i({
            queryKey: [`emoji-list`, e],
            queryFn: () => C(e),
            staleTime: 1 / 0,
            gcTime: 1 / 0
        }),
        l = (0, p.useMemo)(() => x(s.data ?? []), [s.data]),
        u = (0, p.useMemo)(() => b(s.data ?? [], a), [s.data, a]),
        d = (0, p.useRef)(null),
        f = (e, n) => (0, w.jsx)(`button`, {
            type: `button`,
            title: n,
            "aria-label": n,
            className: E,
            onClick: () => t(e),
            children: e
        }, e);
    return (0, w.jsxs)(`div`, {
        "data-testid": `emoji-panel`,
        className: c(`flex min-h-0 flex-col gap-2 p-2`, n),
        children: [(0, w.jsx)(`input`, {
            type: `search`,
            value: a,
            onChange: e => o(e.target.value),
            placeholder: r.search,
            "aria-label": r.search,
            className: `h-9 w-full shrink-0 rounded-md border border-input bg-transparent px-3 text-base placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring md:text-sm`
        }), !a.trim() && (0, w.jsxs)(`div`, {
            className: `shrink-0`,
            children: [(0, w.jsx)(`p`, {
                className: `mb-1 px-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground`,
                children: r.quick
            }), (0, w.jsx)(`div`, {
                "data-testid": `emoji-quick`,
                className: `grid grid-cols-[repeat(auto-fill,minmax(2.25rem,1fr))]`,
                children: h.map(e => f(e, e))
            })]
        }), !a.trim() && l.length > 0 && (0, w.jsx)(`div`, {
            className: `flex shrink-0 justify-between gap-0.5 border-y border-border py-1`,
            role: `group`,
            "aria-label": r.open,
            children: l.map(e => (0, w.jsx)(`button`, {
                type: `button`,
                title: r.groups[e.group],
                "aria-label": r.groups[e.group],
                className: `grid h-8 min-w-0 flex-1 place-items-center rounded-md text-base hover:bg-muted`,
                onClick: () => d.current?.querySelector(`[data-group="${e.group}"]`)?.scrollIntoView({
                    block: `start`
                }),
                children: T[e.group]
            }, e.group))
        }), (0, w.jsxs)(`div`, {
            ref: d,
            "data-testid": `emoji-all`,
            className: `min-h-0 flex-1 overflow-y-auto overscroll-contain`,
            children: [s.isPending && (0, w.jsx)(`p`, {
                role: `status`,
                className: `p-2 text-xs text-muted-foreground`,
                children: r.loading
            }), s.isError && (0, w.jsx)(`p`, {
                role: `alert`,
                className: `p-2 text-xs text-muted-foreground`,
                children: r.failed
            }), a.trim() ? u.length ? (0, w.jsx)(`div`, {
                className: `grid grid-cols-[repeat(auto-fill,minmax(2.25rem,1fr))]`,
                children: u.map(e => f(e.unicode, e.label))
            }) : s.data ? (0, w.jsx)(`p`, {
                className: `p-2 text-xs text-muted-foreground`,
                children: r.none
            }) : null : l.map(e => (0, w.jsxs)(`section`, {
                "data-group": e.group,
                className: `[content-visibility:auto] [contain-intrinsic-size:auto_300px]`,
                children: [(0, w.jsx)(`h3`, {
                    className: `sticky top-0 bg-popover px-1 py-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground`,
                    children: r.groups[e.group]
                }), (0, w.jsx)(`div`, {
                    className: `grid grid-cols-[repeat(auto-fill,minmax(2.25rem,1fr))]`,
                    children: e.items.map(e => f(e.unicode, e.label))
                })]
            }, e.group))]
        })]
    })
}

function O({
    field: e,
    value: t,
    onChange: n,
    max: r,
    dock: i,
    disabled: o,
    className: s
}) {
    let {
        locale: h
    } = a(), g = S[h] ?? S.es, [_, y] = (0, p.useState)(!1), [b, x] = (0, p.useState)(!1);
    (0, p.useEffect)(() => {
        let e = window.matchMedia(`(max-width: 639.98px)`),
            t = () => x(e.matches);
        return t(), e.addEventListener(`change`, t), () => e.removeEventListener(`change`, t)
    }, []), (0, p.useEffect)(() => {
        o && y(!1)
    }, [o]);
    let C = b && !!i;
    (0, p.useEffect)(() => {
        let t = e.current;
        if (!_ || !C || !t) return;
        let n = () => y(!1);
        return t.addEventListener(`focus`, n), () => t.removeEventListener(`focus`, n)
    }, [_, C, e]);
    let T = () => {
            _ ? (y(!1), e.current?.focus()) : (e.current?.blur(), y(!0))
        },
        E = i => {
            let a = e.current,
                o = v(t, i, a?.selectionStart ?? null, a?.selectionEnd ?? null, r);
            n(o.text), requestAnimationFrame(() => {
                try {
                    e.current?.setSelectionRange(o.caret, o.caret)
                } catch {}
            })
        },
        O = (0, w.jsx)(`button`, {
            type: `button`,
            "data-testid": `emoji-button`,
            disabled: o,
            "aria-label": _ ? g.close : g.open,
            title: g.open,
            "aria-expanded": _,
            className: c(`grid h-9 w-9 shrink-0 place-items-center rounded-md text-muted-foreground hover:text-foreground disabled:opacity-50`, _ && `text-primary`, s),
            ...C ? {
                onClick: T
            } : {},
            children: (0, w.jsx)(f, {
                className: `h-5 w-5`,
                "aria-hidden": `true`
            })
        });
    return C && i ? (0, w.jsxs)(w.Fragment, {
        children: [O, _ && (0, m.createPortal)((0, w.jsx)(D, {
            locale: h,
            onPick: E,
            className: `h-[40dvh] max-h-[40dvh] min-h-0 shrink border-t border-border bg-popover text-popover-foreground`
        }), i)]
    }) : (0, w.jsxs)(d, {
        open: _,
        onOpenChange: y,
        children: [(0, w.jsx)(u, {
            asChild: !0,
            children: O
        }), (0, w.jsx)(l, {
            side: `top`,
            align: `end`,
            className: `h-[360px] w-[min(340px,calc(100vw-1rem))] p-0`,
            onCloseAutoFocus: t => {
                t.preventDefault(), e.current?.focus()
            },
            children: (0, w.jsx)(D, {
                locale: h,
                onPick: E,
                className: `h-full`
            })
        })]
    })
}
export {
    O as t
};