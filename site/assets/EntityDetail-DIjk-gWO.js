import {
    t as e
} from "./jsx-runtime-BpzPEenQ.js";
import {
    t
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as n
} from "./arrow-up-right-Cew82Fai.js";
import {
    t as r
} from "./chevron-down-B_KkDbyl.js";
import {
    a as i,
    c as a,
    n as o,
    o as s,
    t as c
} from "./VerificationForms-BL_drK9Z.js";
import {
    t as l
} from "./shield-alert-DV3FW_he.js";
import {
    t as u
} from "./utils-B6KiDbIe.js";
var d = t(`landmark`, [
        [`path`, {
            d: `M10 18v-7`,
            key: `wt116b`
        }],
        [`path`, {
            d: `M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z`,
            key: `1m329m`
        }],
        [`path`, {
            d: `M14 18v-7`,
            key: `vav6t3`
        }],
        [`path`, {
            d: `M18 18v-7`,
            key: `aexdmj`
        }],
        [`path`, {
            d: `M3 22h18`,
            key: `8prr45`
        }],
        [`path`, {
            d: `M6 18v-7`,
            key: `1ivflk`
        }]
    ]),
    f = e();

function p({
    title: e,
    children: t
}) {
    return (0, f.jsxs)(`details`, {
        className: `group dash-card p-0`,
        children: [(0, f.jsxs)(`summary`, {
            className: `flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-medium`,
            children: [e, (0, f.jsx)(r, {
                className: `h-5 w-5 shrink-0 text-primary transition group-open:rotate-180`
            })]
        }), (0, f.jsx)(`div`, {
            className: `border-t border-border p-5`,
            children: t
        })]
    })
}
var m = ({
    href: e,
    label: t
}) => e ? (0, f.jsxs)(`a`, {
    href: e,
    className: `inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline`,
    children: [t, (0, f.jsx)(n, {
        className: `h-3.5 w-3.5`
    })]
}) : null;

