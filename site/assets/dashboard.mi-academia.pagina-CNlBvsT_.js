import {
    i as e,
    t
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n,
    t as r
} from "./jsx-runtime-BpzPEenQ.js";
import {
    n as i,
    r as a
} from "./dist-u0zabGr-.js";
import {
    n as o,
    t as s
} from "./createServerFn-1WoW48TW.js";
import {
    n as c,
    t as l
} from "./link-7VJ9-hJf.js";
import {
    t as u
} from "./useServerFn-DeGsIdPT.js";
import {
    t as d
} from "./auth-middleware-JDjVgB0Q.js";
import {
    t as f
} from "./useQuery-DZX1ORc6.js";
import {
    t as p
} from "./useMutation-CPeVjqYG.js";
import {
    n as m
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    c as h,
    m as g
} from "./locale-C6Q0WA3I.js";
import {
    a as _
} from "./i18n-2qSmU8WZ.js";
import {
    n as v
} from "./reseller.functions-DR8GlE0b.js";
import {
    a as y,
    o as b,
    p as x,
    s as S,
    u as C
} from "./types-BUT_bzqT.js";
import {
    S as w,
    _ as T,
    a as ee,
    b as te,
    c as ne,
    d as re,
    g as ie,
    h as ae,
    i as E,
    l as oe,
    m as se,
    o as D,
    p as ce,
    r as le,
    s as O,
    u as ue,
    v as de,
    x as fe,
    y as pe
} from "./landing-highlight-Dv3psAwz.js";
import {
    t as me
} from "./arrow-down-BOEIEcDc.js";
import {
    t as he
} from "./arrow-left-C5iNi338.js";
import {
    t as ge
} from "./arrow-right-B_83Z31W.js";
import {
    t as _e
} from "./arrow-up-DycrcVCc.js";
import {
    n as k,
    t as ve
} from "./AcademyLanding-C26uebj0.js";
import {
    r as ye
} from "./OwnerAcademyContext-f1Tcm-OK.js";
import {
    t as A
} from "./check-DUzLft2-.js";
import {
    i as be,
    n as xe,
    o as Se,
    s as Ce,
    t as we
} from "./select-DBx0do0-.js";
import {
    t as j
} from "./copy-lYOH-T7J.js";
import {
    t as Te
} from "./external-link-BI4Brvv8.js";
import {
    t as Ee
} from "./eye-C9KY8Gv7.js";
import {
    t as M
} from "./globe-CNu2bGQX.js";
import {
    t as De
} from "./graduation-cap-NhBMlRp3.js";
import {
    t as N
} from "./image-plus-DJ1zLpsf.js";
import {
    t as P
} from "./link-2-C0FlT99v.js";
import {
    t as F
} from "./loader-circle-Dqkxx04a.js";
import {
    t as Oe
} from "./message-circle-BQi9DCnG.js";
import {
    t as ke
} from "./palette-Kgtjvhg5.js";
import {
    t as Ae
} from "./pencil-Dv35ztZh.js";
import {
    t as je
} from "./save-DGlje8Z4.js";
import {
    t as I
} from "./sparkles-BnHem857.js";
import {
    t as L
} from "./x-Ca27jb9A.js";
import {
    t as R
} from "./button-D_zBAAAP.js";
import {
    t as z
} from "./input-Dd2LDwMy.js";
import {
    t as B
} from "./switch-8LafqpRW.js";
import {
    c as V,
    i as H,
    n as Me,
    s as U,
    u as W
} from "./academy-brand-DkAfnkpg.js";
import {
    t as Ne
} from "./academy-command-CIWu3_JX.js";
import {
    t as Pe
} from "./dashboard.mi-academia.pagina-Cr3-ya2s.js";
import {
    a as Fe,
    n as Ie,
    o as Le,
    r as Re,
    t as ze
} from "./dialog-sXLqhDea.js";
import {
    t as G
} from "./label-CV-cQwek.js";
import {
    n as Be
} from "./StatCard-D2tzAnDU.js";
import {
    i as K,
    n as q,
    r as Ve,
    t as He
} from "./tabs-BToSndFP.js";
import {
    t as Ue
} from "./checkbox-KUCfBMDi.js";
import {
    t as We
} from "./model-CcT6i-YR.js";
import {
    t as Ge
} from "./textarea-CgVLPPN2.js";
import {
    n as Ke,
    t as qe
} from "./ImageUploadField-BKOx4AKU.js";
import {
    t as Je
} from "./progress-IzhVFbn7.js";
var J = e(n(), 1),
    Y = r(),
    Ye = [`#10b981`, `#22d3ee`, `#f59e0b`, `#a855f7`, `#f43f5e`, `#3b82f6`];

function Xe(e) {
    return {
        name: e.name,
        slug: e.slug,
        tagline: e.tagline ?? ``,
        domain: e.domain ?? ``,
        logo_url: e.logo_url ?? ``,
        accent_color: e.accent_color,
        currency: e.currency,
        student_price: String(e.student_price),
        contact_whatsapp: e.contact_whatsapp ?? ``,
        contact_email: e.contact_email ?? ``,
        mentor_name: e.mentor_name ?? ``,
        mentor_bio: e.mentor_bio ?? ``,
        mentor_photo_url: e.mentor_photo_url ?? ``,
        show_platform_credit: e.show_platform_credit !== !1
    }
}

function Ze(e) {
    let t = e => e.trim() || null;
    return {
        name: e.name.trim(),
        slug: e.slug.trim().toLowerCase(),
        tagline: t(e.tagline),
        domain: t(e.domain),
        logo_url: t(e.logo_url),
        accent_color: U(e.accent_color) ?? `#10b981`,
        currency: e.currency.trim().toUpperCase() || `USD`,
        student_price: Number(e.student_price) || 0,
        contact_whatsapp: t(e.contact_whatsapp),
        contact_email: t(e.contact_email),
        mentor_name: t(e.mentor_name),
        mentor_bio: t(e.mentor_bio),
        mentor_photo_url: t(e.mentor_photo_url),
        show_platform_credit: e.show_platform_credit
    }
}

function Qe({
    academy: e
}) {
    let {
        _tx: t,
        _intl: n,
        number: r,
        locale: o
    } = _(), s = m(), [c, l] = (0, J.useState)(() => Xe(e)), [d, f] = (0, J.useState)(`idle`), h = u(v), y = H(c.slug), b = U(c.accent_color) ? null : g.sf52e0efba44a, x = Me(c.slug);
    (0, J.useEffect)(() => l(Xe(e)), [e]), (0, J.useEffect)(() => {
        if (c.slug === e.slug) {
            f(`available`);
            return
        }
        if (H(c.slug)) {
            f(`idle`);
            return
        }
        let t = !0;
        f(`checking`);
        let n = window.setTimeout(async () => {
            try {
                let n = await h({
                    data: {
                        slug: c.slug,
                        academyId: e.id
                    }
                });
                t && f(n.available ? `available` : `taken`)
            } catch {
                t && f(`error`)
            }
        }, 350);
        return () => {
            t = !1, window.clearTimeout(n)
        }
    }, [e.id, e.slug, h, c.slug]);
    let S = p({
            mutationFn: async () => {
                if (y) throw Error(y);
                if (b) throw Error(b);
                let t = await h({
                    data: {
                        slug: c.slug,
                        academyId: e.id
                    }
                });
                if (!t.available) throw Error(t.error ?? g.s7338ac48bcf7);
                let n = Ze(c);
                if (n.name.length < 3) throw Error(g.s27de2c18c2da);
                let {
                    error: r
                } = await a.from(`academies`).update({
                    ...n,
                    onboarding_step: Math.max(3, e.onboarding_step)
                }).eq(`id`, e.id);
                if (r) throw r.code === `23505` ? Error(g.s7338ac48bcf7) : r
            },
            onSuccess: () => {
                i.success(t(g.s81dc09bdc55e)), s.invalidateQueries({
                    queryKey: [`academy`]
                })
            },
            onError: e => i.error(t(e.message))
        }),
        C = e => t => l({
            ...c,
            [e]: t.target.value
        });
    return (0, Y.jsxs)(`div`, {
        className: `grid grid-cols-1 gap-6 lg:grid-cols-3`,
        children: [(0, Y.jsxs)(`div`, {
            className: `min-w-0 space-y-6 rounded-2xl border bg-card p-4 shadow-card sm:p-6 lg:col-span-2`,
            children: [(0, Y.jsxs)(`section`, {
                className: `space-y-4`,
                children: [(0, Y.jsxs)(`div`, {
                    children: [(0, Y.jsxs)(`p`, {
                        className: `flex items-center gap-2 font-semibold`,
                        children: [(0, Y.jsx)(ke, {
                            className: `h-4 w-4 text-primary`
                        }), t(g.s8147cc9b4020)]
                    }), (0, Y.jsx)(`p`, {
                        className: `mt-1 text-sm text-muted-foreground`,
                        children: t(g.s8cd1730d7860)
                    })]
                }), (0, Y.jsxs)(`div`, {
                    className: `grid gap-4 sm:grid-cols-2`,
                    children: [(0, Y.jsxs)(`div`, {
                        className: `space-y-2 sm:col-span-2`,
                        children: [(0, Y.jsx)(G, {
                            children: t(g.se68491e91c7c)
                        }), (0, Y.jsx)(z, {
                            value: c.name,
                            onChange: C(`name`)
                        })]
                    }), (0, Y.jsxs)(`div`, {
                        className: `space-y-2 sm:col-span-2`,
                        children: [(0, Y.jsx)(G, {
                            htmlFor: `academy-slug`,
                            children: t(g.sf0ea57e1d2dd)
                        }), (0, Y.jsx)(z, {
                            id: `academy-slug`,
                            value: c.slug,
                            onChange: C(`slug`),
                            className: `font-mono`,
                            maxLength: 30,
                            autoCapitalize: `none`,
                            autoCorrect: `off`,
                            spellCheck: !1,
                            "aria-invalid": !!y || d === `taken`,
                            "aria-describedby": `academy-slug-help`
                        }), (0, Y.jsx)(`p`, {
                            id: `academy-slug-help`,
                            className: `text-xs text-muted-foreground`,
                            children: `3–30 caracteres: minúsculas, números y guiones, sin guiones al inicio o al final.`
                        }), t(y ? (0, Y.jsx)(`p`, {
                            className: `text-xs text-destructive`,
                            children: t(y)
                        }) : d === g.s13ed36557c1a ? (0, Y.jsx)(`p`, {
                            className: `text-xs text-destructive`,
                            children: t(g.s7338ac48bcf7)
                        }) : d === g.s28cfb479fbfa ? (0, Y.jsx)(`p`, {
                            className: `text-xs text-muted-foreground`,
                            children: t(g.s29c49cde1b94)
                        }) : d === g.s11f9578d05e6 ? (0, Y.jsx)(`p`, {
                            className: `text-xs text-destructive`,
                            children: t(g.sd615fe40e51f)
                        }) : d === g.s7b231a50a498 && c.slug !== e.slug ? (0, Y.jsx)(`p`, {
                            className: `text-xs text-primary`,
                            children: t(g.s5baeaef236cf)
                        }) : null)]
                    }), (0, Y.jsxs)(`div`, {
                        className: `space-y-2 sm:col-span-2`,
                        children: [(0, Y.jsx)(G, {
                            children: t(g.s29233334fb49)
                        }), (0, Y.jsxs)(`div`, {
                            className: `flex flex-col gap-3 rounded-xl border bg-muted/30 p-3 sm:flex-row sm:items-center`,
                            children: [(0, Y.jsxs)(`div`, {
                                className: `flex min-w-0 flex-1 items-start gap-2`,
                                children: [(0, Y.jsx)(P, {
                                    className: `mt-0.5 h-4 w-4 shrink-0 text-primary`
                                }), (0, Y.jsx)(`span`, {
                                    className: `break-all font-mono text-sm`,
                                    children: t(x)
                                })]
                            }), (0, Y.jsxs)(R, {
                                type: `button`,
                                size: `sm`,
                                variant: `outline`,
                                onClick: async () => {
                                    await navigator.clipboard.writeText(x), i.success(t(g.sc4cc601ffb8c))
                                },
                                disabled: !!y || d === `taken`,
                                children: [(0, Y.jsx)(j, {}), t(g.s885410773340)]
                            })]
                        }), (0, Y.jsx)(`p`, {
                            className: `text-xs text-muted-foreground`,
                            children: t(g.s8a364609015d)
                        })]
                    }), (0, Y.jsxs)(`div`, {
                        className: `space-y-2 sm:col-span-2`,
                        children: [(0, Y.jsx)(G, {
                            children: t(g.s468de834434d)
                        }), (0, Y.jsx)(z, {
                            value: c.tagline,
                            onChange: C(`tagline`)
                        }), (0, Y.jsx)(`p`, {
                            className: `text-xs text-muted-foreground`,
                            children: t(g.s76cf51ef5973)
                        })]
                    }), (0, Y.jsxs)(`div`, {
                        className: `space-y-2`,
                        children: [(0, Y.jsx)(G, {
                            children: t(g.saab9df8ffd1a)
                        }), (0, Y.jsx)(z, {
                            type: `number`,
                            min: 0,
                            value: c.student_price,
                            onChange: C(`student_price`)
                        }), (0, Y.jsx)(`p`, {
                            className: `text-xs text-muted-foreground`,
                            children: t(g.s8e415ed69298)
                        })]
                    }), (0, Y.jsxs)(`div`, {
                        className: `space-y-2`,
                        children: [(0, Y.jsx)(G, {
                            children: t(g.s3a724b648064)
                        }), (0, Y.jsx)(z, {
                            value: c.currency,
                            onChange: C(`currency`)
                        })]
                    }), (0, Y.jsxs)(`div`, {
                        className: `space-y-2`,
                        children: [(0, Y.jsx)(G, {
                            children: `WhatsApp`
                        }), (0, Y.jsx)(z, {
                            value: c.contact_whatsapp,
                            onChange: C(`contact_whatsapp`)
                        })]
                    }), (0, Y.jsxs)(`div`, {
                        className: `space-y-2`,
                        children: [(0, Y.jsx)(G, {
                            children: t(g.s98f00c3e0a0a)
                        }), (0, Y.jsx)(z, {
                            type: `email`,
                            value: c.contact_email,
                            onChange: C(`contact_email`)
                        })]
                    }), (0, Y.jsx)(`div`, {
                        className: `space-y-2 sm:col-span-2`,
                        children: (0, Y.jsx)(qe, {
                            academyId: e.id,
                            kind: `logo`,
                            label: t(g.s83fce8327410),
                            hint: t(g.s5037789ec816),
                            value: c.logo_url,
                            onChange: e => l({
                                ...c,
                                logo_url: e
                            })
                        })
                    })]
                }), (0, Y.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, Y.jsx)(G, {
                        children: t(g.sb58166cf3ccd)
                    }), (0, Y.jsxs)(`div`, {
                        className: `flex flex-wrap items-center gap-2`,
                        children: [t(Ye.map(e => (0, Y.jsx)(`button`, {
                            type: `button`,
                            "aria-label": t(`Usar ${e}`),
                            onClick: () => l({
                                ...c,
                                accent_color: e
                            }),
                            className: `h-9 w-9 rounded-lg border-2 transition ` + (U(c.accent_color) === e ? `border-foreground` : `border-transparent`),
                            style: {
                                background: e
                            }
                        }, e))), (0, Y.jsx)(`input`, {
                            type: `color`,
                            "aria-label": t(g.s2b677170965e),
                            value: U(c.accent_color) ?? `#10b981`,
                            onChange: e => l({
                                ...c,
                                accent_color: e.target.value
                            }),
                            className: `h-9 w-14 cursor-pointer rounded-lg border bg-transparent`
                        }), (0, Y.jsx)(z, {
                            "aria-label": t(g.s2d7d7ff8abf5),
                            value: c.accent_color,
                            onChange: C(`accent_color`),
                            placeholder: t(g.s081cc9e3f1d5),
                            maxLength: 7,
                            className: `h-9 w-32 font-mono`
                        })]
                    }), t(b && (0, Y.jsx)(`p`, {
                        className: `text-xs text-destructive`,
                        children: t(b)
                    }))]
                })]
            }), (0, Y.jsxs)(`section`, {
                className: `space-y-4 border-t pt-6`,
                children: [(0, Y.jsxs)(`div`, {
                    children: [(0, Y.jsx)(`p`, {
                        className: `font-semibold`,
                        children: t(g.s7631d1d35c65)
                    }), (0, Y.jsx)(`p`, {
                        className: `mt-1 text-sm text-muted-foreground`,
                        children: t(g.s509c73abc027)
                    })]
                }), (0, Y.jsxs)(`div`, {
                    className: `grid gap-4 sm:grid-cols-2`,
                    children: [(0, Y.jsxs)(`div`, {
                        className: `space-y-2 sm:col-span-2`,
                        children: [(0, Y.jsx)(G, {
                            htmlFor: `mentor-name`,
                            children: t(g.s3a84e14dc5be)
                        }), (0, Y.jsx)(z, {
                            id: `mentor-name`,
                            value: c.mentor_name,
                            onChange: C(`mentor_name`)
                        })]
                    }), (0, Y.jsxs)(`div`, {
                        className: `space-y-2 sm:col-span-2`,
                        children: [(0, Y.jsx)(G, {
                            htmlFor: `mentor-bio`,
                            children: t(g.s1a81de2535d8)
                        }), (0, Y.jsx)(`textarea`, {
                            id: `mentor-bio`,
                            rows: 5,
                            value: c.mentor_bio,
                            onChange: C(`mentor_bio`),
                            className: `flex min-h-32 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`
                        })]
                    }), (0, Y.jsx)(`div`, {
                        className: `space-y-2 sm:col-span-2`,
                        children: (0, Y.jsx)(qe, {
                            academyId: e.id,
                            kind: `mentor`,
                            label: t(g.s65ec424851a3),
                            hint: t(g.s85b12f76e00e),
                            value: c.mentor_photo_url,
                            onChange: e => l({
                                ...c,
                                mentor_photo_url: e
                            })
                        })
                    })]
                })]
            }), (0, Y.jsxs)(`div`, {
                className: `flex items-start justify-between gap-4 rounded-xl border p-4`,
                children: [(0, Y.jsxs)(`div`, {
                    className: `min-w-0`,
                    children: [(0, Y.jsx)(G, {
                        htmlFor: `platform-credit`,
                        children: t(g.se96ad169bf5e)
                    }), (0, Y.jsx)(`p`, {
                        className: `mt-1 text-xs text-muted-foreground`,
                        children: t(g.se992a3f2733c)
                    })]
                }), (0, Y.jsx)(B, {
                    id: `platform-credit`,
                    checked: c.show_platform_credit,
                    onCheckedChange: e => l({
                        ...c,
                        show_platform_credit: e
                    })
                })]
            }), (0, Y.jsxs)(`div`, {
                className: `rounded-xl border bg-muted/20 p-4`,
                children: [(0, Y.jsx)(`p`, {
                    className: `font-semibold`,
                    children: t(g.s212e2fabc3f3)
                }), (0, Y.jsx)(`p`, {
                    className: `mt-1 text-sm text-muted-foreground`,
                    children: t(g.s6fb122180641)
                }), (0, Y.jsx)(R, {
                    asChild: !0,
                    size: `sm`,
                    variant: `outline`,
                    className: `mt-3`,
                    children: (0, Y.jsxs)(`a`, {
                        href: `https://wa.me/573226279215?text=${encodeURIComponent(g.s7820a9cbe8fb)}`,
                        target: `_blank`,
                        rel: `noreferrer`,
                        children: [(0, Y.jsx)(Oe, {}), t(g.sedf82cf23771)]
                    })
                })]
            }), (0, Y.jsx)(R, {
                className: `bg-brand`,
                onClick: () => S.mutate(),
                disabled: S.isPending || d === `checking` || d === `taken` || !!y || !!b,
                children: t(S.isPending ? g.sd61b048b3109 : g.s831d46b9be9c)
            })]
        }), (0, Y.jsx)($e, {
            d: c
        })]
    })
}

