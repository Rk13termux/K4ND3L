import {
    c as e,
    m as t
} from "./locale-C6Q0WA3I.js";
import {
    o as n,
    p as r,
    u as i
} from "./types-BUT_bzqT.js";
import {
    t as a
} from "./vertical-people-4-B3gJ0a3P.js";
var o = new Set([`hero`, `strategy`, `legs`, `preparation`, `application`, `promise`, `start`, `courses`, `pricing`, `faq`, `closing`]),
    s = new Set([`pains`, `alerts`, `templates`, `results`]),
    c = new Set([`risk`, `guarantee`]);

function l(e, n = `image`) {
    let r = n === `secondary_image` && e === `pains` ? `horizontal` : s.has(e) ? `vertical` : c.has(e) ? `square` : (o.has(e), `horizontal`);
    return r === `vertical` ? {
        orientation: r,
        aspect: `3:4`,
        ratio: `3 / 4`,
        className: `aspect-[3/4]`,
        label: t.s43174faa66a0,
        width: 1152,
        height: 1536,
        size: `1152x1536`
    } : r === `square` ? {
        orientation: r,
        aspect: `1:1`,
        ratio: `1 / 1`,
        className: `aspect-square`,
        label: t.s5febbf73864b,
        width: 1024,
        height: 1024,
        size: `1024x1024`
    } : {
        orientation: r,
        aspect: `16:9`,
        ratio: `16 / 9`,
        className: `aspect-video`,
        label: t.s87ea3d74efbc,
        width: 1536,
        height: 864,
        size: `1536x864`
    }
}
var ee = {
    hero: t.s1740876993fc,
    strategy: t.s07a35bd717a9,
    pains: t.sae990911690c,
    risk: t.s3a77ffd5e2e7,
    alerts: t.sf965c562ee77,
    templates: t.se7df770e85cf,
    results: t.s923754f09e6c,
    promise: t.sbb8b4e7becc9,
    guarantee: t.s8f21226173f6,
    closing: t.s60b703a22475
};

function u(e) {
    return /^https:\/\//.test(e) || /^\/__l5e\/assets-v1\/[a-zA-Z0-9-]+\/[a-zA-Z0-9._/-]+$/.test(e) || /^\/(?:src\/)?assets\/[a-zA-Z0-9._/-]+$/.test(e)
}
var d = [
        [`hero`, `Portada`],
        [`strategy`, t.s4654289ec6f7],
        [`pains`, t.sbffc78c1859e],
        [`legs`, t.s18bc96d5af32],
        [`preparation`, t.sd18cff78aff7],
        [`application`, t.scf047c2c79ef],
        [`risk`, t.s4bf31956be8c],
        [`alerts`, t.saefbb1b1bafd],
        [`templates`, t.s1a5c5778bf07],
        [`results`, `Resultados reales`],
        [`promise`, t.sd4510de68a2a],
        [`start`, t.sde5b8eb06913],
        [`courses`, `Cursos`],
        [`guarantee`, t.scf132d95c483],
        [`pricing`, `Precio`],
        [`faq`, `Preguntas frecuentes`],
        [`closing`, `Cierre`]
    ],
    f = [{
        id: `principiantes`,
        label: t.s6b21d869f510
    }, {
        id: `indices-sinteticos`,
        label: t.s5be77dbfe448
    }, {
        id: `forex`,
        label: t.s0f0362b31947
    }, {
        id: `cripto`,
        label: t.s24c77e18ce15
    }, {
        id: `boom-crash`,
        label: t.s00a3e67cf88f
    }, {
        id: `oro`,
        label: t.s2860c303a56f
    }, {
        id: `intradia`,
        label: t.sea7e824e285f
    }, {
        id: `swing`,
        label: t.s65d8d451ee22
    }];

function te(e, t) {
    return e.audience.includes(t) ? {
        ...e,
        audience: e.audience.filter(e => e !== t)
    } : e.audience.length >= 3 ? e : {
        ...e,
        audience: [...e.audience, t]
    }
}
var ne = {
        strategy: 2,
        pains: 3,
        legs: 3,
        preparation: 3,
        application: 3,
        risk: 2,
        alerts: 3,
        templates: 3,
        promise: 4,
        start: 3,
        faq: 5
    },
    p = [`hero`, `strategy`],
    m = [
        [`right`, `Lado derecho`],
        [`left`, `Lado izquierdo`],
        [`background`, t.s26019da61c8e]
    ],
    h = `image_layout`;

function re(e) {
    return m.some(([t]) => t === e) ? e : `right`
}

function g(n) {
    let r = [{
        key: `title`,
        label: n === `hero` ? `Titular` : t.s98a5efa60beb,
        kind: `text`
    }, {
        key: `text`,
        label: n === `hero` ? t.s2be292f59bdd : t.s6eeba656c0f3,
        kind: `textarea`
    }, {
        key: `image`,
        label: n === `hero` ? t.s4664f2c00e76 : `Foto`,
        kind: `image`
    }, {
        key: `button`,
        label: t.sb9a222e5802c,
        kind: `text`
    }];
    for (let i = 1; i <= (ne[n] ?? 0); i++) r.push({
        key: `item_${i}_title`,
        label: n === `faq` ? `Pregunta ${i}` : e(t.s248a33956976, {
            v0: i
        }),
        kind: `text`
    }), r.push({
        key: `item_${i}_text`,
        label: n === `faq` ? `Respuesta ${i}` : `Punto ${i} · texto`,
        kind: `textarea`
    });
    return (n === `pains` || n === `results`) && r.push({
        key: `secondary_title`,
        label: n === `pains` ? t.s47f7c159b7e7 : t.sffa4143765c2,
        kind: `text`
    }, {
        key: `secondary_text`,
        label: n === `pains` ? `Compromiso · texto` : t.s3f610bc370ff,
        kind: `textarea`
    }, {
        key: `secondary_button`,
        label: t.se6db20828710,
        kind: `text`
    }, {
        key: `secondary_image`,
        label: t.s762a6e0e2ad8,
        kind: `image`
    }), r
}
var _ = e => e && typeof e == `object` && !Array.isArray(e) ? e : {};

