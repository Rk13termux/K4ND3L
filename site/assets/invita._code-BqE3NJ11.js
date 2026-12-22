const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/invita._code-nUffOYPo.js", "assets/jsx-runtime-BpzPEenQ.js", "assets/rolldown-runtime-Dd_uD5pT.js", "assets/link-7VJ9-hJf.js", "assets/useSelector-DZeiFFIE.js", "assets/useRouter-BKyEUoUu.js", "assets/invita._code-CdIwx9Tl.js", "assets/invita._code-ChCr2u1W.js", "assets/invita._code-B39NFYgL.js"]))) => i.map(i => d[i]);
import {
    n as e
} from "./not-found-i5RsCZif.js";
import {
    n as t,
    t as n
} from "./lazyRouteComponent-CMmVYlGs.js";
import {
    t as r
} from "./preload-helper-Czpn1I53.js";
import {
    i
} from "./plans.functions-IsCUfBpa.js";
var a = t(`/invita/$code`)({
    loader: async ({
        params: t
    }) => {
        if (!/^[A-Za-z0-9_-]{1,80}$/.test(t.code) || !(await i({
                data: {
                    code: t.code
                }
            })).ok) throw e();
        return null
    },
    head: () => ({
        meta: [{
            title: `7 días VIP con TradeCampus`
        }, {
            name: `description`,
            content: `Practica y opera con Bruno: comienza con siete días VIP de prueba y 80 créditos.`
        }, {
            property: `og:title`,
            content: `Te invitaron a TradeCampus`
        }, {
            property: `og:description`,
            content: `Siete días VIP para empezar con tu propia cuenta MT5.`
        }, {
            property: `og:type`,
            content: `website`
        }, {
            name: `twitter:card`,
            content: `summary`
        }]
    }),
    component: n(() => r(() => import(`./invita._code-nUffOYPo.js`), __vite__mapDeps([0, 1, 2, 3, 4, 5])), `component`),
    notFoundComponent: n(() => r(() => import(`./invita._code-CdIwx9Tl.js`), __vite__mapDeps([6, 7, 1, 2, 3, 4, 5])), `notFoundComponent`),
    errorComponent: n(() => r(() => import(`./invita._code-B39NFYgL.js`), __vite__mapDeps([8, 7, 1, 2, 3, 4, 5])), `errorComponent`)
});
export {
    a as t
};