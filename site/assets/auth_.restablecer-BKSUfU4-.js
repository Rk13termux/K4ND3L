const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/auth_.restablecer-D-VhJOeb.js", "assets/rolldown-runtime-Dd_uD5pT.js", "assets/jsx-runtime-BpzPEenQ.js", "assets/dist-u0zabGr-.js", "assets/link-7VJ9-hJf.js", "assets/useSelector-DZeiFFIE.js", "assets/useRouter-BKyEUoUu.js", "assets/useNavigate-DZKTlhbu.js", "assets/useServerFn-DeGsIdPT.js", "assets/createServerFn-1WoW48TW.js", "assets/not-found-i5RsCZif.js", "assets/locale-C6Q0WA3I.js", "assets/i18n-2qSmU8WZ.js", "assets/preload-helper-Czpn1I53.js", "assets/button-D_zBAAAP.js", "assets/dist-BobFCjoG.js", "assets/utils-B6KiDbIe.js", "assets/input-Dd2LDwMy.js", "assets/academy-brand-DkAfnkpg.js", "assets/label-CV-cQwek.js", "assets/dist-DyDh62_g.js", "assets/auth-validation-CvyzKyHx.js", "assets/Logo-DgDO-61x.js", "assets/PasswordChecklist-GwxlFNAB.js", "assets/check-DUzLft2-.js", "assets/createLucideIcon-BIMOWRte.js", "assets/circle-BuF_g_mK.js", "assets/eye-off-BPJMWtys.js", "assets/eye-C9KY8Gv7.js"]))) => i.map(i => d[i]);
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
var a = e(`/auth_/restablecer`)({
    validateSearch: e => typeof e.academia == `string` ? {
        academia: e.academia.trim().toLowerCase()
    } : {},
    loaderDeps: ({
        search: e
    }) => ({
        academia: e.academia
    }),
    loader: ({
        deps: e
    }) => r(e.academia),
    head: ({
        loaderData: e
    }) => i(e?.name ?? `TradeCampus`, !0),
    component: t(() => n(() => import(`./auth_.restablecer-D-VhJOeb.js`), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28])), `component`)
});
export {
    a as t
};