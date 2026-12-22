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
} from "./link-7VJ9-hJf.js";
import {
    t as o
} from "./useServerFn-DeGsIdPT.js";
import {
    t as s
} from "./useQuery-DZX1ORc6.js";
import {
    t as c
} from "./useMutation-CPeVjqYG.js";
import {
    n as l
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    c as u,
    m as d
} from "./locale-C6Q0WA3I.js";
import {
    a as f
} from "./i18n-2qSmU8WZ.js";
import {
    t as p
} from "./panel-B45SdA5N.js";
import {
    t as m
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as h
} from "./calendar-days-bP68sD1I.js";
import {
    t as g
} from "./circle-x-DQeQ-d9w.js";
import {
    t as _
} from "./clock-DUr4FZmr.js";
import {
    t as v
} from "./copy-lYOH-T7J.js";
import {
    t as y
} from "./download-DxkM6OZh.js";
import {
    t as b
} from "./eye-off-BPJMWtys.js";
import {
    t as x
} from "./eye-C9KY8Gv7.js";
import {
    t as ee
} from "./info-CD5ZiUhJ.js";
import {
    t as te
} from "./lock-BRLSzuRK.js";
import {
    t as S
} from "./maximize-2-yH6rEZJG.js";
import {
    t as C
} from "./minus-BIf9XGJa.js";
import {
    t as ne
} from "./plus-BNl_c3MO.js";
import {
    t as w
} from "./refresh-cw-C8_ZnEoi.js";
import {
    t as T
} from "./shield-alert-DV3FW_he.js";
import {
    t as E
} from "./shield-check-D4pQgpzf.js";
import {
    t as D
} from "./sliders-horizontal-BF4Xx3EO.js";
import {
    t as O
} from "./wallet-Cws1vQEr.js";
import {
    t as k
} from "./button-D_zBAAAP.js";
import {
    t as A
} from "./input-Dd2LDwMy.js";
import {
    t as j
} from "./switch-8LafqpRW.js";
import {
    i as M,
    n as N,
    r as P,
    t as F
} from "./ea-contract-D6vzSvH2.js";
import {
    n as I
} from "./ea-sync-fstOSAP0.js";
import {
    i as L,
    n as R,
    r as re,
    t as z
} from "./risk-capital-Cuml9ery.js";
import {
    f as ie,
    s as ae
} from "./vigia.functions-Ddw26ghm.js";
import {
    n as B,
    o as V,
    r as H,
    t as U
} from "./dialog-sXLqhDea.js";
import {
    n as oe,
    t as se
} from "./StatCard-D2tzAnDU.js";
import {
    t as ce
} from "./ea-file.functions-Bn0XTF0h.js";
import {
    n as W,
    t as G
} from "./ea-version-CIhU4HOX.js";
import {
    i as K,
    n as le
} from "./ea.functions-B4Ubh8Ew.js";
import {
    i as ue
} from "./mt5-accounts-CJ1uXtiF.js";
import {
    t as de
} from "./use-account-choice-CoPfWvBo.js";
import {
    t as fe
} from "./AccountPicker-CP9ML1R5.js";
import {
    t as pe
} from "./vigia-tope.ex5.asset-CDXf6ooM.js";
import {
    t as me
} from "./EaEvents-CXp8cSUi.js";
import {
    t as q
} from "./lib-BeUXfaur.js";
var he = m(`calendar-range`, [
        [`rect`, {
            width: `18`,
            height: `18`,
            x: `3`,
            y: `4`,
            rx: `2`,
            key: `1hopcy`
        }],
        [`path`, {
            d: `M16 2v4`,
            key: `4m81vk`
        }],
        [`path`, {
            d: `M3 10h18`,
            key: `8toen8`
        }],
        [`path`, {
            d: `M8 2v4`,
            key: `1cmpym`
        }],
        [`path`, {
            d: `M17 14h-6`,
            key: `bkmgh3`
        }],
        [`path`, {
            d: `M13 18H7`,
            key: `bb0bb7`
        }],
        [`path`, {
            d: `M7 14h.01`,
            key: `1qa3f1`
        }],
        [`path`, {
            d: `M17 18h.01`,
            key: `1bdyru`
        }]
    ]),
    J = m(`image`, [
        [`rect`, {
            width: `18`,
            height: `18`,
            x: `3`,
            y: `3`,
            rx: `2`,
            ry: `2`,
            key: `1m3agn`
        }],
        [`circle`, {
            cx: `9`,
            cy: `9`,
            r: `2`,
            key: `af1f0g`
        }],
        [`path`, {
            d: `m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`,
            key: `1xmnt7`
        }]
    ]),
    Y = e(t(), 1),
    X = n();

function Z(e) {
    let t = Math.PI * (1 - e / 50);
    return {
        x: 140 + 110 * Math.cos(t),
        y: 140 - 110 * Math.sin(t)
    }
}

function Q(e, t) {
    let n = Z(e),
        r = Z(t);
    return `M ${n.x} ${n.y} A 110 110 0 0 1 ${r.x} ${r.y}`
}
var ge = [{
    from: 0,
    to: 5,
    tone: `stroke-risk-caution`
}, {
    from: 5,
    to: 10,
    tone: `stroke-risk-moderate`
}, {
    from: 10,
    to: 25,
    tone: `stroke-risk-warning`
}, {
    from: 25,
    to: 50,
    tone: `stroke-risk-danger`
}];

