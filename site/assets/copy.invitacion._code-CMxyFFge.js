const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/copy.invitacion._code-dT59t8pY.js", "assets/jsx-runtime-BpzPEenQ.js", "assets/rolldown-runtime-Dd_uD5pT.js", "assets/copy.invitacion._code-i9auNrSD.js", "assets/link-7VJ9-hJf.js", "assets/useSelector-DZeiFFIE.js", "assets/useRouter-BKyEUoUu.js", "assets/i18n-2qSmU8WZ.js", "assets/dist-u0zabGr-.js", "assets/locale-C6Q0WA3I.js", "assets/preload-helper-Czpn1I53.js", "assets/LanguageSwitcher-1muvww4T.js", "assets/createLucideIcon-BIMOWRte.js", "assets/utils-B6KiDbIe.js", "assets/button-D_zBAAAP.js", "assets/dist-BobFCjoG.js", "assets/copy-mUiKIENH.js", "assets/Logo-DgDO-61x.js", "assets/membership-BUsk65Wy.js", "assets/model-CcT6i-YR.js", "assets/es-DhnexAqq.js", "assets/copy-start-DUBzZVFC.js", "assets/types-BUT_bzqT.js", "assets/copy.invitacion._code-bG43-bhf.js", "assets/copy.invitacion._code-C0Y4GM1U.js"]))) => i.map(i => d[i]);
import {
    n as e,
    t
} from "./lazyRouteComponent-CMmVYlGs.js";
import {
    t as n
} from "./preload-helper-Czpn1I53.js";
import {
    t as r
} from "./membership.functions-vWmhYACh.js";
var i = e(`/copy/invitacion/$code`)({
    loader: async ({
        params: e
    }) => {
        let t = e.code.toLowerCase();
        return /^[a-z0-9]{8,32}$/.test(t) ? {
            code: t,
            valid: (await r({
                data: {
                    code: t
                }
            }).catch(() => ({
                valid: !1
            }))).valid
        } : {
            code: t,
            valid: !1
        }
    },
    head: () => ({
        meta: [{
            title: `TradeCampus`
        }, {
            name: `description`,
            content: `TradeCampus`
        }, {
            property: `og:title`,
            content: `TradeCampus`
        }, {
            property: `og:description`,
            content: `TradeCampus`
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
    }),
    errorComponent: t(() => n(() => import(`./copy.invitacion._code-dT59t8pY.js`), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22])), `errorComponent`),
    notFoundComponent: t(() => n(() => import(`./copy.invitacion._code-bG43-bhf.js`), __vite__mapDeps([23, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22])), `notFoundComponent`),
    component: t(() => n(() => import(`./copy.invitacion._code-C0Y4GM1U.js`), __vite__mapDeps([24, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22])), `component`)
});
export {
    i as t
};