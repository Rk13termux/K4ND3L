import {
    c as e
} from "./locale-C6Q0WA3I.js";
import {
    t
} from "./i18n-2qSmU8WZ.js";
import {
    n,
    r
} from "./academy-public.functions-ZSxBsyT6.js";
async function i(e) {
    let t = e || await r();
    return t ? (await n({
        data: {
            slug: t
        }
    }))?.academy ?? null : null
}

function a(n, r = !1, i = `es`) {
    let a = t[i].auth,
        o = `${r?a.resetTitle:a.loginTitle} — ${n}`,
        s = e(r ? a.metaReset : a.metaLogin, {
            name: n
        });
    return {
        meta: [{
            title: o
        }, {
            name: `description`,
            content: s
        }, {
            property: `og:title`,
            content: o
        }, {
            property: `og:description`,
            content: s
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
    }
}
export {
    i as n, a as t
};