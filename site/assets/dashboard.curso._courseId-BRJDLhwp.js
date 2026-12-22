import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-BpzPEenQ.js";
import {
    n as r,
    r as i
} from "./dist-u0zabGr-.js";
import {
    t as a
} from "./link-7VJ9-hJf.js";
import {
    t as o
} from "./useMutation-CPeVjqYG.js";
import {
    n as ee
} from "./QueryClientProvider-CtCuCb3o.js";
import {
    m as s
} from "./locale-C6Q0WA3I.js";
import {
    a as c,
    i as l
} from "./i18n-2qSmU8WZ.js";
import {
    t as u
} from "./createLucideIcon-BIMOWRte.js";
import {
    t as d
} from "./arrow-left-C5iNi338.js";
import {
    t as f
} from "./arrow-right-B_83Z31W.js";
import {
    t as p
} from "./circle-check-IMNTL8B6.js";
import {
    t as m
} from "./circle-play-YPA13Ixv.js";
import {
    t as h
} from "./circle-BuF_g_mK.js";
import {
    t as te
} from "./clock-3-Dwv0pG3H.js";
import {
    t as ne
} from "./download-DxkM6OZh.js";
import {
    t as re
} from "./rotate-ccw-BMQJQ-Cu.js";
import {
    t as ie
} from "./utils-B6KiDbIe.js";
import {
    t as g
} from "./button-D_zBAAAP.js"; /* empty css              */
import {
    t as _
} from "./dashboard.curso._courseId-BGD9gpDr.js";
import {
    n as v,
    r as y,
    t as ae
} from "./use-courses-LiIzI9pB.js";
import {
    a as b,
    c as x,
    i as oe,
    n as se,
    o as ce,
    r as le,
    t as ue,
    u as de
} from "./courses-B2D2dhEz.js";
import {
    t as S
} from "./MembershipCard-Rg9HA03y.js";
import {
    d as C,
    o as w
} from "./class.functions-DlyIpWkN.js";
import {
    n as T,
    t as E
} from "./CoursePractices-D8U3C0HI.js";
import {
    t as D
} from "./content-CnwZfsbg.js";
import {
    t as O
} from "./StudentPreviewBar-DjHko6HW.js";
var k = u(`party-popper`, [
        [`path`, {
            d: `M5.8 11.3 2 22l10.7-3.79`,
            key: `gwxi1d`
        }],
        [`path`, {
            d: `M4 3h.01`,
            key: `1vcuye`
        }],
        [`path`, {
            d: `M22 8h.01`,
            key: `1mrtc2`
        }],
        [`path`, {
            d: `M15 2h.01`,
            key: `1cjtqr`
        }],
        [`path`, {
            d: `M22 20h.01`,
            key: `1mrys2`
        }],
        [`path`, {
            d: `m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10`,
            key: `hbicv8`
        }],
        [`path`, {
            d: `m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17`,
            key: `1i94pl`
        }],
        [`path`, {
            d: `m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7`,
            key: `1cofks`
        }],
        [`path`, {
            d: `M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z`,
            key: `4kbmks`
        }]
    ]),
    A = e(t()),
    j = n();