function _e({
    label: e,
    value: t,
    amount: n,
    onChange: r
}) {
    let {
        _tx: i,
        _intl: a,
        number: o,
        locale: s
    } = f(), c = (0, Y.useRef)(null), l = Z(t), u = {
        caution: `text-risk-caution`,
        moderate: `text-risk-moderate`,
        high: `text-risk-warning`,
        extreme: `text-risk-danger`
    } [R(t)], p = e => r(Math.min(50, Math.max(0, Math.round(e * 2) / 2)));

    function m(e) {
        let t = c.current?.getBoundingClientRect();
        if (!t) return;
        let n = (e.clientX - t.left) * 280 / t.width - 140,
            r = 140 - (e.clientY - t.top) * 170 / t.height;
        r < -12 || p((1 - Math.atan2(Math.max(0, r), n) / Math.PI) * 50)
    }

    function h(e) {
        let n = {
            ArrowRight: t + .5,
            ArrowUp: t + .5,
            ArrowLeft: t - .5,
            ArrowDown: t - .5,
            PageUp: t + 5,
            PageDown: t - 5,
            Home: 0,
            End: 50
        } [e.key];
        n !== void 0 && (e.preventDefault(), p(n))
    }
    return (0, X.jsxs)(`div`, {
        className: `dash-risk-arc my-4`,
        children: [(0, X.jsxs)(`div`, {
            className: `relative mx-auto aspect-[280/170] w-full max-w-[320px]`,
            children: [(0, X.jsxs)(`svg`, {
                ref: c,
                viewBox: `0 0 280 170`,
                role: `slider`,
                tabIndex: 0,
                "aria-label": i(e),
                "aria-valuemin": 0,
                "aria-valuemax": 50,
                "aria-valuenow": t,
                "aria-valuetext": t === 0 ? `Apagado` : `${t}% · ${n}`,
                className: `h-full w-full cursor-pointer touch-none select-none rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring ${u}`,
                onKeyDown: h,
                onPointerDown: e => {
                    e.currentTarget.focus(), e.currentTarget.setPointerCapture(e.pointerId), m(e)
                },
                onPointerMove: e => {
                    e.currentTarget.hasPointerCapture(e.pointerId) && m(e)
                },
                onPointerUp: e => {
                    e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId)
                },
                children: [(0, X.jsx)(`path`, {
                    d: Q(0, 50),
                    fill: `none`,
                    className: `stroke-muted`,
                    strokeWidth: 16,
                    strokeLinecap: `round`
                }), i(ge.map(e => {
                    let n = Math.min(t, e.to);
                    return n <= e.from ? null : (0, X.jsx)(`path`, {
                        d: Q(e.from, n),
                        fill: `none`,
                        className: e.tone,
                        strokeWidth: 10,
                        strokeLinecap: `butt`
                    }, e.from)
                })), (0, X.jsx)(`circle`, {
                    cx: l.x,
                    cy: l.y,
                    r: 12,
                    className: `fill-card stroke-current`,
                    strokeWidth: 3
                }), (0, X.jsx)(`circle`, {
                    cx: l.x,
                    cy: l.y,
                    r: 5,
                    className: `fill-current`
                })]
            }), (0, X.jsxs)(`div`, {
                className: `pointer-events-none absolute inset-x-10 bottom-7 text-center`,
                children: [(0, X.jsxs)(`p`, {
                    className: `font-mono text-3xl font-semibold ${u}`,
                    children: [i(t), `%`]
                }), (0, X.jsx)(`p`, {
                    className: `mt-2 break-words font-mono text-xs font-semibold text-gold`,
                    children: i(n)
                })]
            }), (0, X.jsxs)(`div`, {
                className: `pointer-events-none absolute inset-x-4 bottom-0 flex justify-between font-mono text-[10px] text-muted-foreground`,
                children: [(0, X.jsx)(`span`, {
                    children: `0 · apagado`
                }), (0, X.jsx)(`span`, {
                    children: `50%`
                })]
            })]
        }), (0, X.jsxs)(`div`, {
            className: `mt-2 flex justify-center gap-3`,
            children: [(0, X.jsx)(k, {
                size: `icon`,
                variant: `outline`,
                "aria-label": i(`Reducir ${e.toLowerCase()}`),
                title: i(d.s8926aacd152b),
                disabled: t === 0,
                onClick: () => p(t - .5),
                children: (0, X.jsx)(C, {
                    className: `h-4 w-4`
                })
            }), (0, X.jsx)(k, {
                size: `icon`,
                variant: `outline`,
                "aria-label": i(`Aumentar ${e.toLowerCase()}`),
                title: i(d.sef90f23270dd),
                disabled: t === 50,
                onClick: () => p(t + .5),
                children: (0, X.jsx)(ne, {
                    className: `h-4 w-4`
                })
            })]
        })]
    })
}
var ve = `### Antes de empezar

- Necesitas MetaTrader 5 en un computador con **Windows**. Desde el celular o la versión web no se puede instalar.
- El freno solo actúa mientras esa MetaTrader esté **abierta**. Si apagas el computador, no hay freno.
- Tu cuenta debe estar conectada en TradeCampus (arriba, en "Cuentas MT5").

### Paso 1 · Copia el asesor en MetaTrader

1. Descarga el archivo **Vigia_Tope.ex5** con el botón de arriba.
2. En MetaTrader 5 abre **Archivo → Abrir carpeta de datos**.
3. Entra a **MQL5** y luego a **Experts**. Pega ahí el archivo.
4. Vuelve a MetaTrader. En la ventana **Navegador** (Ctrl+N), haz clic derecho sobre **Asesores Expertos** y elige **Actualizar**. Debe aparecer **Vigia_Tope**.

### Paso 2 · Permite que el asesor se comunique con TradeCampus

1. Abre **Herramientas → Opciones** (Ctrl+O) y ve a la pestaña **Asesores Expertos**.
2. Marca **"Permitir WebRequest para las siguientes URL"**.
3. Haz doble clic en la línea verde **"añadir URL…"**, pega esta dirección y presiona Enter:
   \`https://traders.tradecampus.app\`
4. Presiona **Aceptar**.

Sin este paso el asesor no puede saber cuáles son tus topes ni si tu plan está activo.

### Paso 3 · Enciende el trading algorítmico

En la barra de arriba de MetaTrader, presiona el botón **Trading algorítmico** hasta que quede en verde. Sin eso el asesor puede ver que rompiste un tope, pero no puede cerrar las operaciones.

### Paso 4 · Pon el asesor en un gráfico con tu clave

1. Abre cualquier gráfico (no importa el instrumento: el freno vigila toda la cuenta).
2. Arrastra **Vigia_Tope** desde el Navegador hasta el gráfico.
3. En la pestaña **General**, marca **"Permitir comercio algorítmico"**.
4. En la pestaña **Parámetros de entrada**, haz doble clic en el valor de la primera fila, **"Tu clave de TradeCampus"**, y pega tu clave.
5. Presiona **Aceptar**.

Basta con un solo gráfico. No lo cierres: si cierras ese gráfico, el freno se apaga.

### Paso 5 · Comprueba que quedó funcionando

Arriba a la izquierda del gráfico debe aparecer:

> Vigía Tope · plan activo hasta (fecha)
> Freno ENCENDIDO

y debajo cuatro líneas (Hoy, Semana, Mes, Total) con lo que llevas usado de cada tope. Arriba a la derecha del gráfico, junto al nombre **Vigia_Tope**, el gorrito debe verse azul. En TradeCampus, el estado de tu cuenta cambia a **Freno activo** en menos de un minuto.

¿Quieres verlo sin que cierre nada? En los parámetros pon **"Modo prueba"** en \`true\`: el panel funciona igual, pero no cierra operaciones. Cuando estés conforme, vuelve a ponerlo en \`false\`.

## Si el panel muestra otra cosa

| El panel dice | Qué hacer |
|---|---|
| "pega tu clave de TradeCampus en los parámetros del asesor" | Falta la clave. Clic derecho en el gráfico → Lista de asesores → Propiedades → Parámetros de entrada. |
| "permite WebRequest para https://traders.tradecampus.app…" | Falta el paso 2. |
| "la clave no es válida: cópiala de nuevo desde TradeCampus" | Copia la clave otra vez con el botón de esta página. Si la regeneraste, la anterior deja de servir. |
| "esta cuenta no está conectada en tu TradeCampus" | Conecta primero esta cuenta en "Cuentas MT5", o revisa que estés en la cuenta correcta en MetaTrader. |
| "plan vencido: el freno está apagado. Renueva tu plan en TradeCampus" | Renueva tu plan. El asesor se enciende solo en unos minutos; no hay que reinstalar nada. |
| "ACTIVA el botón "Trading algorítmico"…" | Falta el paso 3, o no marcaste la casilla del paso 4.3. |
| No veo el panel | Puede estar detrás de los botones de compra y venta rápida. En los parámetros sube el valor de "Distancia del panel al borde de arriba". |
| "freno apagado en TradeCampus (solo muestra)" | El interruptor "Freno automático" de esta página está apagado. |
| "sin conexión con TradeCampus hace más de 72 h…" | Revisa tu internet y el paso 2. |

## Preguntas frecuentes

**¿Tengo que repetir esto cada mes?**
No. Se instala una vez. Mientras tu plan esté activo sigue funcionando, y si cambias tus topes en esta página el asesor los toma solo en unos minutos.

**¿Qué hace exactamente cuando llego a un tope?**
Cierra todas las posiciones abiertas de la cuenta, borra las órdenes pendientes y, hasta que empiece el siguiente periodo (día, semana o mes), cierra de inmediato cualquier operación nueva que abras.

**¿Puede abrir operaciones o mover mi dinero?**
No. Solo cierra. No abre operaciones, no pone stop ni objetivo, no retira ni transfiere.

**¿Qué pasa si se vence mi plan?**
El freno se apaga y el panel lo avisa. Nunca cierra operaciones por falta de pago.

**¿Funciona con el computador apagado o desde el celular?**
No. Necesita la MetaTrader del computador abierta. Si quieres que esté activo las 24 horas, MetaTrader ofrece un servidor de alquiler integrado (clic derecho sobre tu cuenta en el Navegador → "Registrar un servidor virtual"); es un servicio de MetaQuotes que se paga aparte.

**Subí mi tope y el asesor sigue con el anterior.**
Subir un tope o apagar el freno aplica desde el día siguiente. Bajarlo aplica de inmediato.

**¿Puedo ponerlo en varias cuentas?**
Sí, en cada cuenta que tengas conectada en TradeCampus. Se instala una vez por cada MetaTrader.
`,
    $ = {
        version: 1,
        asset_id: `187dfeae-5e2f-4548-b5a8-6e6ad05d0f15`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/187dfeae-5e2f-4548-b5a8-6e6ad05d0f15/1_carpeta_experts.png`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/187dfeae-5e2f-4548-b5a8-6e6ad05d0f15/1_carpeta_experts.png`,
        original_filename: `1_carpeta_experts.png`,
        size: 16485,
        content_type: `image/png`,
        created_at: `2026-11-14T03:09:32Z`
    },
    ye = {
        version: 1,
        asset_id: `e25ef87c-2f0b-44f4-8355-328b18ca9f63`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/e25ef87c-2f0b-44f4-8355-328b18ca9f63/2_permitir_direccion.png`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/e25ef87c-2f0b-44f4-8355-328b18ca9f63/2_permitir_direccion.png`,
        original_filename: `2_permitir_direccion.png`,
        size: 21142,
        content_type: `image/png`,
        created_at: `2026-11-14T03:09:35Z`
    },
    be = {
        version: 1,
        asset_id: `f7856375-a26f-4af2-9341-d7062254ef1d`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/f7856375-a26f-4af2-9341-d7062254ef1d/4_boton_trading_algoritmico.png`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/f7856375-a26f-4af2-9341-d7062254ef1d/4_boton_trading_algoritmico.png`,
        original_filename: `4_boton_trading_algoritmico.png`,
        size: 5538,
        content_type: `image/png`,
        created_at: `2026-11-14T03:09:38Z`
    },
    xe = {
        version: 1,
        asset_id: `7a56057b-9ecd-41fa-a1fd-78c5cd149b0e`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/7a56057b-9ecd-41fa-a1fd-78c5cd149b0e/3_parametros_clave.png`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/7a56057b-9ecd-41fa-a1fd-78c5cd149b0e/3_parametros_clave.png`,
        original_filename: `3_parametros_clave.png`,
        size: 12133,
        content_type: `image/png`,
        created_at: `2026-11-14T03:09:40Z`
    },
    Se = ve.split(/^### |^## /m).filter(Boolean).map(e => {
        let t = e.indexOf(`
`);
        return {
            title: e.slice(0, t).trim(),
            body: e.slice(t + 1).trim()
        }
    }),
    Ce = {
        "Paso 1": {
            url: $.url,
            width: 670,
            height: 228,
            alt: d.s52dfde0ce530
        },
        "Paso 2": {
            url: ye.url,
            width: 628,
            height: 422,
            alt: d.s7653dffe1476
        },
        "Paso 3": {
            url: be.url,
            width: 308,
            height: 87,
            alt: d.sfec690ecbe58
        },
        "Paso 4": {
            url: xe.url,
            width: 612,
            height: 287,
            alt: d.s23d21904be9f
        }
    },
    we = Se.find(e => e.title === d.s414cec46964b)?.body.split(`
`).filter(e => e.startsWith(`| `) && !e.startsWith(d.s994eac110682)).map(e => e.split(`|`).slice(1, -1).map(e => e.trim())) ?? [];