function $e({
    d: e
}) {
    let {
        _tx: t,
        _intl: n,
        number: r,
        locale: i
    } = _(), a = U(e.accent_color) ?? `#10b981`, o = W(a), s = e.name.trim() || g.s4a85ea13e697;
    return (0, Y.jsxs)(`div`, {
        className: `self-start rounded-2xl border bg-card p-6 shadow-card`,
        children: [(0, Y.jsx)(`p`, {
            className: `text-xs font-semibold uppercase tracking-widest text-muted-foreground`,
            children: t(g.s5f06bbb22943)
        }), (0, Y.jsxs)(`div`, {
            className: `mt-4 flex items-center gap-3 rounded-xl border p-3`,
            style: {
                borderColor: a
            },
            children: [(0, Y.jsx)(`span`, {
                className: `grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-lg`,
                style: {
                    background: a
                },
                children: t(e.logo_url.trim() ? (0, Y.jsx)(`img`, {
                    src: e.logo_url.trim(),
                    alt: t(g.sda39a3ee5e6b),
                    className: `h-full w-full object-contain`
                }) : (0, Y.jsx)(De, {
                    className: `h-5 w-5`,
                    style: {
                        color: o
                    }
                }))
            }), (0, Y.jsxs)(`span`, {
                className: `min-w-0`,
                children: [(0, Y.jsx)(`span`, {
                    className: `block truncate font-extrabold tracking-tight`,
                    children: s
                }), (0, Y.jsx)(`span`, {
                    className: `block truncate text-xs text-muted-foreground`,
                    children: t(e.tagline.trim() || g.sf9e84b146b63)
                })]
            })]
        }), (0, Y.jsxs)(`div`, {
            className: `mt-4 rounded-xl p-4`,
            style: {
                background: a,
                color: o
            },
            children: [(0, Y.jsx)(`p`, {
                className: `text-xs opacity-80`,
                children: t(g.sc2623632fed1)
            }), (0, Y.jsxs)(`p`, {
                className: `font-mono text-2xl font-semibold`,
                children: [t(e.student_price || 0), ` `, t(e.currency || `USD`)]
            }), (0, Y.jsx)(`p`, {
                className: `mt-1 text-xs opacity-80`,
                children: t(g.s2ce33d83dcbe)
            })]
        }), (0, Y.jsx)(`p`, {
            className: `mt-4 text-xs text-muted-foreground`,
            children: t(g.sc3831a68a8fa)
        })]
    })
}
var et = {
    marca: c({
        to: `/dashboard/mi-academia/pagina`,
        search: {
            seccion: `marca`
        }
    }),
    landing: c({
        to: `/dashboard/mi-academia/pagina`,
        search: {
            seccion: `landing`
        }
    })
};

function tt({
    academy: e
}) {
    let {
        _tx: t,
        _intl: n,
        number: r,
        locale: i
    } = _(), a = Ne(e.onboarding_step);
    if (!a) return null;
    let o = a.step <= 2 ? et.marca : et.landing;
    return (0, Y.jsx)(`section`, {
        "aria-label": t(g.s03e5448221fa),
        className: `mb-6 rounded-2xl border border-primary/30 bg-primary/10 p-4 sm:p-5`,
        children: (0, Y.jsxs)(`div`, {
            className: `flex flex-col gap-4 sm:flex-row sm:items-center`,
            children: [(0, Y.jsxs)(`div`, {
                className: `min-w-0 flex-1`,
                children: [(0, Y.jsxs)(`div`, {
                    className: `flex flex-wrap items-center justify-between gap-2`,
                    children: [(0, Y.jsxs)(`p`, {
                        className: `text-sm font-semibold`,
                        children: [t(g.s13f819ba6ffe), ` `, t(a.completed), ` `, ` `, t(g.s600ccd1b7156), ` `, t(a.total), ` `, ` `, t(g.s653d7a0d026f)]
                    }), (0, Y.jsxs)(`span`, {
                        className: `font-mono text-xs text-primary`,
                        children: [t(Math.round(a.percent)), `%`]
                    })]
                }), (0, Y.jsx)(Je, {
                    value: a.percent,
                    className: `mt-3`,
                    "aria-label": t(h(g.sc59051cfc302, {
                        v0: a.completed,
                        v1: a.total
                    }))
                }), (0, Y.jsxs)(`p`, {
                    className: `mt-3 text-sm text-muted-foreground`,
                    children: [t(g.s18f9a5d430de), ` `, (0, Y.jsx)(`span`, {
                        className: `font-medium text-foreground`,
                        children: t(a.label)
                    })]
                })]
            }), (0, Y.jsx)(R, {
                asChild: !0,
                className: `shrink-0 bg-brand`,
                children: (0, Y.jsxs)(l, {
                    ...o,
                    children: [t(g.sb8cb6f8bec0b), (0, Y.jsx)(ge, {})]
                })
            })]
        })
    })
}

