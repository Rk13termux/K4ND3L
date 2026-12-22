const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/a._slug-C6Y2emT1.js", "assets/jsx-runtime-BpzPEenQ.js", "assets/rolldown-runtime-Dd_uD5pT.js", "assets/link-7VJ9-hJf.js", "assets/useSelector-DZeiFFIE.js", "assets/useRouter-BKyEUoUu.js", "assets/button-D_zBAAAP.js", "assets/dist-BobFCjoG.js", "assets/utils-B6KiDbIe.js", "assets/a._slug-4sc_vrxY.js", "assets/dist-u0zabGr-.js", "assets/useServerFn-DeGsIdPT.js", "assets/createServerFn-1WoW48TW.js", "assets/not-found-i5RsCZif.js", "assets/useQuery-DZX1ORc6.js", "assets/QueryClientProvider-CtCuCb3o.js", "assets/academy-public.functions-ZSxBsyT6.js", "assets/auth-middleware-JDjVgB0Q.js", "assets/AcademyLanding-C26uebj0.js", "assets/locale-C6Q0WA3I.js", "assets/i18n-2qSmU8WZ.js", "assets/preload-helper-Czpn1I53.js", "assets/landing-highlight-Dv3psAwz.js", "assets/types-BUT_bzqT.js", "assets/vertical-people-4-B3gJ0a3P.js", "assets/plans.functions-IsCUfBpa.js", "assets/createLucideIcon-BIMOWRte.js", "assets/arrow-down-BOEIEcDc.js", "assets/arrow-right-B_83Z31W.js", "assets/badge-check-BdEEfDA9.js", "assets/bell-ring-vfGjIguY.js", "assets/bell-CDn1uUX_.js", "assets/book-open-W1eiWWBU.js", "assets/bot-BXu8SCN0.js", "assets/chart-candlestick-DcDVROMP.js", "assets/chart-column-B1-coVp1.js", "assets/chart-line-D8v6fMJ3.js", "assets/check-DUzLft2-.js", "assets/chevron-right-_STh4osj.js", "assets/circle-play-YPA13Ixv.js", "assets/clock-DUr4FZmr.js", "assets/crosshair-BeTcdGyD.js", "assets/crown-BpKphD7A.js", "assets/download-DxkM6OZh.js", "assets/eye-C9KY8Gv7.js", "assets/flame-BVRVIR9o.js", "assets/gift-BcT830X8.js", "assets/graduation-cap-NhBMlRp3.js", "assets/layers-4Ab7nPUq.js", "assets/lightbulb-OzfAgcsF.js", "assets/lock-BRLSzuRK.js", "assets/mail-DoVVj8xE.js", "assets/maximize-2-yH6rEZJG.js", "assets/message-circle-BQi9DCnG.js", "assets/messages-square-B2lXri0G.js", "assets/pause-CzrYFA3C.js", "assets/play-rWE5ZSzw.js", "assets/radio-D81zWVUc.js", "assets/send-ISLLsZFH.js", "assets/shield-check-D4pQgpzf.js", "assets/sliders-horizontal-BF4Xx3EO.js", "assets/smartphone-D6tb1E6c.js", "assets/star-D1GZJ1Qo.js", "assets/target-C5AT0s_s.js", "assets/trending-up-B1wNAzsB.js", "assets/trophy-BO1ZxXRs.js", "assets/user-plus-CNNogsQi.js", "assets/user-x-DS_W7Gc6.js", "assets/users-bMEexXBR.js", "assets/academy-brand-DkAfnkpg.js", "assets/dialog-sXLqhDea.js", "assets/x-Ca27jb9A.js", "assets/dist-0vKyVDda.js", "assets/dist-B7Y9DGmZ.js", "assets/dist-DyDh62_g.js", "assets/dist-9hEPZqys.js", "assets/es2015-BoxhsXrf.js", "assets/plans-DlBbzsZg.js", "assets/courses-B2D2dhEz.js", "assets/model-CcT6i-YR.js", "assets/es-DhnexAqq.js", "assets/accordion-uV9MYPAz.js", "assets/chevron-down-B_KkDbyl.js", "assets/dist-D_gHAEmz.js", "assets/DerivAccountButton-DfLVxguz.js", "assets/arrow-up-right-Cew82Fai.js", "assets/copy-lYOH-T7J.js", "assets/membership-BUsk65Wy.js", "assets/academy-auth-CGYZ7wbX.js"]))) => i.map(i => d[i]);
import {
    n as e,
    t
} from "./lazyRouteComponent-CMmVYlGs.js";
import {
    t as n
} from "./preload-helper-Czpn1I53.js";
import {
    n as r
} from "./academy-public.functions-ZSxBsyT6.js";
import {
    i,
    t as a
} from "./landing-highlight-Dv3psAwz.js";
var o = e(`/a/$slug`)({
    loader: async ({
        params: e
    }) => await r({
        data: {
            slug: e.slug
        }
    }),
    head: ({
        loaderData: e
    }) => {
        let t = e?.academy;
        if (!t) return {
            meta: [{
                title: `Academia no disponible`
            }, {
                name: `description`,
                content: `Esta academia no está disponible o aún no se ha publicado.`
            }, {
                property: `og:title`,
                content: `Academia no disponible`
            }, {
                property: `og:description`,
                content: `Esta academia no está disponible o aún no se ha publicado.`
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
        let n = i(t).sections.find(e => e.id === `hero`)?.fields,
            r = n?.title || t.landing_headline,
            o = n?.text || t.landing_subheadline,
            s = n?.image,
            c = `${t.name} — ${r?a(r):`Aprende a operar con disciplina`}`,
            l = (o ? a(o) : null) ?? t.tagline ?? `Únete a ${t.name}: cursos, señales del mentor, control de riesgo en MT5 y asistente IA 24/7.`;
        return {
            meta: [{
                title: c
            }, {
                name: `description`,
                content: l
            }, {
                property: `og:title`,
                content: c
            }, {
                property: `og:description`,
                content: l
            }, {
                property: `og:type`,
                content: `website`
            }, {
                name: `twitter:card`,
                content: `summary_large_image`
            }, ...s?.startsWith(`https://`) ? [{
                property: `og:image`,
                content: s
            }, {
                name: `twitter:image`,
                content: s
            }] : []]
        }
    },
    notFoundComponent: t(() => n(() => import(`./a._slug-C6Y2emT1.js`), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8])), `notFoundComponent`),
    component: t(() => n(() => import(`./a._slug-4sc_vrxY.js`), __vite__mapDeps([9, 2, 1, 10, 3, 4, 5, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 6, 7, 8, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88])), `component`)
});
export {
    o as t
};