function Te({
    installed: e,
    active: t,
    licenseKey: n
}) {
    let {
        _tx: i,
        _intl: a,
        number: o,
        locale: s
    } = f(), [c, l] = (0, Y.useState)(!e), [u, p] = (0, Y.useState)(null);
    (0, Y.useEffect)(() => {
        t ? l(!1) : e || l(!0)
    }, [e, t]);
    async function m(e) {
        if (e) try {
            await navigator.clipboard.writeText(e), r.success(i(d.s9e417050324b))
        } catch {
            r.error(i(d.s01c6dfca9448))
        }
    }
    let h = e => (0, X.jsx)(q, {
        components: {
            p: ({
                children: e
            }) => (0, X.jsx)(`p`, {
                className: `my-2 leading-relaxed`,
                children: i(e)
            }),
            ol: ({
                children: e
            }) => (0, X.jsx)(`ol`, {
                className: `list-decimal space-y-2 pl-5`,
                children: i(e)
            }),
            ul: ({
                children: e
            }) => (0, X.jsx)(`ul`, {
                className: `list-disc space-y-2 pl-5`,
                children: i(e)
            }),
            blockquote: ({
                children: e
            }) => (0, X.jsx)(`blockquote`, {
                className: `my-3 border-l-4 border-profit bg-profit/5 px-4 py-2 text-foreground`,
                children: i(e)
            }),
            code: ({
                children: e
            }) => (0, X.jsx)(`code`, {
                className: `break-all font-mono text-primary`,
                children: i(e)
            })
        },
        children: i(e)
    });
    return (0, X.jsxs)(X.Fragment, {
        children: [(0, X.jsxs)(`details`, {
            open: c,
            onToggle: e => l(e.currentTarget.open),
            className: `mt-5 border-t pt-4 text-sm`,
            children: [(0, X.jsx)(`summary`, {
                className: `cursor-pointer font-semibold text-primary`,
                children: i(d.sd62bca8c98b1)
            }), (0, X.jsx)(`p`, {
                className: `my-4 font-semibold`,
                children: i(d.s84fc9e3f926e)
            }), (0, X.jsx)(`div`, {
                className: `divide-y`,
                children: i(Se.filter(e => e.title !== d.s414cec46964b && e.title !== d.sa4d114c5a916).map(e => {
                    let t = e.title.split(` · `)[0] ?? ``,
                        r = Ce[t];
                    return (0, X.jsxs)(`section`, {
                        className: `py-5`,
                        children: [(0, X.jsxs)(`div`, {
                            className: `mb-3 flex flex-wrap items-center justify-between gap-3`,
                            children: [(0, X.jsx)(`h3`, {
                                className: `font-semibold`,
                                children: e.title
                            }), i(t === d.sfdf39ced5e6b && (0, X.jsxs)(k, {
                                size: `sm`,
                                variant: `outline`,
                                onClick: () => m(`https://traders.tradecampus.app`),
                                children: [(0, X.jsx)(v, {
                                    className: `h-4 w-4`
                                }), i(d.sc14fb0e53a18)]
                            })), i(t === d.sd88392ae8ec2 && (0, X.jsxs)(k, {
                                size: `sm`,
                                variant: `outline`,
                                disabled: !n,
                                onClick: () => m(n),
                                children: [(0, X.jsx)(v, {
                                    className: `h-4 w-4`
                                }), i(d.s75db18678b21)]
                            }))]
                        }), (0, X.jsx)(`div`, {
                            className: `min-w-0 text-xs text-muted-foreground`,
                            children: i(h(e.body))
                        }), i(r && (0, X.jsx)(`figure`, {
                            className: `mt-4`,
                            children: (0, X.jsxs)(`button`, {
                                type: `button`,
                                "aria-label": i(`Ampliar captura: ${r.alt}`),
                                onClick: () => p(r),
                                className: `inline-flex max-w-full cursor-zoom-in flex-col items-start gap-2 text-left`,
                                children: [(0, X.jsx)(`img`, {
                                    src: r.url,
                                    alt: i(r.alt),
                                    width: r.width,
                                    height: r.height,
                                    loading: `lazy`,
                                    className: `h-auto max-w-full rounded-md border bg-card`
                                }), (0, X.jsxs)(`span`, {
                                    className: `flex items-center gap-1 text-xs text-primary sm:hidden`,
                                    children: [(0, X.jsx)(S, {
                                        className: `h-3 w-3`
                                    }), i(d.s4756a2ee86c2)]
                                })]
                            })
                        })), i(t === d.sc851a92ac93e && (0, X.jsxs)(`div`, {
                            className: `mt-4 flex min-h-28 items-center justify-center gap-3 rounded-md border border-dashed bg-muted/30 p-5 text-center text-xs text-muted-foreground`,
                            children: [(0, X.jsx)(J, {
                                className: `h-6 w-6 shrink-0`
                            }), (0, X.jsx)(`span`, {
                                children: i(d.s43d9c66cc30f)
                            })]
                        }))]
                    }, e.title)
                }))
            }), (0, X.jsxs)(`details`, {
                className: `border-t py-4`,
                children: [(0, X.jsx)(`summary`, {
                    className: `cursor-pointer font-semibold`,
                    children: i(d.s414cec46964b)
                }), (0, X.jsx)(`dl`, {
                    className: `mt-3 divide-y`,
                    children: i(we.map(([e, t]) => (0, X.jsxs)(`div`, {
                        className: `grid gap-2 py-3 text-xs sm:grid-cols-2`,
                        children: [(0, X.jsx)(`dt`, {
                            className: `font-medium`,
                            children: i(e)
                        }), (0, X.jsx)(`dd`, {
                            className: `text-muted-foreground`,
                            children: i(t)
                        })]
                    }, e)))
                })]
            }), (0, X.jsxs)(`details`, {
                className: `border-t py-4`,
                children: [(0, X.jsx)(`summary`, {
                    className: `cursor-pointer font-semibold`,
                    children: i(d.sa4d114c5a916)
                }), (0, X.jsx)(`div`, {
                    className: `mt-3 text-xs text-muted-foreground`,
                    children: i(h(Se.find(e => e.title === d.sa4d114c5a916)?.body ?? ``))
                })]
            }), (0, X.jsx)(`p`, {
                className: `mt-3 text-xs text-muted-foreground`,
                children: i(d.s5165e5e77ebb)
            })]
        }), (0, X.jsx)(U, {
            open: u !== null,
            onOpenChange: e => {
                e || p(null)
            },
            children: (0, X.jsx)(B, {
                className: `max-h-[95vh] w-[96vw] max-w-5xl overflow-auto p-4 sm:p-6`,
                children: i(u && (0, X.jsxs)(X.Fragment, {
                    children: [(0, X.jsx)(V, {
                        className: `pr-8 text-sm`,
                        children: i(u.alt)
                    }), (0, X.jsx)(H, {
                        className: `sr-only`,
                        children: i(d.s32e59468e559)
                    }), (0, X.jsx)(`img`, {
                        src: u.url,
                        alt: i(u.alt),
                        width: u.width,
                        height: u.height,
                        className: `mx-auto h-auto max-h-[80vh] w-auto max-w-full rounded-md border object-contain`
                    })]
                }))
            })
        })]
    })
}

