const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/auth-Pdvsumni.js", "assets/rolldown-runtime-Dd_uD5pT.js", "assets/jsx-runtime-BpzPEenQ.js", "assets/dist-u0zabGr-.js", "assets/useNavigate-DZKTlhbu.js", "assets/useRouter-BKyEUoUu.js", "assets/useServerFn-DeGsIdPT.js", "assets/createServerFn-1WoW48TW.js", "assets/not-found-i5RsCZif.js", "assets/QueryClientProvider-CtCuCb3o.js", "assets/i18n-2qSmU8WZ.js", "assets/locale-C6Q0WA3I.js", "assets/preload-helper-Czpn1I53.js", "assets/plans.functions-IsCUfBpa.js", "assets/auth-middleware-JDjVgB0Q.js", "assets/eye-off-BPJMWtys.js", "assets/createLucideIcon-BIMOWRte.js", "assets/eye-C9KY8Gv7.js", "assets/LanguageSwitcher-1muvww4T.js", "assets/utils-B6KiDbIe.js", "assets/button-D_zBAAAP.js", "assets/dist-BobFCjoG.js", "assets/input-Dd2LDwMy.js", "assets/academy-brand-DkAfnkpg.js", "assets/label-CV-cQwek.js", "assets/dist-DyDh62_g.js", "assets/copy-start-DUBzZVFC.js", "assets/types-BUT_bzqT.js", "assets/academy-auth-CGYZ7wbX.js", "assets/use-brand-blue-nq3fvU-8.js", "assets/auth-validation-CvyzKyHx.js", "assets/link-7VJ9-hJf.js", "assets/useSelector-DZeiFFIE.js", "assets/Logo-DgDO-61x.js", "assets/PasswordChecklist-GwxlFNAB.js", "assets/check-DUzLft2-.js", "assets/circle-BuF_g_mK.js"]))) => i.map(i => d[i]);
import {
    n as e,
    t
} from "./lazyRouteComponent-CMmVYlGs.js";
import {
    t as n
} from "./preload-helper-Czpn1I53.js";
import {
    n as r,
    t as i
} from "./academy-auth-brand-CLoFyao_.js";
var a = e(`/auth`)({
    validateSearch: e => {
        let t = {
            registro: e.registro === !0 || e.registro === `true`
        };
        return typeof e.academia == `string` && e.academia.trim() && (t.academia = e.academia.trim().toLowerCase()), typeof e.ref == `string` && /^[A-Za-z0-9_-]{1,80}$/.test(e.ref) && (t.ref = e.ref), e.redirect === `/comprar` && (t.redirect = `/comprar`), t
    },
    loaderDeps: ({
        search: e
    }) => ({
        academia: e.academia
    }),
    loader: ({
        deps: e
    }) => r(e.academia),
    head: ({
        loaderData: e,
        match: t
    }) => i(e?.name ?? `TradeCampus`, !1, t.context.locale ?? `es`),
    component: t(() => n(() => import(`./auth-Pdvsumni.js`), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36])), `component`)
});
export {
    a as t
};