function M() {
    let {
        _tx: e,
        _intl: t,
        number: n,
        locale: u
    } = c(), {
        courseId: M
    } = _.useParams(), N = ee(), {
        data: P,
        isLoading: F
    } = v(), {
        data: I = []
    } = y(), L = _.useSearch().vista === `estudiante`, {
        locale: R
    } = l(), z = D(R), B = P?.find(e => e.id === M), V = (0, A.useMemo)(() => B && L ? ae(B) : B, [B, L]), H = (0, A.useMemo)(() => V?.modules.flatMap(e => e.lessons) ?? [], [V]), [U, W] = (0, A.useState)(null);
    (0, A.useEffect)(() => {
        !U && V && W(x(V.lessonIds, I))
    }, [V, I, U]);
    let G = o({
        mutationFn: async ({
            lessonId: e,
            complete: t
        }) => {
            let {
                data: n
            } = await i.auth.getUser();
            if (!n.user) throw Error(s.s3225c1af6381);
            let r = n.user.id,
                {
                    error: a
                } = t ? await i.from(`lesson_progress`).upsert({
                    user_id: r,
                    lesson_id: e,
                    course_id: M
                }) : await i.from(`lesson_progress`).delete().eq(`user_id`, r).eq(`lesson_id`, e);
            if (a) throw a
        },
        onSuccess: () => N.invalidateQueries({
            queryKey: [`lesson-progress`]
        }),
        onError: t => r.error(e(t.message))
    });
    if (F) return null;
    if (!V) return (0, j.jsxs)(`div`, {
        className: `rounded-2xl border border-dashed p-8 text-center`,
        children: [(0, j.jsx)(`p`, {
            className: `text-muted-foreground`,
            children: e(s.seba0aaccfff3)
        }), (0, j.jsx)(g, {
            asChild: !0,
            className: `mt-4`,
            children: (0, j.jsx)(a, {
                to: `/dashboard/academia`,
                children: e(s.s0737074891e4)
            })
        })]
    });
    let K = le(V.lessonIds, I),
        q = Math.max(0, H.findIndex(e => e.id === U)),
        J = H[q],
        Y = de(J?.video_url),
        X = C.safeParse(J?.board_data),
        Z = !!J && I.includes(J.id),
        Q = e => {
            let t = H[e];
            t && (W(t.id), window.scrollTo({
                top: 0,
                behavior: `smooth`
            }))
        };
    async function $() {
        J && (Z || await G.mutateAsync({
            lessonId: J.id,
            complete: !0
        }), q < H.length - 1 ? Q(q + 1) : r.success(e(s.s3f4961c202e3)))
    }
    return (0, j.jsxs)(j.Fragment, {
        children: [L && (0, j.jsx)(O, {
            courseId: V.id,
            ...V.published ? {} : {
                note: z.preview.draft
            }
        }), L ? (0, j.jsxs)(a, {
            to: `/dashboard/mi-academia/vista-estudiante`,
            className: `mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground`,
            children: [(0, j.jsx)(d, {
                className: `h-4 w-4`
            }), e(s.sde82c15724ce)]
        }) : (0, j.jsxs)(a, {
            to: `/dashboard/academia`,
            className: `mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground`,
            children: [(0, j.jsx)(d, {
                className: `h-4 w-4`
            }), e(s.sde82c15724ce)]
        }), (0, j.jsxs)(`div`, {
            className: `mb-6`,
            children: [(0, j.jsxs)(`p`, {
                className: `text-xs font-semibold uppercase tracking-widest text-primary`,
                children: [e(b(ue, V.category)), ` · `, e(b(se, V.level))]
            }), (0, j.jsx)(`h1`, {
                className: `mt-1 text-2xl font-semibold sm:text-3xl`,
                children: V.title
            }), (0, j.jsxs)(`div`, {
                className: `mt-3 flex max-w-md items-center gap-3`,
                children: [(0, j.jsx)(`div`, {
                    className: `h-2 flex-1 rounded-full bg-muted`,
                    children: (0, j.jsx)(`div`, {
                        className: `h-full rounded-full bg-primary transition-all`,
                        style: {
                            width: `${K.pct}%`
                        }
                    })
                }), (0, j.jsxs)(`span`, {
                    className: `font-mono text-sm text-primary`,
                    children: [e(K.pct), `%`]
                })]
            })]
        }), (0, j.jsxs)(`div`, {
            className: `grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_340px]`,
            children: [(0, j.jsxs)(`div`, {
                className: `min-w-0 space-y-4`,
                children: [e(K.finished && (0, j.jsxs)(`div`, {
                    className: `flex items-center gap-3 rounded-2xl border border-profit/40 bg-profit/10 p-4`,
                    children: [(0, j.jsx)(k, {
                        className: `h-6 w-6 shrink-0 text-profit`
                    }), (0, j.jsxs)(`p`, {
                        className: `text-sm`,
                        children: [(0, j.jsx)(`b`, {
                            children: e(s.s137f4411fe3c)
                        }), ` `, ` `, e(s.saec0a96de0d2)]
                    })]
                })), (0, j.jsx)(`div`, {
                    className: `overflow-hidden rounded-2xl border bg-card shadow-card`,
                    children: e(J?.locked ? (0, j.jsxs)(`div`, {
                        className: `p-5`,
                        children: [(0, j.jsxs)(`p`, {
                            className: `mb-3 font-semibold`,
                            children: [J.title, ` · `, J.intensive ? `Intensivo` : `Premium`]
                        }), (0, j.jsx)(S, {
                            compact: !0
                        })]
                    }) : J?.recording_path ? (0, j.jsx)(T, {
                        lessonId: J.id,
                        title: J.title
                    }) : X.success ? (0, j.jsx)(`div`, {
                        className: `class-board-frame`,
                        children: (0, j.jsx)(w, {
                            data: X.data
                        })
                    }) : Y ? Y.kind === s.s971c419dd609 ? (0, j.jsx)(`video`, {
                        src: Y.src,
                        controls: !0,
                        className: `aspect-video w-full bg-foreground`,
                        onEnded: $
                    }, Y.src) : (0, j.jsx)(`iframe`, {
                        src: Y.src,
                        title: J?.title ?? e(s.s6844cc3c52b6),
                        className: `aspect-video w-full`,
                        allow: `autoplay; fullscreen; picture-in-picture`,
                        allowFullScreen: !0
                    }, Y.src) : (0, j.jsx)(`div`, {
                        className: `grid aspect-video place-items-center bg-hero p-6 text-center`,
                        children: (0, j.jsxs)(`div`, {
                            children: [(0, j.jsx)(te, {
                                className: `mx-auto h-9 w-9 text-primary`,
                                "aria-hidden": `true`
                            }), (0, j.jsx)(`p`, {
                                className: `mt-3 text-xl font-semibold`,
                                children: z.student.soon
                            }), (0, j.jsx)(`p`, {
                                className: `mt-1 text-sm text-muted-foreground`,
                                children: z.student.soonText
                            })]
                        })
                    }))
                }), e(J && (0, j.jsxs)(`div`, {
                    className: `rounded-2xl border bg-card p-5 shadow-card`,
                    children: [(0, j.jsxs)(`p`, {
                        className: `font-mono text-xs text-muted-foreground`,
                        children: [e(s.s6844cc3c52b6), ` `, e(q + 1), ` `, ` `, e(s.s600ccd1b7156), ` `, e(H.length), e(J.duration_minutes ? ` · ${J.duration_minutes} min` : ``)]
                    }), (0, j.jsx)(`h2`, {
                        className: `mt-1 text-xl font-semibold`,
                        children: J.title
                    }), e(J.description && (0, j.jsx)(`p`, {
                        className: `mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground`,
                        children: J.description
                    })), e(J.resource_url && (0, j.jsx)(g, {
                        asChild: !0,
                        variant: `outline`,
                        size: `sm`,
                        className: `mt-4`,
                        children: (0, j.jsxs)(`a`, {
                            href: J.resource_url,
                            target: `_blank`,
                            rel: `noreferrer`,
                            children: [(0, j.jsx)(ne, {}), e(s.sa232fb1dfff7)]
                        })
                    })), (0, j.jsxs)(`div`, {
                        className: `mt-5 flex flex-wrap gap-2 border-t pt-4`,
                        children: [(0, j.jsxs)(g, {
                            variant: `ghost`,
                            disabled: q === 0,
                            onClick: () => Q(q - 1),
                            children: [(0, j.jsx)(d, {}), e(s.sd97f1097b8f3)]
                        }), e(Z ? (0, j.jsxs)(g, {
                            variant: `outline`,
                            disabled: G.isPending,
                            onClick: () => G.mutate({
                                lessonId: J.id,
                                complete: !1
                            }),
                            children: [(0, j.jsx)(re, {}), e(s.se6bd229d2ad6)]
                        }) : null), (0, j.jsx)(g, {
                            className: `ml-auto bg-brand`,
                            disabled: G.isPending || !!J.locked,
                            onClick: $,
                            children: e(q < H.length - 1 ? (0, j.jsxs)(j.Fragment, {
                                children: [e(Z ? s.sc4d83a3b6d12 : s.s1f735f5a9a45), (0, j.jsx)(f, {})]
                            }) : (0, j.jsxs)(j.Fragment, {
                                children: [(0, j.jsx)(p, {}), e(Z ? s.s47b633327fe8 : s.sfa1e10eca81a)]
                            }))
                        })]
                    })]
                }))]
            }), (0, j.jsxs)(`aside`, {
                className: `min-w-0 space-y-4`,
                children: [(0, j.jsx)(E, {
                    courseId: M
                }), (0, j.jsxs)(`div`, {
                    className: `rounded-2xl border bg-card p-4 shadow-card`,
                    children: [(0, j.jsx)(`p`, {
                        className: `text-sm font-semibold`,
                        children: e(s.s8d7e29f290b5)
                    }), (0, j.jsxs)(`p`, {
                        className: `text-xs text-muted-foreground`,
                        children: [e(K.completed), ` `, ` `, e(s.s600ccd1b7156), ` `, e(K.total), ` `, ` `, e(s.s58d95412f574), ` `, e(oe(V.minutes))]
                    }), (0, j.jsx)(`div`, {
                        className: `mt-3 space-y-4`,
                        children: e(V.modules.filter(e => e.lessons.length).map((t, n) => (0, j.jsxs)(`div`, {
                            children: [(0, j.jsxs)(`p`, {
                                className: `mb-1 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground`,
                                children: [e(s.s49dbba48e4c3), ` `, e(n + 1), ` · `, t.title]
                            }), (0, j.jsx)(`ul`, {
                                className: `space-y-1`,
                                children: e(t.lessons.map(t => {
                                    let n = I.includes(t.id),
                                        r = t.id === J?.id;
                                    return (0, j.jsx)(`li`, {
                                        children: (0, j.jsxs)(`button`, {
                                            type: `button`,
                                            onClick: () => Q(H.findIndex(e => e.id === t.id)),
                                            className: ie(`flex min-h-11 w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm transition hover:bg-accent`, r && `bg-primary/10 font-semibold text-primary`),
                                            children: [e(n ? (0, j.jsx)(p, {
                                                className: `h-4 w-4 shrink-0 text-profit`
                                            }) : r ? (0, j.jsx)(m, {
                                                className: `h-4 w-4 shrink-0`
                                            }) : (0, j.jsx)(h, {
                                                className: `h-4 w-4 shrink-0 text-muted-foreground`
                                            })), (0, j.jsx)(`span`, {
                                                className: `min-w-0 flex-1 truncate`,
                                                children: t.title
                                            }), ce(t) ? null : (0, j.jsx)(`span`, {
                                                className: `shrink-0 rounded-full bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground`,
                                                children: z.student.soon
                                            }), e(t.duration_minutes ? (0, j.jsxs)(`span`, {
                                                className: `font-mono text-[10px] text-muted-foreground`,
                                                children: [e(t.duration_minutes), e(s.s6b0d31c0d563)]
                                            }) : null)]
                                        })
                                    }, t.id)
                                }))
                            })]
                        }, t.id)))
                    })]
                }), e(V.description && (0, j.jsxs)(`div`, {
                    className: `rounded-2xl border bg-card p-4 text-sm text-muted-foreground shadow-card`,
                    children: [(0, j.jsx)(`p`, {
                        className: `mb-1 font-semibold text-foreground`,
                        children: e(s.s166c2e004168)
                    }), V.description]
                }))]
            })]
        })]
    })
}
export {
    M as component
};