function nt(e) {
    let t = m();
    return async n => {
        if (e.onboarding_step > n) return;
        let {
            error: r
        } = await a.from(`academies`).update({
            onboarding_step: Math.max(n + 1, e.onboarding_step)
        }).eq(`id`, e.id).eq(`owner_id`, e.owner_id);
        if (r) {
            i.error(g.sc7a8af29ef4b);
            return
        }
        await t.invalidateQueries({
            queryKey: [`academy`]
        })
    }
}
var rt = t(((e, t) => {
        var n = !1,
            r, i, a, o, s, c, l, u, d, f, p, m, h, g, _;

        function v() {
            if (!n) {
                n = !0;
                var e = navigator.userAgent,
                    t = /(?:MSIE.(\d+\.\d+))|(?:(?:Firefox|GranParadiso|Iceweasel).(\d+\.\d+))|(?:Opera(?:.+Version.|.)(\d+\.\d+))|(?:AppleWebKit.(\d+(?:\.\d+)?))|(?:Trident\/\d+\.\d+.*rv:(\d+\.\d+))/.exec(e),
                    v = /(Mac OS X)|(Windows)|(Linux)/.exec(e);
                if (m = /\b(iPhone|iP[ao]d)/.exec(e), h = /\b(iP[ao]d)/.exec(e), f = /Android/i.exec(e), g = /FBAN\/\w+;/i.exec(e), _ = /Mobile/i.exec(e), p = !!/Win64/.exec(e), t) {
                    r = t[1] ? parseFloat(t[1]) : t[5] ? parseFloat(t[5]) : NaN, r && document && document.documentMode && (r = document.documentMode);
                    var y = /(?:Trident\/(\d+.\d+))/.exec(e);
                    c = y ? parseFloat(y[1]) + 4 : r, i = t[2] ? parseFloat(t[2]) : NaN, a = t[3] ? parseFloat(t[3]) : NaN, o = t[4] ? parseFloat(t[4]) : NaN, o ? (t = /(?:Chrome\/(\d+\.\d+))/.exec(e), s = t && t[1] ? parseFloat(t[1]) : NaN) : s = NaN
                } else r = i = a = s = o = NaN;
                if (v) {
                    if (v[1]) {
                        var b = /(?:Mac OS X (\d+(?:[._]\d+)?))/.exec(e);
                        l = !b || parseFloat(b[1].replace(`_`, `.`))
                    } else l = !1;
                    u = !!v[2], d = !!v[3]
                } else l = u = d = !1
            }
        }
        var y = {
            ie: function() {
                return v() || r
            },
            ieCompatibilityMode: function() {
                return v() || c > r
            },
            ie64: function() {
                return y.ie() && p
            },
            firefox: function() {
                return v() || i
            },
            opera: function() {
                return v() || a
            },
            webkit: function() {
                return v() || o
            },
            safari: function() {
                return y.webkit()
            },
            chrome: function() {
                return v() || s
            },
            windows: function() {
                return v() || u
            },
            osx: function() {
                return v() || l
            },
            linux: function() {
                return v() || d
            },
            iphone: function() {
                return v() || m
            },
            mobile: function() {
                return v() || m || h || f || _
            },
            nativeApp: function() {
                return v() || g
            },
            android: function() {
                return v() || f
            },
            ipad: function() {
                return v() || h
            }
        };
        t.exports = y
    })),
    it = t(((e, t) => {
        var n = !!(typeof window < `u` && window.document && window.document.createElement);
        t.exports = {
            canUseDOM: n,
            canUseWorkers: typeof Worker < `u`,
            canUseEventListeners: n && !!(window.addEventListener || window.attachEvent),
            canUseViewport: n && !!window.screen,
            isInWorker: !n
        }
    })),
    at = t(((e, t) => {
        var n = it(),
            r;
        n.canUseDOM && (r = document.implementation && document.implementation.hasFeature && document.implementation.hasFeature(``, ``) !== !0);

        function i(e, t) {
            if (!n.canUseDOM || t && !(`addEventListener` in document)) return !1;
            var i = `on` + e,
                a = i in document;
            if (!a) {
                var o = document.createElement(`div`);
                o.setAttribute(i, `return;`), a = typeof o[i] == `function`
            }
            return !a && r && e === `wheel` && (a = document.implementation.hasFeature(`Events.wheel`, `3.0`)), a
        }
        t.exports = i
    })),
    ot = t(((e, t) => {
        var n = rt(),
            r = at(),
            i = 10,
            a = 40,
            o = 800;

        function s(e) {
            var t = 0,
                n = 0,
                r = 0,
                s = 0;
            return `detail` in e && (n = e.detail), `wheelDelta` in e && (n = -e.wheelDelta / 120), `wheelDeltaY` in e && (n = -e.wheelDeltaY / 120), `wheelDeltaX` in e && (t = -e.wheelDeltaX / 120), `axis` in e && e.axis === e.HORIZONTAL_AXIS && (t = n, n = 0), r = t * i, s = n * i, `deltaY` in e && (s = e.deltaY), `deltaX` in e && (r = e.deltaX), (r || s) && e.deltaMode && (e.deltaMode == 1 ? (r *= a, s *= a) : (r *= o, s *= o)), r && !t && (t = r < 1 ? -1 : 1), s && !n && (n = s < 1 ? -1 : 1), {
                spinX: t,
                spinY: n,
                pixelX: r,
                pixelY: s
            }
        }
        s.getEventType = function() {
            return n.firefox() ? `DOMMouseScroll` : r(`wheel`) ? `wheel` : `mousewheel`
        }, t.exports = s
    })),
    st = e(t(((e, t) => {
        t.exports = ot()
    }))(), 1);

function X(e) {
    "@babel/helpers - typeof";
    return X = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function(e) {
        return typeof e
    } : function(e) {
        return e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype ? `symbol` : typeof e
    }, X(e)
}

