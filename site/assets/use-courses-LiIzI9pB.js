import {
    r as e
} from "./dist-u0zabGr-.js";
import {
    t
} from "./useQuery-DZX1ORc6.js";
import {
    t as n
} from "./session-user-DFndHF35.js";

function r(n) {
    return t({
        queryKey: [`courses`, n ?? `mine`],
        queryFn: async () => {
            let t = e.from(`courses`).select(`*`).eq(`is_library`, !1).order(`position`).order(`created_at`);
            n && (t = t.eq(`academy_id`, n));
            let {
                data: r,
                error: i
            } = await t;
            if (i) throw i;
            let a = (r ?? []).map(e => e.id);
            if (!a.length) return [];
            let [o, s] = await Promise.all([e.from(`course_modules`).select(`*`).in(`course_id`, a).order(`position`).order(`created_at`), e.from(`lessons`).select(`*`).in(`course_id`, a).order(`position`).order(`created_at`)]), c = await e.rpc(`plan_lesson_titles`, {
                _courses: a
            });
            if (c.error || o.error || s.error) throw c.error ?? o.error ?? s.error;
            let l = Array.isArray(c.data) ? c.data : [],
                u = [...s.data ?? [], ...l.filter(e => !(s.data ?? []).some(t => t.id === e.id)).map(e => ({
                    ...e,
                    locked: !0,
                    description: null,
                    video_url: null,
                    resource_url: null,
                    duration_minutes: null,
                    board_data: null,
                    recording_path: null,
                    thumbnail_path: null,
                    recording_seconds: null,
                    recording_bytes: null,
                    hidden: !1
                }))];
            return (r ?? []).map(e => {
                let t = (o.data ?? []).filter(t => t.course_id === e.id).map(e => ({
                        ...e,
                        lessons: u.filter(t => t.module_id === e.id)
                    })),
                    n = t.flatMap(e => e.lessons);
                return {
                    ...e,
                    modules: t,
                    lessonIds: n.map(e => e.id),
                    minutes: n.reduce((e, t) => e + (t.duration_minutes ?? 0), 0)
                }
            })
        }
    })
}

function i(e) {
    let t = e.modules.map(e => ({
            ...e,
            lessons: e.lessons.filter(e => !e.hidden)
        })),
        n = t.flatMap(e => e.lessons);
    return {
        ...e,
        modules: t,
        lessonIds: n.map(e => e.id),
        minutes: n.reduce((e, t) => e + (t.duration_minutes ?? 0), 0)
    }
}

function a() {
    return t({
        queryKey: [`lesson-progress`],
        queryFn: async () => {
            let t = {
                user: await n()
            };
            if (!t.user) return [];
            let {
                data: r
            } = await e.from(`lesson_progress`).select(`lesson_id`).eq(`user_id`, t.user.id);
            return (r ?? []).map(e => e.lesson_id)
        }
    })
}
export {
    r as n, a as r, i as t
};