import {
    r as e
} from "./dist-u0zabGr-.js";
import {
    t
} from "./useQuery-DZX1ORc6.js";
import {
    a as n,
    i as r,
    n as i,
    t as a
} from "./trade-data-DSYZVJ4Y.js";
import {
    s as o
} from "./deriv-trading-BN7JZ0z4.js";
var s = [`Boom 1000`, `Crash 500`, `XAUUSD`, `Step Index`, `FlipX`, `EURUSD`, `Volatility 75`, `PainX 800`];

function c(e) {
    let t = Math.sin(e) * 1e4;
    return t - Math.floor(t)
}
var l = 36e5,
    u = Date.now(),
    d = Array.from({
        length: 60
    }, (e, t) => {
        let n = c(t + 1),
            r = new Date(u - (59 - t) * 6 * l),
            i = Math.round((n - .42) * 420 * 100) / 100,
            a = l * (1 + c(t) * 5);
        return {
            ticket: 88e4 + t,
            symbol: s[Math.floor(c(t * 7) * s.length)] ?? `XAUUSD`,
            type: c(t * 3) > .5 ? `BUY` : `SELL`,
            lots: Math.round((.1 + c(t * 5) * .9) * 100) / 100,
            open: r.toISOString(),
            close: new Date(Math.min(r.getTime() + a, u)).toISOString(),
            profit: i
        }
    }),
    f = 1e4;

function p(e, t = f) {
    let n = t;
    return e.map(e => (n += e.profit, {
        date: e.close.slice(5, 10),
        balance: Math.round(n * 100) / 100
    }))
}

function m(e, t = f) {
    let n = e.filter(e => e.profit > 0),
        r = e.filter(e => e.profit <= 0),
        i = e.reduce((e, t) => e + t.profit, 0),
        a = n.reduce((e, t) => e + t.profit, 0),
        o = Math.abs(r.reduce((e, t) => e + t.profit, 0)),
        s = Object.values(e.reduce((e, t) => {
            let n = e[t.symbol] ??= {
                symbol: t.symbol,
                profit: 0,
                count: 0
            };
            return n.profit += t.profit, n.count += 1, e
        }, {})).map(e => ({
            ...e,
            profit: Math.round(e.profit * 100) / 100
        }));
    return {
        net: Math.round(i * 100) / 100,
        winRate: e.length ? Math.round(n.length / e.length * 100) : 0,
        profitFactor: o ? Math.round(a / o * 100) / 100 : 0,
        lossCount: r.length,
        count: e.length,
        balance: Math.round((t + i) * 100) / 100,
        bySymbol: s
    }
}
var h = e => e.toLocaleString(`es-CO`, {
    style: `currency`,
    currency: `USD`,
    maximumFractionDigits: 2
});

function g(s, c) {
    return t({
        queryKey: [`trades`, s ? {
            from: s.from.getTime(),
            to: s.to ? s.to.getTime() : null
        } : null, c ?? null],
        placeholderData: e => e,
        queryFn: async () => {
            let {
                data: t
            } = await e.from(`mt5_accounts`).select(`id,balance,status,claim_state`), l = (t ?? []).filter(e => e.status !== `deleted` && e.claim_state !== `rejected` && (!c || e.id === c)), u = l.map(e => e.id), f = e => ({
                ticket: e.ticket,
                symbol: e.symbol,
                type: e.type === `SELL` ? `SELL` : `BUY`,
                lots: e.lots,
                open: e.open_time ?? e.close_time ?? e.created_at,
                close: e.close_time ?? e.created_at,
                profit: e.profit
            }), p = e.from(`deriv_contracts`).select(`contract_id,underlying_symbol,contract_type,stake,profit,status,purchased_at,closed_at`).order(`purchased_at`, {
                ascending: !1
            }).limit(1e3);
            s && (p = p.gte(`purchased_at`, s.from.toISOString()), s.to && (p = p.lte(`purchased_at`, s.to.toISOString())));
            let {
                data: m
            } = c ? {
                data: []
            } : await p, h = (m ?? []).map(e => ({
                ticket: Number(e.contract_id),
                symbol: e.underlying_symbol,
                type: o(e.contract_type),
                lots: Number(e.stake),
                open: e.purchased_at,
                close: e.closed_at ?? e.purchased_at,
                profit: Number(e.profit ?? 0),
                source: `deriv_api`
            })), g = h.filter((e, t) => m[t].status === `open`), _ = h.filter((e, t) => m[t].status !== `open`).reverse();
            if (n(u.length) && !h.length) return {
                trades: d,
                open: [],
                demo: !0,
                balance: null
            };
            if (!u.length) return {
                trades: _,
                open: g,
                demo: !1,
                balance: null
            };
            let v = `ticket,symbol,type,lots,profit,open_time,close_time,created_at`,
                y = (await Promise.all(u.map(t => r(async n => {
                    let r = e.from(`trades`).select(v).eq(`account_id`, t).not(`close_time`, `is`, null);
                    s && (r = r.gte(`close_time`, s.from.toISOString()));
                    let a = n ?? s?.to?.toISOString();
                    a && (r = r.lte(`close_time`, a));
                    let {
                        data: o,
                        error: c
                    } = await r.order(`close_time`, {
                        ascending: !1
                    }).order(`ticket`, {
                        ascending: !1
                    }).limit(i);
                    if (c) throw c;
                    return o ?? []
                })))).flat().sort((e, t) => (t.close_time ?? ``).localeCompare(e.close_time ?? ``) || t.ticket - e.ticket).slice(0, a),
                [{
                    data: b
                }, {
                    data: x
                }] = await Promise.all([e.from(`trades`).select(v).in(`account_id`, u).is(`close_time`, null), e.from(`open_positions`).select(`*`).in(`account_id`, u)]),
                S = l.filter(e => e.balance != null);
            return {
                demo: !1,
                balance: S.length ? S.reduce((e, t) => e + Number(t.balance), 0) : null,
                trades: [...(y ?? []).map(f).reverse(), ..._].sort((e, t) => e.close.localeCompare(t.close)),
                open: [...g, ...(b ?? []).map(f), ...(x ?? []).map(e => ({
                    ticket: Number(e.ticket),
                    symbol: String(e.symbol),
                    type: e.side === `sell` ? `SELL` : `BUY`,
                    lots: Number(e.volume),
                    open: String(e.open_time ?? e.updated_at),
                    close: String(e.updated_at),
                    profit: Number(e.profit) + Number(e.swap)
                }))]
            }
        }
    })
}
export {
    m as a, f as i, p as n, h as r, g as t
};