function ct(e, t) {
    if (X(e) != `object` || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (n !== void 0) {
        var r = n.call(e, t || `default`);
        if (X(r) != `object`) return r;
        throw TypeError(`@@toPrimitive must return a primitive value.`)
    }
    return (t === `string` ? String : Number)(e)
}

function lt(e) {
    var t = ct(e, `string`);
    return X(t) == `symbol` ? t : t + ``
}

function ut(e, t, n) {
    return (t = lt(t)) in e ? Object.defineProperty(e, t, {
        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n, e
}

function dt(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var r = Object.getOwnPropertySymbols(e);
        t && (r = r.filter(function(t) {
            return Object.getOwnPropertyDescriptor(e, t).enumerable
        })), n.push.apply(n, r)
    }
    return n
}

function Z(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t] == null ? {} : arguments[t];
        t % 2 ? dt(Object(n), !0).forEach(function(t) {
            ut(e, t, n[t])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : dt(Object(n)).forEach(function(t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
        })
    }
    return e
}

function ft(e, t, n, r, i, a = 0) {
    let {
        width: o,
        height: s
    } = $(e, t, a), c = Math.min(o, n), l = Math.min(s, r);
    return c > l * i ? {
        width: l * i,
        height: l
    } : {
        width: c,
        height: c / i
    }
}

function pt(e) {
    return e.width > e.height ? e.width / e.naturalWidth : e.height / e.naturalHeight
}

function Q(e, t, n, r, i = 0) {
    let {
        width: a,
        height: o
    } = $(t.width, t.height, i);
    return {
        x: mt(e.x, a, n.width, r),
        y: mt(e.y, o, n.height, r)
    }
}

function mt(e, t, n, r) {
    let i = Math.abs(t * r / 2 - n / 2);
    return Tt(e, -i, i)
}

function ht(e, t) {
    return Math.sqrt((e.y - t.y) ** 2 + (e.x - t.x) ** 2)
}

function gt(e, t) {
    return Math.atan2(t.y - e.y, t.x - e.x) * 180 / Math.PI
}

function _t(e, t, n, r, i, a = 0, o = !0) {
    let s = o ? vt : yt,
        c = $(t.width, t.height, a),
        l = $(t.naturalWidth, t.naturalHeight, a),
        u = {
            x: s(100, ((c.width - n.width / i) / 2 - e.x / i) / c.width * 100),
            y: s(100, ((c.height - n.height / i) / 2 - e.y / i) / c.height * 100),
            width: s(100, n.width / c.width * 100 / i),
            height: s(100, n.height / c.height * 100 / i)
        },
        d = Math.round(s(l.width, u.width * l.width / 100)),
        f = Math.round(s(l.height, u.height * l.height / 100)),
        p = l.width >= l.height * r ? {
            width: Math.round(f * r),
            height: f
        } : {
            width: d,
            height: Math.round(d / r)
        };
    return {
        croppedAreaPercentages: u,
        croppedAreaPixels: Z(Z({}, p), {}, {
            x: Math.round(s(l.width - p.width, u.x * l.width / 100)),
            y: Math.round(s(l.height - p.height, u.y * l.height / 100))
        })
    }
}

function vt(e, t) {
    return Math.min(e, Math.max(0, t))
}

function yt(e, t) {
    return t
}

function bt(e, t, n, r, i, a) {
    let o = $(t.width, t.height, n),
        s = Tt(r.width / o.width * (100 / e.width), i, a);
    return {
        crop: {
            x: s * o.width / 2 - r.width / 2 - o.width * s * (e.x / 100),
            y: s * o.height / 2 - r.height / 2 - o.height * s * (e.y / 100)
        },
        zoom: s
    }
}

function xt(e, t, n) {
    let r = pt(t);
    return n.height > n.width ? n.height / (e.height * r) : n.width / (e.width * r)
}

function St(e, t, n = 0, r, i, a) {
    let o = $(t.naturalWidth, t.naturalHeight, n),
        s = Tt(xt(e, t, r), i, a),
        c = r.height > r.width ? r.height / e.height : r.width / e.width;
    return {
        crop: {
            x: ((o.width - e.width) / 2 - e.x) * c,
            y: ((o.height - e.height) / 2 - e.y) * c
        },
        zoom: s
    }
}

function Ct(e, t) {
    return {
        x: (t.x + e.x) / 2,
        y: (t.y + e.y) / 2
    }
}

function wt(e) {
    return e * Math.PI / 180
}

function $(e, t, n) {
    let r = wt(n);
    return {
        width: Math.abs(Math.cos(r) * e) + Math.abs(Math.sin(r) * t),
        height: Math.abs(Math.sin(r) * e) + Math.abs(Math.cos(r) * t)
    }
}

function Tt(e, t, n) {
    return Math.min(Math.max(e, t), n)
}

function Et(...e) {
    return e.filter(e => typeof e == `string` && e.length > 0).join(` `).trim()
}
var Dt = `.reactEasyCrop_Container {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: hidden;
  user-select: none;
  touch-action: none;
  cursor: move;
  display: flex;
  justify-content: center;
  align-items: center;
}

.reactEasyCrop_Image,
.reactEasyCrop_Video {
  will-change: transform; /* this improves performances and prevent painting issues on iOS Chrome */
  max-width: unset; /* prevent global img/video reset rules from constraining the cropper media */
}

.reactEasyCrop_Contain {
  max-width: 100%;
  max-height: 100%;
  margin: auto;
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
}
.reactEasyCrop_Cover_Horizontal {
  width: 100%;
  height: auto;
}
.reactEasyCrop_Cover_Vertical {
  width: auto;
  height: 100%;
}

.reactEasyCrop_CropArea {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border: 1px solid rgba(255, 255, 255, 0.5);
  box-sizing: border-box;
  box-shadow: 0 0 0 9999em;
  color: rgba(0, 0, 0, 0.5);
  overflow: hidden;
}

.reactEasyCrop_CropAreaRound {
  border-radius: 50%;
}

.reactEasyCrop_CropAreaGrid::before {
  content: ' ';
  box-sizing: border-box;
  position: absolute;
  border: 1px solid rgba(255, 255, 255, 0.5);
  top: 0;
  bottom: 0;
  left: 33.33%;
  right: 33.33%;
  border-top: 0;
  border-bottom: 0;
}

.reactEasyCrop_CropAreaGrid::after {
  content: ' ';
  box-sizing: border-box;
  position: absolute;
  border: 1px solid rgba(255, 255, 255, 0.5);
  top: 33.33%;
  bottom: 33.33%;
  left: 0;
  right: 0;
  border-left: 0;
  border-right: 0;
}
`,
    Ot = 250,
    kt = 1,
    At = 3,
    jt = 1,
    Mt = class e extends J.Component {
        constructor(...t) {
            super(...t), this.cropperRef = J.createRef(), this.imageRef = J.createRef(), this.videoRef = J.createRef(), this.containerPosition = {
                x: 0,
                y: 0
            }, this.containerRef = null, this.styleRef = null, this.containerRect = null, this.mediaSize = {
                width: 0,
                height: 0,
                naturalWidth: 0,
                naturalHeight: 0
            }, this.dragStartPosition = {
                x: 0,
                y: 0
            }, this.dragStartCrop = {
                x: 0,
                y: 0
            }, this.gestureZoomStart = 0, this.gestureRotationStart = 0, this.isTouching = !1, this.lastPinchDistance = 0, this.lastPinchRotation = 0, this.rafDragTimeout = null, this.rafPinchTimeout = null, this.wheelTimer = null, this.resizeEmitTimer = null, this.currentDoc = typeof document < `u` ? document : null, this.currentWindow = typeof window < `u` ? window : null, this.resizeObserver = null, this.previousCropSize = null, this.isInitialized = !1, this.dragInteractionSource = null, this.state = {
                cropSize: null,
                hasWheelJustStarted: !1,
                mediaObjectFit: void 0
            }, this.initResizeObserver = () => {
                if (window.ResizeObserver === void 0 || !this.containerRef) return;
                let e = !0;
                this.resizeObserver = new window.ResizeObserver(t => {
                    if (e) {
                        e = !1;
                        return
                    }
                    this.computeSizes({
                        isResizeTriggered: !0
                    })
                }), this.resizeObserver.observe(this.containerRef)
            }, this.onWindowResize = () => {
                this.computeSizes({
                    isResizeTriggered: !0
                })
            }, this.preventZoomSafari = e => e.preventDefault(), this.cleanEvents = () => {
                this.currentDoc && (this.currentDoc.removeEventListener(`mousemove`, this.onMouseMove), this.currentDoc.removeEventListener(`mouseup`, this.onDragStopped), this.currentDoc.removeEventListener(`touchmove`, this.onTouchMove), this.currentDoc.removeEventListener(`touchend`, this.onDragStopped), this.currentDoc.removeEventListener(`gesturechange`, this.onGestureChange), this.currentDoc.removeEventListener(`gestureend`, this.onGestureEnd), this.currentDoc.removeEventListener(`scroll`, this.onScroll))
            }, this.clearScrollEvent = () => {
                this.containerRef && this.containerRef.removeEventListener(`wheel`, this.onWheel), this.wheelTimer && clearTimeout(this.wheelTimer)
            }, this.onMediaLoad = () => {
                let e = this.computeSizes();
                e && (this.previousCropSize = e, this.emitCropData(), this.setInitialCrop(e), this.isInitialized = !0), this.props.onMediaLoaded && this.props.onMediaLoaded(this.mediaSize)
            }, this.setInitialCrop = e => {
                if (this.props.initialCroppedAreaPercentages) {
                    let {
                        crop: t,
                        zoom: n
                    } = bt(this.props.initialCroppedAreaPercentages, this.mediaSize, this.props.rotation, e, this.props.minZoom, this.props.maxZoom);
                    this.props.onCropChange(t), this.props.onZoomChange && this.props.onZoomChange(n)
                } else if (this.props.initialCroppedAreaPixels) {
                    let {
                        crop: t,
                        zoom: n
                    } = St(this.props.initialCroppedAreaPixels, this.mediaSize, this.props.rotation, e, this.props.minZoom, this.props.maxZoom);
                    this.props.onCropChange(t), this.props.onZoomChange && this.props.onZoomChange(n)
                }
            }, this.computeSizes = ({
                isResizeTriggered: e = !1
            } = {}) => {
                let t = this.imageRef.current || this.videoRef.current;
                if (t && this.containerRef) {
                    this.containerRect = this.containerRef.getBoundingClientRect(), this.saveContainerPosition();
                    let n = this.containerRect.width / this.containerRect.height,
                        r = this.imageRef.current?.naturalWidth || this.videoRef.current?.videoWidth || 0,
                        i = this.imageRef.current?.naturalHeight || this.videoRef.current?.videoHeight || 0,
                        a = t.offsetWidth < r || t.offsetHeight < i,
                        o = r / i,
                        s;
                    if (a) switch (this.state.mediaObjectFit ?? this.getObjectFit()) {
                        default:
                        case `contain`:
                            s = n > o ? {
                                width: this.containerRect.height * o,
                                height: this.containerRect.height
                            } : {
                                width: this.containerRect.width,
                                height: this.containerRect.width / o
                            };
                            break;
                        case `horizontal-cover`:
                            s = {
                                width: this.containerRect.width,
                                height: this.containerRect.width / o
                            };
                            break;
                        case `vertical-cover`:
                            s = {
                                width: this.containerRect.height * o,
                                height: this.containerRect.height
                            }
                    } else s = {
                        width: t.offsetWidth,
                        height: t.offsetHeight
                    };
                    this.mediaSize = Z(Z({}, s), {}, {
                        naturalWidth: r,
                        naturalHeight: i
                    }), this.props.setMediaSize && this.props.setMediaSize(this.mediaSize);
                    let c = this.props.cropSize ? this.props.cropSize : ft(this.mediaSize.width, this.mediaSize.height, this.containerRect.width, this.containerRect.height, this.props.aspect, this.props.rotation);
                    return (this.state.cropSize?.height !== c.height || this.state.cropSize?.width !== c.width) && this.props.onCropSizeChange && this.props.onCropSizeChange(c), this.setState({
                        cropSize: c
                    }, () => this.recomputeCropPosition({
                        isResizeTriggered: e
                    })), this.props.setCropSize && this.props.setCropSize(c), c
                }
            }, this.saveContainerPosition = () => {
                if (this.containerRef) {
                    let e = this.containerRef.getBoundingClientRect();
                    this.containerPosition = {
                        x: e.left,
                        y: e.top
                    }
                }
            }, this.onMouseDown = t => {
                this.currentDoc && (t.preventDefault(), this.currentDoc.addEventListener(`mousemove`, this.onMouseMove), this.currentDoc.addEventListener(`mouseup`, this.onDragStopped), this.saveContainerPosition(), this.onDragStart(e.getMousePoint(t), `mouse`))
            }, this.onMouseMove = t => this.onDrag(e.getMousePoint(t)), this.onScroll = e => {
                this.currentDoc && (e.preventDefault(), this.saveContainerPosition())
            }, this.onTouchStart = t => {
                this.currentDoc && (this.isTouching = !0, !(this.props.onTouchRequest && !this.props.onTouchRequest(t)) && (this.currentDoc.addEventListener(`touchmove`, this.onTouchMove, {
                    passive: !1
                }), this.currentDoc.addEventListener(`touchend`, this.onDragStopped), this.saveContainerPosition(), t.touches.length === 2 ? this.onPinchStart(t) : t.touches.length === 1 && this.onDragStart(e.getTouchPoint(t.touches[0]), `touch`)))
            }, this.onTouchMove = t => {
                t.preventDefault(), t.touches.length === 2 ? this.onPinchMove(t) : t.touches.length === 1 && this.onDrag(e.getTouchPoint(t.touches[0]))
            }, this.onGestureStart = e => {
                this.currentDoc && (e.preventDefault(), this.currentDoc.addEventListener(`gesturechange`, this.onGestureChange), this.currentDoc.addEventListener(`gestureend`, this.onGestureEnd), this.gestureZoomStart = this.props.zoom, this.gestureRotationStart = this.props.rotation)
            }, this.onGestureChange = t => {
                if (t.preventDefault(), this.isTouching) return;
                let n = e.getMousePoint(t),
                    r = this.gestureZoomStart - 1 + t.scale;
                if (this.setNewZoom(r, n, {
                        shouldUpdatePosition: !0
                    }), this.props.onRotationChange) {
                    let e = this.gestureRotationStart + t.rotation;
                    this.props.onRotationChange(e)
                }
            }, this.onGestureEnd = e => {
                this.cleanEvents()
            }, this.onDragStart = ({
                x: e,
                y: t
            }, n) => {
                var r, i;
                this.dragStartPosition = {
                    x: e,
                    y: t
                }, this.dragStartCrop = Z({}, this.props.crop), this.dragInteractionSource = n, (r = (i = this.props).onInteractionStart) == null || r.call(i, {
                    source: n
                })
            }, this.onDrag = ({
                x: e,
                y: t
            }) => {
                this.currentWindow && (this.rafDragTimeout && this.currentWindow.cancelAnimationFrame(this.rafDragTimeout), this.rafDragTimeout = this.currentWindow.requestAnimationFrame(() => {
                    if (!this.state.cropSize || e === void 0 || t === void 0) return;
                    let n = e - this.dragStartPosition.x,
                        r = t - this.dragStartPosition.y,
                        i = {
                            x: this.dragStartCrop.x + n,
                            y: this.dragStartCrop.y + r
                        },
                        a = this.props.restrictPosition ? Q(i, this.mediaSize, this.state.cropSize, this.props.zoom, this.props.rotation) : i;
                    this.props.onCropChange(a)
                }))
            }, this.onDragStopped = () => {
                var e, t;
                this.isTouching = !1, this.cleanEvents(), this.emitCropData(), (e = (t = this.props).onInteractionEnd) == null || e.call(t, {
                    source: this.dragInteractionSource ?? `mouse`
                }), this.dragInteractionSource = null
            }, this.onWheel = t => {
                if (!this.currentWindow || this.props.onWheelRequest && !this.props.onWheelRequest(t)) return;
                t.preventDefault();
                let n = e.getMousePoint(t),
                    {
                        pixelY: r
                    } = (0, st.default)(t),
                    i = this.props.zoom - r * this.props.zoomSpeed / 200;
                this.setNewZoom(i, n, {
                    shouldUpdatePosition: !0
                }), this.state.hasWheelJustStarted || this.setState({
                    hasWheelJustStarted: !0
                }, () => {
                    var e;
                    return (e = this.props).onInteractionStart?.call(e, {
                        source: `wheel`
                    })
                }), this.wheelTimer && clearTimeout(this.wheelTimer), this.wheelTimer = this.currentWindow.setTimeout(() => this.setState({
                    hasWheelJustStarted: !1
                }, () => {
                    var e;
                    return (e = this.props).onInteractionEnd?.call(e, {
                        source: `wheel`
                    })
                }), 250)
            }, this.getPointOnContainer = ({
                x: e,
                y: t
            }, n) => {
                if (!this.containerRect) throw Error(`The Cropper is not mounted`);
                return {
                    x: this.containerRect.width / 2 - (e - n.x),
                    y: this.containerRect.height / 2 - (t - n.y)
                }
            }, this.getPointOnMedia = ({
                x: e,
                y: t
            }) => {
                let {
                    crop: n,
                    zoom: r
                } = this.props;
                return {
                    x: (e + n.x) / r,
                    y: (t + n.y) / r
                }
            }, this.setNewZoom = (e, t, {
                shouldUpdatePosition: n = !0
            } = {}) => {
                if (!this.state.cropSize || !this.props.onZoomChange) return;
                let r = Tt(e, this.props.minZoom, this.props.maxZoom);
                if (n) {
                    let e = this.getPointOnContainer(t, this.containerPosition),
                        n = this.getPointOnMedia(e),
                        i = {
                            x: n.x * r - e.x,
                            y: n.y * r - e.y
                        },
                        a = this.props.restrictPosition ? Q(i, this.mediaSize, this.state.cropSize, r, this.props.rotation) : i;
                    this.props.onCropChange(a)
                }
                this.props.onZoomChange(r)
            }, this.getCropData = () => this.state.cropSize ? _t(this.props.restrictPosition ? Q(this.props.crop, this.mediaSize, this.state.cropSize, this.props.zoom, this.props.rotation) : this.props.crop, this.mediaSize, this.state.cropSize, this.getAspect(), this.props.zoom, this.props.rotation, this.props.restrictPosition) : null, this.emitCropData = () => {
                this.resizeEmitTimer &&= (clearTimeout(this.resizeEmitTimer), null);
                let e = this.getCropData();
                if (!e) return;
                let {
                    croppedAreaPercentages: t,
                    croppedAreaPixels: n
                } = e;
                this.props.onCropComplete && this.props.onCropComplete(t, n), this.props.onCropAreaChange && this.props.onCropAreaChange(t, n)
            }, this.emitCropAreaChange = () => {
                let e = this.getCropData();
                if (!e) return;
                let {
                    croppedAreaPercentages: t,
                    croppedAreaPixels: n
                } = e;
                this.props.onCropAreaChange && this.props.onCropAreaChange(t, n)
            }, this.recomputeCropPosition = ({
                isResizeTriggered: e = !1
            } = {}) => {
                if (!this.state.cropSize) return;
                let t = this.props.crop;
                if (this.isInitialized && this.previousCropSize?.width && this.previousCropSize?.height && (Math.abs(this.previousCropSize.width - this.state.cropSize.width) > 1e-6 || Math.abs(this.previousCropSize.height - this.state.cropSize.height) > 1e-6)) {
                    let e = this.state.cropSize.width / this.previousCropSize.width,
                        n = this.state.cropSize.height / this.previousCropSize.height;
                    t = {
                        x: this.props.crop.x * e,
                        y: this.props.crop.y * n
                    }
                }
                let n = this.props.restrictPosition ? Q(t, this.mediaSize, this.state.cropSize, this.props.zoom, this.props.rotation) : t;
                this.previousCropSize = this.state.cropSize, this.props.onCropChange(n), e ? this.debouncedEmitCropData() : this.emitCropData()
            }, this.debouncedEmitCropData = () => {
                this.currentWindow && (this.resizeEmitTimer && clearTimeout(this.resizeEmitTimer), this.resizeEmitTimer = this.currentWindow.setTimeout(() => {
                    this.emitCropData()
                }, Ot))
            }, this.onKeyDown = e => {
                let {
                    crop: t,
                    onCropChange: n,
                    keyboardStep: r,
                    zoom: i,
                    rotation: a
                } = this.props, o = r;
                if (!this.state.cropSize) return;
                e.shiftKey && (o *= .2);
                let s = Z({}, t);
                switch (e.key) {
                    case `ArrowUp`:
                        s.y -= o, e.preventDefault();
                        break;
                    case `ArrowDown`:
                        s.y += o, e.preventDefault();
                        break;
                    case `ArrowLeft`:
                        s.x -= o, e.preventDefault();
                        break;
                    case `ArrowRight`:
                        s.x += o, e.preventDefault();
                        break;
                    default:
                        return
                }
                if (this.props.restrictPosition && (s = Q(s, this.mediaSize, this.state.cropSize, i, a)), !e.repeat) {
                    var c, l;
                    (c = (l = this.props).onInteractionStart) == null || c.call(l, {
                        source: `keyboard`
                    })
                }
                n(s)
            }, this.onKeyUp = e => {
                var t, n;
                switch (e.key) {
                    case `ArrowUp`:
                    case `ArrowDown`:
                    case `ArrowLeft`:
                    case `ArrowRight`:
                        e.preventDefault();
                        break;
                    default:
                        return
                }
                this.emitCropData(), (t = (n = this.props).onInteractionEnd) == null || t.call(n, {
                    source: `keyboard`
                })
            }
        }
        componentDidMount() {
            !this.currentDoc || !this.currentWindow || (this.containerRef && (this.containerRef.ownerDocument && (this.currentDoc = this.containerRef.ownerDocument), this.currentDoc.defaultView && (this.currentWindow = this.currentDoc.defaultView), this.initResizeObserver(), window.ResizeObserver === void 0 && this.currentWindow.addEventListener(`resize`, this.onWindowResize), this.props.zoomWithScroll && this.containerRef.addEventListener(`wheel`, this.onWheel, {
                passive: !1
            }), this.containerRef.addEventListener(`gesturestart`, this.onGestureStart)), this.currentDoc.addEventListener(`scroll`, this.onScroll), this.props.disableAutomaticStylesInjection || (this.styleRef = this.currentDoc.createElement(`style`), this.styleRef.setAttribute(`type`, `text/css`), this.props.nonce && this.styleRef.setAttribute(`nonce`, this.props.nonce), this.styleRef.innerHTML = Dt, this.currentDoc.head.appendChild(this.styleRef)), this.imageRef.current && this.imageRef.current.complete && this.onMediaLoad(), this.props.setImageRef && this.props.setImageRef(this.imageRef), this.props.setVideoRef && this.props.setVideoRef(this.videoRef), this.props.setCropperRef && this.props.setCropperRef(this.cropperRef))
        }
        componentWillUnmount() {
            var e;
            if (!(!this.currentDoc || !this.currentWindow)) {
                if (window.ResizeObserver === void 0 && this.currentWindow.removeEventListener(`resize`, this.onWindowResize), (e = this.resizeObserver) == null || e.disconnect(), this.resizeEmitTimer && clearTimeout(this.resizeEmitTimer), this.containerRef && this.containerRef.removeEventListener(`gesturestart`, this.preventZoomSafari), this.styleRef) {
                    var t;
                    (t = this.styleRef.parentNode) == null || t.removeChild(this.styleRef)
                }
                this.cleanEvents(), this.props.zoomWithScroll && this.clearScrollEvent()
            }
        }
        componentDidUpdate(e) {
            if (e.rotation === this.props.rotation ? e.aspect === this.props.aspect && e.objectFit === this.props.objectFit ? e.zoom === this.props.zoom ? e.cropSize?.height !== this.props.cropSize?.height || e.cropSize?.width !== this.props.cropSize?.width ? this.computeSizes() : (e.crop?.x !== this.props.crop?.x || e.crop?.y !== this.props.crop?.y) && this.emitCropAreaChange() : this.recomputeCropPosition() : this.computeSizes() : (this.computeSizes(), this.recomputeCropPosition()), e.zoomWithScroll !== this.props.zoomWithScroll && this.containerRef && (this.props.zoomWithScroll ? this.containerRef.addEventListener(`wheel`, this.onWheel, {
                    passive: !1
                }) : this.clearScrollEvent()), e.video !== this.props.video) {
                var t;
                (t = this.videoRef.current) == null || t.load()
            }
            let n = this.getObjectFit();
            n !== this.state.mediaObjectFit && this.setState({
                mediaObjectFit: n
            }, this.computeSizes)
        }
        getAspect() {
            let {
                cropSize: e,
                aspect: t
            } = this.props;
            return e ? e.width / e.height : t
        }
        getObjectFit() {
            if (this.props.objectFit === `cover`) {
                if ((this.imageRef.current || this.videoRef.current) && this.containerRef) {
                    this.containerRect = this.containerRef.getBoundingClientRect();
                    let e = this.containerRect.width / this.containerRect.height;
                    return (this.imageRef.current?.naturalWidth || this.videoRef.current?.videoWidth || 0) / (this.imageRef.current?.naturalHeight || this.videoRef.current?.videoHeight || 0) < e ? `horizontal-cover` : `vertical-cover`
                }
                return `horizontal-cover`
            }
            return this.props.objectFit
        }
        onPinchStart(t) {
            let n = e.getTouchPoint(t.touches[0]),
                r = e.getTouchPoint(t.touches[1]);
            this.lastPinchDistance = ht(n, r), this.lastPinchRotation = gt(n, r), this.onDragStart(Ct(n, r), `touch`)
        }
        onPinchMove(t) {
            if (!this.currentDoc || !this.currentWindow) return;
            let n = e.getTouchPoint(t.touches[0]),
                r = e.getTouchPoint(t.touches[1]),
                i = Ct(n, r);
            this.onDrag(i), this.rafPinchTimeout && this.currentWindow.cancelAnimationFrame(this.rafPinchTimeout), this.rafPinchTimeout = this.currentWindow.requestAnimationFrame(() => {
                let e = ht(n, r),
                    t = this.props.zoom * (e / this.lastPinchDistance);
                this.setNewZoom(t, i, {
                    shouldUpdatePosition: !1
                }), this.lastPinchDistance = e;
                let a = gt(n, r),
                    o = this.props.rotation + (a - this.lastPinchRotation);
                this.props.onRotationChange && this.props.onRotationChange(o), this.lastPinchRotation = a
            })
        }
        render() {
            let {
                image: e,
                video: t,
                mediaProps: n,
                cropperProps: r,
                transform: i,
                crop: {
                    x: a,
                    y: o
                },
                rotation: s,
                zoom: c,
                cropShape: l,
                showGrid: u,
                roundCropAreaPixels: d,
                style: {
                    containerStyle: f,
                    cropAreaStyle: p,
                    mediaStyle: m
                },
                classes: {
                    containerClassName: h,
                    cropAreaClassName: g,
                    mediaClassName: _
                }
            } = this.props, v = this.state.mediaObjectFit ?? this.getObjectFit();
            return J.createElement(`div`, {
                onMouseDown: this.onMouseDown,
                onTouchStart: this.onTouchStart,
                ref: e => this.containerRef = e,
                "data-testid": `container`,
                style: f,
                className: Et(`reactEasyCrop_Container`, h)
            }, e ? J.createElement(`img`, Z(Z({
                alt: ``,
                className: Et(`reactEasyCrop_Image`, v === `contain` && `reactEasyCrop_Contain`, v === `horizontal-cover` && `reactEasyCrop_Cover_Horizontal`, v === `vertical-cover` && `reactEasyCrop_Cover_Vertical`, _)
            }, n), {}, {
                src: e,
                ref: this.imageRef,
                style: Z(Z({}, m), {}, {
                    transform: i || `translate(${a}px, ${o}px) rotate(${s}deg) scale(${c})`
                }),
                onLoad: this.onMediaLoad
            })) : t && J.createElement(`video`, Z(Z({
                autoPlay: !0,
                playsInline: !0,
                loop: !0,
                muted: !0,
                className: Et(`reactEasyCrop_Video`, v === `contain` && `reactEasyCrop_Contain`, v === `horizontal-cover` && `reactEasyCrop_Cover_Horizontal`, v === `vertical-cover` && `reactEasyCrop_Cover_Vertical`, _)
            }, n), {}, {
                ref: this.videoRef,
                onLoadedMetadata: this.onMediaLoad,
                style: Z(Z({}, m), {}, {
                    transform: i || `translate(${a}px, ${o}px) rotate(${s}deg) scale(${c})`
                }),
                controls: !1
            }), (Array.isArray(t) ? t : [{
                src: t
            }]).map(e => J.createElement(`source`, Z({
                key: e.src
            }, e)))), this.state.cropSize && J.createElement(`div`, Z({
                ref: this.cropperRef,
                style: Z(Z({}, p), {}, {
                    width: d ? Math.round(this.state.cropSize.width) : this.state.cropSize.width,
                    height: d ? Math.round(this.state.cropSize.height) : this.state.cropSize.height
                }),
                tabIndex: 0,
                onKeyDown: this.onKeyDown,
                onKeyUp: this.onKeyUp,
                "data-testid": `cropper`,
                className: Et(`reactEasyCrop_CropArea`, l === `round` && `reactEasyCrop_CropAreaRound`, u && `reactEasyCrop_CropAreaGrid`, g)
            }, r)))
        }
    };
Mt.defaultProps = {
    zoom: 1,
    rotation: 0,
    aspect: 4 / 3,
    maxZoom: At,
    minZoom: kt,
    cropShape: `rect`,
    objectFit: `contain`,
    showGrid: !0,
    style: {},
    classes: {},
    mediaProps: {},
    cropperProps: {},
    zoomSpeed: 1,
    restrictPosition: !0,
    zoomWithScroll: !0,
    keyboardStep: jt
}, Mt.getMousePoint = e => ({
    x: Number(e.clientX),
    y: Number(e.clientY)
}), Mt.getTouchPoint = e => ({
    x: Number(e.clientX),
    y: Number(e.clientY)
});
var Nt = Mt;
async function Pt(e, t, n) {
    let r = URL.createObjectURL(e);
    try {
        let i = new Image;
        i.src = r, await i.decode();
        let a = document.createElement(`canvas`);
        a.width = n.width, a.height = n.height;
        let o = a.getContext(`2d`);
        if (!o) throw Error(g.s4fc43095935f);
        o.drawImage(i, t.x, t.y, t.width, t.height, 0, 0, n.width, n.height);
        let s = await new Promise(e => a.toBlob(e, `image/webp`, .9));
        if (!s) throw Error(g.s969043c59705);
        return new File([s], `${e.name.replace(/\.[^.]+$/,``)||`foto`}-recortada.webp`, {
            type: `image/webp`
        })
    } finally {
        URL.revokeObjectURL(r)
    }
}

function Ft({
    academyId: e,
    kind: t,
    slot: n,
    onChange: r
}) {
    let {
        _tx: a,
        _intl: o,
        number: s,
        locale: c
    } = _(), l = (0, J.useRef)(null), [u, d] = (0, J.useState)(null), [f, p] = (0, J.useState)(``), [m, h] = (0, J.useState)({
        x: 0,
        y: 0
    }), [v, y] = (0, J.useState)(1), [b, x] = (0, J.useState)(null), [S, C] = (0, J.useState)(!1);
    (0, J.useEffect)(() => {
        if (!u) {
            p(``);
            return
        }
        let e = URL.createObjectURL(u);
        return p(e), h({
            x: 0,
            y: 0
        }), y(1), x(null), () => URL.revokeObjectURL(e)
    }, [u]);
    let w = async () => {
        if (!(!u || !b)) {
            C(!0);
            try {
                let o = await Pt(u, b, n);
                r(await Ke(e, t, o)), i.success(a(g.s6bd25b5c8752))
            } catch (e) {
                i.error(a(e.message))
            } finally {
                C(!1), l.current && (l.current.value = ``)
            }
        }
    };
    return (0, Y.jsxs)(`div`, {
        className: `space-y-4`,
        children: [(0, Y.jsx)(`input`, {
            ref: l,
            type: `file`,
            accept: `image/jpeg,image/png,image/webp`,
            className: `hidden`,
            "aria-label": a(g.s5452c58af11f),
            onChange: e => d(e.target.files?.[0] ?? null)
        }), (0, Y.jsxs)(R, {
            type: `button`,
            variant: `outline`,
            disabled: S,
            onClick: () => l.current?.click(),
            children: [(0, Y.jsx)(N, {}), a(u ? g.s5c2ee21b3cb0 : g.sf7fa04f4df4c)]
        }), a(f && (0, Y.jsxs)(Y.Fragment, {
            children: [(0, Y.jsx)(`div`, {
                className: `relative h-[min(52svh,480px)] min-h-72 overflow-hidden rounded-lg bg-muted`,
                children: (0, Y.jsx)(Nt, {
                    image: f,
                    crop: m,
                    zoom: v,
                    minZoom: 1,
                    maxZoom: 4,
                    aspect: n.width / n.height,
                    showGrid: !0,
                    onCropChange: h,
                    onZoomChange: y,
                    onCropComplete: (e, t) => x(t)
                })
            }), (0, Y.jsxs)(`div`, {
                className: `space-y-2`,
                children: [(0, Y.jsxs)(G, {
                    htmlFor: `crop-zoom-${t}`,
                    children: [a(g.s5096ae776838), ` `, a(n.aspect)]
                }), (0, Y.jsx)(`input`, {
                    id: `crop-zoom-${t}`,
                    "aria-label": a(g.sc8da8ca5cfe4),
                    type: `range`,
                    min: 1,
                    max: 4,
                    step: .01,
                    value: v,
                    disabled: S,
                    onChange: e => y(Number(e.target.value)),
                    className: `w-full accent-primary`
                })]
            }), (0, Y.jsxs)(`p`, {
                className: `text-xs text-muted-foreground`,
                children: [a(g.s5f9f6abcdf65), ` `, a(n.width), ` × `, a(n.height), ` `, ` `, a(g.s4bf3b209794b)]
            }), (0, Y.jsxs)(R, {
                className: `w-full`,
                disabled: S || !b,
                onClick: () => void w(),
                children: [a(S && (0, Y.jsx)(F, {
                    className: `animate-spin`
                })), a(S ? g.sd6f94a26711b : g.s52a1e614f87b)]
            })]
        }))]
    })
}
var It = s({
    method: `POST`
}).middleware([d]).handler(o(`715de838e7100c6a13b7e83cab53104eb26a2c20dd9e34cc71e980b6ae002ece`));

function Lt({
    academyId: e,
    section: t,
    field: n,
    label: r,
    color: a,
    value: o,
    onChange: s
}) {
    let {
        _tx: c,
        _intl: l,
        number: d,
        locale: f
    } = _(), p = u(It), m = w(t, n), [v, y] = (0, J.useState)(!1), [b, x] = (0, J.useState)(!1), [S, C] = (0, J.useState)(() => ne(t, n).category), [T, ee] = (0, J.useState)(fe[t] ?? g.s8c57c68e1bff), [te, re] = (0, J.useState)([]), [ie, ae] = (0, J.useState)(null), E = e => {
        s(e), y(!1)
    }, oe = async () => {
        x(!0), ae(null);
        try {
            let r = await p({
                data: {
                    academyId: e,
                    section: t,
                    field: n === `secondary_image` ? `secondary_image` : `image`,
                    description: T,
                    color: a,
                    count: 2
                }
            });
            if (r.error) {
                ae(r.error);
                return
            }
            re(r.images)
        } catch {
            ae(g.s6b28879b91b6)
        } finally {
            x(!1)
        }
    };
    return (0, Y.jsxs)(`div`, {
        className: `space-y-2`,
        children: [(0, Y.jsx)(G, {
            children: c(r)
        }), (0, Y.jsxs)(`div`, {
            className: `flex items-center gap-3`,
            children: [(0, Y.jsx)(`div`, {
                className: `grid h-20 shrink-0 place-items-center overflow-hidden rounded-md border border-border bg-muted`,
                style: {
                    aspectRatio: m.ratio
                },
                children: c(o ? (0, Y.jsx)(`img`, {
                    src: o,
                    alt: c(r),
                    className: `h-full w-full object-cover`
                }) : (0, Y.jsx)(N, {
                    className: `h-5 w-5 text-muted-foreground`
                }))
            }), (0, Y.jsxs)(`div`, {
                className: `space-y-1`,
                children: [(0, Y.jsxs)(R, {
                    variant: `outline`,
                    size: `sm`,
                    onClick: () => y(!0),
                    "aria-label": c(`Cambiar foto · ${r}`),
                    children: [(0, Y.jsx)(N, {}), c(g.s6ae0ba30fc55)]
                }), (0, Y.jsx)(`p`, {
                    className: `text-xs text-muted-foreground`,
                    children: c(m.label)
                })]
            }), c(o && (0, Y.jsx)(R, {
                variant: `ghost`,
                size: `icon`,
                "aria-label": c(`Quitar ${r}`),
                onClick: () => s(``),
                children: (0, Y.jsx)(L, {})
            }))]
        }), (0, Y.jsx)(ze, {
            open: v,
            onOpenChange: e => {
                b || y(e)
            },
            children: (0, Y.jsxs)(Ie, {
                className: `max-h-[90svh] max-w-3xl overflow-y-auto`,
                children: [(0, Y.jsxs)(Fe, {
                    children: [(0, Y.jsx)(Le, {
                        children: c(r)
                    }), (0, Y.jsxs)(Re, {
                        children: [c(g.sed73a2e0a98b), ` `, c(m.label.toLowerCase()), ` `, ` `, c(g.s96e2a3d1f67f)]
                    })]
                }), (0, Y.jsxs)(He, {
                    defaultValue: `gallery`,
                    children: [(0, Y.jsxs)(Ve, {
                        className: `w-full`,
                        children: [(0, Y.jsx)(K, {
                            value: `gallery`,
                            disabled: b,
                            children: c(g.sb267d32c9054)
                        }), (0, Y.jsx)(K, {
                            value: `upload`,
                            disabled: b,
                            children: c(g.sb3fc97a5c006)
                        }), (0, Y.jsx)(K, {
                            value: `ai`,
                            disabled: b,
                            children: c(g.s14aaba3ea5e7)
                        })]
                    }), (0, Y.jsxs)(q, {
                        value: `gallery`,
                        className: `space-y-4`,
                        children: [(0, Y.jsx)(`div`, {
                            className: `flex flex-wrap gap-2`,
                            "aria-label": c(g.s78fd9db76dab),
                            children: c(D.map(e => (0, Y.jsx)(R, {
                                type: `button`,
                                size: `sm`,
                                variant: S === e.id ? `default` : `outline`,
                                "aria-pressed": S === e.id,
                                onClick: () => C(e.id),
                                children: c(e.label)
                            }, e.id)))
                        }), (0, Y.jsx)(`div`, {
                            className: `max-h-[22rem] overflow-y-auto overscroll-contain pr-1`,
                            children: (0, Y.jsx)(`div`, {
                                className: `grid grid-cols-2 gap-3 sm:grid-cols-3`,
                                children: c(O(t, n, S).map(e => (0, Y.jsx)(R, {
                                    variant: `outline`,
                                    className: `h-auto min-w-0 overflow-hidden p-0`,
                                    "aria-label": c(`Elegir ${e.label}`),
                                    onClick: () => E(e.url),
                                    children: (0, Y.jsx)(`img`, {
                                        src: e.url,
                                        alt: c(e.label),
                                        className: `${m.className} w-full object-cover`,
                                        loading: `lazy`
                                    })
                                }, e.url)))
                            })
                        })]
                    }), (0, Y.jsx)(q, {
                        value: `upload`,
                        children: (0, Y.jsx)(Ft, {
                            academyId: e,
                            kind: `landing-${t}-${n}`,
                            slot: m,
                            onChange: E
                        })
                    }), (0, Y.jsxs)(q, {
                        value: `ai`,
                        className: `space-y-4`,
                        children: [(0, Y.jsx)(G, {
                            htmlFor: `image-prompt-${t}-${n}`,
                            children: c(g.sf0e4c57b6874)
                        }), (0, Y.jsx)(Ge, {
                            id: `image-prompt-${t}-${n}`,
                            value: T,
                            maxLength: 1500,
                            disabled: b,
                            onChange: e => ee(e.target.value)
                        }), (0, Y.jsxs)(`p`, {
                            className: `text-xs text-muted-foreground`,
                            children: [c(g.seb4907411b67), ` `, c(m.aspect), c(g.sde910d79ecfe)]
                        }), (0, Y.jsxs)(R, {
                            disabled: b || T.trim().length < 10,
                            onClick: () => void oe(),
                            children: [c(b ? (0, Y.jsx)(F, {
                                className: `animate-spin`
                            }) : (0, Y.jsx)(I, {})), c(b ? g.s0d280a698b06 : g.s1f31a10cf976)]
                        }), c(ie && (0, Y.jsx)(`p`, {
                            role: `alert`,
                            className: `text-sm text-destructive`,
                            children: c(ie)
                        })), (0, Y.jsx)(`div`, {
                            className: `grid grid-cols-2 gap-3`,
                            children: c(te.map((e, t) => (0, Y.jsx)(R, {
                                variant: `outline`,
                                disabled: b,
                                "aria-label": c(h(g.s94738593335a, {
                                    v0: t + 1
                                })),
                                className: `h-auto min-w-0 overflow-hidden p-0`,
                                onClick: () => {
                                    E(e), i.success(c(g.sc5de566a3ae2))
                                },
                                children: (0, Y.jsx)(`img`, {
                                    src: e,
                                    alt: c(h(g.sb1f59a4f87bb, {
                                        v0: t + 1
                                    })),
                                    className: `${m.className} w-full object-cover`
                                })
                            }, e)))
                        })]
                    })]
                })]
            })
        })]
    })
}

function Rt({
    academy: e
}) {
    let {
        _tx: t,
        _intl: n,
        number: r,
        locale: o
    } = _(), s = m(), c = `https://traders.tradecampus.app/a/${e.slug}`, l = p({
        mutationFn: async t => {
            let {
                data: n,
                error: r
            } = await a.from(`academies`).update({
                landing_published: t,
                ...t ? {
                    onboarding_step: Math.max(6, e.onboarding_step)
                } : {}
            }).eq(`id`, e.id).eq(`owner_id`, e.owner_id).select(`id`).single();
            if (r || !n) throw Error(g.s29e84683930c)
        },
        onSuccess: async () => {
            await s.invalidateQueries({
                queryKey: [`academy`]
            }), i.success(t(g.sc2d71811a9e6))
        },
        onError: e => i.error(t(e.message))
    });
    return (0, Y.jsxs)(`div`, {
        className: `space-y-4`,
        children: [(0, Y.jsxs)(`p`, {
            className: `flex items-center gap-2 font-semibold`,
            children: [(0, Y.jsx)(M, {
                className: `h-4 w-4 text-primary`
            }), t(g.s5226c3d3922c)]
        }), (0, Y.jsx)(`code`, {
            className: `block break-all font-mono text-xs text-muted-foreground`,
            children: t(c)
        }), (0, Y.jsxs)(`div`, {
            className: `flex flex-wrap gap-2`,
            children: [(0, Y.jsxs)(R, {
                variant: `outline`,
                size: `sm`,
                onClick: async () => {
                    try {
                        await navigator.clipboard.writeText(c), i.success(t(g.s0fad61e8af75))
                    } catch {
                        i.error(t(g.sae018676edc5))
                    }
                },
                children: [(0, Y.jsx)(j, {}), t(g.s885410773340)]
            }), (0, Y.jsx)(R, {
                asChild: !0,
                size: `sm`,
                children: (0, Y.jsxs)(`a`, {
                    href: `/a/${e.slug}`,
                    target: `_blank`,
                    rel: `noreferrer`,
                    children: [(0, Y.jsx)(Te, {}), t(g.sd6d6004cb2a7)]
                })
            })]
        }), (0, Y.jsxs)(`label`, {
            className: `flex items-center justify-between gap-3 text-sm font-semibold`,
            children: [t(g.sd900b2619f0e), (0, Y.jsx)(B, {
                "aria-label": t(g.sd900b2619f0e),
                checked: e.landing_published,
                disabled: l.isPending,
                onCheckedChange: e => l.mutate(e)
            })]
        }), (0, Y.jsx)(`p`, {
            className: `text-sm text-muted-foreground`,
            children: t(e.landing_published ? g.scb2619420328 : g.s343f6f315439)
        })]
    })
}
var zt = s({
    method: `POST`
}).middleware([d]).handler(o(`730fa853e95c4b60c80ff62b84c6856f4f72a8d2ee9f7a295f55d5c82058a672`));

function Bt() {
    return `Membresía única: 3 USD al mes, con 7 días de prueba gratis y acceso a todas las funciones (cursos, en vivos, gráficos, estrategias con IA y verificación de canales). Se paga en cripto (USDT) desde el panel del estudiante.`
}

function Vt(e) {
    let t = E(e);
    return {
        ...t,
        sections: t.sections.map(e => ({
            ...e,
            fields: {
                ...le[e.id],
                ...e.fields
            }
        }))
    }
}

function Ht({
    tab: e,
    children: t
}) {
    let {
        _tx: n,
        _intl: r,
        number: i,
        locale: a
    } = _();
    return (0, Y.jsx)(l, {
        to: `/dashboard/mi-academia/pagina`,
        search: {
            seccion: e
        },
        className: `text-xs font-semibold text-primary underline-offset-4 hover:underline`,
        children: n(t)
    })
}

function Ut() {
    let {
        _tx: e,
        locale: t
    } = _(), n = We(t).academy, r = k();
    return (0, Y.jsxs)(`div`, {
        className: `space-y-3`,
        children: [(0, Y.jsx)(G, {
            children: e(g.s0a8d738c99dc)
        }), (0, Y.jsxs)(`article`, {
            className: `rounded-xl border border-border bg-muted/20 p-3 text-sm`,
            children: [(0, Y.jsxs)(`p`, {
                className: `font-mono text-primary`,
                children: [r.text, ` USD `, (0, Y.jsxs)(`span`, {
                    className: `font-sans text-xs text-muted-foreground`,
                    children: [`· `, n.unit]
                })]
            }), (0, Y.jsx)(`ul`, {
                className: `mt-2 space-y-1 text-xs text-muted-foreground`,
                children: n.points.map(e => (0, Y.jsxs)(`li`, {
                    className: `flex items-start gap-1.5`,
                    children: [(0, Y.jsx)(A, {
                        className: `mt-0.5 h-3 w-3 shrink-0 text-primary`
                    }), e]
                }, e))
            })]
        })]
    })
}

function Wt({
    section: e
}) {
    let {
        _tx: t,
        _intl: n,
        number: r,
        locale: i
    } = _(), a = e.fields.image || e.fields.secondary_image || ne(e.id).url;
    return (0, Y.jsxs)(`div`, {
        className: `relative h-20 overflow-hidden rounded-lg border border-border bg-muted`,
        children: [(0, Y.jsx)(`img`, {
            src: a,
            alt: t(g.sda39a3ee5e6b),
            className: `h-full w-full object-cover`,
            loading: `lazy`
        }), (0, Y.jsxs)(`div`, {
            className: `absolute inset-x-2 bottom-2 rounded bg-background/85 p-1.5 backdrop-blur-sm`,
            children: [(0, Y.jsx)(`div`, {
                className: `h-1.5 w-3/4 rounded-full bg-primary/70`
            }), (0, Y.jsx)(`div`, {
                className: `mt-1 h-1 w-1/2 rounded-full bg-muted-foreground/40`
            })]
        })]
    })
}

function Gt({
    academy: e,
    ref: t,
    showPublication: n = !0,
    onSaved: r
}) {
    let {
        _tx: o,
        _intl: s,
        number: c,
        locale: l
    } = _(), d = m(), h = u(zt), v = u(It), [y, b] = (0, J.useState)(`quick`), [x, S] = (0, J.useState)(!1), [C, w] = (0, J.useState)(() => Vt(e)), [E, D] = (0, J.useState)(null), [le, O] = (0, J.useState)(!1), ge = (0, J.useRef)(e.id);
    (0, J.useEffect)(() => {
        ge.current !== e.id && (ge.current = e.id, w(Vt(e)), D(null), b(`quick`), O(!1))
    }, [e]);
    let k = (0, J.useRef)(null),
        [ye, A] = (0, J.useState)(!1),
        [j, Te] = (0, J.useState)(null),
        [M, De] = (0, J.useState)(!1),
        [N, P] = (0, J.useState)({
            academyName: e.name,
            audience: ``,
            tone: `cercano`,
            description: ``
        }),
        L = e.accent_color,
        V = f({
            queryKey: [`landing-preview-extras`, e.id],
            queryFn: async () => {
                let {
                    data: t,
                    error: n
                } = await a.from(`courses`).select(`title, description, category, level, cover_url, lessons(count)`).eq(`academy_id`, e.id).eq(`published`, !0).order(`position`).limit(100);
                if (n) throw Error(g.s74083bacdc0c);
                return {
                    courses: (t ?? []).map(e => ({
                        ...e,
                        lessons: e.lessons[0]?.count ?? 0
                    }))
                }
            }
        }),
        H = Bt(),
        Me = (0, J.useMemo)(() => ({
            academy: {
                name: e.name,
                slug: e.slug,
                tagline: e.tagline,
                logo_url: e.logo_url,
                accent_color: L,
                currency: e.currency,
                student_price: e.student_price,
                contact_whatsapp: e.contact_whatsapp,
                contact_email: e.contact_email,
                landing_headline: e.landing_headline,
                landing_subheadline: e.landing_subheadline,
                mentor_name: e.mentor_name,
                mentor_bio: e.mentor_bio,
                mentor_photo_url: e.mentor_photo_url,
                landing_content: ee(e.landing_content),
                landing_config: C
            },
            plans: [],
            courses: V.data?.courses ?? []
        }), [e, L, C, V.data]),
        U = p({
            mutationFn: async ({
                next: t
            }) => {
                let n = ae(t),
                    r = n.sections.find(e => e.id === `hero`)?.fields,
                    i = {
                        ...ee(e.landing_content),
                        hero_image_url: r?.image ?? ``
                    },
                    {
                        data: o,
                        error: s
                    } = await a.from(`academies`).update({
                        landing_config: n,
                        landing_headline: r?.title || null,
                        landing_subheadline: r?.text || null,
                        landing_content: i
                    }).eq(`id`, e.id).eq(`owner_id`, e.owner_id).select(`id`).single();
                if (s || !o) throw Error(g.s8a5843fc91b8)
            },
            onSuccess: async (e, t) => {
                O(!1), i.success(o(t.quick ? g.sb3cc0e7f8a59 : g.s743a56fc02a1)), await d.invalidateQueries({
                    queryKey: [`academy`]
                }), await r?.()
            },
            onError: e => i.error(o(e.message))
        });
    (0, J.useImperativeHandle)(t, () => ({
        save: () => U.mutateAsync({
            next: C
        })
    }));
    let W = (e, t, n) => {
            O(!0), w(r => ({
                ...r,
                sections: r.sections.map(r => r.id === e ? {
                    ...r,
                    fields: {
                        ...r.fields,
                        [t]: n
                    }
                } : r)
            }))
        },
        Ne = e => {
            D(e);
            let t = k.current?.querySelector(`[data-landing-section="${e}"]`),
                n = k.current;
            t && n && n.scrollTo({
                top: n.scrollTop + t.getBoundingClientRect().top - n.getBoundingClientRect().top,
                behavior: window.matchMedia(`(prefers-reduced-motion: reduce)`).matches ? `instant` : `smooth`
            })
        },
        Pe = async (t = !1) => {
            let n = C.sections.find(e => e.id === `hero`),
                r = t ? C.audience.map(e => oe.find(t => t.id === e)?.label).filter(Boolean).join(`, `) : N.audience,
                a = t ? {
                    academyName: e.name,
                    audience: r,
                    membership: H,
                    tone: `cercano`,
                    description: `Titular: ${n?.fields.title??``}. Frase: ${n?.fields.text??``}. WhatsApp: ${e.contact_whatsapp||g.sc2583d53df50}.`
                } : {
                    ...N,
                    membership: H
                },
                s = ie.safeParse(a);
            if (!s.success) {
                i.error(o(t ? g.sb80286c75005 : g.sb318244dfd9a));
                return
            }
            let c = (j && !t ? [j] : C.sections.filter(e => e.visible || e.id === `hero`).map(e => e.id)).filter(e => e !== `pricing` && (!t || e !== `hero`));
            if (!c.length) {
                i.error(o(g.s36fa09588288));
                return
            }
            De(!0);
            try {
                let n = await h({
                    data: {
                        academyId: e.id,
                        brief: s.data,
                        sections: c
                    }
                });
                if (n.error) {
                    i.error(o(n.error));
                    return
                }
                let r = {};
                !t && !j && x && (await Promise.all([`hero`, `closing`].map(async t => {
                    let n = await v({
                        data: {
                            academyId: e.id,
                            section: t,
                            description: fe[t] ?? g.s30c2360110ac,
                            color: L,
                            count: 1
                        }
                    });
                    n.error && i.error(o(n.error));
                    let a = n.images[0];
                    return a && (r[t] = a), a
                }))).some(e => !e) && i.info(o(g.sffae71425036));
                let a = se(C, n.sections),
                    l, u = !j || t ? {
                        ...a,
                        sections: a.sections.map(e => {
                            if (t && e.id === `hero`) return e;
                            let n = {
                                ...e.fields
                            };
                            for (let t of pe(e.id))
                                if (t.kind === `image`) {
                                    let i = e.id === `hero` || e.id === `closing` ? r[e.id] : void 0,
                                        a = ne(e.id, t.key, l);
                                    l = a.category, n[t.key] = i ?? a.url
                                } return {
                                ...e,
                                fields: n
                            }
                        })
                    } : a;
                w(u), O(!0), t ? await U.mutateAsync({
                    next: u,
                    quick: !0
                }) : i.success(o(j ? g.sefa3ec031280 : g.sb31c4dfa938b)), A(!1)
            } catch {
                i.error(o(g.s236aa6d4c82a))
            } finally {
                De(!1)
            }
        }, Be = C.sections.find(e => e.id === `hero`), K = (e, t) => (0, Y.jsxs)(`div`, {
            className: `space-y-2`,
            children: [(0, Y.jsx)(G, {
                htmlFor: `landing-${e.id}-${t.key}`,
                children: o(t.label)
            }), o(t.kind === g.sfc8656334c97 ? (0, Y.jsx)(Ge, {
                id: `landing-${e.id}-${t.key}`,
                rows: 6,
                className: `min-h-36 resize-y`,
                maxLength: 2e3,
                value: e.fields[t.key] ?? ``,
                disabled: M || U.isPending,
                onChange: n => W(e.id, t.key, n.target.value)
            }) : (0, Y.jsx)(z, {
                id: `landing-${e.id}-${t.key}`,
                maxLength: t.key.endsWith(`button`) ? 60 : 240,
                value: e.fields[t.key] ?? ``,
                disabled: M || U.isPending,
                onChange: n => W(e.id, t.key, n.target.value)
            }))]
        }, t.key);
    return (0, Y.jsxs)(`div`, {
        className: `grid min-w-0 gap-6 xl:grid-cols-[minmax(0,440px)_minmax(0,1fr)]`,
        children: [(0, Y.jsxs)(`div`, {
            className: `min-w-0 space-y-5`,
            children: [(0, Y.jsxs)(`div`, {
                className: `flex flex-wrap items-center justify-between gap-3`,
                children: [(0, Y.jsx)(`h3`, {
                    className: `text-lg font-semibold`,
                    children: o(g.sb722e10cbd2c)
                }), (0, Y.jsx)(`span`, {
                    className: `text-xs text-muted-foreground`,
                    children: o(y === g.s9a5751d5acec ? g.s7d09e4d2b715 : `${C.sections.filter(e=>e.visible).length} / 17 visibles`)
                })]
            }), o(y === g.s9a5751d5acec ? (0, Y.jsxs)(`div`, {
                className: `space-y-5`,
                children: [(0, Y.jsxs)(`div`, {
                    className: `flex items-center justify-between gap-4 rounded-xl border border-border p-3`,
                    children: [(0, Y.jsxs)(`div`, {
                        className: `flex min-w-0 items-center gap-3`,
                        children: [o(e.logo_url ? (0, Y.jsx)(`img`, {
                            src: e.logo_url,
                            alt: o(g.s9c3c1471cb32),
                            className: `h-11 w-11 shrink-0 rounded-lg object-contain`
                        }) : (0, Y.jsx)(`span`, {
                            className: `grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-muted`,
                            children: (0, Y.jsx)(ke, {
                                className: `h-5 w-5 text-primary`
                            })
                        })), (0, Y.jsxs)(`div`, {
                            className: `min-w-0`,
                            children: [(0, Y.jsx)(G, {
                                children: o(g.s3276285e9b99)
                            }), (0, Y.jsxs)(`div`, {
                                className: `mt-1 flex items-center gap-2 text-xs text-muted-foreground`,
                                children: [(0, Y.jsx)(`span`, {
                                    className: `h-4 w-4 rounded-full border border-border`,
                                    style: {
                                        backgroundColor: L
                                    }
                                }), o(L)]
                            })]
                        })]
                    }), (0, Y.jsx)(Ht, {
                        tab: `marca`,
                        children: o(g.sf81b190c6c1b)
                    })]
                }), (0, Y.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, Y.jsx)(G, {
                        htmlFor: `quick-title`,
                        children: o(g.sdfe24ff0d930)
                    }), (0, Y.jsx)(z, {
                        id: `quick-title`,
                        maxLength: 240,
                        value: Be.fields.title ?? ``,
                        disabled: M,
                        onChange: e => W(`hero`, `title`, e.target.value)
                    }), (0, Y.jsx)(`p`, {
                        className: `text-xs text-muted-foreground`,
                        children: o(g.s3f358418a2cf)
                    })]
                }), (0, Y.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, Y.jsx)(G, {
                        htmlFor: `quick-text`,
                        children: o(g.s468de834434d)
                    }), (0, Y.jsx)(Ge, {
                        id: `quick-text`,
                        rows: 2,
                        maxLength: 600,
                        value: Be.fields.text ?? ``,
                        disabled: M,
                        onChange: e => W(`hero`, `text`, e.target.value)
                    })]
                }), (0, Y.jsx)(Lt, {
                    academyId: e.id,
                    section: `hero`,
                    field: `image`,
                    color: L,
                    label: o(g.s4664f2c00e76),
                    value: Be.fields.image ?? ``,
                    onChange: e => W(`hero`, `image`, e)
                }), (0, Y.jsxs)(`div`, {
                    className: `space-y-2`,
                    children: [(0, Y.jsxs)(`div`, {
                        className: `flex items-center justify-between gap-3`,
                        children: [(0, Y.jsx)(G, {
                            children: o(g.sde50ac36adc3)
                        }), (0, Y.jsxs)(`span`, {
                            className: `text-xs text-muted-foreground`,
                            children: [o(C.audience.length), ` / 3`]
                        })]
                    }), (0, Y.jsx)(`div`, {
                        className: `flex flex-wrap gap-2`,
                        children: o(oe.map(e => (0, Y.jsx)(R, {
                            type: `button`,
                            size: `sm`,
                            variant: C.audience.includes(e.id) ? `default` : `outline`,
                            "aria-pressed": C.audience.includes(e.id),
                            disabled: M,
                            onClick: () => {
                                let t = te(C, e.id);
                                if (t === C) {
                                    i.info(o(g.s7bf0fd7b2370));
                                    return
                                }
                                w(t), O(!0)
                            },
                            children: o(e.label)
                        }, e.id)))
                    })]
                }), (0, Y.jsx)(Ut, {}), o(V.isError && (0, Y.jsx)(`p`, {
                    role: `alert`,
                    className: `text-sm text-destructive`,
                    children: o(g.scda2c720b327)
                })), (0, Y.jsxs)(`div`, {
                    className: `flex items-center justify-between gap-4 rounded-xl border border-border p-3`,
                    children: [(0, Y.jsxs)(`div`, {
                        className: `flex min-w-0 items-center gap-2 text-sm`,
                        children: [(0, Y.jsx)(Oe, {
                            className: `h-4 w-4 shrink-0 text-primary`
                        }), (0, Y.jsx)(`span`, {
                            className: `truncate`,
                            children: o(e.contact_whatsapp || g.sa7c6e56f14af)
                        })]
                    }), (0, Y.jsx)(Ht, {
                        tab: `marca`,
                        children: o(g.sf81b190c6c1b)
                    })]
                }), (0, Y.jsxs)(R, {
                    size: `lg`,
                    className: `h-auto min-h-14 w-full whitespace-normal text-base`,
                    disabled: M || U.isPending,
                    onClick: () => {
                        Te(null), Pe(!0)
                    },
                    children: [o(M ? (0, Y.jsx)(F, {
                        className: `animate-spin`
                    }) : (0, Y.jsx)(I, {})), o(M ? g.saef8e359c771 : g.s20a888aafe5b)]
                }), (0, Y.jsx)(`p`, {
                    className: `text-center text-xs text-muted-foreground`,
                    children: o(g.sa6327750388b)
                }), (0, Y.jsx)(R, {
                    variant: `link`,
                    className: `mx-auto flex h-auto p-0 text-xs text-muted-foreground`,
                    onClick: () => b(`advanced`),
                    children: o(g.s5ba450c09e01)
                })]
            }) : (0, Y.jsxs)(`div`, {
                className: `space-y-4`,
                children: [(0, Y.jsxs)(R, {
                    variant: `ghost`,
                    size: `sm`,
                    className: `px-0`,
                    onClick: () => {
                        b(`quick`), D(null)
                    },
                    children: [(0, Y.jsx)(he, {}), o(g.s86b0e4c27065)]
                }), (0, Y.jsxs)(R, {
                    className: `w-full`,
                    variant: `outline`,
                    disabled: M,
                    onClick: () => {
                        Te(null), A(!0)
                    },
                    children: [(0, Y.jsx)(I, {}), o(g.s20a888aafe5b)]
                }), (0, Y.jsxs)(`div`, {
                    className: `flex items-center justify-between gap-4 rounded-lg border border-border p-3`,
                    children: [(0, Y.jsxs)(`div`, {
                        className: `min-w-0`,
                        children: [(0, Y.jsx)(G, {
                            htmlFor: `landing-visitor-count`,
                            children: o(g.s6067a56bda98)
                        }), (0, Y.jsx)(`p`, {
                            className: `mt-1 text-xs text-muted-foreground`,
                            children: o(g.sf0d5993f86ad)
                        })]
                    }), (0, Y.jsx)(B, {
                        id: `landing-visitor-count`,
                        className: `shrink-0`,
                        checked: C.show_visitor_count,
                        disabled: M || U.isPending,
                        onCheckedChange: e => {
                            O(!0), w(t => ({
                                ...t,
                                show_visitor_count: e
                            }))
                        }
                    })]
                }), (0, Y.jsx)(`div`, {
                    className: `space-y-3`,
                    children: o(C.sections.map((t, n) => {
                        let r = ue.find(([e]) => e === t.id)?.[1] ?? t.id,
                            i = pe(t.id),
                            a = i.filter(e => e.kind !== `image` && !e.key.endsWith(`button`)),
                            s = i.filter(e => e.kind === `image`),
                            c = i.filter(e => e.key.endsWith(`button`));
                        return (0, Y.jsxs)(`article`, {
                            className: `min-w-0 rounded-xl border border-border bg-card p-3`,
                            "data-editor-section": t.id,
                            children: [(0, Y.jsxs)(`div`, {
                                className: `grid grid-cols-[minmax(0,1fr)_auto] gap-3`,
                                children: [(0, Y.jsxs)(`div`, {
                                    className: `grid min-w-0 grid-cols-[84px_minmax(0,1fr)] items-center gap-3`,
                                    children: [(0, Y.jsx)(Wt, {
                                        section: t
                                    }), (0, Y.jsxs)(`div`, {
                                        className: `min-w-0`,
                                        children: [(0, Y.jsx)(`p`, {
                                            className: `font-mono text-xs text-primary`,
                                            children: o(String(n + 1).padStart(2, `0`))
                                        }), (0, Y.jsx)(`h4`, {
                                            className: `mt-1 text-base font-semibold leading-tight`,
                                            children: r
                                        })]
                                    })]
                                }), (0, Y.jsx)(B, {
                                    checked: t.visible,
                                    disabled: t.id === `hero` || M || U.isPending,
                                    "aria-label": o(`Mostrar ${r}`),
                                    onCheckedChange: e => {
                                        O(!0), w(n => ({
                                            ...n,
                                            sections: n.sections.map(n => n.id === t.id ? {
                                                ...n,
                                                visible: e
                                            } : n)
                                        }))
                                    }
                                })]
                            }), (0, Y.jsxs)(`div`, {
                                className: `mt-3 flex flex-wrap items-center gap-2`,
                                children: [(0, Y.jsxs)(R, {
                                    size: `sm`,
                                    variant: `outline`,
                                    onClick: () => Ne(t.id),
                                    children: [(0, Y.jsx)(Ae, {}), o(g.s2b5f23437f58)]
                                }), (0, Y.jsxs)(`div`, {
                                    className: `ml-auto flex`,
                                    children: [(0, Y.jsx)(R, {
                                        size: `icon`,
                                        variant: `ghost`,
                                        title: o(g.s4df16d793cef),
                                        "aria-label": o(`Subir ${t.id}`),
                                        disabled: n === 0 || M || U.isPending,
                                        onClick: () => {
                                            O(!0), w(e => T(e, t.id, -1))
                                        },
                                        children: (0, Y.jsx)(_e, {})
                                    }), (0, Y.jsx)(R, {
                                        size: `icon`,
                                        variant: `ghost`,
                                        title: o(g.s3ab964d18c1a),
                                        "aria-label": o(`Bajar ${t.id}`),
                                        disabled: n === C.sections.length - 1 || M || U.isPending,
                                        onClick: () => {
                                            O(!0), w(e => T(e, t.id, 1))
                                        },
                                        children: (0, Y.jsx)(me, {})
                                    })]
                                })]
                            }), o(E === t.id && (0, Y.jsx)(`div`, {
                                className: `mt-4 space-y-5 border-t border-border pt-4`,
                                children: o(t.id === g.s00317b5e8177 ? (0, Y.jsx)(Ut, {}) : (0, Y.jsxs)(Y.Fragment, {
                                    children: [o(!!a.length && (0, Y.jsxs)(`section`, {
                                        className: `space-y-4`,
                                        children: [(0, Y.jsx)(`h5`, {
                                            className: `text-sm font-semibold text-primary`,
                                            children: o(g.s8329c6991e63)
                                        }), o(a.map(e => K(t, e)))]
                                    })), o(!!s.length && (0, Y.jsxs)(`section`, {
                                        className: `space-y-4`,
                                        children: [(0, Y.jsx)(`h5`, {
                                            className: `text-sm font-semibold text-primary`,
                                            children: o(g.s0f5e4f087245)
                                        }), o(s.map(n => (0, Y.jsx)(Lt, {
                                            academyId: e.id,
                                            section: t.id,
                                            field: n.key,
                                            color: L,
                                            label: o(n.label),
                                            value: t.fields[n.key] ?? ``,
                                            onChange: e => W(t.id, n.key, e)
                                        }, `${t.id}-${n.key}`))), o(ce.includes(t.id) && (0, Y.jsxs)(`div`, {
                                            className: `space-y-2`,
                                            children: [(0, Y.jsx)(G, {
                                                htmlFor: `landing-${t.id}-layout`,
                                                children: o(g.sb4f521b675d2)
                                            }), (0, Y.jsx)(`select`, {
                                                id: `landing-${t.id}-layout`,
                                                className: `h-10 w-full rounded-md border border-input bg-background px-3 text-sm`,
                                                value: de(t.fields.image_layout),
                                                disabled: M || U.isPending,
                                                onChange: e => W(t.id, `image_layout`, e.target.value),
                                                children: o(re.map(([e, t]) => (0, Y.jsx)(`option`, {
                                                    value: e,
                                                    children: o(t)
                                                }, e)))
                                            })]
                                        }))]
                                    })), o(!!c.length && (0, Y.jsxs)(`section`, {
                                        className: `space-y-4`,
                                        children: [(0, Y.jsx)(`h5`, {
                                            className: `text-sm font-semibold text-primary`,
                                            children: o(g.s1b274d40dc83)
                                        }), o(c.map(e => K(t, e)))]
                                    })), (0, Y.jsxs)(R, {
                                        variant: `outline`,
                                        size: `sm`,
                                        disabled: M || U.isPending,
                                        onClick: () => {
                                            Te(t.id), A(!0)
                                        },
                                        children: [(0, Y.jsx)(I, {}), o(g.s9c02a6090a4a)]
                                    })]
                                }))
                            }))]
                        }, t.id)
                    }))
                }), (0, Y.jsxs)(`div`, {
                    className: `sticky bottom-24 z-10 space-y-2 border-t border-border bg-background py-3 sm:bottom-0`,
                    children: [(0, Y.jsxs)(R, {
                        className: `w-full`,
                        disabled: U.isPending || M,
                        onClick: () => U.mutate({
                            next: C
                        }),
                        children: [o(U.isPending ? (0, Y.jsx)(F, {
                            className: `animate-spin`
                        }) : (0, Y.jsx)(je, {})), o(U.isPending ? g.sd61b048b3109 : g.s9dabcdd32020)]
                    }), (0, Y.jsx)(`p`, {
                        className: `text-center text-xs text-muted-foreground`,
                        children: o(le ? g.sebc06692e03e : g.s8ae5b11cd49a)
                    })]
                })]
            })), o(n && (0, Y.jsx)(Rt, {
                academy: e
            }))]
        }), (0, Y.jsxs)(`div`, {
            className: `min-w-0 self-start xl:sticky xl:top-20`,
            children: [(0, Y.jsxs)(`p`, {
                className: `mb-3 flex items-center gap-2 text-sm font-semibold`,
                children: [(0, Y.jsx)(Ee, {
                    className: `h-4 w-4 text-primary`
                }), o(g.s4329325ffc83)]
            }), (0, Y.jsx)(`div`, {
                ref: k,
                className: `h-[75vh] overflow-x-hidden overflow-y-auto rounded-lg border border-border shadow-card`,
                "aria-label": o(g.sf39fdbd25d06),
                children: (0, Y.jsx)(`div`, {
                    style: {
                        zoom: .55
                    },
                    children: (0, Y.jsx)(ve, {
                        data: Me,
                        preview: !0
                    })
                })
            })]
        }), (0, Y.jsx)(ze, {
            open: ye,
            onOpenChange: e => {
                M || A(e)
            },
            children: (0, Y.jsxs)(Ie, {
                className: `max-h-[90svh] max-w-xl overflow-y-auto`,
                children: [(0, Y.jsxs)(Fe, {
                    children: [(0, Y.jsx)(Le, {
                        children: o(j ? `Regenerar: ${ue.find(([e])=>e===j)?.[1]}` : g.s20a888aafe5b)
                    }), (0, Y.jsx)(Re, {
                        children: o(g.s764c69c758d3)
                    })]
                }), (0, Y.jsxs)(`form`, {
                    className: `space-y-4`,
                    onSubmit: e => {
                        e.preventDefault(), Pe(!1)
                    },
                    children: [o([
                        [g.sbdfac2187f0c, g.s127693f59c48],
                        [g.sa4930bb87622, g.s8ddc0bf3588e],
                        [g.scb329146a0dd, g.s211e7665b852]
                    ].map(([e, t]) => (0, Y.jsxs)(`div`, {
                        className: `space-y-2`,
                        children: [(0, Y.jsx)(G, {
                            htmlFor: `brief-${e}`,
                            children: o(t)
                        }), o(e === g.scb329146a0dd ? (0, Y.jsx)(Ge, {
                            id: `brief-${e}`,
                            rows: 6,
                            required: !0,
                            maxLength: 1500,
                            value: N[e],
                            disabled: M,
                            onChange: t => P(n => ({
                                ...n,
                                [e]: t.target.value
                            }))
                        }) : (0, Y.jsx)(z, {
                            id: `brief-${e}`,
                            required: !0,
                            maxLength: e === `academyName` ? 100 : 500,
                            placeholder: o(e === g.sa4930bb87622 ? g.seaa59ebe3cf7 : void 0),
                            value: N[e],
                            disabled: M,
                            onChange: t => P(n => ({
                                ...n,
                                [e]: t.target.value
                            }))
                        }))]
                    }, e))), (0, Y.jsxs)(`div`, {
                        className: `space-y-2`,
                        children: [(0, Y.jsx)(G, {
                            htmlFor: `brief-tone`,
                            children: o(g.s8ac662256d5b)
                        }), (0, Y.jsxs)(we, {
                            value: N.tone,
                            disabled: M,
                            onValueChange: e => {
                                (e === `cercano` || e === `profesional` || e === `directo`) && P(t => ({
                                    ...t,
                                    tone: e
                                }))
                            },
                            children: [(0, Y.jsx)(Se, {
                                id: `brief-tone`,
                                children: (0, Y.jsx)(Ce, {})
                            }), (0, Y.jsxs)(xe, {
                                children: [(0, Y.jsx)(be, {
                                    value: `cercano`,
                                    children: o(g.s5d10b000f2e7)
                                }), (0, Y.jsx)(be, {
                                    value: `profesional`,
                                    children: o(g.sf3919e4d1d58)
                                }), (0, Y.jsx)(be, {
                                    value: `directo`,
                                    children: o(g.s5ad3795747d3)
                                })]
                            })]
                        })]
                    }), o(!j && (0, Y.jsxs)(`label`, {
                        className: `flex items-center gap-3 text-sm`,
                        children: [(0, Y.jsx)(Ue, {
                            checked: x,
                            disabled: M,
                            onCheckedChange: e => S(e === !0)
                        }), o(g.s5851e858d673)]
                    })), (0, Y.jsxs)(R, {
                        type: `submit`,
                        className: `w-full`,
                        disabled: M,
                        children: [o(M ? (0, Y.jsx)(F, {
                            className: `animate-spin`
                        }) : (0, Y.jsx)(I, {})), o(M ? x && !j ? g.sb41f380ec9b5 : g.seacb80e48dd7 : j ? g.sdf6d39501d81 : g.s9c306d41749c)]
                    })]
                })]
            })
        })]
    })
}
var Kt = [`deriv`, `weltrade`, `vantage`];
y(`status`, [C({
    broker: b(Kt),
    status: S(`vinculado`),
    partnerId: x().trim().min(2, g.s07e51a7c6492).max(60)
}), C({
    broker: b(Kt),
    status: S(`pendiente_vinculacion`),
    partnerId: x().trim().max(60).optional()
}), C({
    status: S(`plan_pago`)
}).strict()]);

