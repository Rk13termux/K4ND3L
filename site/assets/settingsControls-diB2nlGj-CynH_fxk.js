import {
    jn as e
} from "./dist-CkmDLZ_z.js";
import {
    t
} from "./focusTrap-CjHux1VG-DPaiIiDc.js";
var n = 4,
    r = 2,
    i = 150,
    a = `[role=menuitem], [role=menuitemcheckbox], [role=menuitemradio]`,
    o = `(max-width: 640px)`,
    s = `tcw:back`,
    c = new Set;

function l(e, t, n, r = e, i = !1) {
    let a = i ? r - t >= 0 ? r - t : e : e + t > n ? r - t : e;
    return Math.max(0, Math.min(a, n - t))
}

function u(e) {
    return e.radio ? `menuitemradio` : e.checked === void 0 ? `menuitem` : `menuitemcheckbox`
}

function d(e) {
    let n = `<span class="tcw-context-icon"></span>`;
    return e.radio ? e.checked ? `<span class="tcw-context-icon tcw-context-dot"></span>` : n : e.checked ? t(`check`, 14) : e.icon && t(e.icon, 14) || n
}
var f = class e {
    el;
    onPick = null;
    onRemove = null;
    returnFocus = null;
    anchor = null;
    child = null;
    parent = null;
    hoverTimer = null;
    hoverItem = null;
    onDocPointer = e => {
        let t = e.target;
        this.holds(t) || this.anchor?.contains(t) || this.close()
    };
    onWheel = e => {
        this.holds(e.target) || this.close()
    };
    onAway = () => this.close();
    constructor(e, t, n = ``) {
        this.host = e, this.backLabel = n, this.el = document.createElement(`div`), this.el.className = `tcw-context-menu`, this.el.setAttribute(`role`, `menu`), this.el.setAttribute(`aria-label`, t), this.el.hidden = !0, this.el.addEventListener(`keydown`, e => this.onKeyDown(e)), e.appendChild(this.el)
    }
    open(e, t, n, r, i, a, o = t, s = !1) {
        this.show(e, {
            x: t,
            y: n,
            xBack: o,
            yBack: n,
            before: s
        }, r, i, a, !0)
    }
    openUnder(e, t, n, i = `start`, a = r) {
        let o = t.getBoundingClientRect(),
            s = this.host.getBoundingClientRect(),
            c = i === `end` !== this.rtl();
        this.open(e, o.left - s.left, o.bottom - s.top + a, n, t, void 0, o.right - s.left, c), this.returnFocus = t
    }
    openBeside(e, t, n) {
        let i = t.getBoundingClientRect(),
            a = this.host.getBoundingClientRect(),
            o = i.right - a.left + r,
            s = i.left - a.left - r;
        this.show(e, {
            x: o,
            y: i.top - a.top,
            xBack: s,
            yBack: i.bottom - a.top,
            before: this.rtl()
        }, n, t, void 0, !0), this.returnFocus = t
    }
    static closeAnchoredTo(e) {
        let t = [...c].filter(t => t.anchor === e);
        for (let e of t) e.close();
        return t.length > 0
    }
    static focusedAnchor() {
        return [...c].find(e => e.anchor !== null && e.hasFocus())?.anchor ?? null
    }
    close() {
        if (this.clearHover(), this.child?.close(), this.el.hidden) return;
        c.delete(this);
        let e = !this.parent || this.el.contains(document.activeElement);
        this.el.hidden = !0, this.onPick = null, this.onRemove = null, this.anchor?.setAttribute(`aria-expanded`, `false`), this.anchor = null, document.removeEventListener(`pointerdown`, this.onDocPointer, !0), document.removeEventListener(`wheel`, this.onWheel, {
            capture: !0
        }), window.removeEventListener(`resize`, this.onAway), window.removeEventListener(`blur`, this.onAway), e && this.returnFocus?.isConnected && this.returnFocus.focus({
            preventScroll: !0
        }), this.returnFocus = null
    }
    isOpen() {
        return !this.el.hidden
    }
    hasFocus() {
        return document.activeElement !== null && this.holds(document.activeElement)
    }
    destroy() {
        this.close(), this.child?.destroy(), this.el.remove()
    }
    show(e, t, r, i, a, o) {
        this.clearHover(), this.child?.close(), this.returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null, this.onPick = r, this.onRemove = a ?? null, this.anchor = i ?? null, this.anchor?.setAttribute(`aria-expanded`, `true`), this.el.replaceChildren(...e.map(e => this.entry(e))), this.el.hidden = !1, c.add(this);
        let s = this.host.getBoundingClientRect(),
            u = Math.min(this.host.clientWidth, window.innerWidth - s.left) - n,
            d = Math.min(this.host.clientHeight, window.innerHeight - s.top) - n;
        this.el.style.maxHeight = `${Math.max(0,d-this.frameHeight())}px`, this.el.style.left = `${l(t.x,this.el.offsetWidth,u,t.xBack,t.before)}px`, this.el.style.top = `${l(t.y,this.el.offsetHeight,d,t.yBack)}px`, document.addEventListener(`pointerdown`, this.onDocPointer, !0), document.addEventListener(`wheel`, this.onWheel, {
            capture: !0,
            passive: !0
        }), window.addEventListener(`resize`, this.onAway), window.addEventListener(`blur`, this.onAway);
        let f = this.revealChoice();
        o && (f ?? this.items()[0])?.focus({
            preventScroll: !0
        })
    }
    frameHeight() {
        let e = getComputedStyle(this.el);
        if (e.boxSizing === `border-box`) return 0;
        let t = e => parseFloat(e) || 0;
        return t(e.paddingTop) + t(e.paddingBottom) + t(e.borderTopWidth) + t(e.borderBottomWidth)
    }
    revealChoice() {
        let e = this.el.querySelector(`[role=menuitemradio][aria-checked=true]`);
        return !e || e.offsetTop + e.offsetHeight <= this.el.clientHeight ? null : (this.el.scrollTop = e.offsetTop - (this.el.clientHeight - e.offsetHeight) / 2, e)
    }
    rtl() {
        return this.host.closest(`[dir]`)?.getAttribute(`dir`) === `rtl`
    }
    holds(e) {
        return this.el.contains(e) || (this.child?.holds(e) ?? !1)
    }
    entry(e) {
        if (e === `separator`) {
            let e = document.createElement(`div`);
            return e.className = `tcw-context-sep`, e.setAttribute(`role`, `separator`), e
        }
        let t = document.createElement(`button`);
        t.type = `button`, t.className = `tcw-context-item${e.danger?` tcw-context-danger`:``}`, t.setAttribute(`role`, u(e)), (e.radio || e.checked !== void 0) && t.setAttribute(`aria-checked`, String(e.checked ?? !1)), t.tabIndex = -1, t.dataset.id = e.id, t.innerHTML = d(e);
        let n = document.createElement(`span`);
        n.className = `tcw-context-label`, n.textContent = e.label, t.appendChild(n), this.appendEnd(t, e);
        let r = e.submenu;
        return t.addEventListener(`pointermove`, n => {
            n.pointerType !== `touch` && this.hover(t, e.label, r)
        }), t.addEventListener(`click`, () => {
            r ? this.openSubmenu(t, e.label, r, !0) : this.pick(e.id)
        }), e.remove ? this.removableRow(t, e.remove) : t
    }
    appendEnd(e, n) {
        if (n.count !== void 0) {
            let t = document.createElement(`span`);
            t.className = `tcw-context-count`, t.textContent = String(n.count), e.appendChild(t)
        }
        if (n.shortcut) {
            e.setAttribute(`aria-keyshortcuts`, n.shortcut);
            let t = document.createElement(`kbd`);
            t.className = `tcw-context-key`, t.setAttribute(`aria-hidden`, `true`), t.textContent = n.shortcut, e.appendChild(t)
        }
        n.submenu && (e.setAttribute(`aria-haspopup`, `menu`), e.setAttribute(`aria-expanded`, `false`), e.insertAdjacentHTML(`beforeend`, t(`chevronRight`, 12)), e.lastElementChild?.classList.add(`tcw-context-more`))
    }
    removableRow(e, n) {
        e.setAttribute(`aria-keyshortcuts`, `Delete`);
        let r = document.createElement(`button`);
        r.type = `button`, r.className = `tcw-context-remove`, r.tabIndex = -1, r.setAttribute(`aria-hidden`, `true`), r.title = n, r.innerHTML = t(`x`, 12), r.addEventListener(`click`, () => this.remove(e));
        let i = document.createElement(`div`);
        return i.className = `tcw-context-row`, i.setAttribute(`role`, `none`), i.append(e, r), i
    }
    openSubmenu(e, t, n, r) {
        this.clearHover();
        let i = this.child ?? this.makeChild();
        if (i.isOpen() && i.anchor === e) {
            r && i.items()[0]?.focus({
                preventScroll: !0
            });
            return
        }
        i.close(), i.el.setAttribute(`aria-label`, t);
        let a = this.host.getBoundingClientRect(),
            c = e.getBoundingClientRect(),
            l = {
                x: c.right - a.left,
                y: c.top - a.top,
                xBack: c.left - a.left,
                yBack: c.bottom - a.top,
                before: this.rtl()
            },
            u = window.matchMedia?.(o).matches ?? !1,
            d = u ? [{
                id: s,
                label: t,
                icon: `chevronLeft`
            }, `separator`, ...n] : n;
        i.show(d, l, e => {
            e !== s && this.pick(e)
        }, e, e => this.onRemove?.(e), r);
        let f = u ? i.el.querySelector(`[data-id="${s}"]`) : null;
        f?.classList.add(`tcw-context-back`), f && this.backLabel && f.setAttribute(`aria-label`, `${this.backLabel}: ${t}`), i.returnFocus = e
    }
    makeChild() {
        let t = new e(this.host, ``, this.backLabel);
        return t.parent = this, t.el.addEventListener(`pointerenter`, () => this.clearHover()), this.child = t, t
    }
    hover(e, t, n) {
        if (this.hoverTimer !== null && this.hoverItem === e) return;
        this.clearHover();
        let r = this.child?.isOpen() ? this.child.anchor : null;
        (n ? r === e : r === null) || (this.hoverItem = e, this.hoverTimer = setTimeout(() => {
            this.hoverTimer = null, this.hoverItem = null, n ? this.openSubmenu(e, t, n, !1) : this.child?.close()
        }, i))
    }
    clearHover() {
        this.hoverItem = null, this.hoverTimer !== null && (clearTimeout(this.hoverTimer), this.hoverTimer = null)
    }
    remove(e) {
        let t = e.dataset.id,
            n = e.closest(`.tcw-context-row`);
        if (!t || !n) return;
        let r = this.items().indexOf(e);
        this.onRemove?.(t), n.remove();
        let i = [...this.el.children].filter((e, t, n) => e.classList.contains(`tcw-context-sep`) && (t === 0 || t === n.length - 1 || n[t - 1].classList.contains(`tcw-context-sep`)));
        for (let e of i) e.remove();
        let a = this.items();
        if (a.length === 0) {
            this.close();
            return
        }
        a[Math.min(r, a.length - 1)].focus({
            preventScroll: !0
        })
    }
    pick(e) {
        let t = this.onPick;
        this.close(), t?.(e)
    }
    items() {
        return [...this.el.querySelectorAll(a)]
    }
    onKeyDown(e) {
        let t = this.items(),
            n = t.indexOf(document.activeElement),
            [r, i] = this.rtl() ? [`ArrowLeft`, `ArrowRight`] : [`ArrowRight`, `ArrowLeft`],
            a = -1;
        if (e.key === `ArrowDown`) a = (n + 1) % t.length;
        else if (e.key === `ArrowUp`) a = (n - 1 + t.length) % t.length;
        else if (e.key === `Home`) a = 0;
        else if (e.key === `End`) a = t.length - 1;
        else if (e.key === r && t[n]?.hasAttribute(`aria-haspopup`)) {
            e.preventDefault(), t[n].click();
            return
        } else if (e.key === i && this.parent) {
            e.preventDefault(), this.close();
            return
        } else if (e.key === `Delete` && n >= 0) {
            e.preventDefault(), this.remove(t[n]);
            return
        } else if (e.key === `Escape` || e.key === `Tab`) {
            e.preventDefault(), e.stopPropagation();
            let t = this;
            for (; e.key === `Tab` && t.parent;) t = t.parent;
            t.close();
            return
        } else return;
        e.preventDefault(), this.child?.close(), t[a]?.focus({
            preventScroll: !0
        })
    }
};

