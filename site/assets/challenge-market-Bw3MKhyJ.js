function e(e, t, n) {
    if (!t || !(t > 0) || e.ask - e.bid >= t - 1e-12) return e;
    let r = (e.bid + e.ask) / 2,
        i = 10 ** Math.min(8, Math.max(0, n));
    return {
        ...e,
        bid: Math.round((r - t / 2) * i) / i,
        ask: Math.round((r + t / 2) * i) / i
    }
}
var t = {
    en_vivo: `En vivo`,
    en_pausa: `Precio en pausa`,
    cerrado: `Cerrado`,
    desactivado: `Desactivado`
};
export {
    e as n, t
};