function v(e) {
    let t = _(e).sections,
        n = [],
        r = new Set;
    if (Array.isArray(t))
        for (let e of t) {
            let t = _(e),
                i = d.find(([e]) => e === t.id);
            if (!i || r.has(i[0])) continue;
            let a = i[0];
            r.add(a);
            let o = {};
            for (let e of g(a)) {
                let n = _(t.fields)[e.key];
                if (typeof n != `string`) continue;
                let r = n.trim().slice(0, e.kind === `image` ? 8192 : e.kind === `textarea` ? 2e3 : 240);
                e.kind === `image` && r && !u(r) || (o[e.key] = r)
            }
            let s = _(t.fields)[h];
            p.includes(a) && typeof s == `string` && m.some(([e]) => e === s) && (o[h] = s), n.push({
                id: a,
                visible: a === `hero` || t.visible !== !1,
                fields: o
            })
        }
    for (let [e] of d) r.has(e) || n.push({
        id: e,
        visible: !0,
        fields: {}
    });
    let i = _(e).audience,
        a = Array.isArray(i) ? [...new Set(i.filter(e => typeof e == `string` && f.some(t => t.id === e)))].slice(0, 3) : [];
    return {
        version: 1,
        show_visitor_count: _(e).show_visitor_count === !0,
        audience: a,
        sections: n
    }
}

function ie(e, t, n) {
    let r = [...e.sections],
        i = r.findIndex(e => e.id === t),
        a = i + n,
        o = r[i],
        s = r[a];
    return !o || !s ? e : (r[i] = s, r[a] = o, {
        ...e,
        sections: r
    })
}
var ae = i({
    academyName: r().trim().min(3).max(100),
    audience: r().trim().min(5).max(500),
    membership: r().trim().min(5).max(1e3),
    tone: n([`cercano`, `profesional`, `directo`]),
    description: r().trim().min(5).max(1500)
});

