const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/verificacion.index-D_kVkJA3.js", "assets/jsx-runtime-BpzPEenQ.js", "assets/rolldown-runtime-Dd_uD5pT.js", "assets/useServerFn-DeGsIdPT.js", "assets/createServerFn-1WoW48TW.js", "assets/not-found-i5RsCZif.js", "assets/useRouter-BKyEUoUu.js", "assets/useQuery-DZX1ORc6.js", "assets/QueryClientProvider-CtCuCb3o.js", "assets/VerificationForms-BL_drK9Z.js", "assets/dist-u0zabGr-.js", "assets/link-7VJ9-hJf.js", "assets/useSelector-DZeiFFIE.js", "assets/auth-middleware-JDjVgB0Q.js", "assets/useMutation-CPeVjqYG.js", "assets/locale-C6Q0WA3I.js", "assets/i18n-2qSmU8WZ.js", "assets/preload-helper-Czpn1I53.js", "assets/types-BUT_bzqT.js", "assets/createLucideIcon-BIMOWRte.js", "assets/arrow-down-BOEIEcDc.js", "assets/arrow-right-B_83Z31W.js", "assets/arrow-up-right-Cew82Fai.js", "assets/circle-check-IMNTL8B6.js", "assets/circle-x-DQeQ-d9w.js", "assets/utils-B6KiDbIe.js", "assets/button-D_zBAAAP.js", "assets/dist-BobFCjoG.js", "assets/input-Dd2LDwMy.js", "assets/dialog-sXLqhDea.js", "assets/x-Ca27jb9A.js", "assets/dist-0vKyVDda.js", "assets/dist-B7Y9DGmZ.js", "assets/dist-DyDh62_g.js", "assets/dist-9hEPZqys.js", "assets/es2015-BoxhsXrf.js", "assets/textarea-CgVLPPN2.js", "assets/verification-cA9gE2Zd.js", "assets/es-CyJzXZle.js", "assets/search-58ec5HxR.js", "assets/VerificationGate-3mIZTTk5.js", "assets/LanguageSwitcher-1muvww4T.js", "assets/lock-BRLSzuRK.js", "assets/copy-mUiKIENH.js", "assets/Logo-DgDO-61x.js", "assets/model-CcT6i-YR.js", "assets/es-DhnexAqq.js"]))) => i.map(i => d[i]);
import {
    n as e,
    t
} from "./lazyRouteComponent-CMmVYlGs.js";
import {
    t as n
} from "./preload-helper-Czpn1I53.js";
import {
    t as r
} from "./es-CyJzXZle.js";
var i = () => n(() => import(`./verificacion.index-D_kVkJA3.js`), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46])),
    a = e => typeof e == `string` && e ? e.slice(0, 80) : void 0,
    o = e(`/verificacion/`)({
        validateSearch: e => {
            let t = {},
                n = a(e.tipo),
                r = a(e.pais),
                i = a(e.riesgo),
                o = a(e.q);
            return n && (t.tipo = n), r && (t.pais = r), i && (t.riesgo = i), o && (t.q = o), t
        },
        head: () => ({
            meta: [{
                title: `${r.title} — TradeCampus`
            }, {
                name: `description`,
                content: r.subtitle
            }, {
                property: `og:title`,
                content: r.title
            }, {
                property: `og:description`,
                content: r.subtitle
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
        }),
        component: t(i, `component`)
    });
export {
    o as t
};