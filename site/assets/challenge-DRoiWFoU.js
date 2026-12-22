var e = e => Math.round(e * 100) / 100;

function t(t, n) {
    return e((t.side === `buy` ? n - t.openPrice : t.openPrice - n) / t.tickSize * t.tickValue * t.lot)
}
var n = t => ({
        level1: e(t.capital * (1 + t.level1Pct / 100)),
        level2: e(t.capital * (1 + t.level2Pct / 100)),
        floor: e(t.capital * (1 - t.totalLossPct / 100)),
        dayLoss: e(t.capital * t.dailyLossPct / 100)
    }),
    r = {
        en_curso: `En curso`,
        nivel_1: `Nivel 1`,
        nivel_2: `Nivel 2`,
        no_aprobado: `No aprobado`
    },
    i = {
        perdida_total: `Superó la pérdida máxima total`,
        nivel_2: `Aprobó el nivel 2`,
        admin: `Cerrada por administración`,
        fin_reto: `Terminó el reto`
    };
export {
    t as i, r as n, n as r, i as t
};