function p(e, t) {
    let n = document.createElement(`label`);
    n.className = `tcw-settings-row`;
    let r = document.createElement(`span`);
    return r.className = `tcw-settings-label`, r.textContent = e, n.append(r, t), n
}

function m(e, t, n) {
    let r = document.createElement(`label`);
    r.className = `tcw-settings-row tcw-check-row`;
    let i = document.createElement(`input`);
    i.type = `checkbox`, i.checked = t, i.addEventListener(`change`, () => n(i.checked));
    let a = document.createElement(`span`);
    return a.className = `tcw-settings-label`, a.textContent = e, r.append(i, a), r
}

function h(e, t) {
    let n = document.createElement(`button`);
    return n.type = `button`, n.className = `tcw-toggle${e?` tcw-on`:``}`, n.setAttribute(`role`, `switch`), n.setAttribute(`aria-checked`, String(e)), n.addEventListener(`click`, () => {
        let e = !n.classList.contains(`tcw-on`);
        n.classList.toggle(`tcw-on`, e), n.setAttribute(`aria-checked`, String(e)), t(e)
    }), n
}

function g(e, t, n) {
    let r = document.createElement(`input`);
    return r.type = `number`, r.className = `tcw-indi-input`, r.value = String(e), r.step = String(t.step ?? (Number.isInteger(e) ? 1 : .001)), t.min !== void 0 && (r.min = String(t.min)), t.max !== void 0 && (r.max = String(t.max)), r.addEventListener(`change`, () => {
        if (r.value.trim() === ``) return;
        let e = Number(r.value);
        Number.isFinite(e) && (t.whole && (e = Math.round(e)), t.min !== void 0 && (e = Math.max(t.min, e)), t.max !== void 0 && (e = Math.min(t.max, e)), r.value = String(e), n(e))
    }), r
}