function oe(e, t) {
    return {
        ...e,
        sections: e.sections.map(e => {
            let n = t.find(t => t.id === e.id);
            if (!n) return e;
            let r = g(e.id).filter(e => e.kind === `image`).map(e => e.key),
                i = Object.fromEntries(Object.entries(n.fields).filter(([e]) => !r.includes(e)));
            return {
                ...e,
                fields: {
                    ...e.fields,
                    ...i
                }
            }
        })
    }
}
var se = `/assets/horizontal-abstract-4-Cr73YXwN.jpg`,
    ce = `/assets/horizontal-abstract-5-DjYQ2e51.jpg`,
    y = `/assets/horizontal-abstract-6-DBtqWH_a.jpg`,
    b = `/assets/horizontal-abstract-7-DJKwKmwj.jpg`,
    x = `/assets/horizontal-abstract-8-CRJ42hT6.jpg`,
    S = `/assets/horizontal-charts-4-JLCgX6sk.jpg`,
    C = `/assets/horizontal-charts-5-BU5K6vCL.jpg`,
    w = `/assets/horizontal-charts-6-BqebCc8A.jpg`,
    T = `/assets/horizontal-charts-7-CrKnUw--.jpg`,
    E = `/assets/horizontal-charts-8-Bo7SQ5IA.jpg`,
    D = `/assets/horizontal-environments-4-13ygqQYM.jpg`,
    O = `/assets/horizontal-environments-5-BCozoFyX.jpg`,
    k = `/assets/horizontal-environments-6-DCuqE82i.jpg`,
    A = `/assets/horizontal-environments-7-a8zUO6rz.jpg`,
    j = `/assets/horizontal-environments-8-CJRcsBpD.jpg`,
    M = `/assets/horizontal-people-4-Jw2mF-89.jpg`,
    N = `/assets/horizontal-people-5-BOfKtEXi.jpg`,
    P = `/assets/horizontal-people-6-B9f7Gw28.jpg`,
    F = `/assets/horizontal-people-7-BLXFNn6J.jpg`,
    I = `/assets/horizontal-people-8-C2oLmEz2.jpg`,
    L = `/assets/square-abstract-4-BIgpOXi6.jpg`,
    R = `/assets/square-abstract-5-C4AXUeD4.jpg`,
    z = `/assets/square-abstract-6-DyAOoqJN.jpg`,
    B = `/assets/square-abstract-7-CMRF2mGz.jpg`,
    V = `/assets/square-abstract-8-h1PpZCvb.jpg`,
    H = `/assets/square-charts-4-DSfJ-3RG.jpg`,
    U = `/assets/square-charts-5-DsAqP6QZ.jpg`,
    W = `/assets/square-charts-6-BvBSvGEU.jpg`,
    G = `/assets/square-charts-7-CY8IkJzB.jpg`,
    le = `/assets/square-charts-8-BdSfI74R.jpg`,
    ue = `/assets/square-environments-4-CEdB9Rz0.jpg`,
    de = `/assets/square-environments-5-DXum102p.jpg`,
    fe = `/assets/square-environments-6-4KjG0bjI.jpg`,
    pe = `/assets/square-environments-7-DBCazuCS.jpg`,
    me = `/assets/square-environments-8-BoSMKnR2.jpg`,
    he = `/assets/square-people-4-B-1d-0GN.jpg`,
    ge = `/assets/square-people-5-34Y4B5bS.jpg`,
    _e = `/assets/square-people-6-CQErj-DB.jpg`,
    ve = `/assets/square-people-7-Cu6JCulf.jpg`,
    ye = `/assets/square-people-8-DxwTxhCT.jpg`,
    be = `/assets/vertical-abstract-4-DnKQjpbV.jpg`,
    xe = `/assets/vertical-abstract-5-CP28gqT9.jpg`,
    Se = `/assets/vertical-abstract-6-C7MBMsqk.jpg`,
    Ce = `/assets/vertical-abstract-7-BVVVeI8c.jpg`,
    we = `/assets/vertical-abstract-8-9447Ne8Y.jpg`,
    Te = `/assets/vertical-charts-4-CkQR4RUG.jpg`,
    Ee = `/assets/vertical-charts-5-B8XDbGge.jpg`,
    De = `/assets/vertical-charts-6-BgelnhiE.jpg`,
    Oe = `/assets/vertical-charts-7-CkU0tMRA.jpg`,
    ke = `/assets/vertical-charts-8-B5WBlw_z.jpg`,
    Ae = `/assets/vertical-environments-4-DNX_vXQ8.jpg`,
    je = `/assets/vertical-environments-5-C0G7zE-J.jpg`,
    Me = `/assets/vertical-environments-6-EcyObfDf.jpg`,
    Ne = `/assets/vertical-environments-7-CRX3eLF1.jpg`,
    Pe = `/assets/vertical-environments-8-CHw3IFXM.jpg`,
    Fe = `/assets/vertical-people-5-BNjqGQv6.jpg`,
    Ie = `/assets/vertical-people-6-DDxXaJN4.jpg`,
    Le = `/assets/vertical-people-7-DUqzeZvh.jpg`,
    Re = `/assets/vertical-people-8-BCb1k_nJ.jpg`,
    ze = {
        version: 1,
        asset_id: `8df098f4-09b1-48f5-a525-da01f1e84647`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/8df098f4-09b1-48f5-a525-da01f1e84647/landing-hero.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/8df098f4-09b1-48f5-a525-da01f1e84647/landing-hero.webp`,
        original_filename: `landing-hero.webp`,
        size: 1379736,
        content_type: `image/webp`,
        created_at: `2026-11-29T01:51:31Z`
    },
    Be = {
        version: 1,
        asset_id: `59ef0903-0204-4362-a7b2-8a28eec5f462`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/59ef0903-0204-4362-a7b2-8a28eec5f462/landing-strategy.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/59ef0903-0204-4362-a7b2-8a28eec5f462/landing-strategy.webp`,
        original_filename: `landing-strategy.webp`,
        size: 1448486,
        content_type: `image/webp`,
        created_at: `2026-11-29T01:51:33Z`
    },
    Ve = {
        version: 1,
        asset_id: `f6a9bc65-2caf-4ce7-8e2d-258c988d6262`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/f6a9bc65-2caf-4ce7-8e2d-258c988d6262/landing-pains.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/f6a9bc65-2caf-4ce7-8e2d-258c988d6262/landing-pains.webp`,
        original_filename: `landing-pains.webp`,
        size: 1496546,
        content_type: `image/webp`,
        created_at: `2026-11-29T01:51:36Z`
    },
    K = {
        version: 1,
        asset_id: `353b8650-98b9-453f-bff8-72423832c849`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/353b8650-98b9-453f-bff8-72423832c849/landing-risk.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/353b8650-98b9-453f-bff8-72423832c849/landing-risk.webp`,
        original_filename: `landing-risk.webp`,
        size: 1358856,
        content_type: `image/webp`,
        created_at: `2026-11-29T01:51:40Z`
    },
    He = {
        version: 1,
        asset_id: `9bafa782-d424-4901-b745-57b4945e387c`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/9bafa782-d424-4901-b745-57b4945e387c/landing-alerts.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/9bafa782-d424-4901-b745-57b4945e387c/landing-alerts.webp`,
        original_filename: `landing-alerts.webp`,
        size: 1646560,
        content_type: `image/webp`,
        created_at: `2026-11-29T01:51:43Z`
    },
    Ue = {
        version: 1,
        asset_id: `2d8c1e8f-5bfc-46be-bb4b-168b17259e8e`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/2d8c1e8f-5bfc-46be-bb4b-168b17259e8e/landing-templates.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/2d8c1e8f-5bfc-46be-bb4b-168b17259e8e/landing-templates.webp`,
        original_filename: `landing-templates.webp`,
        size: 1546894,
        content_type: `image/webp`,
        created_at: `2026-11-29T01:51:45Z`
    },
    We = {
        version: 1,
        asset_id: `49b38ce8-b599-4e20-a091-9f8b07e3f2d7`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/49b38ce8-b599-4e20-a091-9f8b07e3f2d7/landing-results.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/49b38ce8-b599-4e20-a091-9f8b07e3f2d7/landing-results.webp`,
        original_filename: `landing-results.webp`,
        size: 1308294,
        content_type: `image/webp`,
        created_at: `2026-11-29T01:51:48Z`
    },
    Ge = {
        version: 1,
        asset_id: `befef6d9-c459-48be-9140-53bd583387b1`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/befef6d9-c459-48be-9140-53bd583387b1/landing-promise.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/befef6d9-c459-48be-9140-53bd583387b1/landing-promise.webp`,
        original_filename: `landing-promise.webp`,
        size: 1388230,
        content_type: `image/webp`,
        created_at: `2026-11-29T01:51:51Z`
    },
    Ke = {
        version: 1,
        asset_id: `b349eb7c-6c5f-42b2-b44b-7035771b2d74`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/b349eb7c-6c5f-42b2-b44b-7035771b2d74/landing-guarantee.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/b349eb7c-6c5f-42b2-b44b-7035771b2d74/landing-guarantee.webp`,
        original_filename: `landing-guarantee.webp`,
        size: 1399404,
        content_type: `image/webp`,
        created_at: `2026-11-29T01:51:53Z`
    },
    qe = {
        version: 1,
        asset_id: `5402aca5-82db-4ce4-9e3b-c103e9791717`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/5402aca5-82db-4ce4-9e3b-c103e9791717/landing-closing.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/5402aca5-82db-4ce4-9e3b-c103e9791717/landing-closing.webp`,
        original_filename: `landing-closing.webp`,
        size: 1442108,
        content_type: `image/webp`,
        created_at: `2026-11-29T01:51:57Z`
    },
    Je = {
        version: 1,
        asset_id: `a73dab9a-c959-405a-8782-af0e5e010ebb`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/a73dab9a-c959-405a-8782-af0e5e010ebb/horizontal-people-1.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/a73dab9a-c959-405a-8782-af0e5e010ebb/horizontal-people-1.webp`,
        original_filename: `horizontal-people-1.webp`,
        size: 1200448,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:35:39Z`
    },
    Ye = {
        version: 1,
        asset_id: `1ae70ea0-e355-40b5-9b0e-b6ddd9916d8c`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/1ae70ea0-e355-40b5-9b0e-b6ddd9916d8c/horizontal-people-2.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/1ae70ea0-e355-40b5-9b0e-b6ddd9916d8c/horizontal-people-2.webp`,
        original_filename: `horizontal-people-2.webp`,
        size: 1079762,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:35:42Z`
    },
    Xe = {
        version: 1,
        asset_id: `8b8694a2-a57a-417c-a5f4-0ac05b4577af`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/8b8694a2-a57a-417c-a5f4-0ac05b4577af/horizontal-people-3.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/8b8694a2-a57a-417c-a5f4-0ac05b4577af/horizontal-people-3.webp`,
        original_filename: `horizontal-people-3.webp`,
        size: 1089048,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:35:46Z`
    },
    Ze = {
        version: 1,
        asset_id: `04621ec4-506e-4a4f-b486-4b1be5225f9f`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/04621ec4-506e-4a4f-b486-4b1be5225f9f/horizontal-charts-1.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/04621ec4-506e-4a4f-b486-4b1be5225f9f/horizontal-charts-1.webp`,
        original_filename: `horizontal-charts-1.webp`,
        size: 1041726,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:35:20Z`
    },
    Qe = {
        version: 1,
        asset_id: `1fd6aa7d-0d2d-46d0-8362-1289ef2f7173`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/1fd6aa7d-0d2d-46d0-8362-1289ef2f7173/horizontal-charts-2.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/1fd6aa7d-0d2d-46d0-8362-1289ef2f7173/horizontal-charts-2.webp`,
        original_filename: `horizontal-charts-2.webp`,
        size: 1035378,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:35:23Z`
    },
    $e = {
        version: 1,
        asset_id: `be265f88-ccd7-4318-aac0-483ea38aee67`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/be265f88-ccd7-4318-aac0-483ea38aee67/horizontal-charts-3.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/be265f88-ccd7-4318-aac0-483ea38aee67/horizontal-charts-3.webp`,
        original_filename: `horizontal-charts-3.webp`,
        size: 1107550,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:35:26Z`
    },
    et = {
        version: 1,
        asset_id: `e8a83f45-675d-4681-9959-aff34568a418`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/e8a83f45-675d-4681-9959-aff34568a418/horizontal-environments-1.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/e8a83f45-675d-4681-9959-aff34568a418/horizontal-environments-1.webp`,
        original_filename: `horizontal-environments-1.webp`,
        size: 1212544,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:35:29Z`
    },
    tt = {
        version: 1,
        asset_id: `303aaacc-977e-452c-bebd-459a4e7ae16e`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/303aaacc-977e-452c-bebd-459a4e7ae16e/horizontal-environments-2.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/303aaacc-977e-452c-bebd-459a4e7ae16e/horizontal-environments-2.webp`,
        original_filename: `horizontal-environments-2.webp`,
        size: 1367714,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:35:32Z`
    },
    nt = {
        version: 1,
        asset_id: `81779e67-e78d-4942-a332-03e33a88f954`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/81779e67-e78d-4942-a332-03e33a88f954/horizontal-environments-3.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/81779e67-e78d-4942-a332-03e33a88f954/horizontal-environments-3.webp`,
        original_filename: `horizontal-environments-3.webp`,
        size: 1229348,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:35:35Z`
    },
    rt = {
        version: 1,
        asset_id: `1fa2c37e-359b-428e-9492-cc5d1dbfc3ea`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/1fa2c37e-359b-428e-9492-cc5d1dbfc3ea/horizontal-abstract-1.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/1fa2c37e-359b-428e-9492-cc5d1dbfc3ea/horizontal-abstract-1.webp`,
        original_filename: `horizontal-abstract-1.webp`,
        size: 1172850,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:35:11Z`
    },
    it = {
        version: 1,
        asset_id: `d95fe142-1954-4383-911a-92fa5d0c918c`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/d95fe142-1954-4383-911a-92fa5d0c918c/horizontal-abstract-2.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/d95fe142-1954-4383-911a-92fa5d0c918c/horizontal-abstract-2.webp`,
        original_filename: `horizontal-abstract-2.webp`,
        size: 1037066,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:35:14Z`
    },
    at = {
        version: 1,
        asset_id: `e10a9f15-fae2-445c-a8f8-3b1ae6ea9dcd`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/e10a9f15-fae2-445c-a8f8-3b1ae6ea9dcd/horizontal-abstract-3.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/e10a9f15-fae2-445c-a8f8-3b1ae6ea9dcd/horizontal-abstract-3.webp`,
        original_filename: `horizontal-abstract-3.webp`,
        size: 1110508,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:35:17Z`
    },
    ot = {
        version: 1,
        asset_id: `81a27f56-0ad7-4fe9-b947-1436cc70f2cb`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/81a27f56-0ad7-4fe9-b947-1436cc70f2cb/vertical-people-1.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/81a27f56-0ad7-4fe9-b947-1436cc70f2cb/vertical-people-1.webp`,
        original_filename: `vertical-people-1.webp`,
        size: 1402196,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:36:14Z`
    },
    st = {
        version: 1,
        asset_id: `35904745-f52c-4bb8-a6ef-88dadf65d567`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/35904745-f52c-4bb8-a6ef-88dadf65d567/vertical-people-2.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/35904745-f52c-4bb8-a6ef-88dadf65d567/vertical-people-2.webp`,
        original_filename: `vertical-people-2.webp`,
        size: 1439420,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:36:17Z`
    },
    ct = {
        version: 1,
        asset_id: `52136a79-72f7-41ea-8d7f-52ae6c59eba1`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/52136a79-72f7-41ea-8d7f-52ae6c59eba1/vertical-people-3.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/52136a79-72f7-41ea-8d7f-52ae6c59eba1/vertical-people-3.webp`,
        original_filename: `vertical-people-3.webp`,
        size: 1448376,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:36:20Z`
    },
    lt = {
        version: 1,
        asset_id: `463f81a2-d22e-48dd-a7f6-9209cdafbeb7`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/463f81a2-d22e-48dd-a7f6-9209cdafbeb7/vertical-charts-1.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/463f81a2-d22e-48dd-a7f6-9209cdafbeb7/vertical-charts-1.webp`,
        original_filename: `vertical-charts-1.webp`,
        size: 1307350,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:35:57Z`
    },
    ut = {
        version: 1,
        asset_id: `a5a6530f-5e9c-4fa2-bd02-e9cb444eaa2d`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/a5a6530f-5e9c-4fa2-bd02-e9cb444eaa2d/vertical-charts-2.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/a5a6530f-5e9c-4fa2-bd02-e9cb444eaa2d/vertical-charts-2.webp`,
        original_filename: `vertical-charts-2.webp`,
        size: 1297568,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:36:00Z`
    },
    dt = {
        version: 1,
        asset_id: `2a886d15-a245-4e53-996d-4e79e5253770`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/2a886d15-a245-4e53-996d-4e79e5253770/vertical-charts-3.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/2a886d15-a245-4e53-996d-4e79e5253770/vertical-charts-3.webp`,
        original_filename: `vertical-charts-3.webp`,
        size: 1288578,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:36:03Z`
    },
    ft = {
        version: 1,
        asset_id: `41b5896c-201d-47bb-8fd5-155c0176d95e`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/41b5896c-201d-47bb-8fd5-155c0176d95e/vertical-environments-1.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/41b5896c-201d-47bb-8fd5-155c0176d95e/vertical-environments-1.webp`,
        original_filename: `vertical-environments-1.webp`,
        size: 1465616,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:36:06Z`
    },
    pt = {
        version: 1,
        asset_id: `cedbbf60-2e25-449c-aa68-867620048e56`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/cedbbf60-2e25-449c-aa68-867620048e56/vertical-environments-2.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/cedbbf60-2e25-449c-aa68-867620048e56/vertical-environments-2.webp`,
        original_filename: `vertical-environments-2.webp`,
        size: 1522444,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:36:09Z`
    },
    mt = {
        version: 1,
        asset_id: `6e8924d6-00a6-4743-81a2-1c746efcbf8a`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/6e8924d6-00a6-4743-81a2-1c746efcbf8a/vertical-environments-3.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/6e8924d6-00a6-4743-81a2-1c746efcbf8a/vertical-environments-3.webp`,
        original_filename: `vertical-environments-3.webp`,
        size: 1764702,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:36:12Z`
    },
    ht = {
        version: 1,
        asset_id: `4eb4e8c6-25fa-4de6-a45d-b82f4deb4e9c`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/4eb4e8c6-25fa-4de6-a45d-b82f4deb4e9c/vertical-abstract-1.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/4eb4e8c6-25fa-4de6-a45d-b82f4deb4e9c/vertical-abstract-1.webp`,
        original_filename: `vertical-abstract-1.webp`,
        size: 1459010,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:35:49Z`
    },
    gt = {
        version: 1,
        asset_id: `66d5e4dd-afd7-4a3f-b073-e354bfaf1209`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/66d5e4dd-afd7-4a3f-b073-e354bfaf1209/vertical-abstract-2.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/66d5e4dd-afd7-4a3f-b073-e354bfaf1209/vertical-abstract-2.webp`,
        original_filename: `vertical-abstract-2.webp`,
        size: 1347418,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:35:52Z`
    },
    _t = {
        version: 1,
        asset_id: `d785ec67-e7f4-4dc4-80c1-251df83cb14d`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/d785ec67-e7f4-4dc4-80c1-251df83cb14d/vertical-abstract-3.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/d785ec67-e7f4-4dc4-80c1-251df83cb14d/vertical-abstract-3.webp`,
        original_filename: `vertical-abstract-3.webp`,
        size: 1515878,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:35:55Z`
    },
    vt = {
        version: 1,
        asset_id: `b58a4fd9-be5c-4f5c-9117-f59046365cea`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/b58a4fd9-be5c-4f5c-9117-f59046365cea/square-people-1.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/b58a4fd9-be5c-4f5c-9117-f59046365cea/square-people-1.webp`,
        original_filename: `square-people-1.webp`,
        size: 845678,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:36:54Z`
    },
    yt = {
        version: 1,
        asset_id: `ee4fde10-8c91-4082-9c28-b02ab94ea916`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/ee4fde10-8c91-4082-9c28-b02ab94ea916/square-people-2.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/ee4fde10-8c91-4082-9c28-b02ab94ea916/square-people-2.webp`,
        original_filename: `square-people-2.webp`,
        size: 913820,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:36:57Z`
    },
    bt = {
        version: 1,
        asset_id: `6565cfbf-e2c6-42cb-a228-4ff6a8efa787`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/6565cfbf-e2c6-42cb-a228-4ff6a8efa787/square-people-3.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/6565cfbf-e2c6-42cb-a228-4ff6a8efa787/square-people-3.webp`,
        original_filename: `square-people-3.webp`,
        size: 919910,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:37:01Z`
    },
    xt = {
        version: 1,
        asset_id: `fd6128c7-c9aa-4ca5-9795-308743ac874a`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/fd6128c7-c9aa-4ca5-9795-308743ac874a/square-charts-1.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/fd6128c7-c9aa-4ca5-9795-308743ac874a/square-charts-1.webp`,
        original_filename: `square-charts-1.webp`,
        size: 864238,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:36:35Z`
    },
    St = {
        version: 1,
        asset_id: `cc74ffbe-6963-4bc8-9442-94a4a4a73a69`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/cc74ffbe-6963-4bc8-9442-94a4a4a73a69/square-charts-2.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/cc74ffbe-6963-4bc8-9442-94a4a4a73a69/square-charts-2.webp`,
        original_filename: `square-charts-2.webp`,
        size: 831616,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:36:38Z`
    },
    Ct = {
        version: 1,
        asset_id: `a131b084-382b-4d33-baad-bb6110393d44`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/a131b084-382b-4d33-baad-bb6110393d44/square-charts-3.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/a131b084-382b-4d33-baad-bb6110393d44/square-charts-3.webp`,
        original_filename: `square-charts-3.webp`,
        size: 890616,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:36:41Z`
    },
    wt = {
        version: 1,
        asset_id: `ad6ade87-457f-42c8-88d2-6a84bb751b68`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/ad6ade87-457f-42c8-88d2-6a84bb751b68/square-environments-1.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/ad6ade87-457f-42c8-88d2-6a84bb751b68/square-environments-1.webp`,
        original_filename: `square-environments-1.webp`,
        size: 1047600,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:36:44Z`
    },
    Tt = {
        version: 1,
        asset_id: `c18b4b2c-a768-4aa8-b985-6e232cf63720`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/c18b4b2c-a768-4aa8-b985-6e232cf63720/square-environments-2.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/c18b4b2c-a768-4aa8-b985-6e232cf63720/square-environments-2.webp`,
        original_filename: `square-environments-2.webp`,
        size: 865462,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:36:47Z`
    },
    Et = {
        version: 1,
        asset_id: `741c117b-7c69-444a-9873-b820d1895455`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/741c117b-7c69-444a-9873-b820d1895455/square-environments-3.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/741c117b-7c69-444a-9873-b820d1895455/square-environments-3.webp`,
        original_filename: `square-environments-3.webp`,
        size: 1040516,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:36:51Z`
    },
    Dt = {
        version: 1,
        asset_id: `832bef55-6319-4089-97b1-45be178b2282`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/832bef55-6319-4089-97b1-45be178b2282/square-abstract-1.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/832bef55-6319-4089-97b1-45be178b2282/square-abstract-1.webp`,
        original_filename: `square-abstract-1.webp`,
        size: 897830,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:36:24Z`
    },
    Ot = {
        version: 1,
        asset_id: `c828853a-f4b4-4623-8f4b-c2c337a7d063`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/c828853a-f4b4-4623-8f4b-c2c337a7d063/square-abstract-2.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/c828853a-f4b4-4623-8f4b-c2c337a7d063/square-abstract-2.webp`,
        original_filename: `square-abstract-2.webp`,
        size: 893578,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:36:27Z`
    },
    kt = {
        version: 1,
        asset_id: `b0647e48-ae5e-46af-ab3f-c294ec1cd2ce`,
        project_id: `f43f64ed-461d-4f1d-9744-cf253f88bf6d`,
        url: `/__l5e/assets-v1/b0647e48-ae5e-46af-ab3f-c294ec1cd2ce/square-abstract-3.webp`,
        r2_key: `a/v1/f43f64ed-461d-4f1d-9744-cf253f88bf6d/b0647e48-ae5e-46af-ab3f-c294ec1cd2ce/square-abstract-3.webp`,
        original_filename: `square-abstract-3.webp`,
        size: 947824,
        content_type: `image/webp`,
        created_at: `2026-11-29T02:36:31Z`
    },
    q = [{
        id: `people`,
        label: t.s9ebfc2311ceb
    }, {
        id: `charts`,
        label: t.sc7fb32cc847d
    }, {
        id: `environments`,
        label: t.s97e4d2d8bb0c
    }, {
        id: `abstract`,
        label: t.s7127767906d9
    }],
    At = Object.assign({
        "../assets/landing-gallery/horizontal-abstract-4.jpg": se,
        "../assets/landing-gallery/horizontal-abstract-5.jpg": ce,
        "../assets/landing-gallery/horizontal-abstract-6.jpg": y,
        "../assets/landing-gallery/horizontal-abstract-7.jpg": b,
        "../assets/landing-gallery/horizontal-abstract-8.jpg": x,
        "../assets/landing-gallery/horizontal-charts-4.jpg": S,
        "../assets/landing-gallery/horizontal-charts-5.jpg": C,
        "../assets/landing-gallery/horizontal-charts-6.jpg": w,
        "../assets/landing-gallery/horizontal-charts-7.jpg": T,
        "../assets/landing-gallery/horizontal-charts-8.jpg": E,
        "../assets/landing-gallery/horizontal-environments-4.jpg": D,
        "../assets/landing-gallery/horizontal-environments-5.jpg": O,
        "../assets/landing-gallery/horizontal-environments-6.jpg": k,
        "../assets/landing-gallery/horizontal-environments-7.jpg": A,
        "../assets/landing-gallery/horizontal-environments-8.jpg": j,
        "../assets/landing-gallery/horizontal-people-4.jpg": M,
        "../assets/landing-gallery/horizontal-people-5.jpg": N,
        "../assets/landing-gallery/horizontal-people-6.jpg": P,
        "../assets/landing-gallery/horizontal-people-7.jpg": F,
        "../assets/landing-gallery/horizontal-people-8.jpg": I,
        "../assets/landing-gallery/square-abstract-4.jpg": L,
        "../assets/landing-gallery/square-abstract-5.jpg": R,
        "../assets/landing-gallery/square-abstract-6.jpg": z,
        "../assets/landing-gallery/square-abstract-7.jpg": B,
        "../assets/landing-gallery/square-abstract-8.jpg": V,
        "../assets/landing-gallery/square-charts-4.jpg": H,
        "../assets/landing-gallery/square-charts-5.jpg": U,
        "../assets/landing-gallery/square-charts-6.jpg": W,
        "../assets/landing-gallery/square-charts-7.jpg": G,
        "../assets/landing-gallery/square-charts-8.jpg": le,
        "../assets/landing-gallery/square-environments-4.jpg": ue,
        "../assets/landing-gallery/square-environments-5.jpg": de,
        "../assets/landing-gallery/square-environments-6.jpg": fe,
        "../assets/landing-gallery/square-environments-7.jpg": pe,
        "../assets/landing-gallery/square-environments-8.jpg": me,
        "../assets/landing-gallery/square-people-4.jpg": he,
        "../assets/landing-gallery/square-people-5.jpg": ge,
        "../assets/landing-gallery/square-people-6.jpg": _e,
        "../assets/landing-gallery/square-people-7.jpg": ve,
        "../assets/landing-gallery/square-people-8.jpg": ye,
        "../assets/landing-gallery/vertical-abstract-4.jpg": be,
        "../assets/landing-gallery/vertical-abstract-5.jpg": xe,
        "../assets/landing-gallery/vertical-abstract-6.jpg": Se,
        "../assets/landing-gallery/vertical-abstract-7.jpg": Ce,
        "../assets/landing-gallery/vertical-abstract-8.jpg": we,
        "../assets/landing-gallery/vertical-charts-4.jpg": Te,
        "../assets/landing-gallery/vertical-charts-5.jpg": Ee,
        "../assets/landing-gallery/vertical-charts-6.jpg": De,
        "../assets/landing-gallery/vertical-charts-7.jpg": Oe,
        "../assets/landing-gallery/vertical-charts-8.jpg": ke,
        "../assets/landing-gallery/vertical-environments-4.jpg": Ae,
        "../assets/landing-gallery/vertical-environments-5.jpg": je,
        "../assets/landing-gallery/vertical-environments-6.jpg": Me,
        "../assets/landing-gallery/vertical-environments-7.jpg": Ne,
        "../assets/landing-gallery/vertical-environments-8.jpg": Pe,
        "../assets/landing-gallery/vertical-people-4.jpg": a,
        "../assets/landing-gallery/vertical-people-5.jpg": Fe,
        "../assets/landing-gallery/vertical-people-6.jpg": Ie,
        "../assets/landing-gallery/vertical-people-7.jpg": Le,
        "../assets/landing-gallery/vertical-people-8.jpg": Re
    });

