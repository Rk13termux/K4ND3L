const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/copy.asistencia._token-BSeB3LRG.js", "assets/jsx-runtime-BpzPEenQ.js", "assets/rolldown-runtime-Dd_uD5pT.js", "assets/AssistanceManage-CMjIw_kZ.js", "assets/link-7VJ9-hJf.js", "assets/useSelector-DZeiFFIE.js", "assets/useRouter-BKyEUoUu.js", "assets/useServerFn-DeGsIdPT.js", "assets/createServerFn-1WoW48TW.js", "assets/not-found-i5RsCZif.js", "assets/QueryClientProvider-CtCuCb3o.js", "assets/i18n-2qSmU8WZ.js", "assets/dist-u0zabGr-.js", "assets/locale-C6Q0WA3I.js", "assets/preload-helper-Czpn1I53.js", "assets/assist-FHrYZTfF.js", "assets/auth-middleware-JDjVgB0Q.js", "assets/arrow-left-C5iNi338.js", "assets/createLucideIcon-BIMOWRte.js", "assets/AssistanceBooking-bS0N4A-t.js", "assets/useQuery-DZX1ORc6.js", "assets/circle-check-IMNTL8B6.js", "assets/message-circle-BQi9DCnG.js", "assets/video-CPQQkrM8.js", "assets/button-D_zBAAAP.js", "assets/dist-BobFCjoG.js", "assets/utils-B6KiDbIe.js", "assets/academy-requests-ja8AVxQB.js", "assets/types-BUT_bzqT.js", "assets/assistance-HlvF221I.js", "assets/calendar-DJ6Zz5tz.js", "assets/chevron-down-B_KkDbyl.js", "assets/chevron-left-CNCxSDz6.js", "assets/chevron-right-_STh4osj.js", "assets/startOfMonth-DMbscYK6.js", "assets/LanguageSwitcher-1muvww4T.js", "assets/HomeLanding-CWuVGQ6p.js", "assets/home-rTdoeJtd.js", "assets/copy-chat.functions-DCfM-WqP.js", "assets/arrow-down-right-Ca3J_n9f.js", "assets/arrow-right-B_83Z31W.js", "assets/arrow-up-right-Cew82Fai.js", "assets/badge-check-BdEEfDA9.js", "assets/bell-ring-vfGjIguY.js", "assets/download-DxkM6OZh.js", "assets/graduation-cap-NhBMlRp3.js", "assets/link-2-C0FlT99v.js", "assets/menu-x9dSbD_D.js", "assets/radio-D81zWVUc.js", "assets/send-ISLLsZFH.js", "assets/shield-alert-DV3FW_he.js", "assets/shield-check-D4pQgpzf.js", "assets/smartphone-D6tb1E6c.js", "assets/sparkles-BnHem857.js", "assets/square-CL1X8Hni.js", "assets/users-bMEexXBR.js", "assets/x-Ca27jb9A.js", "assets/Logo-DgDO-61x.js", "assets/model-CcT6i-YR.js", "assets/es-DhnexAqq.js", "assets/copy-chat-DNsWRAh3.js", "assets/accordion-uV9MYPAz.js", "assets/dist-B7Y9DGmZ.js", "assets/dist-DyDh62_g.js", "assets/dist-9hEPZqys.js", "assets/dist-D_gHAEmz.js", "assets/DerivAccountButton-DfLVxguz.js", "assets/copy-lYOH-T7J.js", "assets/membership-BUsk65Wy.js", "assets/lib-BeUXfaur.js", "assets/dist-CDMQDxld.js", "assets/tradecanvas.png.asset-DwfUDS53.js", "assets/bell-CDn1uUX_.js", "assets/user-plus-CNNogsQi.js", "assets/copy-mUiKIENH.js", "assets/copy.asistencia._token-BX1qe3VY.js", "assets/copy.asistencia._token-BSf3-RDd.js"]))) => i.map(i => d[i]);
import {
    n as e,
    t
} from "./lazyRouteComponent-CMmVYlGs.js";
import {
    t as n
} from "./preload-helper-Czpn1I53.js";
import {
    a as r,
    t as i
} from "./assist-FHrYZTfF.js";
var a = e(`/copy/asistencia/$token`)({
    head: ({
        match: e
    }) => {
        let t = i(e.context.locale ?? `es`).manage.metaTitle;
        return {
            meta: [{
                title: t
            }, {
                name: `description`,
                content: t
            }, {
                property: `og:title`,
                content: t
            }, {
                property: `og:description`,
                content: t
            }, {
                property: `og:type`,
                content: `website`
            }, {
                name: `twitter:card`,
                content: `summary`
            }, {
                name: `robots`,
                content: `noindex, nofollow`
            }]
        }
    },
    loader: async ({
        params: e
    }) => /^[0-9a-f-]{36}$/i.test(e.token) ? r({
        data: {
            token: e.token
        }
    }).catch(() => null) : null,
    errorComponent: t(() => n(() => import(`./copy.asistencia._token-BSeB3LRG.js`), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74])), `errorComponent`),
    notFoundComponent: t(() => n(() => import(`./copy.asistencia._token-BX1qe3VY.js`), __vite__mapDeps([75, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74])), `notFoundComponent`),
    component: t(() => n(() => import(`./copy.asistencia._token-BSf3-RDd.js`), __vite__mapDeps([76, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74])), `component`)
});
export {
    a as t
};