function _(e, t) {
    let n = document.createElement(`input`);
    return n.type = `color`, n.className = `tcw-indi-color`, n.value = y(e), n.addEventListener(`input`, () => t(n.value)), n
}

function v(e, t, n) {
    let r = document.createElement(`select`);
    r.className = `tcw-indi-input tcw-indi-select`;
    for (let t of e) {
        let e = document.createElement(`option`);
        e.value = t.value, e.textContent = t.label, r.appendChild(e)
    }
    return r.value = t, r.addEventListener(`change`, () => n(r.value)), r
}

function y(e) {
    if (typeof e != `string`) return `#000000`;
    let t = e.trim();
    if (/^#[0-9a-f]{6}$/i.test(t)) return t.toLowerCase();
    if (/^#[0-9a-f]{8}$/i.test(t)) return t.slice(0, 7).toLowerCase();
    if (/^#[0-9a-f]{3,4}$/i.test(t)) return `#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`.toLowerCase();
    let n = /^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(t);
    if (n) return `#${[n[1],n[2],n[3]].map(e=>Math.min(255,Number(e)).toString(16).padStart(2,`0`)).join(``)}`;
    let r = x(t);
    return r !== null && r !== t ? y(r) : `#000000`
}
var b;

function x(e) {
    if (b === void 0) try {
        b = typeof document < `u` ? document.createElement(`canvas`).getContext(`2d`) : null
    } catch {
        b = null
    }
    if (!b) return null;
    b.fillStyle = `#010203`, b.fillStyle = e;
    let t = String(b.fillStyle);
    return t === `#010203` ? null : t
}

function S(e) {
    if (typeof e != `string`) return 1;
    let t = /^rgba\([^)]*,\s*([\d.]+)\s*\)$/i.exec(e.trim());
    return t ? Math.max(0, Math.min(1, Number(t[1]))) : 1
}

function C(e, t) {
    let n = y(e),
        [r, i, a] = [1, 3, 5].map(e => parseInt(n.slice(e, e + 2), 16));
    return `rgba(${r}, ${i}, ${a}, ${Math.round(t*100)/100})`
}
var w = {
    ArrowRight: 1,
    ArrowDown: 1,
    ArrowLeft: -1,
    ArrowUp: -1
};

function T(e, t, n, r) {
    let i = document.createElement(`div`);
    i.className = `tcw-segmented`, i.setAttribute(`role`, `radiogroup`), i.setAttribute(`aria-label`, r);
    let a = e.map(e => {
            let t = document.createElement(`button`);
            return t.type = `button`, t.className = `tcw-segment`, t.setAttribute(`role`, `radio`), t.dataset.value = e.value, t.textContent = e.label, t.addEventListener(`click`, () => s(e.value)), t
        }),
        o = e => {
            let t = Math.max(0, a.findIndex(t => t.dataset.value === e));
            a.forEach((n, r) => {
                n.setAttribute(`aria-checked`, String(n.dataset.value === e)), n.tabIndex = r === t ? 0 : -1
            })
        },
        s = e => {
            o(e), n(e)
        };
    return i.addEventListener(`keydown`, t => {
        let n = a.findIndex(e => e === t.target);
        if (n < 0 || t.altKey || t.ctrlKey || t.metaKey) return;
        let r = a.length - 1,
            o;
        if (t.key === `Home`) o = 0;
        else if (t.key === `End`) o = r;
        else if (t.key in w) {
            let e = i.closest(`[dir]`)?.getAttribute(`dir`) === `rtl`,
                r = t.key === `ArrowLeft` || t.key === `ArrowRight`;
            o = (n + (e && r ? -w[t.key] : w[t.key]) + a.length) % a.length
        } else return;
        t.preventDefault(), a[o].focus(), s(e[o].value)
    }), o(t), i.append(...a), i
}

function E(t, n, r) {
    if (!(r > 0) || !Number.isFinite(t)) return t;
    let i = t / r,
        a = Math.round(i),
        o = Math.abs(i - a) < 1e-9 * Math.max(1, Math.abs(i)),
        s = n > 0 ? o ? a + 1 : Math.ceil(i) : o ? a - 1 : Math.floor(i);
    return s < 1 ? t : Number((s * r).toFixed(e(r)))
}

function D(e, n) {
    let r = document.createElement(`div`);
    r.className = `tcw-stepper`, r.dir = `ltr`;
    let i = t => {
            let r = Number(e.value),
                i = e.value.trim() !== `` && Number.isFinite(r) ? r : n.fallback?.() ?? 0,
                a = E(i, t, n.step(i, t));
            e.value = n.format ? n.format(a) : String(a), e.dispatchEvent(new Event(`input`))
        },
        a = (e, n) => {
            let r = document.createElement(`button`);
            return r.type = `button`, r.className = `tcw-stepper-btn`, r.tabIndex = -1, r.setAttribute(`aria-label`, n), r.innerHTML = t(e > 0 ? `plus` : `minus`, 14), r.addEventListener(`click`, () => i(e)), r
        };
    e.addEventListener(`keydown`, e => {
        e.key !== `ArrowUp` && e.key !== `ArrowDown` || (e.preventDefault(), i(e.key === `ArrowUp` ? 1 : -1))
    });
    let o = a(-1, n.labels.down),
        s = a(1, n.labels.up);
    return r.append(o, e, s), {
        element: r,
        down: o,
        up: s
    }
}
export {
    _ as a, h as c, v as d, y as f, T as i, m as l, D as n, f as o, S as r, g as s, C as t, p as u
};