function J(e, t) {
    let n = `../assets/landing-gallery/${e}-${t}-`;
    return Object.entries(At).filter(([e]) => e.startsWith(n)).sort(([e], [t]) => e.localeCompare(t)).map(([, e]) => e)
}
var Y = {
        people: [t.sdcacd967da0c, t.sc3b58eb854f5, t.s198e7c4ee86f, t.s0e22246a0c49, t.sa1a137505a2b, t.s6c8763ef0610, t.s0b3fa7764e71, t.s71fd36f274fe],
        charts: [t.s18e8b7ec3321, t.s1cf8549dee8f, t.sa4043c38c88d, t.s23cfcac34c1a, t.s783665f3c07c, t.s5a6c03df9493, t.sd95cadf2d511, t.s027709fcd7d1],
        environments: [t.s4bf313afc392, t.s3e53120e92cd, t.sffe09548aaf5, t.sab6f85b3aec1, t.s1e8c3bb33dfe, t.s5aa3493b87f3, t.s4c86e751cbe0, t.s3caaf751df3a],
        abstract: [t.s3e1816281640, t.s85309bdee45b, `Conexiones digitales abstractas`, `Red financiera esmeralda`, t.s9ce43a942aaf, t.s89b78110362d, t.s27645fbc570b, t.s5cac77663582]
    },
    jt = {
        horizontal: {
            people: [Je.url, Ye.url, Xe.url, ...J(`horizontal`, `people`)],
            charts: [Ze.url, Qe.url, $e.url, ...J(`horizontal`, `charts`)],
            environments: [et.url, tt.url, nt.url, ...J(`horizontal`, `environments`)],
            abstract: [rt.url, it.url, at.url, ...J(`horizontal`, `abstract`)]
        },
        vertical: {
            people: [ot.url, st.url, ct.url, ...J(`vertical`, `people`)],
            charts: [lt.url, ut.url, dt.url, ...J(`vertical`, `charts`)],
            environments: [ft.url, pt.url, mt.url, ...J(`vertical`, `environments`)],
            abstract: [ht.url, gt.url, _t.url, ...J(`vertical`, `abstract`)]
        },
        square: {
            people: [vt.url, yt.url, bt.url, ...J(`square`, `people`)],
            charts: [xt.url, St.url, Ct.url, ...J(`square`, `charts`)],
            environments: [wt.url, Tt.url, Et.url, ...J(`square`, `environments`)],
            abstract: [Dt.url, Ot.url, kt.url, ...J(`square`, `abstract`)]
        }
    },
    Mt = Object.entries(jt).flatMap(([e, t]) => q.flatMap(({
        id: n
    }) => t[n].map((t, r) => ({
        url: t,
        category: n,
        orientation: e,
        label: `${Y[n][r]??Y[n][0]} · ${r+1}`
    })))),
    Nt = {
        hero: [`people`, `environments`, `charts`, `abstract`],
        strategy: [`charts`, `people`, `abstract`, `environments`],
        pains: [`people`, `environments`, `abstract`, `charts`],
        legs: [`abstract`, `environments`, `charts`, `people`],
        preparation: [`charts`, `environments`, `people`, `abstract`],
        application: [`people`, `charts`, `environments`, `abstract`],
        risk: [`abstract`, `charts`, `environments`, `people`],
        alerts: [`charts`, `people`, `abstract`, `environments`],
        templates: [`people`, `charts`, `abstract`, `environments`],
        results: [`charts`, `abstract`, `people`, `environments`],
        promise: [`environments`, `people`, `abstract`, `charts`],
        start: [`people`, `environments`, `charts`, `abstract`],
        courses: [`environments`, `people`, `charts`, `abstract`],
        guarantee: [`people`, `environments`, `abstract`, `charts`],
        pricing: [`abstract`, `charts`, `environments`, `people`],
        faq: [`environments`, `people`, `abstract`, `charts`],
        closing: [`people`, `environments`, `charts`, `abstract`]
    },
    Pt = new Set([ze.url, Be.url, Ve.url, K.url, He.url, Ue.url, We.url, Ge.url, Ke.url, qe.url]);