function Ee({
    enabled: e,
    onEnabledChange: t
}) {
    let {
        _tx: n,
        _intl: i,
        number: m,
        locale: g
    } = f(), _ = o(le), ee = o(K), te = l(), [S, C] = (0, Y.useState)(!1), ne = o(ce), T = s({
        queryKey: [`ea-file`],
        queryFn: () => ne(),
        staleTime: 18e5
    }), [D, O] = (0, Y.useState)(!1), {
        data: A,
        isError: M
    } = s({
        queryKey: [`ea-panel`, `v2`],
        queryFn: () => _()
    }), F = c({
        mutationFn: () => ee(),
        onSuccess: () => {
            O(!1), te.invalidateQueries({
                queryKey: [`ea-panel`, `v2`]
            }), r.success(n(d.s0181bab27a74))
        },
        onError: e => r.error(n(e.message))
    }), L = p(g).brake, R = W(A?.accounts ?? []), re = R ? u(I(R.lastSync).online ? L.active : L.offline, {
        v: R.version
    }) : L.unknown, z = G(R?.version, T.data?.version);
    return (0, X.jsxs)(`section`, {
        "aria-label": n(d.sb11208b04031),
        className: `mt-10 border-y border-primary/30 bg-primary/5 px-4 pt-6 pb-28 sm:px-6`,
        children: [(0, X.jsxs)(`div`, {
            className: `flex flex-col justify-between gap-5 sm:flex-row sm:items-center`,
            children: [(0, X.jsxs)(`div`, {
                children: [(0, X.jsxs)(`p`, {
                    className: `flex items-center gap-2 text-lg font-semibold`,
                    children: [(0, X.jsx)(E, {
                        className: `h-6 w-6 text-primary`
                    }), (0, X.jsxs)(`span`, {
                        className: `min-w-0`,
                        children: [L.title, A ? ` · ${re}` : ``]
                    })]
                }), (0, X.jsx)(`p`, {
                    className: `mt-2 text-sm text-muted-foreground`,
                    children: n(d.s8551b11574e5)
                }), T.data?.version && (0, X.jsx)(`p`, {
                    className: `mt-1 text-xs text-muted-foreground`,
                    children: u(L.current, {
                        v: T.data.version
                    })
                })]
            }), (0, X.jsx)(k, {
                asChild: !0,
                className: `shrink-0`,
                children: (0, X.jsxs)(`a`, {
                    href: T.data?.url ?? pe.url,
                    download: T.data?.name ?? `Vigia_Tope.ex5`,
                    children: [(0, X.jsx)(y, {
                        className: `h-4 w-4`
                    }), n(d.s956be9380daa)]
                })
            })]
        }), z && T.data?.version && (0, X.jsxs)(`div`, {
            role: `status`,
            className: `mt-4 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm`,
            children: [(0, X.jsx)(`p`, {
                className: `font-semibold text-gold`,
                children: u(L.newVersion, {
                    v: T.data.version
                })
            }), T.data.notes && (0, X.jsxs)(`p`, {
                className: `mt-1 whitespace-pre-line text-xs text-muted-foreground`,
                children: [L.notes, ` `, T.data.notes]
            })]
        }), (0, X.jsxs)(`div`, {
            className: `mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm`,
            children: [(0, X.jsxs)(`span`, {
                className: `flex items-center gap-2`,
                children: [(0, X.jsx)(h, {
                    className: `h-4 w-4 text-gold`
                }), n(M ? d.s11d5b7f9f882 : A?.license ? d.s0f12541afcce in A.license && A.license.access === `owner_testing` ? d.s34951130e538 : A.license.active ? `Vigente hasta ${new Date(A.license.expiresAt??``).toLocaleDateString(i)}` : d.scf2a7f82837f : d.s9768aa06c238)]
            }), (0, X.jsxs)(`label`, {
                className: `flex items-center gap-3`,
                children: [(0, X.jsx)(j, {
                    "aria-label": n(d.sd7592d4921f7),
                    checked: e,
                    onCheckedChange: t
                }), n(d.sd7592d4921f7)]
            })]
        }), (0, X.jsx)(`p`, {
            className: `mt-3 text-xs text-muted-foreground`,
            children: n(d.sdcb65b56d521)
        }), (0, X.jsxs)(`div`, {
            className: `mt-5`,
            children: [(0, X.jsx)(`p`, {
                className: `mb-2 text-xs font-semibold`,
                children: n(d.s4db442d4f9f1)
            }), (0, X.jsxs)(`div`, {
                className: `flex items-center gap-2`,
                children: [(0, X.jsx)(`code`, {
                    "aria-label": n(d.seb362879a14f),
                    className: `min-w-0 flex-1 break-all rounded-md border bg-card px-3 py-2 text-xs`,
                    children: n(S ? A?.key ?? `…` : `••••••••••••••••••••••••`)
                }), (0, X.jsx)(k, {
                    size: `icon`,
                    variant: `outline`,
                    title: n(S ? d.s75df551b1417 : d.s848d98d89b54),
                    "aria-label": n(S ? d.s75df551b1417 : d.s848d98d89b54),
                    onClick: () => C(!S),
                    children: n(S ? (0, X.jsx)(b, {}) : (0, X.jsx)(x, {}))
                }), (0, X.jsx)(k, {
                    size: `icon`,
                    variant: `outline`,
                    title: n(d.sb33446b665d7),
                    "aria-label": n(d.sb33446b665d7),
                    disabled: !A,
                    onClick: async () => {
                        try {
                            A && await navigator.clipboard.writeText(A.key), r.success(n(d.s0f2c2871a2ea))
                        } catch {
                            r.error(n(d.s2237c234629c))
                        }
                    },
                    children: (0, X.jsx)(v, {})
                }), (0, X.jsx)(k, {
                    size: `icon`,
                    variant: `outline`,
                    title: n(d.seab7679d8128),
                    "aria-label": n(d.seab7679d8128),
                    onClick: () => O(!0),
                    children: (0, X.jsx)(w, {})
                })]
            })]
        }), n(D && (0, X.jsxs)(`div`, {
            role: `alert`,
            className: `mt-3 border-l-4 border-gold pl-3`,
            children: [(0, X.jsx)(`p`, {
                className: `text-xs`,
                children: n(d.s529f6c6cee86)
            }), (0, X.jsxs)(`div`, {
                className: `mt-2 flex gap-2`,
                children: [(0, X.jsx)(k, {
                    size: `sm`,
                    disabled: F.isPending,
                    onClick: () => F.mutate(),
                    children: n(d.s6d3dcf62998e)
                }), (0, X.jsx)(k, {
                    size: `sm`,
                    variant: `outline`,
                    onClick: () => O(!1),
                    children: n(d.sc111e0ab9ddb)
                })]
            })]
        })), (0, X.jsx)(`ul`, {
            className: `mt-4 divide-y border-y`,
            children: n(A?.accounts?.map(e => {
                let t = A.reports?.find(t => t.account_id === e.id) ?? null,
                    r = A.accountRules.find(t => t.account_id === e.id) ?? A.rules,
                    a = r ? P(r) : null,
                    o = A.license ? N(A.license.active, a?.brake ?? !1, t) : `Consultando licencia…`;
                return (0, X.jsxs)(`li`, {
                    className: `flex flex-col justify-between gap-2 py-3 text-xs sm:flex-row`,
                    children: [(0, X.jsxs)(`span`, {
                        className: `font-mono`,
                        children: [`#`, n(e.login), ` · `, n(e.server)]
                    }), (0, X.jsxs)(`span`, {
                        className: o === `Freno activo` ? `text-success` : `text-gold`,
                        children: [n(o), n(t && (0, X.jsxs)(`span`, {
                            className: `ml-2 text-muted-foreground`,
                            children: [n(new Date(t.last_seen).toLocaleString(i)), ` `, ` `, n(d.s26c12f1ee6e3), n(t.ea_version)]
                        }))]
                    })]
                }, e.id)
            }))
        }), (0, X.jsx)(Te, {
            licenseKey: A?.key,
            installed: (A?.reports?.length ?? 0) > 0,
            active: !!A?.accounts?.some(e => A.license && N(A.license.active, (e => e ? P(e).brake : !1)(A.accountRules.find(t => t.account_id === e.id) ?? A.rules), A.reports?.find(t => t.account_id === e.id) ?? null) === `Freno activo`)
        }), (0, X.jsx)(`div`, {
            className: `mt-4 flex flex-wrap gap-3`,
            children: (0, X.jsx)(k, {
                asChild: !0,
                variant: `outline`,
                size: `sm`,
                children: (0, X.jsx)(a, {
                    to: `/dashboard/cuenta`,
                    children: n(d.s06472786fa77)
                })
            })
        })]
    })
}
var De = z,
    Oe = [{
        date: `Hoy 09:42`,
        text: d.s2c8d40b48367,
        icon: E,
        tone: `text-profit`
    }, {
        date: `Ayer 15:10`,
        text: d.sc8551cacb5fe,
        icon: T,
        tone: `text-gold`
    }, {
        date: `12 oct 11:03`,
        text: d.sfed77c953e96,
        icon: g,
        tone: `text-loss`
    }];

