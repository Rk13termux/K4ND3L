import {
    n as e,
    t
} from "./createServerFn-1WoW48TW.js";
import {
    t as n
} from "./auth-middleware-JDjVgB0Q.js";
var r = t({
        method: `POST`
    }).middleware([n]).handler(e(`07b17b2f9e7cbedb6389ccd3472c63f2e69868973d813f61d0554fd4c841fbff`)),
    i = t({
        method: `GET`
    }).middleware([n]).handler(e(`7764ea5c2cc7d4810b6d23f81a859acaa58c78a93d09eae7db523020c8877051`)),
    a = {
        zonas: `builtin:vigia-zonas`,
        auto: `builtin:vigia-zonas-auto`,
        entrada: `builtin:vigia-entrada`,
        bloques: `builtin:vigia-bloques-fvg`,
        ola: `builtin:vigia-ola`,
        elastico: `builtin:vigia-elastico`
    },
    o = Object.values(a),
    s = e => typeof e == `string` && o.includes(e),
    c = (e, t, n) => ({
        default: e,
        label: t,
        kind: `color`,
        local: !0,
        ...n ? {
            retired: n
        } : {}
    }),
    l = (e, t = !0) => ({
        default: t,
        label: e,
        kind: `boolean`
    }),
    u = (e, t, n = 20) => ({
        default: t,
        label: e,
        kind: `int`,
        min: 0,
        max: n
    }),
    d = (e, t) => ({
        default: e,
        label: `Margen derecha`,
        kind: `int`,
        min: 0,
        max: 200,
        ...t ? {
            local: !0
        } : {}
    }),
    f = e => ({
        default: e,
        label: `Avisar al cierre de vela`,
        kind: `boolean`,
        local: !0
    }),
    p = [`M1`, `M5`, `M15`, `M30`, `H1`, `H4`, `D1`, `W1`],
    m = {
        value: `CURRENT`,
        label: `Automático`
    },
    h = {
        [a.zonas]: {
            TF_Mayor: {
                default: `H1`,
                label: `Marco mayor`,
                kind: `choice`,
                options: p
            },
            ZonasDelGrafico: l(`Zonas del gráfico`),
            ZonasMayor: l(`Zonas del marco mayor`),
            ZonasFuertes: l(`Zonas fuertes`),
            LineasDelGrafico: l(`Líneas del gráfico`),
            LineasMayor: l(`Líneas del marco mayor`),
            MaxZonas: u(`Zonas a mostrar`, 3),
            MostrarRotas: l(`Mostrar zonas pasadas`),
            MaxRotas: u(`Zonas pasadas a mostrar`, 3),
            MaxFuertes: u(`Zonas fuertes a mostrar`, 3),
            MaxLineas: u(`Líneas a mostrar`, 1),
            MostrarLineasRotas: l(`Mostrar líneas pasadas`),
            MaxLineasRotas: u(`Líneas pasadas a mostrar`, 1),
            VelasAdelante: d(20, !1),
            Etiquetas: l(`Etiquetas`),
            ColorSoporte: c(`#16a34a`, `Color soporte`),
            ColorResistencia: c(`#dc2626`, `Color resistencia`),
            ColorSoporteMayor: c(`#16a34a`, `Color soporte (marco mayor)`),
            ColorResistenciaMayor: c(`#dc2626`, `Color resistencia (marco mayor)`),
            ColorFuerte: c(`#8a8f98`, `Color zonas fuertes`),
            ColorLTBajista: c(`#40aaa0`, `Color línea bajista`),
            ColorLTAlcista: c(`#d27828`, `Color línea alcista`),
            ColorTexto: c(`#9aa0a8`, `Color etiquetas`)
        },
        [a.auto]: {
            MaxLineasResistencia: u(`Líneas de resistencia`, 2),
            MaxLineasSoporte: u(`Líneas de soporte`, 3),
            MargenDerecha: d(15, !0),
            ColorResistencia: c(`#2E8B57`, `Color resistencia`),
            ColorSoporte: c(`#D2691E`, `Color soporte`),
            ColorZonas: c(`#6b7280`, `Color zonas`)
        },
        [a.entrada]: {
            Avisar: f(!0),
            ColorCompra: c(`#3b82f6`, `Color compra`),
            ColorVenta: c(`#ef4444`, `Color venta`)
        },
        [a.bloques]: {
            MostrarBloques: l(`Mostrar bloques`),
            MostrarFVG: l(`Mostrar huecos de valor`),
            SoloFVGEnBloques: l(`Solo huecos dentro de bloques`, !1),
            MaximoPorLado: u(`Bloques por lado`, 3),
            MaximoHuecosPorLado: u(`Huecos por lado`, 3),
            MostrarRotos: l(`Mostrar bloques pasados`, !1),
            MostrarLlenados: l(`Mostrar huecos pasados`, !1),
            BorrarAlTocar: l(`Ocultar bloques ya tocados`, !1),
            RecortarAl50: l(`Recortar huecos a la mitad`),
            MarcoMayor: {
                default: `ninguno`,
                label: `Marco mayor`,
                kind: `choice`,
                options: [{
                    value: `ninguno`,
                    label: `Ninguno`
                }, ...p]
            },
            MargenDerecha: d(15, !0),
            ColorBloqueAlcista: c(`#0e603c`, `Color bloque alcista`, [`#16a34a`]),
            ColorBloqueBajista: c(`#0a422c`, `Color bloque bajista`, [`#0f766e`]),
            ColorHuecoAlcista: c(`#18408c`, `Color hueco alcista`, [`#3b82f6`]),
            ColorHuecoBajista: c(`#122c64`, `Color hueco bajista`, [`#1d4ed8`])
        },
        [a.ola]: {
            VerCinta: l(`Mostrar cinta`),
            VerEtiquetas: l(`Mostrar banderines`),
            EtiquetasMax: u(`Banderines a mostrar`, 40, 200),
            Lado: {
                default: `LADO_AMBOS`,
                label: `Señales`,
                kind: `choice`,
                options: [{
                    value: `LADO_AMBOS`,
                    label: `Compras y ventas`
                }, {
                    value: `LADO_COMPRAS`,
                    label: `Solo compras`
                }, {
                    value: `LADO_VENTAS`,
                    label: `Solo ventas`
                }]
            },
            MarcoMayor: {
                default: `CURRENT`,
                label: `Marco mayor`,
                kind: `choice`,
                options: [m, ...p]
            },
            Alertas: f(!1),
            ColorBuy: c(`#00AF5F`, `Color compra`),
            ColorSell: c(`#E12832`, `Color venta`)
        },
        [a.elastico]: {
            MaxSenales: u(`Señales a mostrar`, 8, 50),
            VelasAdelante: d(12, !1),
            Avisar: f(!0),
            ColorLinea: c(`#FFFFFF`, `Color línea`),
            ColorBase: c(`#1E90FF`, `Color base`),
            ColorNivel: c(`#FFA500`, `Color niveles`),
            ColorVenta: c(`#FF4500`, `Color venta`),
            ColorCompra: c(`#00FF00`, `Color compra`)
        }
    },
    g = {
        [a.entrada]: `Avisar`,
        [a.ola]: `Alertas`,
        [a.elastico]: `Avisar`
    },
    _ = [a.entrada, a.elastico],
    v = {
        [a.bloques]: 4,
        [a.elastico]: 2
    },
    y = e => typeof e == `string` ? e : e.value;