function X(e, t = `image`, n) {
    let r = l(e, t).orientation;
    return Mt.filter(e => e.orientation === r && (!n || e.category === n))
}

function Z(n, r = `image`, i) {
    let a = Nt[n],
        o = a.find(e => e !== i) ?? a[0],
        s = X(n, r, o),
        c = s[[...`${n}:${r}`].reduce((e, t) => e + t.charCodeAt(0), 0) % s.length];
    if (!c) throw Error(e(t.se01df9ae9fe4, {
        v0: o,
        v1: n
    }));
    return c
}

function Ft(e, t, n) {
    return Pt.has(n) ? Z(e, t).url : n
}
var Q = {
    hero_image_url: 8192,
    pains_image_url: 8192,
    story_image_url: 8192,
    transform_image_url: 8192,
    steps_image_url: 8192,
    proof_1_image_url: 8192,
    proof_2_image_url: 8192,
    proof_3_image_url: 8192,
    pains_title: 160,
    pains_text: 300,
    story_name: 60,
    story_role: 100,
    story_quote: 300,
    promise_title: 140,
    promise_text: 300,
    roadmap_title: 120,
    cta_title: 100,
    proof_title: 160,
    proof_text: 300,
    proof_1_name: 60,
    proof_1_role: 60,
    proof_1_quote: 300,
    proof_2_name: 60,
    proof_2_role: 60,
    proof_2_quote: 300,
    proof_3_name: 60,
    proof_3_role: 60,
    proof_3_quote: 300
};

