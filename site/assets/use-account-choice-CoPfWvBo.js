import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t
} from "./jsx-runtime-BpzPEenQ.js";
import {
    r as n
} from "./dist-u0zabGr-.js";
import {
    t as r
} from "./useQuery-DZX1ORc6.js";
import {
    a as i,
    o as a,
    t as o
} from "./mt5-accounts-CJ1uXtiF.js";
var s = e(t(), 1),
    c = new Set,
    l = e => (c.add(e), window.addEventListener(`storage`, e), () => {
        c.delete(e), window.removeEventListener(`storage`, e)
    }),
    u = () => {
        try {
            return localStorage.getItem(o)
        } catch {
            return null
        }
    };

function d(e) {
    let {
        data: t
    } = r({
        queryKey: [`mt5`],
        queryFn: async () => (await n.from(`mt5_accounts`).select(`*`).neq(`status`, `deleted`).order(`created_at`)).data ?? []
    }), d = (0, s.useSyncExternalStore)(l, u, () => null), f = a(t ?? []), p = i(f, d, e);
    return {
        ready: t !== void 0,
        accounts: f,
        choice: p,
        setChoice: e => {
            try {
                localStorage.setItem(o, e)
            } catch {}
            c.forEach(e => e())
        },
        accountId: p && p !== `all` ? p : null,
        account: f.find(e => e.id === p) ?? null
    }
}
export {
    d as t
};