var e = (e, t, n, r, i = [t]) => ({
        simbolo: e,
        nombre: t,
        broker: n,
        grupo: r,
        nombres_mt5: i,
        estrategias: 0,
        familias: []
    }),
    t = (t, n, r) => e(t, n, `Deriv`, r, [`${n} Index`, n]),
    n = e => e,
    r = [...n([300, 500, 600, 900, 1e3]).map(e => t(e === 300 ? `BOOM300N` : `BOOM${e}`, `Boom ${e}`, `Boom y Crash`)), ...n([300, 500, 600, 900, 1e3]).map(e => t(e === 300 ? `CRASH300N` : `CRASH${e}`, `Crash ${e}`, `Boom y Crash`)), ...n([10, 25, 50, 75, 100]).map(e => t(`R_${e}`, `Volatility ${e}`, `Volatility`)), ...n([10, 25, 50, 75, 100]).map(e => t(`1HZ${e}V`, `Volatility ${e} (1s)`, `Volatility`)), e(`stpRNG`, `Step Index`, `Deriv`, `Step`), ...n([200, 300, 400, 500]).map(t => e(`STEP${t}`, `Step Index ${t}`, `Deriv`, `Step`, [`Step Index ${t}`, `Step ${t}`])), ...n([10, 25, 50, 75, 100]).map(e => t(`JD${e}`, `Jump ${e}`, `Jump`)), ...n([100, 200]).map(e => t(`RB${e}`, `Range Break ${e}`, `Range Break`)), e(`frxXAUUSD`, `Oro`, `Otros mercados`, `Metales`, [`XAUUSD`]), ...n([400, 600, 800, 999]).map(t => e(`WT_PAINX${t}`, `PainX ${t}`, `Weltrade`, `GainX y PainX`)), ...n([400, 600, 800, 999]).map(t => e(`WT_GAINX${t}`, `GainX ${t}`, `Weltrade`, `GainX y PainX`)), ...n([1, 2, 3, 4, 5]).map(t => e(`WT_FLIPX${t}`, `FlipX ${t}`, `Weltrade`, `FlipX`)), ...n([20, 40, 60, 80, 99]).map(t => e(`WT_FXVOL${t}`, `FX Vol ${t}`, `Weltrade`, `FX Vol`))],
    i = e => e.toLowerCase().replace(/index/g, ``).replace(/[^a-z0-9]/g, ``);

function a(e) {
    let t = new Set(e.map(e => e.simbolo)),
        n = new Set(e.flatMap(e => [e.nombre, ...e.nombres_mt5]).map(i)),
        a = r.filter(e => !t.has(e.simbolo) && !e.nombres_mt5.some(e => n.has(i(e))) && !n.has(i(e.nombre)));
    return [...e, ...a]
}
export {
    a as n, r as t
};