function $(e) {
    let t = {};
    if (!e || typeof e != `object`) return t;
    for (let n of Object.keys(Q)) {
        let r = e[n];
        if (typeof r != `string`) continue;
        let i = r.trim().slice(0, Q[n]);
        i && (n.endsWith(`_image_url`) && !u(i) || (t[n] = i))
    }
    return t
}
var It = {
    hero: {
        title: t.sb891dbd2225f,
        text: t.s0159e1b77cb2,
        button: `Quiero comenzar`
    },
    strategy: {
        title: t.s920523703309,
        text: t.s09d5c23bea3b,
        button: t.s0a5337c9c52b,
        item_1_title: `Nosotros aportamos`,
        item_1_text: t.sd6940dfb41e5,
        item_2_title: t.s3429e0d3fff0,
        item_2_text: t.s48f5e4a43757
    },
    pains: {
        title: t.s4a3044c85763,
        text: t.s92a882f13f6f,
        button: t.s72193107ce53,
        item_1_title: t.sfe67dba402ff,
        item_1_text: t.sefffd626af11,
        item_2_title: t.s1304d03d90bf,
        item_2_text: t.s84f11bd8914f,
        item_3_title: t.s9f789984e408,
        item_3_text: t.sb6276b428459
    },
    legs: {
        title: t.sa206f5f597a9,
        text: t.s921661e7f028,
        button: t.sa2c7a9790048,
        item_1_title: t.saa519d4a504e,
        item_1_text: t.sd1065a3de72b,
        item_2_title: t.s67bd4d009861,
        item_2_text: t.sb7205f7dfd3b,
        item_3_title: `Emociones`,
        item_3_text: t.s7dd152dfdd3e
    },
    preparation: {
        title: t.s342945261ee1,
        text: t.s7b2f641c0200,
        button: t.s2354c185bffc,
        item_1_title: t.s8bf6e3623e7a,
        item_1_text: t.sb1308ccd46e9,
        item_2_title: t.s44bb9374c5f9,
        item_2_text: t.s2b1adfc14dbb,
        item_3_title: t.sc275d31e2361,
        item_3_text: t.s6b3ee452232a
    },
    application: {
        title: t.s76298803e07d,
        text: t.s7508bf6c0fe7,
        button: `Quiero comenzar este proceso`,
        item_1_title: t.s9dc6626a7eb6,
        item_1_text: t.s9630d3cd0ebb,
        item_2_title: t.s66b7df1363c2,
        item_2_text: t.s80fb3e80edb8,
        item_3_title: `Mide y corrige`,
        item_3_text: t.sff03b087a967
    },
    risk: {
        title: t.s551a40688a94,
        text: t.s4f138786da2d,
        button: t.sb5fc229d03a6,
        item_1_title: t.s227a373313db,
        item_1_text: t.sc02aef68e3de,
        item_2_title: t.s6ef9d4d88256,
        item_2_text: t.sf8a7bf99da93
    },
    alerts: {
        title: t.s6159df6086b8,
        text: t.s48bda2065ffc,
        button: t.s8dd636b0eeb8,
        item_1_title: t.sd7b1b120d208,
        item_1_text: t.s40b09ba0074d,
        item_2_title: t.s5f34c76be211,
        item_2_text: t.s6ab070c35822,
        item_3_title: t.sa798ea7c7429,
        item_3_text: t.s868678d8a996
    },
    templates: {
        title: t.s32e1ae3c8382,
        text: t.s5bd3209b2a64,
        button: t.sc26bb8a04f28,
        item_1_title: t.sf7e2cca1c6db,
        item_2_title: t.s521ecd77fdf9,
        item_3_title: t.s4299767e3645
    },
    results: {
        title: t.sf5332711b450,
        text: t.s9dcfc790209d
    },
    promise: {
        title: t.sd697ed0b95f5,
        text: t.sd9cfa984c725,
        item_1_title: t.sc101ee85a3df,
        item_1_text: t.sa312a55c1338,
        item_2_title: t.s6cd3823d73bc,
        item_2_text: t.secc3ffbaa52b,
        item_3_title: t.sf5c9cef5871a,
        item_3_text: t.s228c87e9b294,
        item_4_title: t.sf0a9b818eb99,
        item_4_text: t.sf8d0ac9cc0a9
    },
    start: {
        title: t.s90d2d0daecc9,
        text: t.s868a8713ac17,
        button: `Quiero empezar`,
        item_1_title: t.s8fc2823ea6f3,
        item_1_text: t.s2b8680a939e6,
        item_2_title: t.s34cb1f58f506,
        item_2_text: t.s4df8660b4c10,
        item_3_title: t.s031397f2d800,
        item_3_text: t.s400d54a6acdd
    },
    courses: {
        title: t.s58376ac7f5c0,
        text: t.sc4480e8cabe4
    },
    guarantee: {
        title: t.s7252b347fb27,
        text: t.sdbc416617c1a,
        button: t.sc136333d4802
    },
    pricing: {
        title: t.sb1c86005b036,
        text: t.sce4246b3a24e,
        button: `Quiero comenzar`
    },
    faq: {
        title: t.sa4d114c5a916,
        text: t.sb269a1e107a9,
        item_1_title: t.s7e261d0c81cc,
        item_1_text: t.s03c593bf19d0,
        item_2_title: t.s83c83dfa1da7,
        item_2_text: t.s3d8b3ec9d2a8,
        item_3_title: t.s765e69b8b0ad,
        item_3_text: t.sba8f27cc0c4d,
        item_4_title: t.sc6c2f031769c,
        item_4_text: t.s44107f032e89,
        item_5_title: t.s2dfe442775c5,
        item_5_text: t.sb8d3c4c319e5
    },
    closing: {
        title: t.s2079e5450840,
        text: t.sd7a0a5692158,
        button: `Quiero comenzar`
    }
};

