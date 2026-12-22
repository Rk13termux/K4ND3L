import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t as r
} from "./link-7VJ9-hJf.js";
import {
    t as i
} from "./locale-C6Q0WA3I.js";
import {
    i as a
} from "./i18n-2qSmU8WZ.js";
import {
    t as o
} from "./home-rTdoeJtd.js";
import {
    t as s
} from "./assist-FHrYZTfF.js";
import {
    t as c
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as l
} from "./arrow-left-C5iNi338.js";
import {
    t as u
} from "./arrow-right-B_83Z31W.js";
import {
    t as d
} from "./AssistanceBooking-bS0N4A-t.js";
import {
    t as f
} from "./LanguageSwitcher-1muvww4T.js";
import {
    a as p,
    i as m,
    o as h,
    r as g,
    s as _,
    t as v
} from "./HomeLanding-CWuVGQ6p.js";
import {
    t as y
} from "./play-rWE5ZSzw.js";
import {
    t as b
} from "./shield-check-D4pQgpzf.js";
import {
    t as x
} from "./button-D_zBAAAP.js";
import {
    t as S
} from "./copy-mUiKIENH.js";
import {
    t as C
} from "./Logo-DgDO-61x.js";
import {
    t as w
} from "./michael-escritorio-banner.jpg.asset-Cs5p8rJ-.js";
import {
    t as T
} from "./membership-BUsk65Wy.js";
import {
    n as E
} from "./copy-fee-Du2bSDSO.js";
import {
    t as D
} from "./copy-start-DUBzZVFC.js";
import {
    i as O,
    n as k,
    r as A,
    t as j
} from "./accordion-uV9MYPAz.js";
import {
    t as M
} from "./DerivAccountButton-DfLVxguz.js";
import {
    t as N
} from "./verification-cA9gE2Zd.js";
var P = c(`life-buoy`, [
        [`circle`, {
            cx: `12`,
            cy: `12`,
            r: `10`,
            key: `1mglay`
        }],
        [`path`, {
            d: `m4.93 4.93 4.24 4.24`,
            key: `1ymg45`
        }],
        [`path`, {
            d: `m14.83 9.17 4.24-4.24`,
            key: `1cb5xl`
        }],
        [`path`, {
            d: `m14.83 14.83 4.24 4.24`,
            key: `q42g0n`
        }],
        [`path`, {
            d: `m9.17 14.83-4.24 4.24`,
            key: `bqpfvv`
        }],
        [`circle`, {
            cx: `12`,
            cy: `12`,
            r: `4`,
            key: `4exip2`
        }]
    ]),
    F = e(t(), 1),
    I = n();

function L({
    video: e
}) {
    let {
        locale: t
    } = a(), n = s(t).video, [r, i] = (0, F.useState)(!1);
    return (0, I.jsx)(m, {
        address: `tradecampus.app / copy`,
        halo: `violet`,
        children: (0, I.jsx)(`div`, {
            className: `relative aspect-video w-full bg-black`,
            children: r ? e.kind === `iframe` ? (0, I.jsx)(`iframe`, {
                src: e.src,
                title: n.label,
                allow: `accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen`,
                allowFullScreen: !0,
                className: `absolute inset-0 h-full w-full border-0`
            }) : (0, I.jsx)(`video`, {
                src: e.src,
                controls: !0,
                autoPlay: !0,
                playsInline: !0,
                ...e.poster ? {
                    poster: e.poster
                } : {},
                className: `absolute inset-0 h-full w-full`
            }) : (0, I.jsxs)(`button`, {
                type: `button`,
                onClick: () => i(!0),
                "aria-label": n.play,
                className: `group absolute inset-0 grid h-full w-full place-items-center`,
                children: [e.poster ? (0, I.jsx)(`img`, {
                    src: e.poster,
                    alt: ``,
                    loading: `lazy`,
                    className: `absolute inset-0 h-full w-full object-cover`
                }) : (0, I.jsx)(`span`, {
                    className: `partner-closing-halo absolute inset-0`,
                    "aria-hidden": `true`
                }), (0, I.jsx)(`span`, {
                    className: `absolute inset-0 bg-black/35 transition group-hover:bg-black/20`,
                    "aria-hidden": `true`
                }), (0, I.jsx)(`span`, {
                    className: `home-copy-cta relative grid h-20 w-20 place-items-center rounded-full shadow-card transition group-hover:scale-105 sm:h-24 sm:w-24`,
                    children: (0, I.jsx)(y, {
                        className: `ml-1 h-9 w-9 fill-current`,
                        "aria-hidden": `true`
                    })
                })]
            })
        })
    })
}