function b(e, t) {
    if (e.kind === `boolean`) return typeof t == `boolean` ? t : t === `true` || t !== `false` && e.default;
    if (e.kind === `color`) return typeof t == `string` && /^#[0-9a-fA-F]{6}$/.test(t) && !e.retired?.includes(t.toLowerCase()) ? t : e.default;
    if (e.kind === `choice`) return typeof t == `string` && (e.options ?? []).some(e => y(e) === t) ? t : e.default;
    let n = Number(t);
    if (t == null || t === `` || typeof t == `boolean` || !Number.isFinite(n)) return e.default;
    let r = Math.min(e.max ?? 2 ** 53 - 1, Math.max(e.min ?? 0, n));
    return e.kind === `int` ? Math.round(r) : r
}

function x(e, t, n) {
    return s(e) ? Object.fromEntries(Object.entries(h[e]).filter(([, e]) => !!e.local === n).map(([e, n]) => [e, b(n, t?.[e])])) : {}
}
var S = (e, t) => {
        let n = x(e, t, !1),
            r = s(e) ? v[e] : void 0;
        return r ? {
            ...n,
            _rev: r
        } : n
    },
    C = (e, t) => x(e, t, !0),
    w = Object.fromEntries(o.map(e => [e, {
        inputs: () => Object.fromEntries(Object.entries(h[e]).map(([e, {
            local: t,
            ...n
        }]) => [e, n])),
        start: () => Object.fromEntries(Object.entries(h[e]).map(([e, t]) => [e, t.default]))
    }])),
    T = e => e ? w[e] ?? null : null,
    E = {
        id: `tradecampus`,
        label: `TradeCampus`
    },
    D = e => `tc_${e}`,
    O = {
        "1m": `M1`,
        "2m": `M2`,
        "3m": `M3`,
        "5m": `M5`,
        "10m": `M10`,
        "15m": `M15`,
        "30m": `M30`,
        "1h": `H1`,
        "2h": `H2`,
        "4h": `H4`,
        "8h": `H8`,
        "1d": `D1`
    },
    k = 8;

