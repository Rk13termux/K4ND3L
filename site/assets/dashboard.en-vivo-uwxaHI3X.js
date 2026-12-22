const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/dashboard.en-vivo-DWgYqTuq.js", "assets/rolldown-runtime-Dd_uD5pT.js", "assets/jsx-runtime-BpzPEenQ.js", "assets/link-7VJ9-hJf.js", "assets/useSelector-DZeiFFIE.js", "assets/useRouter-BKyEUoUu.js", "assets/useServerFn-DeGsIdPT.js", "assets/createServerFn-1WoW48TW.js", "assets/not-found-i5RsCZif.js", "assets/useQuery-DZX1ORc6.js", "assets/QueryClientProvider-CtCuCb3o.js", "assets/locale-C6Q0WA3I.js", "assets/i18n-2qSmU8WZ.js", "assets/dist-u0zabGr-.js", "assets/preload-helper-Czpn1I53.js", "assets/panel-B45SdA5N.js", "assets/arrow-left-C5iNi338.js", "assets/createLucideIcon-BIMOWRte.js", "assets/circle-play-YPA13Ixv.js", "assets/lock-BRLSzuRK.js", "assets/WhepPlayer-D2A9jLIe.js", "assets/whip-Bka-Fqq6.js", "assets/volume-2-BBXT4cnv.js", "assets/button-D_zBAAAP.js", "assets/dist-BobFCjoG.js", "assets/utils-B6KiDbIe.js", "assets/loader-circle-Dqkxx04a.js", "assets/mic-off-QjolITWi.js", "assets/volume-x-Dt66Tjl7.js", "assets/radio-D81zWVUc.js", "assets/use-academy-DGQGQ2iS.js", "assets/queryOptions-Dfvzj6n2.js", "assets/session-user-DFndHF35.js", "assets/use-profile-DHP0gbI3.js", "assets/StatCard-D2tzAnDU.js", "assets/use-entitlement-5Ezer2vJ.js", "assets/membership.functions-vWmhYACh.js", "assets/auth-middleware-JDjVgB0Q.js", "assets/live-stream.functions-1ssHhZcB.js", "assets/use-stage-ping-CcftNXBS.js", "assets/useMutation-CPeVjqYG.js", "assets/arrow-down-BOEIEcDc.js", "assets/pin-C9kzqA32.js", "assets/send-ISLLsZFH.js", "assets/EmojiPicker-tm7TECcO.js", "assets/popover-Dxme93em.js", "assets/dist-B7Y9DGmZ.js", "assets/dist-DyDh62_g.js", "assets/dist-9hEPZqys.js", "assets/es2015-BoxhsXrf.js", "assets/dist-Bp0rOL4K.js", "assets/dist-D3q3GLHU.js", "assets/trash-2-CuubWxA9.js", "assets/users-bMEexXBR.js", "assets/input-Dd2LDwMy.js", "assets/access-CDGqCeEK.js", "assets/StageViewer-LK6tYHfx.js", "assets/mic-DSCdmTtT.js", "assets/live-guests.functions-NTwp4oj7.js", "assets/member-middleware-Cr8mUQlh.js", "assets/checkbox-KUCfBMDi.js", "assets/check-DUzLft2-.js", "assets/alert-dialog-cCa2y569.js", "assets/dist-0vKyVDda.js", "assets/LiveStatusBadge-B9kB3NaK.js", "assets/use-live-now-DXe-JmCL.js"]))) => i.map(i => d[i]);
import {
    n as e,
    t
} from "./lazyRouteComponent-CMmVYlGs.js";
import {
    m as n
} from "./locale-C6Q0WA3I.js";
import {
    t as r
} from "./preload-helper-Czpn1I53.js";
var i = e(`/_authenticated/dashboard/en-vivo`)({
    validateSearch: e => {
        let t = e.stream;
        return typeof t == `string` && t.length < 80 ? {
            stream: t
        } : {}
    },
    head: () => {
        let e = n.s1b3076b412ad,
            t = n.sd275b137ca26;
        return {
            meta: [{
                title: e
            }, {
                name: `description`,
                content: t
            }, {
                property: `og:title`,
                content: e
            }, {
                property: `og:description`,
                content: t
            }, {
                property: `og:type`,
                content: `website`
            }, {
                property: `og:site_name`,
                content: `TradeCampus`
            }, {
                name: `twitter:card`,
                content: `summary`
            }, {
                name: `twitter:title`,
                content: e
            }, {
                name: `twitter:description`,
                content: t
            }]
        }
    },
    component: t(() => r(() => import(`./dashboard.en-vivo-DWgYqTuq.js`), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65])), `component`)
});
export {
    i as t
};