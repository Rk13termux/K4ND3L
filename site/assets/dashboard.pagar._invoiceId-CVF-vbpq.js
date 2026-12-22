const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/dashboard.pagar._invoiceId-Bn9IqmZP.js", "assets/jsx-runtime-BpzPEenQ.js", "assets/rolldown-runtime-Dd_uD5pT.js", "assets/link-7VJ9-hJf.js", "assets/useSelector-DZeiFFIE.js", "assets/useRouter-BKyEUoUu.js", "assets/useServerFn-DeGsIdPT.js", "assets/createServerFn-1WoW48TW.js", "assets/not-found-i5RsCZif.js", "assets/useQuery-DZX1ORc6.js", "assets/QueryClientProvider-CtCuCb3o.js", "assets/locale-C6Q0WA3I.js", "assets/i18n-2qSmU8WZ.js", "assets/dist-u0zabGr-.js", "assets/preload-helper-Czpn1I53.js", "assets/copy-panel.functions-BX3rsNCj.js", "assets/auth-middleware-JDjVgB0Q.js", "assets/arrow-left-C5iNi338.js", "assets/createLucideIcon-BIMOWRte.js", "assets/button-D_zBAAAP.js", "assets/dist-BobFCjoG.js", "assets/utils-B6KiDbIe.js", "assets/copy-mUiKIENH.js", "assets/CopyFee-3cRYvSYe.js", "assets/copy-fee-Du2bSDSO.js", "assets/copy-receipt-f53VEW5h.js", "assets/CopyPay-CF21X2Qz.js", "assets/useMutation-CPeVjqYG.js", "assets/circle-check-IMNTL8B6.js", "assets/copy-lYOH-T7J.js", "assets/refresh-cw-C8_ZnEoi.js", "assets/send-ISLLsZFH.js", "assets/shield-check-D4pQgpzf.js", "assets/triangle-alert-C8-780wK.js", "assets/upload-CTOnM6lB.js", "assets/input-Dd2LDwMy.js", "assets/esm-kPXZEgxX.js"]))) => i.map(i => d[i]);
import {
    n as e,
    t
} from "./lazyRouteComponent-CMmVYlGs.js";
import {
    t as n
} from "./preload-helper-Czpn1I53.js";
import {
    t as r
} from "./copy-mUiKIENH.js";

function i(e, t) {
    let n = r(e),
        i = t ? `${t} — TradeCampus COPY` : `TradeCampus COPY — ${n.headline}`;
    return {
        meta: [{
            title: i
        }, {
            name: `description`,
            content: n.headline
        }, {
            property: `og:title`,
            content: i
        }, {
            property: `og:description`,
            content: n.headline
        }, {
            property: `og:type`,
            content: `website`
        }, {
            name: `twitter:card`,
            content: `summary_large_image`
        }]
    }
}
var a = e(`/_authenticated/dashboard/pagar/$invoiceId`)({
    head: () => i(`es`, r(`es`).payTitle),
    component: t(() => n(() => import(`./dashboard.pagar._invoiceId-Bn9IqmZP.js`), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36])), `component`)
});
export {
    i as n, a as t
};