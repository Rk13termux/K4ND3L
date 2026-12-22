var e = new Set([`US`, `CA`, `MX`, `BR`, `JP`, `KR`, `TW`, `HK`, `IL`, `PH`, `IN`, `ZA`, `AU`, `TH`, `SA`, `PE`, `CO`]);

function t(t) {
    try {
        let n = new Intl.Locale(t),
            r = n.getWeekInfo?.() ?? n.weekInfo;
        return r ? r.firstDay === 7 ? 0 : 1 : +!e.has(n.maximize().region ?? ``)
    } catch {
        return 1
    }
}

function n(e, t, n) {
    let r = (new Date(Date.UTC(e, t, 1)).getUTCDay() - n + 7) % 7,
        i = [];
    for (let n = 0; n < 42; n++) {
        let a = new Date(Date.UTC(e, t, 1 - r + n));
        i.push({
            year: a.getUTCFullYear(),
            month: a.getUTCMonth(),
            day: a.getUTCDate()
        })
    }
    return i
}
var r = e => String(e).padStart(2, `0`),
    i = e => `${String(e.year).padStart(4,`0`)}-${r(e.month+1)}-${r(e.day)}`;

function a(e) {
    let t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e ?? ``);
    return t ? {
        year: Number(t[1]),
        month: Number(t[2]) - 1,
        day: Number(t[3])
    } : null
}

function o() {
    let e = new Date;
    return {
        year: e.getFullYear(),
        month: e.getMonth(),
        day: e.getDate()
    }
}