function h({
    entity: e,
    actions: t = !0
}) {
    let {
        t: n,
        date: r
    } = a(), h = e.claims.filter(e => e.resultado !== `sin_datos`), g = e.notes.filter(e => e.tipo === `advertencia`);
    return (0, f.jsxs)(`div`, {
        className: `grid gap-5`,
        children: [e.descripcion && (0, f.jsx)(`p`, {
            className: `max-w-3xl text-muted-foreground`,
            children: e.descripcion
        }), e.tipo === `broker` && (0, f.jsxs)(`section`, {
            className: `dash-card grid gap-5 p-6 md:grid-cols-2`,
            children: [(0, f.jsxs)(`div`, {
                className: `min-w-0`,
                children: [(0, f.jsxs)(`h2`, {
                    className: `flex items-center gap-2 font-semibold`,
                    children: [(0, f.jsx)(d, {
                        className: `h-5 w-5 text-primary`
                    }), n.regulation]
                }), e.regulador ? (0, f.jsxs)(`dl`, {
                    className: `mt-3 grid gap-2 text-sm`,
                    children: [(0, f.jsxs)(`div`, {
                        children: [(0, f.jsx)(`dt`, {
                            className: `dash-label`,
                            children: n.regulator
                        }), (0, f.jsx)(`dd`, {
                            children: e.regulador
                        })]
                    }), e.licencia && (0, f.jsxs)(`div`, {
                        children: [(0, f.jsx)(`dt`, {
                            className: `dash-label`,
                            children: n.license
                        }), (0, f.jsx)(`dd`, {
                            className: `font-mono`,
                            children: e.licencia
                        })]
                    }), (0, f.jsx)(m, {
                        href: e.regulacion_url,
                        label: n.verifyLicense
                    })]
                }) : (0, f.jsx)(`p`, {
                    className: `mt-3 text-sm text-muted-foreground`,
                    children: n.noRegulation
                })]
            }), (0, f.jsxs)(`div`, {
                className: `min-w-0`,
                children: [(0, f.jsxs)(`h2`, {
                    className: `flex items-center gap-2 font-semibold`,
                    children: [(0, f.jsx)(l, {
                        className: `h-5 w-5 text-[color:var(--c-amber,#f59e0b)]`
                    }), n.warnings]
                }), g.length ? (0, f.jsx)(`ul`, {
                    className: `mt-3 grid gap-3 text-sm`,
                    children: g.map(e => (0, f.jsxs)(`li`, {
                        children: [(0, f.jsx)(`p`, {
                            className: `font-mono text-xs text-muted-foreground`,
                            children: r(e.fecha)
                        }), (0, f.jsx)(`p`, {
                            className: `mt-1`,
                            children: e.texto
                        }), (0, f.jsx)(m, {
                            href: e.fuente_url,
                            label: n.source
                        })]
                    }, e.id))
                }) : (0, f.jsx)(`p`, {
                    className: `mt-3 text-sm text-muted-foreground`,
                    children: n.noWarnings
                })]
            })]
        }), (0, f.jsx)(i, {
            entity: e,
            link: !1,
            heading: `h1`
        }), e.enlace && (0, f.jsx)(`p`, {
            children: (0, f.jsx)(m, {
                href: e.enlace,
                label: `${n.visit}${e.handle?` · ${e.handle}`:``}`
            })
        }), (0, f.jsx)(p, {
            title: `${n.allClaims} (${h.length})`,
            children: h.length ? (0, f.jsx)(`div`, {
                className: `overflow-x-auto`,
                children: (0, f.jsxs)(`table`, {
                    className: `w-full min-w-[640px] text-left text-sm`,
                    children: [(0, f.jsx)(`thead`, {
                        children: (0, f.jsxs)(`tr`, {
                            className: `dash-label`,
                            children: [(0, f.jsx)(`th`, {
                                className: `pb-3 pr-4`,
                                children: n.date
                            }), (0, f.jsx)(`th`, {
                                className: `pb-3 pr-4`,
                                children: n.claimed
                            }), (0, f.jsx)(`th`, {
                                className: `pb-3 pr-4`,
                                children: n.outcome
                            }), (0, f.jsx)(`th`, {
                                className: `pb-3`,
                                children: n.state
                            })]
                        })
                    }), (0, f.jsx)(`tbody`, {
                        children: h.map(e => (0, f.jsxs)(`tr`, {
                            className: `border-t border-border align-top`,
                            children: [(0, f.jsx)(`td`, {
                                className: `whitespace-nowrap py-3 pr-4 font-mono text-xs text-muted-foreground`,
                                children: r(e.fecha_publicacion)
                            }), (0, f.jsxs)(`td`, {
                                className: `py-3 pr-4`,
                                children: [e.texto_resumido, ` `, (0, f.jsx)(m, {
                                    href: e.fuente_url,
                                    label: n.source
                                })]
                            }), (0, f.jsxs)(`td`, {
                                className: `py-3 pr-4`,
                                children: [e.evidencia_resumida, ` `, (0, f.jsx)(m, {
                                    href: e.evidencia_url,
                                    label: n.evidence
                                })]
                            }), (0, f.jsx)(`td`, {
                                className: u(`whitespace-nowrap py-3`, s[e.resultado]),
                                children: (0, f.jsxs)(`span`, {
                                    className: `inline-flex items-center gap-2`,
                                    children: [(0, f.jsx)(`span`, {
                                        className: `h-2 w-2 rounded-full bg-current`
                                    }), (0, f.jsx)(`span`, {
                                        className: `text-foreground`,
                                        children: n.results[e.resultado]
                                    })]
                                })
                            })]
                        }, e.id))
                    })]
                })
            }) : (0, f.jsx)(`p`, {
                className: `text-sm text-muted-foreground`,
                children: n.noClaims
            })
        }), (0, f.jsx)(p, {
            title: n.notes,
            children: e.notes.length ? (0, f.jsx)(`ul`, {
                className: `grid gap-4 text-sm`,
                children: e.notes.map(e => (0, f.jsxs)(`li`, {
                    children: [(0, f.jsxs)(`p`, {
                        className: `font-mono text-xs text-muted-foreground`,
                        children: [r(e.fecha), ` · `, n.noteKinds[e.tipo] ?? e.tipo]
                    }), (0, f.jsx)(`p`, {
                        className: `mt-1`,
                        children: e.texto
                    }), (0, f.jsx)(m, {
                        href: e.fuente_url,
                        label: n.source
                    })]
                }, e.id))
            }) : (0, f.jsx)(`p`, {
                className: `text-sm text-muted-foreground`,
                children: n.noNotes
            })
        }), (0, f.jsx)(p, {
            title: n.methodology,
            children: (0, f.jsx)(`ul`, {
                className: `grid list-disc gap-2 pl-5 text-sm text-muted-foreground`,
                children: n.methodologyText.map(e => (0, f.jsx)(`li`, {
                    children: e
                }, e))
            })
        }), (0, f.jsxs)(`footer`, {
            className: `grid gap-4 border-t border-border pt-5`,
            children: [(0, f.jsx)(`p`, {
                className: `text-sm text-muted-foreground`,
                children: n.disclaimer
            }), t && (0, f.jsxs)(`div`, {
                className: `flex flex-wrap gap-3`,
                children: [(0, f.jsx)(c, {
                    entityId: e.id
                }), (0, f.jsx)(o, {
                    variant: `outline`
                })]
            })]
        })]
    })
}
export {
    h as t
};