function ke() {
    let {
        _tx: e,
        _intl: t,
        number: n,
        locale: u
    } = f(), m = l(), {
        locale: v
    } = f(), y = p(v).mt5, b = de(!1), {
        data: x
    } = s({
        queryKey: [`risk-page`, b.accountId],
        enabled: b.ready,
        queryFn: async () => {
            let {
                data: e
            } = await i.auth.getUser();
            if (!e.user) throw Error(d.sd2ee48238715);
            let [t, n] = await Promise.all([i.from(`risk_settings`).select(`*`).eq(`user_id`, e.user.id).maybeSingle(), b.accountId ? i.from(`account_risk_settings`).select(`*`).eq(`account_id`, b.accountId).maybeSingle() : Promise.resolve({
                data: null,
                error: null
            })]);
            if (t.error) throw t.error;
            if (n.error) throw n.error;
            return {
                rs: n.data ?? t.data,
                own: !!n.data
            }
        }
    }), [S, C] = (0, Y.useState)({
        daily: 3,
        weekly: 6,
        monthly: 0,
        total: 0,
        ea: !0
    }), [ne, w] = (0, Y.useState)(!1), j = L(S, De, ne);
    (0, Y.useEffect)(() => {
        let e = x?.rs;
        e && C({
            daily: Number(e.daily_loss_limit),
            weekly: Number(e.weekly_loss_limit),
            monthly: Number(e.monthly_loss_limit),
            total: 0,
            ea: e.ea_enabled
        })
    }, [x?.rs?.daily_loss_limit, x?.rs?.weekly_loss_limit, x?.rs?.monthly_loss_limit, x?.rs?.total_loss_limit, x?.rs?.ea_enabled]);
    let N = b.account,
        P = b.accounts.length > 0,
        I = N?.balance ?? null,
        z = x?.rs?.reference_capital == null ? null : Number(x.rs.reference_capital),
        B = N?.connection_mode === `vps`,
        [V, H] = (0, Y.useState)(null);
    (0, Y.useEffect)(() => H(null), [b.accountId, z]);
    let U = V ?? z ?? I,
        ce = !B && z !== null && I !== null && I > 0 && Math.abs(I - z) >= .005,
        W = x?.rs ? M(x.rs) : null,
        G = e => [e.daily === void 0 ? null : e.daily ? `${e.daily} % ${y.perDay}` : `${y.noLimit} ${y.perDay}`, e.weekly === void 0 ? null : e.weekly ? `${e.weekly} % ${y.perWeek}` : `${y.noLimit} ${y.perWeek}`, e.monthly === void 0 ? null : e.monthly ? `${e.monthly} % ${y.perMonth}` : `${y.noLimit} ${y.perMonth}`, e.brake === !1 ? y.brakeOff : null].filter(Boolean).join(` · `),
        K = c({
            mutationFn: async () => {
                if (!x) throw Error(d.sf0b29083485d);
                let {
                    data: e
                } = await i.auth.getUser();
                if (!e.user) throw Error(d.sa04312a2c741);
                let t = {
                        daily_loss_limit: S.daily,
                        weekly_loss_limit: S.weekly,
                        monthly_loss_limit: S.monthly,
                        total_loss_limit: 0,
                        limit_mode: `percent`,
                        ea_enabled: S.ea,
                        reference_capital: V ?? z ?? I,
                        updated_at: new Date().toISOString()
                    },
                    n = N;
                if (n) {
                    let r = await i.from(`account_risk_settings`).upsert({
                        account_id: n.id,
                        user_id: e.user.id,
                        ...t
                    });
                    if (r.error) throw r.error
                }
                let {
                    error: r
                } = !n || ue(n, b.accounts) ? await i.from(`risk_settings`).upsert({
                    user_id: e.user.id,
                    ...t
                }) : {
                    error: null
                };
                if (r) throw r;
                let a = n ? await i.from(`account_risk_settings`).select(`*`).eq(`account_id`, n.id).maybeSingle() : await i.from(`risk_settings`).select(`*`).eq(`user_id`, e.user.id).maybeSingle();
                return a.data ? M(a.data) !== null : !1
            },
            onSuccess: t => {
                m.invalidateQueries({
                    queryKey: [`risk-page`]
                }), t && !B ? r.warning(y.savedPending) : r.success(e(B ? d.s9c26cf48bce8 : d.sdb1cc86afb17))
            },
            onError: t => r.error(e(t.message))
        }),
        le = o(ae),
        pe = o(ie),
        q = s({
            queryKey: [`vigia-risk`],
            queryFn: () => le(),
            retry: 1
        }),
        [J, Z] = (0, Y.useState)(``);
    (0, Y.useEffect)(() => {
        q.data && Z(q.data.riesgo_usd == null ? `` : String(q.data.riesgo_usd))
    }, [q.data]);
    let Q = c({
            mutationFn: async () => {
                let e = J.trim() === `` ? null : Number(J);
                if (e !== null && (!Number.isFinite(e) || e <= 0)) throw Error(d.s98e75c920ee0);
                return pe({
                    data: {
                        riesgo_usd: e
                    }
                })
            },
            onSuccess: t => {
                Z(t.riesgo_usd == null ? `` : String(t.riesgo_usd)), m.invalidateQueries({
                    queryKey: [`vigia-risk`]
                }), m.invalidateQueries({
                    queryKey: [`vigia-panel`]
                }), r.success(e(t.riesgo_usd == null ? d.sfcb4fe9a9e1e : d.s26b76b59ff39))
            },
            onError: t => r.error(e(t.message))
        }),
        ge = [{
            key: `daily`,
            label: d.sf267909c7c67,
            hint: d.sc8442d757e1f,
            icon: h
        }, {
            key: `weekly`,
            label: d.sfae50cc1befc,
            hint: d.se28adaaf3d59,
            icon: he
        }, {
            key: `monthly`,
            label: d.s734bd04381c5,
            hint: d.s4279f3370575,
            icon: he
        }],
        ve = N?.currency || `USD`,
        $ = e => `${ve} ${e.toLocaleString(t,{minimumFractionDigits:2,maximumFractionDigits:2})}`,
        ye = e => U === null ? `—` : $(re(U, e));
    return (0, X.jsxs)(X.Fragment, {
        children: [(0, X.jsx)(oe, {
            title: e(d.s24a8e10d6a6f),
            subtitle: e(d.s07adb57b2c66)
        }), b.accounts.length > 1 && (0, X.jsxs)(`div`, {
            className: `mb-5 grid gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3`,
            children: [(0, X.jsx)(`span`, {
                className: `text-sm font-semibold text-muted-foreground`,
                children: y.limitsFor
            }), (0, X.jsx)(fe, {
                allowAll: !1
            }), x && (0, X.jsx)(`span`, {
                className: `text-xs ${x.own?`text-profit`:`text-gold`}`,
                children: x.own ? y.ownLimits : y.inherits
            })]
        }), (0, X.jsxs)(`section`, {
            className: `dash-capital mb-6 border-y border-primary/30 bg-primary/5 px-4 py-5 sm:px-6`,
            children: [(0, X.jsxs)(`p`, {
                className: `flex items-center gap-2 text-sm font-semibold text-muted-foreground`,
                children: [(0, X.jsx)(O, {
                    className: `h-4 w-4 text-primary`
                }), e(z === null ? d.sdb888423aae5 : d.s848fadb40131)]
            }), (0, X.jsx)(`p`, {
                className: `dash-capital-value mt-2 break-words font-mono font-semibold`,
                children: e(U === null ? d.s2e4bcd0b2393 : $(U))
            }), (0, X.jsx)(`p`, {
                className: `mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground`,
                children: e(N ? (0, X.jsxs)(X.Fragment, {
                    children: [(0, X.jsxs)(`span`, {
                        className: `text-profit`,
                        children: [e(d.scfc1fe3d20b6), e(N.login), ` `, e(` `), e(d.s411eab332dea), e(` `), e(I === null ? `—` : $(I))]
                    }), N.last_sync && (0, X.jsxs)(`span`, {
                        className: `flex items-center gap-1`,
                        children: [(0, X.jsx)(_, {
                            className: `h-3 w-3`
                        }), e(new Date(N.last_sync).toLocaleString(t))]
                    })]
                }) : P ? d.sca87e27bc6f5 : d.s1f1e24297a56)
            }), ce && (V === null ? (0, X.jsx)(k, {
                type: `button`,
                variant: `outline`,
                size: `sm`,
                className: `mt-3`,
                onClick: () => H(I),
                children: y.capitalUseBalance.replace(`{v}`, $(I ?? 0))
            }) : (0, X.jsxs)(`p`, {
                className: `mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gold`,
                children: [y.capitalDraft, (0, X.jsx)(`button`, {
                    type: `button`,
                    className: `text-primary underline`,
                    onClick: () => H(null),
                    children: y.capitalKeep.replace(`{v}`, $(z ?? 0))
                })]
            })), (0, X.jsxs)(`details`, {
                className: `mt-3 text-xs text-muted-foreground`,
                children: [(0, X.jsx)(`summary`, {
                    className: `cursor-pointer text-primary`,
                    children: e(d.sd5deed618d99)
                }), (0, X.jsx)(`p`, {
                    className: `mt-2`,
                    children: e(d.s5569412dd56a)
                })]
            }), e(!P && (0, X.jsx)(k, {
                asChild: !0,
                variant: `outline`,
                className: `mt-3`,
                children: (0, X.jsx)(a, {
                    to: `/dashboard/cuenta`,
                    children: e(d.s490d059a4fc8)
                })
            }))]
        }), (0, X.jsxs)(`section`, {
            "aria-labelledby": `operation-risk-title`,
            className: `mb-6 rounded-2xl border border-primary/30 bg-card p-5 shadow-card`,
            children: [(0, X.jsxs)(`div`, {
                className: `flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between`,
                children: [(0, X.jsxs)(`div`, {
                    className: `max-w-xl`,
                    children: [(0, X.jsxs)(`h3`, {
                        id: `operation-risk-title`,
                        className: `flex items-center gap-2 font-semibold`,
                        children: [(0, X.jsx)(O, {
                            className: `h-5 w-5 text-primary`
                        }), e(d.sdaf13b3c4db8)]
                    }), (0, X.jsx)(`p`, {
                        className: `mt-2 text-sm text-muted-foreground`,
                        children: e(d.se1ac9ab01826)
                    })]
                }), (0, X.jsxs)(`div`, {
                    className: `flex flex-col gap-2 sm:flex-row sm:items-end`,
                    children: [(0, X.jsxs)(`div`, {
                        children: [(0, X.jsx)(`label`, {
                            htmlFor: `operation-risk`,
                            className: `mb-1.5 block text-xs font-medium text-muted-foreground`,
                            children: e(d.sc12968bc5b25)
                        }), (0, X.jsx)(A, {
                            id: `operation-risk`,
                            type: `number`,
                            min: `0.01`,
                            step: `0.01`,
                            inputMode: `decimal`,
                            placeholder: e(d.sc9529beebc67),
                            value: J,
                            onChange: e => Z(e.target.value),
                            disabled: q.isLoading,
                            className: `w-full font-mono sm:w-40`
                        })]
                    }), (0, X.jsx)(k, {
                        onClick: () => Q.mutate(),
                        disabled: Q.isPending || q.isLoading,
                        children: e(Q.isPending ? d.sd61b048b3109 : d.s4100c951e9f2)
                    })]
                })]
            }), (0, X.jsx)(`p`, {
                className: `mt-3 text-xs text-muted-foreground`,
                children: e(d.s17d59c55314c)
            }), e(q.error && (0, X.jsxs)(`p`, {
                className: `mt-2 text-xs text-loss`,
                children: [e(d.sbf44a7265bbf), e(` `), (0, X.jsx)(`button`, {
                    className: `underline`,
                    onClick: () => q.refetch(),
                    children: e(d.sadec7b4f2351)
                })]
            }))]
        }), (0, X.jsx)(`div`, {
            "data-brake": S.ea ? `enabled` : `disabled`,
            className: `dash-brake mb-6 flex flex-col gap-4 rounded-2xl border p-5 shadow-card sm:flex-row sm:items-center sm:justify-between ${S.ea?`bg-profit/10 border-profit/30`:`bg-loss/10 border-loss/30`}`,
            children: (0, X.jsxs)(`div`, {
                className: `flex items-center gap-4`,
                children: [(0, X.jsx)(`div`, {
                    className: `grid h-12 w-12 place-items-center rounded-xl ${S.ea?`bg-profit/20 text-profit`:`bg-loss/20 text-loss`}`,
                    children: e(S.ea ? (0, X.jsx)(E, {
                        className: `h-6 w-6`
                    }) : (0, X.jsx)(T, {
                        className: `h-6 w-6`
                    }))
                }), (0, X.jsxs)(`div`, {
                    children: [(0, X.jsx)(`p`, {
                        className: `font-semibold`,
                        children: e(B ? d.sba004f512c2c : S.ea ? d.s2e01a53e2bb1 : d.s96726e63f1e3)
                    }), (0, X.jsx)(`p`, {
                        className: `text-sm text-muted-foreground`,
                        children: e(B ? d.s2e9a29e82497 : S.ea ? d.s24289de81a0b : d.s521b85049a5d)
                    })]
                })]
            })
        }), (0, X.jsx)(`h3`, {
            className: `mb-3 text-sm font-semibold text-muted-foreground`,
            children: e(d.sac848f3928e2)
        }), (0, X.jsx)(`p`, {
            className: `mb-4 text-xs text-muted-foreground`,
            children: e(d.s10c671ff81e4)
        }), (0, X.jsx)(`div`, {
            className: `mb-6 grid gap-3 grid-cols-2 lg:grid-cols-4`,
            children: e(De.map(t => {
                let n = j === t.name;
                return (0, X.jsxs)(k, {
                    variant: `outline`,
                    "aria-pressed": n,
                    onClick: () => {
                        w(!1), C({
                            ...S,
                            daily: t.daily,
                            weekly: t.weekly,
                            monthly: t.monthly,
                            total: t.total
                        })
                    },
                    className: `h-auto flex-col items-stretch rounded-lg p-4 text-left ${n?`border-primary bg-primary/10`:`bg-card`}`,
                    children: [(0, X.jsx)(`span`, {
                        className: `font-semibold`,
                        children: e(t.name)
                    }), (0, X.jsxs)(`span`, {
                        className: `font-mono text-xs text-primary`,
                        children: [e(t.daily), `% · `, e(t.weekly), `% · `, e(t.monthly), `%`]
                    })]
                }, t.name)
            }))
        }), (0, X.jsxs)(`section`, {
            "aria-label": e(d.sb2474649eee7),
            className: `mb-6 flex flex-col gap-4 border-y px-4 py-4 sm:flex-row sm:items-center sm:justify-between ${j===d.s73866561c5f9?`border-gold/40 bg-gold/5`:`border-primary/30 bg-primary/5`}`,
            children: [(0, X.jsxs)(`div`, {
                className: `flex items-center gap-3`,
                children: [(0, X.jsx)(D, {
                    className: `h-5 w-5 ${j===d.s73866561c5f9?`text-gold`:`text-primary`}`
                }), (0, X.jsxs)(`div`, {
                    children: [(0, X.jsx)(`p`, {
                        className: `text-xs text-muted-foreground`,
                        children: e(d.s0d57ab4ab424)
                    }), (0, X.jsx)(`p`, {
                        className: `font-semibold`,
                        children: e(j)
                    })]
                })]
            }), (0, X.jsx)(`dl`, {
                className: `grid grid-cols-3 gap-3 text-xs sm:gap-8`,
                children: e(ge.map(t => (0, X.jsxs)(`div`, {
                    children: [(0, X.jsx)(`dt`, {
                        className: `text-muted-foreground`,
                        children: e(t.key === d.s2fe14b9b993e ? d.s8006028d66bd : t.key === d.sc803e4261886 ? d.s5fc5fa13bb7d : d.sf1a87869f9cd)
                    }), (0, X.jsx)(`dd`, {
                        className: `mt-1 font-mono text-base font-semibold`,
                        children: e(S[t.key] ? `${S[t.key]}%` : d.sc7653e9f7135)
                    }), (0, X.jsx)(`dd`, {
                        className: `mt-1 break-words font-mono text-muted-foreground`,
                        children: e(ye(S[t.key]))
                    })]
                }, t.key)))
            })]
        }), (0, X.jsxs)(`div`, {
            className: `mb-3 grid gap-2 sm:flex sm:flex-wrap sm:items-center`,
            children: [(0, X.jsx)(`h3`, {
                className: `text-sm font-semibold text-muted-foreground`,
                children: e(d.s4e234986f4c2)
            }), e(N && (0, X.jsx)(`span`, {
                className: `text-xs text-profit`,
                children: e(z === null ? d.s6b41b6b48377 : d.s17d865109670)
            }))]
        }), (0, X.jsx)(`div`, {
            className: `grid gap-4 lg:grid-cols-3`,
            children: e(ge.map(t => {
                let n = R(S[t.key]);
                return (0, X.jsxs)(`div`, {
                    className: `min-w-0 rounded-lg border bg-card p-5 shadow-card`,
                    children: [(0, X.jsxs)(`div`, {
                        className: `flex items-center gap-2 text-sm font-semibold`,
                        children: [(0, X.jsx)(t.icon, {
                            className: `h-4 w-4 text-primary`
                        }), e(t.label)]
                    }), (0, X.jsx)(`p`, {
                        className: `mt-2 text-xs text-muted-foreground`,
                        children: e(t.hint)
                    }), (0, X.jsx)(_e, {
                        label: e(t.label),
                        value: S[t.key],
                        amount: ye(S[t.key]),
                        onChange: e => {
                            w(!0), C(n => ({
                                ...n,
                                ...F({
                                    ...n,
                                    total: 0
                                }, t.key, e),
                                total: 0
                            }))
                        }
                    }), (0, X.jsxs)(X.Fragment, {
                        children: [(0, X.jsxs)(`div`, {
                            className: `mt-3 grid grid-cols-4 gap-1 font-mono text-[10px]`,
                            "aria-label": e(`Escala orientativa: ${t.label}`),
                            children: [(0, X.jsx)(`span`, {
                                className: `border-t-4 border-risk-caution pt-1 text-risk-caution`,
                                children: `≤5%`
                            }), (0, X.jsx)(`span`, {
                                className: `border-t-4 border-risk-moderate pt-1 text-risk-moderate`,
                                children: e(d.sd18c03b17e58)
                            }), (0, X.jsx)(`span`, {
                                className: `border-t-4 border-risk-warning pt-1 text-risk-warning`,
                                children: e(d.s59c7085bc313)
                            }), (0, X.jsx)(`span`, {
                                className: `border-t-4 border-risk-danger pt-1 text-risk-danger`,
                                children: `25–50%`
                            })]
                        }), (0, X.jsxs)(`div`, {
                            role: `status`,
                            className: `mt-3 flex items-center gap-2 border-l-4 pl-3 text-xs font-semibold ${S[t.key]===0?`border-border text-muted-foreground`:n===`extreme`?`border-risk-danger text-risk-danger`:n===`high`?`border-risk-warning text-risk-warning`:n===`moderate`?`border-risk-moderate text-risk-moderate`:`border-risk-caution text-risk-caution`}`,
                            children: [(0, X.jsx)(T, {
                                className: `h-4 w-4 shrink-0`
                            }), e(S[t.key] === 0 ? d.sed8463ccb82e : n === d.s6928e8493254 ? d.s644dfb06f010 : n === d.s9235afd3e988 ? d.s6461c0e2d30b : n === d.s78cd1257c37f ? d.s04c0fe464cb8 : d.sa70bee78822e)]
                        })]
                    })]
                }, t.key)
            }))
        }), e(x?.rs?.ea_pending_rules && typeof x.rs.ea_pending_rules == `object` && d.s5a537e209151 in x.rs.ea_pending_rules && x.rs.ea_pending_at && Date.parse(x.rs.ea_pending_at) > Date.now() && (0, X.jsx)(`p`, {
            className: `mt-3 text-xs text-gold`,
            children: e(d.sef9929b4df41)
        })), (0, X.jsxs)(`details`, {
            className: `mt-4 text-xs text-muted-foreground`,
            children: [(0, X.jsx)(`summary`, {
                className: `cursor-pointer font-semibold`,
                children: e(d.s444437ccf02f)
            }), (0, X.jsx)(`p`, {
                className: `mt-2`,
                children: e(d.sd5826cff6c4a)
            })]
        }), (0, X.jsxs)(`p`, {
            className: `mt-3 flex items-center gap-2 text-xs text-muted-foreground`,
            children: [(0, X.jsx)(ee, {
                className: `h-4 w-4 shrink-0`
            }), e(d.sf343935f441a)]
        }), (0, X.jsxs)(`p`, {
            className: `mt-2 flex items-start gap-2 text-xs text-muted-foreground`,
            children: [(0, X.jsx)(D, {
                className: `h-4 w-4 shrink-0`
            }), e(d.s1291bd43f3fe)]
        }), (0, X.jsxs)(`div`, {
            className: `mt-6 divide-y border-y`,
            children: [(0, X.jsxs)(`details`, {
                className: `py-4`,
                children: [(0, X.jsx)(`summary`, {
                    className: `cursor-pointer text-sm font-semibold`,
                    children: e(d.s12fa81bc758f)
                }), (0, X.jsx)(`p`, {
                    className: `my-3 text-xs text-muted-foreground`,
                    children: e(d.s4b07005caec6)
                }), (0, X.jsxs)(`ul`, {
                    className: `space-y-3 text-sm`,
                    children: [(0, X.jsxs)(`li`, {
                        className: `flex gap-3`,
                        children: [(0, X.jsx)(g, {
                            className: `h-5 w-5 shrink-0 text-loss`
                        }), e(d.s8ea33a7866e1)]
                    }), (0, X.jsxs)(`li`, {
                        className: `flex gap-3`,
                        children: [(0, X.jsx)(te, {
                            className: `h-5 w-5 shrink-0 text-gold`
                        }), e(d.s9be7d66ee95e)]
                    }), (0, X.jsxs)(`li`, {
                        className: `flex gap-3`,
                        children: [(0, X.jsx)(_, {
                            className: `h-5 w-5 shrink-0 text-muted-foreground`
                        }), e(d.s073adf3dbe4d)]
                    })]
                })]
            }), (0, X.jsxs)(`details`, {
                className: `py-4`,
                children: [(0, X.jsx)(`summary`, {
                    className: `cursor-pointer text-sm font-semibold`,
                    children: e(d.scb4bbab47c46)
                }), (0, X.jsx)(`div`, {
                    className: `my-3`,
                    children: (0, X.jsx)(se, {})
                }), (0, X.jsx)(`ul`, {
                    className: `space-y-3`,
                    children: e(Oe.map(t => (0, X.jsxs)(`li`, {
                        className: `flex items-center gap-3 rounded-lg bg-muted/40 p-3 text-sm`,
                        children: [(0, X.jsx)(t.icon, {
                            className: `h-5 w-5 shrink-0 ${t.tone}`
                        }), (0, X.jsx)(`span`, {
                            className: `flex-1`,
                            children: e(t.text)
                        }), (0, X.jsx)(`span`, {
                            className: `text-xs text-muted-foreground`,
                            children: e(t.date)
                        })]
                    }, t.text)))
                })]
            })]
        }), W && !B && (0, X.jsxs)(`div`, {
            role: `status`,
            "data-testid": `limits-waiting`,
            className: `mt-6 rounded-lg border border-gold/40 bg-gold/5 p-4 text-sm`,
            children: [(0, X.jsxs)(`p`, {
                className: `flex items-center gap-2 font-semibold text-gold`,
                children: [(0, X.jsx)(_, {
                    className: `h-4 w-4 shrink-0`
                }), y.pendingTitle]
            }), (0, X.jsxs)(`dl`, {
                className: `mt-3 grid gap-2 sm:grid-cols-2`,
                children: [(0, X.jsxs)(`div`, {
                    children: [(0, X.jsx)(`dt`, {
                        className: `text-xs text-muted-foreground`,
                        children: y.pendingToday
                    }), (0, X.jsx)(`dd`, {
                        className: `mt-1 font-mono`,
                        children: G({
                            daily: W.current.daily,
                            weekly: W.current.weekly,
                            monthly: W.current.monthly
                        })
                    })]
                }), (0, X.jsxs)(`div`, {
                    children: [(0, X.jsx)(`dt`, {
                        className: `text-xs text-muted-foreground`,
                        children: y.pendingFrom.replace(`{when}`, new Date(W.at).toLocaleString(t, {
                            timeZone: `America/Bogota`,
                            day: `numeric`,
                            month: `long`,
                            hour: `numeric`,
                            minute: `2-digit`
                        }))
                    }), (0, X.jsx)(`dd`, {
                        className: `mt-1 font-mono`,
                        children: G(W.next)
                    })]
                })]
            }), (0, X.jsx)(`p`, {
                className: `mt-3 text-xs text-muted-foreground`,
                children: y.pendingWhy
            })]
        }), (0, X.jsx)(`div`, {
            className: `mt-6 flex justify-end`,
            children: (0, X.jsx)(k, {
                size: `lg`,
                className: `bg-brand shadow-card`,
                onClick: () => K.mutate(),
                disabled: K.isPending || !x,
                children: e(d.s503853eeda30)
            })
        }), (0, X.jsx)(Ee, {
            enabled: S.ea,
            onEnabledChange: e => C({
                ...S,
                ea: e
            })
        }), (0, X.jsx)(me, {})]
    })
}
export {
    ke as component
};