function qt() {
    return {
        percent: V(100),
        minimum: V(0)
    }
}

function Jt() {
    let {
        _tx: e,
        _intl: t,
        number: n,
        locale: r
    } = _(), i = ye(), {
        seccion: a
    } = Pe.useSearch(), o = a === `planes` ? `landing` : a, [s, c] = (0, J.useState)(o ?? `marca`), l = nt(i);
    return qt(), (0, J.useEffect)(() => {
        o && c(o)
    }, [o]), (0, Y.jsxs)(Y.Fragment, {
        children: [(0, Y.jsx)(tt, {
            academy: i
        }), (0, Y.jsx)(Be, {
            title: e(g.se74000e6faab),
            subtitle: e(g.s678b3a5bbfe2)
        }), (0, Y.jsx)(`div`, {
            className: `mb-6 rounded-2xl border bg-card p-4 shadow-card sm:p-5`,
            children: (0, Y.jsx)(Rt, {
                academy: i
            })
        }), (0, Y.jsxs)(He, {
            value: s,
            onValueChange: c,
            children: [(0, Y.jsxs)(Ve, {
                children: [(0, Y.jsx)(K, {
                    value: `marca`,
                    children: e(g.s673c4285a2a7)
                }), (0, Y.jsx)(K, {
                    value: `landing`,
                    children: e(g.sb722e10cbd2c)
                })]
            }), (0, Y.jsx)(q, {
                value: `marca`,
                className: `mt-5`,
                children: (0, Y.jsx)(Qe, {
                    academy: i
                })
            }), (0, Y.jsx)(q, {
                value: `landing`,
                className: `mt-5`,
                children: (0, Y.jsx)(Gt, {
                    academy: i,
                    showPublication: !1,
                    onSaved: () => l(4)
                })
            })]
        })]
    })
}
export {
    Jt as component
};