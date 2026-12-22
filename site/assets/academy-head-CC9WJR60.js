function e(e, t) {
    let n = `${e} — TradeCampus`;
    return {
        meta: [{
            title: n
        }, {
            name: `description`,
            content: t
        }, {
            property: `og:title`,
            content: n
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
    }
}
export {
    e as t
};