function A(e) {
    let t = [];
    for (let n of e.split(`
`)) {
        let [e, r, i, a, o] = n.split(`|`).map(e => e.trim());
        if (!e || !/^[a-zA-Z_][a-zA-Z0-9_]{0,23}$/.test(e) || t.some(t => t.key === e)) continue;
        let s = Number(i);
        if (t.push({
                key: e,
                label: r || e,
                default: Number.isFinite(s) ? s : 0,
                ...a && Number.isFinite(Number(a)) ? {
                    min: Number(a)
                } : {},
                ...o && Number.isFinite(Number(o)) ? {
                    max: Number(o)
                } : {}
            }), t.length === 12) break
    }
    return t
}
var j = e => e.map(e => [e.key, e.label, e.default, e.min ?? ``, e.max ?? ``].join(` | `).replace(/( \| )+$/, ``)).join(`
`);

function M(e) {
    return Array.isArray(e) ? e.flatMap(e => {
        let t = e;
        return !t || typeof t.key != `string` || !Number.isFinite(Number(t.default)) ? [] : [{
            key: t.key,
            label: typeof t.label == `string` && t.label ? t.label : t.key,
            default: Number(t.default),
            ...Number.isFinite(t.min) ? {
                min: Number(t.min)
            } : {},
            ...Number.isFinite(t.max) ? {
                max: Number(t.max)
            } : {}
        }]
    }).slice(0, 12) : []
}

function N(e) {
    if (!e.trim()) return null;
    try {
        return Function(`bars`, `params`, `ta`, `"use strict";\n${e}`)
    } catch {
        return null
    }
}
var P = e => typeof e == `boolean` || typeof e == `number` && Number.isFinite(e) ? e : null;

function F(e, t, n, r) {
    let i;
    try {
        i = e(t, n, r)
    } catch {
        return {}
    }
    let a = Array.isArray(i) ? [
            [`value`, i]
        ] : i && typeof i == `object` ? Object.entries(i) : [],
        o = {};
    for (let [e, n] of a) !Array.isArray(n) || Object.keys(o).length === k || (o[e] = Array.from({
        length: t.length
    }, (e, t) => P(n[t])));
    return o
}
var I = {
        length: 0,
        time: [],
        open: [],
        high: [],
        low: [],
        close: [],
        volume: []
    },
    L = e => Object.fromEntries(e.map(e => [e.key, e.default])),
    R = e => T(e.code)?.start() ?? L(e.params);

