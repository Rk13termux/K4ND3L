function e(e) {
    return 100 - e
}

function t(t) {
    let n = Math.round((t.equity_end - t.equity_start - t.deposits + t.withdrawals) * 100) / 100;
    return {
        net: n,
        retained: Math.round((n - t.amount) * 100) / 100,
        commission: t.amount,
        retainedPct: e(t.pct),
        feePct: t.pct
    }
}
export {
    e as n, t
};