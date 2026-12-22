const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/live._slug-CCxmrF2X.js", "assets/jsx-runtime-BpzPEenQ.js", "assets/rolldown-runtime-Dd_uD5pT.js", "assets/useRouter-BKyEUoUu.js", "assets/i18n-2qSmU8WZ.js", "assets/dist-u0zabGr-.js", "assets/locale-C6Q0WA3I.js", "assets/preload-helper-Czpn1I53.js", "assets/panel-B45SdA5N.js", "assets/button-D_zBAAAP.js", "assets/dist-BobFCjoG.js", "assets/utils-B6KiDbIe.js", "assets/live._slug-DsryqbuL.js", "assets/live._slug-BxxbWenk.js", "assets/link-7VJ9-hJf.js", "assets/useSelector-DZeiFFIE.js", "assets/live._slug-B5cl8Wm4.js", "assets/useServerFn-DeGsIdPT.js", "assets/createServerFn-1WoW48TW.js", "assets/not-found-i5RsCZif.js", "assets/useQuery-DZX1ORc6.js", "assets/QueryClientProvider-CtCuCb3o.js", "assets/live-public.functions-I4CJO3SV.js", "assets/auth-middleware-JDjVgB0Q.js", "assets/lock-BRLSzuRK.js", "assets/createLucideIcon-BIMOWRte.js", "assets/log-in-Ci6deTDe.js", "assets/WhepPlayer-D2A9jLIe.js", "assets/whip-Bka-Fqq6.js", "assets/volume-2-BBXT4cnv.js", "assets/loader-circle-Dqkxx04a.js", "assets/mic-off-QjolITWi.js", "assets/volume-x-Dt66Tjl7.js", "assets/pin-C9kzqA32.js", "assets/radio-D81zWVUc.js", "assets/users-bMEexXBR.js", "assets/use-entitlement-5Ezer2vJ.js", "assets/membership.functions-vWmhYACh.js", "assets/live-stream.functions-1ssHhZcB.js", "assets/use-stage-ping-CcftNXBS.js", "assets/useMutation-CPeVjqYG.js", "assets/arrow-down-BOEIEcDc.js", "assets/send-ISLLsZFH.js", "assets/EmojiPicker-tm7TECcO.js", "assets/popover-Dxme93em.js", "assets/dist-B7Y9DGmZ.js", "assets/dist-DyDh62_g.js", "assets/dist-9hEPZqys.js", "assets/es2015-BoxhsXrf.js", "assets/dist-Bp0rOL4K.js", "assets/dist-D3q3GLHU.js", "assets/trash-2-CuubWxA9.js", "assets/input-Dd2LDwMy.js", "assets/access-CDGqCeEK.js", "assets/StageViewer-LK6tYHfx.js", "assets/mic-DSCdmTtT.js", "assets/live-guests.functions-NTwp4oj7.js", "assets/member-middleware-Cr8mUQlh.js", "assets/checkbox-KUCfBMDi.js", "assets/check-DUzLft2-.js", "assets/alert-dialog-cCa2y569.js", "assets/dist-0vKyVDda.js", "assets/DerivAccountButton-DfLVxguz.js", "assets/arrow-up-right-Cew82Fai.js", "assets/copy-lYOH-T7J.js", "assets/membership-BUsk65Wy.js", "assets/model-CcT6i-YR.js", "assets/es-DhnexAqq.js"]))) => i.map(i => d[i]);
import {
    n as e,
    t
} from "./lazyRouteComponent-CMmVYlGs.js";
import {
    c as n
} from "./locale-C6Q0WA3I.js";
import {
    t as r
} from "./preload-helper-Czpn1I53.js";
import {
    t as i
} from "./panel-B45SdA5N.js";
import {
    t as a
} from "./live-public.functions-I4CJO3SV.js";
import {
    r as o
} from "./live-stream-YQNFf1qH.js";
var s = e(`/live/$slug`)({
    loader: ({
        params: e
    }) => a({
        data: {
            slug: e.slug
        }
    }),
    head: ({
        loaderData: e,
        params: t
    }) => {
        let r = i(`es`).live.pub;
        if (!e) return {
            meta: [{
                title: r.notFound
            }, {
                name: `description`,
                content: r.notFoundHint
            }, {
                property: `og:title`,
                content: r.notFound
            }, {
                property: `og:description`,
                content: r.notFoundHint
            }, {
                property: `og:type`,
                content: `website`
            }, {
                name: `twitter:card`,
                content: `summary`
            }, {
                name: `robots`,
                content: `noindex`
            }]
        };
        let {
            academy: a,
            live: s
        } = e, c = o(t.slug), l = s ? n(r.metaLive, {
            title: s.title,
            name: a.name
        }) : n(r.metaOffline, {
            name: a.name
        }), u = n(r.metaDesc, {
            name: a.name
        });
        return {
            meta: [{
                title: l
            }, {
                name: `description`,
                content: u
            }, {
                property: `og:title`,
                content: l
            }, {
                property: `og:description`,
                content: u
            }, {
                property: `og:type`,
                content: s ? `video.other` : `website`
            }, {
                property: `og:url`,
                content: c
            }, {
                name: `twitter:card`,
                content: a.cover ? `summary_large_image` : `summary`
            }, ...a.cover ? [{
                property: `og:image`,
                content: a.cover
            }, {
                name: `twitter:image`,
                content: a.cover
            }] : []],
            links: [{
                rel: `canonical`,
                href: c
            }]
        }
    },
    errorComponent: t(() => r(() => import(`./live._slug-CCxmrF2X.js`), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])), `errorComponent`),
    notFoundComponent: t(() => r(() => import(`./live._slug-DsryqbuL.js`), __vite__mapDeps([12, 13, 1, 2, 14, 15, 3, 4, 5, 6, 7, 8, 9, 10, 11])), `notFoundComponent`),
    component: t(() => r(() => import(`./live._slug-B5cl8Wm4.js`), __vite__mapDeps([16, 2, 1, 5, 14, 15, 3, 17, 18, 19, 20, 21, 6, 4, 7, 8, 22, 23, 24, 25, 26, 27, 28, 29, 9, 10, 11, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 13])), `component`)
});
export {
    s as t
};