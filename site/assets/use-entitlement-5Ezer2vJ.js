import {
    t as e
} from "./useServerFn-DeGsIdPT.js";
import {
    t
} from "./useQuery-DZX1ORc6.js";
import {
    r as n
} from "./membership.functions-vWmhYACh.js";
var r = [`charts_basic`, `live_watch`, `profile`, `payment`, `push`],
    i = [`charts_basic`, `ai_analyze`, `live_watch`, `profile`, `payment`, `risk`],
    a = [`vigia_alerts`, `radar`, `ai_builder`, `classes`, `challenge`, `multi_accounts`, `signals`, `bruno_summary`, `master_group`, `intensives`, `recordings`, `assistance`, `copy`],
    o = e => e === `gratis` || e === `vip` || e === `premium`,
    s = e => e === `vencida` || e === `gratis`;

function c(e, t) {
    return o(e) ? e === `premium` || (e === `vip` ? !a.includes(t) : i.includes(t)) : e !== `vencida` || r.includes(t)
}
var l = `sma.ema.wma.smma.dema.tema.hma.vwma.macross.bb.envelope.donchian.keltner.psar.supertrend.ichimoku.pivots.rsi.macd.stochastic.stochrsi.cci.williamsR.mom.roc.atr.adx.ao.obv.zigzag`.split(`.`),
    u = [`trendLine`, `horizontalLine`, `horizontalRay`, `verticalLine`, `ray`, `rectangle`, `text`, `arrow`, `brush`],
    d = [`/dashboard/graficos`, `/dashboard/en-vivo`, `/dashboard/perfil`, `/dashboard/suscripcion`, `/dashboard/pagar`],
    f = [
        [`/dashboard/cuenta`, `chart_trading`],
        [`/dashboard/riesgo`, `chart_trading`],
        [`/dashboard/operaciones`, `account_analysis`],
        [`/dashboard/resumen`, `account_analysis`],
        [`/dashboard/indices`, `account_analysis`],
        [`/dashboard/academia`, `classes`],
        [`/dashboard/curso`, `classes`],
        [`/dashboard/radar`, `radar`],
        [`/dashboard/estrategias`, `vigia_alerts`],
        [`/dashboard/mi-mes`, `my_month`],
        [`/dashboard/senales`, `signals`],
        [`/dashboard/posiciones`, `copy`],
        [`/dashboard/copy/empezar`, `copy`],
        [`/dashboard/aprende`, `copy`]
    ];

function p(e, t) {
    let n = t.replace(/\/+$/, ``),
        r = e => n === e || n.startsWith(`${e}/`);
    return o(e) ? f.every(([t, n]) => !r(t) || c(e, n)) : e !== `vencida` || d.some(r)
}

function m(r = !0) {
    let i = e(n),
        a = t({
            queryKey: [`membership`, `level`],
            queryFn: () => i(),
            enabled: r,
            refetchInterval: 6e4,
            staleTime: 15e3
        }),
        l = a.data?.level ?? null;
    return {
        level: l,
        ready: !a.isPending,
        plans: o(l),
        expired: !!l && s(l),
        can: e => !l || c(l, e)
    }
}
export {
    p as i, u as n, l as r, m as t
};