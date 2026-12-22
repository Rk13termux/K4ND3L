const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/jspdf.es.min-BtWKl28X.js", "assets/rolldown-runtime-Dd_uD5pT.js", "assets/preload-helper-Czpn1I53.js", "assets/typeof-B5XbjTb1.js"]))) => i.map(i => d[i]);
import {
    t as e
} from "./preload-helper-Czpn1I53.js";
import {
    t
} from "./copy-fee-Du2bSDSO.js";
async function n(n, r, i, a) {
    let {
        jsPDF: o
    } = await e(async () => {
        let {
            jsPDF: e
        } = await import(`./jspdf.es.min-BtWKl28X.js`);
        return {
            jsPDF: e
        }
    }, __vite__mapDeps([0, 1, 2, 3])), s = new o({
        unit: `pt`,
        format: `a5`
    }), c = e => new Intl.NumberFormat(i, {
        style: `currency`,
        currency: `USD`
    }).format(e), l = t({
        ...n,
        equity_end: n.equity_start + n.base,
        deposits: 0,
        withdrawals: 0
    }), u = [
        [r.rcpPeriod, n.period],
        [r.rcpAccount, a],
        [r.ctlGain, c(n.base)],
        [`${r.youKeep} (${l.retainedPct} %)`, c(l.retained)],
        [`${r.tcFee} (${l.feePct} %)`, c(n.amount)],
        [r.rcpPaidAt, n.paid_at ? new Intl.DateTimeFormat(i, {
            dateStyle: `long`,
            timeStyle: `short`
        }).format(new Date(n.paid_at)) : `—`],
        [r.rcpMethod, [n.method, n.network].filter(Boolean).join(` · `) || `—`], ...n.tx_hash ? [
            [r.rcpHash, n.tx_hash]
        ] : [], ...n.hwm_after == null ? [] : [
            [r.rcpHwm, c(n.hwm_after)]
        ]
    ];
    s.setFont(`helvetica`, `bold`), s.setFontSize(16), s.text(`TradeCampus`, 36, 48), s.setFontSize(12), s.text(r.rcpTitle, 36, 70), s.setFont(`helvetica`, `normal`), s.setFontSize(8), s.setTextColor(110), s.text(n.id, 36, 84), s.setTextColor(0);
    let d = 116;
    s.setFontSize(10);
    for (let [e, t] of u) {
        s.setTextColor(110), s.text(e, 36, d), s.setTextColor(0);
        let n = s.splitTextToSize(t, 210);
        s.text(n, 384, d, {
            align: `right`
        }), d += 12 * n.length + 10, s.setDrawColor(225), s.line(36, d - 12, 384, d - 12)
    }
    s.setFontSize(8), s.setTextColor(110), s.text(s.splitTextToSize(r.rcpFoot, 348), 36, d + 14), s.save(`TradeCampus-COPY-${n.period}-${a}.pdf`)
}
export {
    n as t
};