import {
    m as e
} from "./locale-C6Q0WA3I.js";
import {
    l as t,
    o as n,
    p as r,
    u as i
} from "./types-BUT_bzqT.js";
var a = .02;
i({
    kind: n([`risefall`, `multiplier`, `accumulator`]),
    symbol: r().regex(/^\w{2,30}$/),
    direction: n([`up`, `down`]),
    stake: t().positive().max(1e5),
    duration: t().int().min(1).max(1440).optional(),
    durationUnit: n([`t`, `s`, `m`]).optional(),
    multiplier: t().int().min(1).max(1e4).optional(),
    growthRate: t().min(.01).max(.05).optional(),
    stopLoss: t().positive().optional(),
    takeProfit: t().positive().optional()
});

function o(e = new Date) {
    let t = new Date(e.getTime() - 18e6);
    return new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate()) + 18e6)
}

function s(e, t = a) {
    let n = e.filter(e => e.account_type === `real`),
        r = n.reduce((e, t) => e + Number(t.buy_price), 0),
        i = new Map;
    for (let e of n) {
        let t = e.academy_id ?? `sin-academia`,
            n = i.get(t) ?? {
                volume: 0,
                contracts: 0
            };
        n.volume += Number(e.buy_price), n.contracts += 1, i.set(t, n)
    }
    return {
        contracts: n.length,
        demoContracts: e.length - n.length,
        traders: new Set(n.map(e => e.user_id)).size,
        volume: r,
        estimate: Number((r * t).toFixed(2)),
        byAcademy: [...i.entries()].map(([e, n]) => ({
            academy: e,
            ...n,
            estimate: Number((n.volume * t).toFixed(2))
        }))
    }
}
var c = e => /PUT|MULTDOWN/.test(e) ? `SELL` : `BUY`,
    l = [{
        label: e.se84ade86b32c,
        duration: 15,
        unit: `s`
    }, {
        label: e.sb705a9eac7d7,
        duration: 30,
        unit: `s`
    }, {
        label: e.sac3e9aa38bfc,
        duration: 45,
        unit: `s`
    }, {
        label: e.s3eb8a90885d8,
        duration: 1,
        unit: `m`
    }, {
        label: e.s47742d68e8a0,
        duration: 2,
        unit: `m`
    }, {
        label: e.sb45ebd80dec0,
        duration: 5,
        unit: `m`
    }, {
        label: e.s1fe6e8d6c5c9,
        duration: 5,
        unit: `t`
    }, {
        label: e.sda5bbd076cea,
        duration: 10,
        unit: `t`
    }];

function u(e) {
    let t = /^(\d+)([tsmhd])$/.exec(e);
    if (!t) return null;
    let n = Number(t[1]),
        r = t[2];
    return {
        value: n * (r === `m` ? 60 : r === `h` ? 3600 : r === `d` ? 86400 : 1),
        ticks: r === `t`
    }
}

function d(e) {
    return l.filter(t => [`CALL`, `PUT`].every(n => e.some(e => {
        if (e.contract_type !== n) return !1;
        let r = u(e.min_contract_duration ?? ``),
            i = u(e.max_contract_duration ?? ``),
            a = u(`${t.duration}${t.unit}`);
        return !!r && !!i && !!a && r.ticks === a.ticks && i.ticks === a.ticks && a.value >= r.value && a.value <= i.value
    })))
}

function f(e, t) {
    if (!e.multiplier || !e.entry_spot || e.current_spot === null || !(e.buy_price > 0)) return null;
    let n = c(e.contract_type) === `BUY` ? 1 : -1;
    return e.current_spot + (t - e.profit) * e.entry_spot / (e.buy_price * e.multiplier) * n
}

function p(e, t) {
    return {
        profit: Number((t - e).toFixed(2)),
        percent: e > 0 ? Number(((t / e - 1) * 100).toFixed(2)) : 0
    }
}

function m(e, t = new Date) {
    let n = e.filter(e => new Date(e.purchased_at).getTime() >= o(t).getTime()),
        r = n.filter(e => e.status !== `open`);
    return {
        operations: n.length,
        won: r.filter(e => (e.profit ?? 0) > 0).length,
        lost: r.filter(e => (e.profit ?? 0) < 0).length,
        net: r.reduce((e, t) => e + (t.profit ?? 0), 0),
        lostAmount: r.reduce((e, t) => e + Math.max(0, -(t.profit ?? 0)), 0),
        reserved: n.filter(e => e.status === `open`).reduce((e, t) => e + t.stake, 0)
    }
}
export {
    p as a, f as i, d as n, m as o, s as r, c as s, a as t
};