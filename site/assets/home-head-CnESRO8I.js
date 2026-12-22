import {
    t as e
} from "./home-rTdoeJtd.js";
var t = (e, t) => ({
    meta: [{
        title: e
    }, {
        name: `description`,
        content: t
    }, {
        property: `og:title`,
        content: e
    }, {
        property: `og:description`,
        content: t
    }, {
        property: `og:type`,
        content: `website`
    }, {
        name: `twitter:card`,
        content: `summary_large_image`
    }]
});

function n(n) {
    let r = e(n);
    return t(r.metaTitle, r.metaDescription)
}

function r(n) {
    let r = e(n).copyPage;
    return t(r.metaTitle, r.metaDescription)
}

function i(n) {
    let r = e(n).request;
    return t(r.metaTitle, r.metaDescription)
}
export {
    n,
    i as r,
    r as t
};