function z(e, t) {
    if (e.source === `mt5`) {
        let t = (e.code ?? ``).split(`,`).map(e => e.trim()).filter(Boolean).slice(0, k);
        return t.length ? t : [`value`]
    }
    let n = N(e.code ?? ``);
    return n ? Object.keys(F(n, I, L(e.params), t)) : []
}
var B = /sell|venta|vender|down|short|baj|bear/i;

function V(e, t) {
    let n = t.map((t, n) => e === `histogram` ? {
            key: t,
            title: t,
            color: n,
            kind: `histogram`
        } : e === `arrows` ? {
            key: t,
            title: t,
            color: n,
            kind: `markers`,
            shape: B.test(t) ? `arrowDown` : `arrowUp`,
            position: B.test(t) ? `aboveBar` : `belowBar`
        } : {
            key: t,
            title: t,
            color: n,
            kind: `line`
        }),
        r = t[0],
        i = t[1];
    return {
        plots: n,
        fills: e === `zones` && r && i ? [{
            between: [r, i],
            color: 0,
            opacity: .15
        }] : []
    }
}
var H = new Map,
    U = (e, t, n) => `${e}|${t}|${n}`;

function W(e, t) {
    H.set(e, new Map(t.map(e => [e.time, e.values])))
}

function G(e, t, n) {
    let r = H.get(e);
    return Object.fromEntries(n.map((e, n) => [e, t.map(e => P(r?.get(e)?.[n]))]))
}

function K(e, t = Date.now()) {
    return !e || t - Date.parse(e) > 12e4
}

function q(e) {
    return [...new Set([e.name, e.id, e.id.replace(/^WT_/, ``), e.name.replace(/\s+/g, ``)])]
}

function J(e, t, n, r) {
    return n.filter(e => !e.locked).flatMap(n => {
        let i = T(n.code);
        if (i) try {
            return [{
                kind: `indicator`,
                plugin: e({
                    id: D(n.slug),
                    name: n.name,
                    shortName: n.name,
                    placement: `overlay`,
                    category: E,
                    inputs: i.inputs(),
                    plots: [{
                        key: `z`,
                        title: n.name,
                        color: 0,
                        kind: `line`
                    }],
                    calculate: e => ({
                        z: e.bars.time.map(() => null)
                    })
                })
            }]
        } catch {
            return []
        }
        let a = z(n, t);
        if (!a.length) return [];
        let o = n.source === `web` ? N(n.code ?? ``) : null,
            {
                plots: s,
                fills: c
            } = V(n.render, a),
            l = Object.fromEntries(n.params.map(e => [e.key, {
                default: e.default,
                label: e.label,
                ...e.min === void 0 ? {} : {
                    min: e.min
                },
                ...e.max === void 0 ? {} : {
                    max: e.max
                }
            }]));
        try {
            return [{
                kind: `indicator`,
                plugin: e({
                    id: D(n.slug),
                    name: n.name,
                    shortName: n.name,
                    placement: n.placement,
                    category: E,
                    inputs: l,
                    plots: s,
                    fills: c,
                    calculate: e => {
                        if (o) {
                            let t = F(o, e.bars, e.inputs, e.ta);
                            return Object.fromEntries(a.map(n => [n, t[n] ?? e.bars.time.map(() => null)]))
                        }
                        let t = r();
                        return G(U(n.slug, t.symbol, t.timeframe), e.bars.time, a)
                    }
                })
            }]
        } catch {
            return []
        }
    })
}
export {
    s as _, q as a, r as b, A as c, W as d, R as f, _ as g, g as h, U as i, M as l, J as m, K as n, L as o, D as p, N as r, j as s, O as t, F as u, C as v, i as x, S as y
};