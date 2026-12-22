const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/routes-CoO-7eS2.js", "assets/jsx-runtime-BpzPEenQ.js", "assets/rolldown-runtime-Dd_uD5pT.js", "assets/AcademyLanding-C26uebj0.js", "assets/dist-u0zabGr-.js", "assets/link-7VJ9-hJf.js", "assets/useSelector-DZeiFFIE.js", "assets/useRouter-BKyEUoUu.js", "assets/useServerFn-DeGsIdPT.js", "assets/createServerFn-1WoW48TW.js", "assets/not-found-i5RsCZif.js", "assets/useQuery-DZX1ORc6.js", "assets/QueryClientProvider-CtCuCb3o.js", "assets/locale-C6Q0WA3I.js", "assets/i18n-2qSmU8WZ.js", "assets/preload-helper-Czpn1I53.js", "assets/landing-highlight-Dv3psAwz.js", "assets/types-BUT_bzqT.js", "assets/vertical-people-4-B3gJ0a3P.js", "assets/plans.functions-IsCUfBpa.js", "assets/auth-middleware-JDjVgB0Q.js", "assets/createLucideIcon-BIMOWRte.js", "assets/arrow-down-BOEIEcDc.js", "assets/arrow-right-B_83Z31W.js", "assets/badge-check-BdEEfDA9.js", "assets/bell-ring-vfGjIguY.js", "assets/bell-CDn1uUX_.js", "assets/book-open-W1eiWWBU.js", "assets/bot-BXu8SCN0.js", "assets/chart-candlestick-DcDVROMP.js", "assets/chart-column-B1-coVp1.js", "assets/chart-line-D8v6fMJ3.js", "assets/check-DUzLft2-.js", "assets/chevron-right-_STh4osj.js", "assets/circle-play-YPA13Ixv.js", "assets/clock-DUr4FZmr.js", "assets/crosshair-BeTcdGyD.js", "assets/crown-BpKphD7A.js", "assets/download-DxkM6OZh.js", "assets/eye-C9KY8Gv7.js", "assets/flame-BVRVIR9o.js", "assets/gift-BcT830X8.js", "assets/graduation-cap-NhBMlRp3.js", "assets/layers-4Ab7nPUq.js", "assets/lightbulb-OzfAgcsF.js", "assets/lock-BRLSzuRK.js", "assets/mail-DoVVj8xE.js", "assets/maximize-2-yH6rEZJG.js", "assets/message-circle-BQi9DCnG.js", "assets/messages-square-B2lXri0G.js", "assets/pause-CzrYFA3C.js", "assets/play-rWE5ZSzw.js", "assets/radio-D81zWVUc.js", "assets/send-ISLLsZFH.js", "assets/shield-check-D4pQgpzf.js", "assets/sliders-horizontal-BF4Xx3EO.js", "assets/smartphone-D6tb1E6c.js", "assets/star-D1GZJ1Qo.js", "assets/target-C5AT0s_s.js", "assets/trending-up-B1wNAzsB.js", "assets/trophy-BO1ZxXRs.js", "assets/user-plus-CNNogsQi.js", "assets/user-x-DS_W7Gc6.js", "assets/users-bMEexXBR.js", "assets/button-D_zBAAAP.js", "assets/dist-BobFCjoG.js", "assets/utils-B6KiDbIe.js", "assets/academy-brand-DkAfnkpg.js", "assets/dialog-sXLqhDea.js", "assets/x-Ca27jb9A.js", "assets/dist-0vKyVDda.js", "assets/dist-B7Y9DGmZ.js", "assets/dist-DyDh62_g.js", "assets/dist-9hEPZqys.js", "assets/es2015-BoxhsXrf.js", "assets/plans-DlBbzsZg.js", "assets/courses-B2D2dhEz.js", "assets/model-CcT6i-YR.js", "assets/es-DhnexAqq.js", "assets/accordion-uV9MYPAz.js", "assets/chevron-down-B_KkDbyl.js", "assets/dist-D_gHAEmz.js", "assets/DerivAccountButton-DfLVxguz.js", "assets/arrow-up-right-Cew82Fai.js", "assets/copy-lYOH-T7J.js", "assets/membership-BUsk65Wy.js", "assets/academy-auth-CGYZ7wbX.js", "assets/HomeLanding-CWuVGQ6p.js", "assets/home-rTdoeJtd.js", "assets/copy-chat.functions-DCfM-WqP.js", "assets/arrow-down-right-Ca3J_n9f.js", "assets/LanguageSwitcher-1muvww4T.js", "assets/link-2-C0FlT99v.js", "assets/menu-x9dSbD_D.js", "assets/shield-alert-DV3FW_he.js", "assets/sparkles-BnHem857.js", "assets/square-CL1X8Hni.js", "assets/Logo-DgDO-61x.js", "assets/copy-chat-DNsWRAh3.js", "assets/lib-BeUXfaur.js", "assets/dist-CDMQDxld.js", "assets/tradecanvas.png.asset-DwfUDS53.js"]))) => i.map(i => d[i]);
import {
    n as e,
    t
} from "./lazyRouteComponent-CMmVYlGs.js";
import {
    c as n,
    m as r
} from "./locale-C6Q0WA3I.js";
import {
    t as i
} from "./preload-helper-Czpn1I53.js";
import {
    n as a
} from "./home-head-CnESRO8I.js";
import {
    o
} from "./reseller.functions-DR8GlE0b.js";
import {
    n as s
} from "./academy-public.functions-ZSxBsyT6.js";
var c = e(`/`)({
    head: ({
        loaderData: e
    }) => {
        let t = e?.tenant?.academy,
            i = e => e?.replace(/\[\[|\]\]/g, ``) ?? null,
            o = t ? {
                ...t,
                landing_headline: i(t.landing_headline),
                landing_subheadline: i(t.landing_subheadline),
                tagline: i(t.tagline)
            } : null;
        if (o && o.slug !== `traders-trade-campus`) {
            let e = o.landing_subheadline ?? o.tagline ?? n(r.sb2dff2df6c9a, {
                v0: o.name
            });
            return {
                meta: [{
                    title: o.landing_headline ? `${o.landing_headline} — ${o.name}` : o.name
                }, {
                    name: `description`,
                    content: e
                }, {
                    property: `og:title`,
                    content: o.landing_headline ?? o.name
                }, {
                    property: `og:description`,
                    content: e
                }, {
                    property: `og:type`,
                    content: `website`
                }, {
                    name: `twitter:card`,
                    content: `summary_large_image`
                }]
            }
        }
        return o ? {
            meta: [{
                title: r.sc45f04c5743d
            }, {
                name: `description`,
                content: r.s6bffc89c14c9
            }, {
                property: `og:title`,
                content: r.scf87ac361775
            }, {
                property: `og:description`,
                content: r.s295f819d301f
            }, {
                property: `og:type`,
                content: `website`
            }, {
                name: `twitter:card`,
                content: `summary_large_image`
            }]
        } : a(`es`)
    },
    loader: async () => {
        let e = await o().catch(() => null);
        return e ? {
            tenant: await s({
                data: {
                    slug: e
                }
            }).catch(() => null)
        } : {
            tenant: null
        }
    },
    component: t(() => i(() => import(`./routes-CoO-7eS2.js`), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101])), `component`)
});
export {
    c as t
};