function R({
    feePct: e,
    inviteCode: t,
    results: n = [],
    video: c = null,
    assistance: y = !1
}) {
    let {
        locale: F,
        fill: R
    } = a(), z = S(F), B = o(F), V = B.copyPage, H = N(F).landing, U = new Intl.NumberFormat(i[F], {
        maximumFractionDigits: 2
    }), W = {
        pct: U.format(e),
        keep: U.format(E(e))
    }, G = new Intl.DateTimeFormat(i[F], {
        month: `long`,
        year: `numeric`,
        timeZone: `UTC`
    }), K = B.results, q = s(F), J = () => {
        t && localStorage.setItem(T, t), localStorage.setItem(D, `1`)
    }, Y = e => t ? (0, I.jsx)(`div`, {
        className: e,
        children: (0, I.jsxs)(`div`, {
            className: `grid gap-3 sm:flex sm:flex-wrap`,
            children: [(0, I.jsx)(x, {
                asChild: !0,
                size: `lg`,
                className: `home-copy-cta min-h-14 rounded-full px-10 text-base font-semibold`,
                children: (0, I.jsxs)(r, {
                    to: `/auth`,
                    search: {
                        registro: !0
                    },
                    onClick: J,
                    children: [H.startCopy, (0, I.jsx)(u, {})]
                })
            }), (0, I.jsx)(x, {
                asChild: !0,
                size: `lg`,
                variant: `outline`,
                className: `min-h-14 rounded-full bg-transparent px-8`,
                children: (0, I.jsx)(r, {
                    to: `/auth`,
                    search: {
                        registro: !1
                    },
                    onClick: J,
                    children: V.haveAccount
                })
            })]
        })
    }) : (0, I.jsx)(`p`, {
        className: e,
        children: (0, I.jsx)(`span`, {
            className: `home-label`,
            "data-accent": `amber`,
            children: V.closed
        })
    });
    return (0, I.jsxs)(`div`, {
        lang: F,
        className: `partners-landing home-landing min-h-screen text-foreground`,
        children: [(0, I.jsx)(`header`, {
            className: `fixed inset-x-0 top-3 z-50 px-3`,
            children: (0, I.jsxs)(`div`, {
                className: `partner-pill-nav mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full py-2 pl-3 pr-1 text-[oklch(0.97_0_0)] sm:gap-3 sm:pl-5 sm:pr-2`,
                children: [(0, I.jsx)(r, {
                    to: `/`,
                    "aria-label": V.back,
                    className: `min-w-0 shrink-0`,
                    children: (0, I.jsx)(C, {})
                }), (0, I.jsxs)(`div`, {
                    className: `flex shrink-0 items-center gap-1 sm:gap-2`,
                    children: [(0, I.jsx)(f, {
                        compact: !0
                    }), (0, I.jsx)(x, {
                        asChild: !0,
                        variant: `ghost`,
                        className: `rounded-full px-2 hover:bg-white/10 sm:px-4`,
                        children: (0, I.jsx)(r, {
                            to: `/auth`,
                            search: {
                                registro: !1
                            },
                            onClick: J,
                            children: z.enter
                        })
                    })]
                })]
            })
        }), (0, I.jsxs)(`main`, {
            children: [(0, I.jsxs)(`section`, {
                className: `relative isolate overflow-hidden pt-32 sm:pt-40`,
                "aria-labelledby": `copy-hero-title`,
                children: [(0, I.jsx)(`div`, {
                    className: `partner-closing-halo absolute inset-0 -z-10`,
                    "aria-hidden": `true`
                }), (0, I.jsxs)(`div`, {
                    className: `partner-container partner-enter grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]`,
                    children: [(0, I.jsxs)(`div`, {
                        className: `min-w-0`,
                        children: [(0, I.jsxs)(r, {
                            to: `/`,
                            className: `inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground`,
                            children: [(0, I.jsx)(l, {
                                className: `h-4 w-4`
                            }), V.back]
                        }), (0, I.jsx)(`p`, {
                            className: `mt-6`,
                            children: (0, I.jsxs)(`span`, {
                                className: `home-label`,
                                "data-accent": `violet`,
                                children: [(0, I.jsx)(_, {
                                    className: `h-3.5 w-3.5`,
                                    "aria-hidden": `true`
                                }), `TradeCampus / Copy`]
                            })
                        }), (0, I.jsx)(`h1`, {
                            id: `copy-hero-title`,
                            className: `mt-5 text-4xl font-semibold leading-[1.08] sm:text-6xl`,
                            children: z.headline
                        }), (0, I.jsx)(`p`, {
                            className: `mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground`,
                            children: z.sub
                        }), Y(`mt-9`), y && (0, I.jsx)(`p`, {
                            className: `mt-4`,
                            children: (0, I.jsx)(x, {
                                asChild: !0,
                                variant: `ghost`,
                                className: `min-h-12 rounded-full px-5 text-base hover:bg-white/10`,
                                children: (0, I.jsxs)(`a`, {
                                    href: `#asistencia`,
                                    children: [(0, I.jsx)(P, {}), q.book.heroCta]
                                })
                            })
                        })]
                    }), (0, I.jsx)(m, {
                        address: `tradecampus.app / copy`,
                        halo: `violet`,
                        className: `partner-panel-enter`,
                        children: (0, I.jsx)(`img`, {
                            src: w.url,
                            alt: V.alt,
                            fetchPriority: `high`,
                            className: `block aspect-[4/3] w-full object-cover object-top`
                        })
                    })]
                }), c && (0, I.jsx)(`div`, {
                    className: `partner-container mt-14`,
                    children: (0, I.jsxs)(`div`, {
                        className: `mx-auto max-w-4xl`,
                        children: [(0, I.jsx)(`h2`, {
                            className: `mb-5 text-center text-2xl font-semibold sm:text-3xl`,
                            children: q.video.title
                        }), (0, I.jsx)(L, {
                            video: c
                        })]
                    })
                })]
            }), (0, I.jsx)(`section`, {
                className: `partner-section`,
                "aria-labelledby": `copy-steps-title`,
                children: (0, I.jsxs)(`div`, {
                    className: `partner-container`,
                    children: [(0, I.jsx)(p, {
                        children: (0, I.jsx)(g, {
                            id: `copy-steps-title`,
                            title: V.stepsTitle,
                            accent: V.stepsAccent
                        })
                    }), (0, I.jsx)(`ol`, {
                        className: `mt-12 grid gap-5 md:grid-cols-3`,
                        children: H.steps.map((e, t) => (0, I.jsx)(`li`, {
                            className: `min-w-0`,
                            children: (0, I.jsx)(p, {
                                delay: t * 120,
                                className: `h-full`,
                                children: (0, I.jsxs)(`div`, {
                                    className: `home-card h-full`,
                                    "data-accent": [`blue`, `violet`, `cyan`][t] ?? `blue`,
                                    children: [(0, I.jsxs)(`span`, {
                                        className: `home-step-num`,
                                        "aria-hidden": `true`,
                                        children: [`0`, t + 1]
                                    }), (0, I.jsx)(`h3`, {
                                        className: `mt-5 text-xl font-semibold leading-snug`,
                                        children: e
                                    }), t === 0 && (0, I.jsx)(`div`, {
                                        className: `mt-5`,
                                        children: (0, I.jsx)(M, {
                                            variant: `outline`
                                        })
                                    })]
                                })
                            })
                        }, e))
                    }), (0, I.jsxs)(p, {
                        className: `mt-10 flex flex-wrap items-center gap-2 text-sm`,
                        children: [(0, I.jsxs)(`span`, {
                            className: `inline-flex items-center gap-2 font-medium`,
                            children: [(0, I.jsx)(b, {
                                className: `h-5 w-5 text-primary`,
                                "aria-hidden": `true`
                            }), H.capLabel, `:`]
                        }), H.caps.map(e => (0, I.jsx)(`span`, {
                            className: `home-label`,
                            children: e
                        }, e))]
                    })]
                })
            }), y && (0, I.jsx)(`section`, {
                id: `asistencia`,
                className: `partner-section !pt-0 scroll-mt-28`,
                "aria-labelledby": `assist-title`,
                children: (0, I.jsx)(`div`, {
                    className: `partner-container`,
                    children: (0, I.jsx)(p, {
                        children: (0, I.jsxs)(`div`, {
                            className: `home-masters-block grid gap-10 p-6 sm:p-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14`,
                            children: [(0, I.jsxs)(`div`, {
                                className: `min-w-0`,
                                children: [(0, I.jsx)(`p`, {
                                    className: `font-mono text-sm uppercase tracking-widest text-[#5eead4]`,
                                    children: q.book.tag
                                }), (0, I.jsx)(`h2`, {
                                    id: `assist-title`,
                                    className: `mt-3 text-3xl font-semibold leading-tight sm:text-4xl`,
                                    children: q.book.title
                                }), (0, I.jsx)(`p`, {
                                    className: `mt-5 text-lg leading-relaxed text-white/85`,
                                    children: q.book.sub
                                }), (0, I.jsx)(`ul`, {
                                    className: `mt-6 grid gap-3 text-base text-white/90`,
                                    children: q.book.points.map(e => (0, I.jsxs)(`li`, {
                                        className: `flex gap-3`,
                                        children: [(0, I.jsx)(b, {
                                            className: `mt-0.5 h-5 w-5 shrink-0 text-[#5eead4]`,
                                            "aria-hidden": `true`
                                        }), e]
                                    }, e))
                                })]
                            }), (0, I.jsx)(`div`, {
                                className: `min-w-0`,
                                children: (0, I.jsx)(d, {})
                            })]
                        })
                    })
                })
            }), (0, I.jsx)(`section`, {
                className: `partner-section !pt-0`,
                children: (0, I.jsx)(`div`, {
                    className: `partner-container`,
                    children: (0, I.jsx)(p, {
                        children: (0, I.jsxs)(`div`, {
                            className: `home-copy-block p-8 sm:p-14`,
                            children: [(0, I.jsx)(`p`, {
                                className: `max-w-3xl text-3xl font-semibold leading-tight sm:text-5xl`,
                                children: R(z.fee, W)
                            }), (0, I.jsx)(`p`, {
                                className: `mt-5 max-w-3xl text-lg leading-relaxed text-white/90`,
                                children: R(z.feeSupport, W)
                            }), Y(`mt-8`)]
                        })
                    })
                })
            }), n.length > 0 && (0, I.jsx)(`section`, {
                className: `partner-section !pt-0`,
                "aria-labelledby": `copy-results-title`,
                children: (0, I.jsxs)(`div`, {
                    className: `partner-container`,
                    children: [(0, I.jsx)(p, {
                        children: (0, I.jsx)(g, {
                            id: `copy-results-title`,
                            title: K.title,
                            accent: K.accent
                        })
                    }), (0, I.jsxs)(p, {
                        className: `mt-10`,
                        children: [(0, I.jsx)(`div`, {
                            className: `home-card overflow-x-auto !p-0`,
                            "data-accent": `violet`,
                            children: (0, I.jsxs)(`table`, {
                                className: `w-full min-w-[420px] text-left text-base`,
                                children: [(0, I.jsx)(`thead`, {
                                    children: (0, I.jsxs)(`tr`, {
                                        className: `border-b border-border text-sm text-muted-foreground`,
                                        children: [(0, I.jsx)(`th`, {
                                            scope: `col`,
                                            className: `px-6 py-4 font-medium`,
                                            children: K.month
                                        }), (0, I.jsx)(`th`, {
                                            scope: `col`,
                                            className: `px-6 py-4 font-medium`,
                                            children: K.result
                                        }), (0, I.jsx)(`th`, {
                                            scope: `col`,
                                            className: `px-6 py-4 font-medium`,
                                            children: K.note
                                        })]
                                    })
                                }), (0, I.jsx)(`tbody`, {
                                    children: n.map(e => (0, I.jsxs)(`tr`, {
                                        className: `border-b border-border/60 last:border-0`,
                                        children: [(0, I.jsx)(`th`, {
                                            scope: `row`,
                                            className: `px-6 py-4 font-medium capitalize`,
                                            children: G.format(new Date(`${e.month}T00:00:00Z`))
                                        }), (0, I.jsxs)(`td`, {
                                            className: `px-6 py-4 font-mono text-lg ${e.result_pct<0?`text-loss`:`text-profit`}`,
                                            children: [e.result_pct > 0 ? `+` : ``, U.format(e.result_pct), ` %`]
                                        }), (0, I.jsx)(`td`, {
                                            className: `px-6 py-4 text-sm text-muted-foreground`,
                                            children: e.note
                                        })]
                                    }, e.month))
                                })]
                            })
                        }), (0, I.jsx)(`p`, {
                            className: `mt-5 max-w-3xl text-sm leading-relaxed text-muted-foreground`,
                            children: K.risk
                        })]
                    })]
                })
            }), (0, I.jsx)(`section`, {
                className: `partner-section`,
                "aria-labelledby": `copy-faq-title`,
                children: (0, I.jsxs)(`div`, {
                    className: `partner-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`,
                    children: [(0, I.jsxs)(p, {
                        children: [(0, I.jsx)(g, {
                            id: `copy-faq-title`,
                            title: V.faqTitle,
                            accent: V.faqAccent
                        }), (0, I.jsx)(`div`, {
                            className: `mt-8`,
                            children: (0, I.jsx)(M, {})
                        })]
                    }), (0, I.jsx)(j, {
                        type: `single`,
                        collapsible: !0,
                        children: z.questions.map((e, t) => (0, I.jsxs)(A, {
                            value: `copy-faq-${t}`,
                            children: [(0, I.jsx)(O, {
                                className: `py-5 text-left text-base font-semibold hover:no-underline sm:text-lg`,
                                children: e
                            }), (0, I.jsx)(k, {
                                className: `text-base leading-relaxed text-muted-foreground`,
                                children: R(z.answers[t] ?? ``, W)
                            })]
                        }, e))
                    })]
                })
            })]
        }), (0, I.jsx)(v, {
            legal: z.risk
        }), (0, I.jsx)(h, {
            page: `/copy`,
            greet: !0
        })]
    })
}
export {
    R as t
};