function s(e, t) {
    let n = new Date(Date.UTC(e.year, e.month, e.day + t));
    return {
        year: n.getUTCFullYear(),
        month: n.getUTCMonth(),
        day: n.getUTCDate()
    }
}
var c = class {
    element;
    grid;
    titleEl;
    chosen = ``;
    limits = {};
    today = i(o());
    view = {
        year: 0,
        month: 0
    };
    focusDay = o();
    constructor(e, n, r) {
        this.locale = n, this.onPick = r;
        let i = document.createElement(`div`);
        i.className = `tcw-calendar`;
        let a = document.createElement(`div`);
        a.className = `tcw-calendar-head`;
        let o = document.createElement(`div`);
        o.className = `tcw-calendar-title`, o.setAttribute(`aria-live`, `polite`), a.append(this.navButton(e.prevMonth, -1), o, this.navButton(e.nextMonth, 1));
        let s = document.createElement(`div`);
        s.className = `tcw-calendar-weekdays`, s.setAttribute(`aria-hidden`, `true`);
        let c = t(n),
            l = new Intl.DateTimeFormat(n, {
                weekday: `narrow`,
                timeZone: `UTC`
            });
        for (let e = 0; e < 7; e++) {
            let t = document.createElement(`span`);
            t.className = `tcw-calendar-weekday`, t.textContent = l.format(new Date(Date.UTC(2023, 0, 1 + (c + e) % 7))), s.appendChild(t)
        }
        let u = document.createElement(`div`);
        u.className = `tcw-calendar-grid`, u.setAttribute(`role`, `grid`), u.addEventListener(`keydown`, e => this.onKey(e)), u.addEventListener(`click`, e => {
            let t = e.target.closest(`.tcw-calendar-day`);
            t && !t.disabled && t.dataset.date && this.pick(t.dataset.date)
        });
        let d = document.createElement(`div`);
        d.className = `tcw-calendar-foot`;
        let f = document.createElement(`button`);
        f.type = `button`, f.className = `tcw-calendar-today`, f.textContent = e.today, f.addEventListener(`click`, () => this.pick(this.today)), d.appendChild(f), i.append(a, s, u, d), this.element = i, this.grid = u, this.titleEl = o
    }
    show(e, t = {}) {
        this.chosen = e, this.limits = t, this.today = a(t.today) ? t.today : i(o());
        let n = this.clamp(a(e) ?? a(this.today));
        this.focusDay = n, this.view = {
            year: n.year,
            month: n.month
        }, this.render()
    }
    focusGrid() {
        this.grid.querySelector(`[tabindex="0"]`)?.focus()
    }
    navButton(e, t) {
        let n = document.createElement(`button`);
        return n.type = `button`, n.className = `tcw-calendar-nav`, n.setAttribute(`aria-label`, e), n.innerHTML = t < 0 ? `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3.5L5.5 8l4.5 4.5"/></svg>` : `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5"/></svg>`, n.addEventListener(`click`, () => this.turn(t)), n
    }
    turn(e) {
        let t = new Date(Date.UTC(this.view.year, this.view.month + e, 1));
        this.view = {
            year: t.getUTCFullYear(),
            month: t.getUTCMonth()
        };
        let n = new Date(Date.UTC(this.view.year, this.view.month + 1, 0)).getUTCDate();
        this.focusDay = this.clamp({
            ...this.view,
            day: Math.min(this.focusDay.day, n)
        }), this.view = {
            year: this.focusDay.year,
            month: this.focusDay.month
        }, this.render()
    }
    clamp(e) {
        let t = i(e),
            n = a(this.limits.min),
            r = a(this.limits.max);
        return n && t < i(n) ? n : r && t > i(r) ? r : e
    }
    allowed(e) {
        let {
            min: t,
            max: n
        } = this.limits;
        return !(t && e < t) && !(n && e > n)
    }
    render() {
        let e = this.locale;
        this.titleEl.textContent = new Intl.DateTimeFormat(e, {
            month: `long`,
            year: `numeric`,
            timeZone: `UTC`
        }).format(new Date(Date.UTC(this.view.year, this.view.month, 1)));
        let r = this.today,
            a = i(this.focusDay),
            o = new Intl.DateTimeFormat(e, {
                dateStyle: `full`,
                timeZone: `UTC`
            });
        this.grid.textContent = ``;
        let s = null;
        for (let [c, l] of n(this.view.year, this.view.month, t(e)).entries()) {
            c % 7 == 0 && (s = document.createElement(`div`), s.className = `tcw-calendar-week`, s.setAttribute(`role`, `row`), this.grid.appendChild(s));
            let e = i(l),
                t = document.createElement(`button`);
            t.type = `button`, t.className = `tcw-calendar-day`, t.dataset.date = e, t.setAttribute(`role`, `gridcell`), t.textContent = String(l.day), t.setAttribute(`aria-label`, o.format(new Date(Date.UTC(l.year, l.month, l.day)))), t.setAttribute(`aria-selected`, String(e === this.chosen)), t.tabIndex = e === a ? 0 : -1, l.month !== this.view.month && t.classList.add(`tcw-outside`), e === r && t.classList.add(`tcw-today`), this.allowed(e) || (t.disabled = !0), s?.appendChild(t)
        }
    }
    onKey(e) {
        let t = {
                ArrowLeft: -1,
                ArrowRight: 1,
                ArrowUp: -7,
                ArrowDown: 7
            },
            n = this.element.isConnected && getComputedStyle(this.element).direction === `rtl`;
        if (e.key in t) {
            let r = n && (e.key === `ArrowLeft` || e.key === `ArrowRight`) ? -t[e.key] : t[e.key];
            this.moveFocus(s(this.focusDay, r))
        } else if (e.key === `PageUp` || e.key === `PageDown`) this.turn(e.key === `PageUp` ? -1 : 1), this.focusGrid();
        else if (e.key === `Home` || e.key === `End`) {
            let t = new Date(Date.UTC(this.view.year, this.view.month + 1, 0)).getUTCDate();
            this.moveFocus({
                ...this.view,
                day: e.key === `Home` ? 1 : t
            })
        } else if (e.key === `Enter` || e.key === ` `) this.pick(i(this.focusDay));
        else return;
        e.preventDefault()
    }
    moveFocus(e) {
        let t = this.clamp(e);
        this.focusDay = t, (t.year !== this.view.year || t.month !== this.view.month) && (this.view = {
            year: t.year,
            month: t.month
        }), this.render(), this.focusGrid()
    }
    pick(e) {
        this.allowed(e) && this.onPick(e)
    }
};
export {
    c as t
};