function Lt(e) {
    let t = v(e.landing_config),
        n = $(e.landing_content),
        r = {
            hero: {
                title: e.landing_headline,
                text: e.landing_subheadline,
                image: n.hero_image_url
            },
            pains: {
                title: n.pains_title,
                text: n.pains_text,
                image: n.pains_image_url
            },
            promise: {
                title: n.promise_title,
                text: n.promise_text
            },
            start: {
                image: n.steps_image_url
            },
            closing: {
                title: n.cta_title
            }
        };
    return {
        ...t,
        sections: t.sections.map(e => {
            let t = {
                ...Object.fromEntries(Object.entries(r[e.id] ?? {}).filter(([, e]) => typeof e == `string` && e.trim())),
                ...e.fields
            };
            for (let n of g(e.id)) {
                let r = t[n.key];
                n.kind === `image` && r && (t[n.key] = Ft(e.id, n.key, r))
            }
            return {
                ...e,
                fields: t
            }
        })
    }
}
var Rt = /\[\[([\s\S]+?)\]\]/;

function zt(e) {
    let t = Rt.exec(e);
    return !t || t.index === void 0 ? {
        before: e.trim(),
        accent: ``,
        after: ``
    } : {
        before: e.slice(0, t.index).trim(),
        accent: t[1].trim(),
        after: e.slice(t.index + t[0].length).trim()
    }
}

function Bt(e) {
    return e.replace(/\[\[|\]\]/g, ``).replace(/\s+/g, ` `).trim()
}
export {
    l as S, ie as _, $ as a, te as b, Z as c, m as d, h as f, ae as g, v as h, Lt as i, f as l, oe as m, zt as n, q as o, p, It as r, X as s, Bt as t, d as u, re as v, ee as x, g as y
};