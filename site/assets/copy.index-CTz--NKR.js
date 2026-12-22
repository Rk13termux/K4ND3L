const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/copy.index-_07phjz1.js", "assets/jsx-runtime-BpzPEenQ.js", "assets/rolldown-runtime-Dd_uD5pT.js", "assets/CopyLanding-xm6d5h76.js", "assets/link-7VJ9-hJf.js", "assets/useSelector-DZeiFFIE.js", "assets/useRouter-BKyEUoUu.js", "assets/locale-C6Q0WA3I.js", "assets/i18n-2qSmU8WZ.js", "assets/dist-u0zabGr-.js", "assets/preload-helper-Czpn1I53.js", "assets/home-rTdoeJtd.js", "assets/assist-FHrYZTfF.js", "assets/createServerFn-1WoW48TW.js", "assets/not-found-i5RsCZif.js", "assets/auth-middleware-JDjVgB0Q.js", "assets/createLucideIcon-BIMOWRte.js", "assets/arrow-left-C5iNi338.js", "assets/arrow-right-B_83Z31W.js", "assets/AssistanceBooking-bS0N4A-t.js", "assets/useServerFn-DeGsIdPT.js", "assets/useQuery-DZX1ORc6.js", "assets/QueryClientProvider-CtCuCb3o.js", "assets/circle-check-IMNTL8B6.js", "assets/message-circle-BQi9DCnG.js", "assets/video-CPQQkrM8.js", "assets/button-D_zBAAAP.js", "assets/dist-BobFCjoG.js", "assets/utils-B6KiDbIe.js", "assets/academy-requests-ja8AVxQB.js", "assets/types-BUT_bzqT.js", "assets/assistance-HlvF221I.js", "assets/calendar-DJ6Zz5tz.js", "assets/chevron-down-B_KkDbyl.js", "assets/chevron-left-CNCxSDz6.js", "assets/chevron-right-_STh4osj.js", "assets/startOfMonth-DMbscYK6.js", "assets/LanguageSwitcher-1muvww4T.js", "assets/HomeLanding-CWuVGQ6p.js", "assets/copy-chat.functions-DCfM-WqP.js", "assets/arrow-down-right-Ca3J_n9f.js", "assets/arrow-up-right-Cew82Fai.js", "assets/badge-check-BdEEfDA9.js", "assets/bell-ring-vfGjIguY.js", "assets/download-DxkM6OZh.js", "assets/graduation-cap-NhBMlRp3.js", "assets/link-2-C0FlT99v.js", "assets/menu-x9dSbD_D.js", "assets/radio-D81zWVUc.js", "assets/send-ISLLsZFH.js", "assets/shield-alert-DV3FW_he.js", "assets/shield-check-D4pQgpzf.js", "assets/smartphone-D6tb1E6c.js", "assets/sparkles-BnHem857.js", "assets/square-CL1X8Hni.js", "assets/users-bMEexXBR.js", "assets/x-Ca27jb9A.js", "assets/Logo-DgDO-61x.js", "assets/model-CcT6i-YR.js", "assets/es-DhnexAqq.js", "assets/copy-chat-DNsWRAh3.js", "assets/accordion-uV9MYPAz.js", "assets/dist-B7Y9DGmZ.js", "assets/dist-DyDh62_g.js", "assets/dist-9hEPZqys.js", "assets/dist-D_gHAEmz.js", "assets/DerivAccountButton-DfLVxguz.js", "assets/copy-lYOH-T7J.js", "assets/membership-BUsk65Wy.js", "assets/lib-BeUXfaur.js", "assets/dist-CDMQDxld.js", "assets/tradecanvas.png.asset-DwfUDS53.js", "assets/bell-CDn1uUX_.js", "assets/user-plus-CNNogsQi.js", "assets/play-rWE5ZSzw.js", "assets/copy-mUiKIENH.js", "assets/michael-escritorio-banner.jpg.asset-Cs5p8rJ-.js", "assets/copy-fee-Du2bSDSO.js", "assets/copy-start-DUBzZVFC.js", "assets/verification-cA9gE2Zd.js", "assets/es-CyJzXZle.js", "assets/copy.index-4Y1lDyOk.js", "assets/copy.index-DVGT3KYs.js"]))) => i.map(i => d[i]);
import {
    n as e,
    t
} from "./lazyRouteComponent-CMmVYlGs.js";
import {
    t as n
} from "./preload-helper-Czpn1I53.js";
import {
    t as r
} from "./home-head-CnESRO8I.js";
import {
    a as i
} from "./copy-panel.functions-BX3rsNCj.js";
import {
    s as a
} from "./membership.functions-vWmhYACh.js";
import {
    n as o
} from "./copy-chat.functions-DCfM-WqP.js";
import {
    s
} from "./assist-FHrYZTfF.js";
var c = e(`/copy/`)({
    head: ({
        match: e
    }) => r(e.context.locale ?? `es`),
    loader: async () => {
        let [e, t, n, r] = await Promise.all([i().catch(() => null), a().catch(() => ({
            code: null
        })), o().catch(() => []), s().catch(() => ({
            video: null,
            assistance: !1
        }))]);
        return {
            feePct: e?.fee_pct ?? 40,
            inviteCode: t.code,
            results: n,
            video: r.video,
            assistance: r.assistance
        }
    },
    errorComponent: t(() => n(() => import(`./copy.index-_07phjz1.js`), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80])), `errorComponent`),
    notFoundComponent: t(() => n(() => import(`./copy.index-4Y1lDyOk.js`), __vite__mapDeps([81, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80])), `notFoundComponent`),
    component: t(() => n(() => import(`./copy.index-DVGT3KYs.js`), __vite__mapDeps([82, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80])), `component`)
});
export {
    c as t
};