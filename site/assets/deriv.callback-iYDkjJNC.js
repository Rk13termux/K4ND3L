const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/deriv.callback-DyG2LT4e.js", "assets/rolldown-runtime-Dd_uD5pT.js", "assets/jsx-runtime-BpzPEenQ.js", "assets/link-7VJ9-hJf.js", "assets/useSelector-DZeiFFIE.js", "assets/useRouter-BKyEUoUu.js", "assets/useNavigate-DZKTlhbu.js", "assets/useServerFn-DeGsIdPT.js", "assets/createServerFn-1WoW48TW.js", "assets/not-found-i5RsCZif.js", "assets/locale-C6Q0WA3I.js", "assets/i18n-2qSmU8WZ.js", "assets/dist-u0zabGr-.js", "assets/preload-helper-Czpn1I53.js", "assets/loader-circle-Dqkxx04a.js", "assets/createLucideIcon-BIMOWRte.js", "assets/button-D_zBAAAP.js", "assets/dist-BobFCjoG.js", "assets/utils-B6KiDbIe.js", "assets/deriv-trading.functions-C_0DTYzm.js", "assets/auth-middleware-JDjVgB0Q.js"]))) => i.map(i => d[i]);
import {
    n as e,
    t
} from "./lazyRouteComponent-CMmVYlGs.js";
import {
    t as n
} from "./preload-helper-Czpn1I53.js";
var r = e(`/_authenticated/deriv/callback`)({
    validateSearch: e => ({
        code: typeof e.code == `string` ? e.code : void 0,
        state: typeof e.state == `string` ? e.state : void 0,
        error: typeof e.error == `string` ? e.error : void 0
    }),
    head: () => ({
        meta: [{
            title: `Conectando Deriv — TradeCampus`
        }, {
            name: `robots`,
            content: `noindex`
        }]
    }),
    component: t(() => n(() => import(`./deriv.callback-DyG2LT4e.js`), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20])), `component`)
});
export {
    r as t
};