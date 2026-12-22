const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/live.co._token-DxZMJbxZ.js", "assets/jsx-runtime-BpzPEenQ.js", "assets/rolldown-runtime-Dd_uD5pT.js", "assets/useRouter-BKyEUoUu.js", "assets/i18n-2qSmU8WZ.js", "assets/dist-u0zabGr-.js", "assets/locale-C6Q0WA3I.js", "assets/preload-helper-Czpn1I53.js", "assets/panel-B45SdA5N.js", "assets/button-D_zBAAAP.js", "assets/dist-BobFCjoG.js", "assets/utils-B6KiDbIe.js", "assets/live.co._token-D9nNSaRD.js", "assets/live.co._token-pulDbXVr.js", "assets/useServerFn-DeGsIdPT.js", "assets/createServerFn-1WoW48TW.js", "assets/not-found-i5RsCZif.js", "assets/useQuery-DZX1ORc6.js", "assets/QueryClientProvider-CtCuCb3o.js", "assets/useMutation-CPeVjqYG.js", "assets/LiveDrawLayer-iPd4rc_P.js", "assets/createLucideIcon-BIMOWRte.js", "assets/arrow-up-right-Cew82Fai.js", "assets/chevron-right-_STh4osj.js", "assets/eraser-BeeoYc6E.js", "assets/whip-Bka-Fqq6.js", "assets/volume-2-BBXT4cnv.js", "assets/mic-off-QjolITWi.js", "assets/mic-DSCdmTtT.js", "assets/minus-BIf9XGJa.js", "assets/trash-2-CuubWxA9.js", "assets/undo-2-B2YnC3FG.js", "assets/user-x-DS_W7Gc6.js", "assets/x-Ca27jb9A.js", "assets/WhepPlayer-D2A9jLIe.js", "assets/loader-circle-Dqkxx04a.js", "assets/volume-x-Dt66Tjl7.js", "assets/users-bMEexXBR.js", "assets/input-Dd2LDwMy.js", "assets/switch-8LafqpRW.js", "assets/dist-B7Y9DGmZ.js", "assets/dist-D3q3GLHU.js", "assets/dist-DyDh62_g.js", "assets/live-guests.functions-NTwp4oj7.js", "assets/auth-middleware-JDjVgB0Q.js", "assets/member-middleware-Cr8mUQlh.js", "assets/class-recorder-CIk8RvZ8.js"]))) => i.map(i => d[i]);
import {
    n as e,
    t
} from "./lazyRouteComponent-CMmVYlGs.js";
import {
    t as n
} from "./preload-helper-Czpn1I53.js";
import {
    t as r
} from "./panel-B45SdA5N.js";
import {
    r as i
} from "./live-guests.functions-NTwp4oj7.js";
var a = e(`/live/co/$token`)({
    loader: ({
        params: e
    }) => i({
        data: {
            token: e.token
        }
    }),
    head: () => {
        let e = r(`es`).live.stage.co;
        return {
            meta: [{
                title: e.meta
            }, {
                name: `description`,
                content: e.title
            }, {
                name: `robots`,
                content: `noindex, nofollow`
            }]
        }
    },
    errorComponent: t(() => n(() => import(`./live.co._token-DxZMJbxZ.js`), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])), `errorComponent`),
    notFoundComponent: t(() => n(() => import(`./live.co._token-D9nNSaRD.js`), __vite__mapDeps([12, 1, 2, 4, 5, 6, 7, 8])), `notFoundComponent`),
    component: t(() => n(() => import(`./live.co._token-pulDbXVr.js`), __vite__mapDeps([13, 2, 1, 5, 14, 15, 16, 3, 17, 18, 19, 6, 4, 7, 8, 20, 21, 22, 23, 24, 25, 26, 9, 10, 11, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46])), `component`)
});
export {
    a as t
};