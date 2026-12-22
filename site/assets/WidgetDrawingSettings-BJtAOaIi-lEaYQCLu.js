import {
    An as e,
    o as t
} from "./dist-CkmDLZ_z.js";
import {
    r as n,
    t as r
} from "./focusTrap-CjHux1VG-DPaiIiDc.js";
import {
    a as i,
    r as a
} from "./i18n-99vhGyOJ-Cw3ewHFr.js";
import {
    a as o,
    d as s,
    f as c,
    l,
    o as u,
    r as d,
    s as f,
    t as p,
    u as m
} from "./settingsControls-diB2nlGj-CynH_fxk.js";
import {
    n as h
} from "./indicatorSettingsTabs-bjinmvHs-BhChAHUR.js";
var g = [1, 2, 3, 4],
    _ = [`solid`, `dashed`, `dotted`],
    v = [10, 11, 13, 14, 16, 18, 20, 24, 28, 32],
    y = 14,
    b = 12,
    x = 48,
    S = .5,
    C = .12,
    w = [`leftEnd`, `rightEnd`];

function T(e, t, n) {
    let r = `drawingOption.${t}`,
        i = e(r);
    return i === r ? n : i
}

function E() {
    let e = document.createElement(`div`);
    return e.className = `tcw-settings-section`, e
}

function D(e, ...t) {
    let n = document.createElement(`div`);
    n.className = `tcw-settings-row`;
    let r = document.createElement(`span`);
    r.className = `tcw-settings-label`, r.textContent = e;
    let i = document.createElement(`span`);
    return i.className = `tcw-indi-plot-controls`, i.append(...t), n.append(r, i), n
}

function O(e, t) {
    return e.setAttribute(`aria-label`, t), e
}

function k(e, t, n, r) {
    let i = [],
        a = E();
    a.appendChild(A(t.style(), n, i, r));
    let o = w.filter(e => t.defs[e]?.kind === `choice`);
    o.length > 0 && a.appendChild(D(r(`drawingSettings.lineEnds`), ...o.map(e => O(s([{
        value: `normal`,
        label: r(`drawingSettings.lineEnd.normal`)
    }, {
        value: `arrow`,
        label: r(`drawingSettings.lineEnd.arrow`)
    }], String(t.options()[e] ?? `normal`), t => n.options({
        [e]: t
    })), T(r, e, t.defs[e].label))))), t.fill && a.appendChild(j(t.style(), n, i, r)), e.appendChild(a);
    let c = Object.entries(t.defs).filter(([e, t]) => t.kind !== `levels` && !o.includes(e));
    if (c.length > 0) {
        let i = E();
        for (let [e, a] of c) i.appendChild(M(e, a, t.options(), n, r));
        e.appendChild(i)
    }
    for (let [a, o] of Object.entries(t.defs)) o.kind === `levels` && e.appendChild(N(a, o, t, n, i, r))
}

function A(e, t, n, r) {
    let i = O(o(e.color, e => {
            t.style({
                color: e
            });
            for (let t of n) t(e)
        }), r(`drawingSettings.color`)),
        a = O(s(g.map(e => ({
            value: String(e),
            label: `${e} px`
        })), String(e.lineWidth), e => t.style({
            lineWidth: Number(e)
        })), r(`drawingSettings.lineWidth`)),
        c = O(s(_.map(e => ({
            value: e,
            label: r(`drawingSettings.lineStyle.${e}`)
        })), e.lineStyle, e => t.style({
            lineStyle: e
        })), r(`drawingSettings.lineStyle`));
    return D(r(`drawingSettings.line`), i, a, c)
}

function j(t, n, r, i) {
    let a = e(t) ?? p(t.color, C),
        s = c(a),
        l = d(a),
        u = e(t) !== void 0,
        m = () => {
            u = !0, n.style({
                fillColor: p(s, l),
                fillOpacity: l
            })
        },
        h = O(o(s, e => {
            s = e, m()
        }), i(`drawingSettings.fill`));
    r.push(e => {
        u || (s = c(e), h.value = s)
    });
    let g = O(f(Math.round(l * 100), {
            min: 0,
            max: 100,
            step: 5
        }, e => {
            l = e / 100, m()
        }), i(`drawingSettings.opacity`)),
        _ = document.createElement(`span`);
    return _.className = `tcw-unit`, _.setAttribute(`aria-hidden`, `true`), _.textContent = `%`, D(i(`drawingSettings.fill`), h, g, _)
}

function M(e, t, n, r, i) {
    let a = T(i, e, t.label),
        o = n[e];
    switch (t.kind) {
        case `boolean`:
            return l(a, !!o, t => r.options({
                [e]: t
            }));
        case `number`:
            return m(a, f(Number(o), {
                min: t.min,
                max: t.max,
                step: t.step
            }, t => r.options({
                [e]: t
            })));
        case `choice`:
            return m(a, s(t.choices.map(t => ({
                value: t.value,
                label: T(i, `${e}.${t.value}`, t.label)
            })), String(o), t => r.options({
                [e]: t
            })));
        case `text`: {
            let t = document.createElement(`input`);
            return t.type = `text`, t.className = `tcw-indi-input`, t.value = String(o ?? ``), t.addEventListener(`change`, () => r.options({
                [e]: t.value
            })), m(a, t)
        }
    }
}

function N(e, t, n, i, a, s) {
    let l = document.createElement(`div`);
    l.className = `tcw-settings-section tcw-levels-editor`;
    let u = document.createElement(`div`);
    u.className = `tcw-settings-section-title`, u.textContent = T(s, e, t.label), l.appendChild(u);
    let d = () => {
            let t = n.options()[e];
            return Array.isArray(t) ? t : []
        },
        p = t => i.options({
            [e]: t
        }),
        m = document.createElement(`div`);
    m.className = `tcw-levels-grid`, d().forEach((e, t) => {
        let l = document.createElement(`div`);
        l.className = `tcw-level-row`;
        let u = ` ${t+1}`,
            h = document.createElement(`input`);
        h.type = `checkbox`, h.checked = e.visible, h.setAttribute(`aria-label`, s(`drawingSettings.levelVisible`) + u), h.addEventListener(`change`, () => p(d().map((e, n) => n === t ? {
            ...e,
            visible: h.checked
        } : e)));
        let g = O(f(e.value, {
                step: .001
            }, e => p(d().map((n, r) => r === t ? {
                ...n,
                value: e
            } : n))), s(`drawingSettings.levelValue`) + u),
            _ = O(o(e.color ?? n.style().color, e => p(d().map((n, r) => r === t ? {
                ...n,
                color: e
            } : n))), s(`drawingSettings.levelColor`) + u);
        a.push(e => {
            d()[t]?.color === void 0 && (_.value = c(e))
        });
        let v = document.createElement(`button`);
        v.type = `button`, v.className = `tcw-level-remove`, v.setAttribute(`aria-label`, s(`drawingSettings.removeLevel`) + u), v.innerHTML = r(`x`, 12), v.addEventListener(`click`, () => {
            p(d().filter((e, n) => n !== t)), i.redraw([`.tcw-level-row:nth-child(${t+1}) .tcw-level-remove`, `.tcw-level-row:last-child .tcw-level-remove`, `.tcw-level-add`])
        }), l.append(h, g, _, v), m.appendChild(l)
    }), l.appendChild(m);
    let h = document.createElement(`button`);
    return h.type = `button`, h.className = `tcw-reset-link tcw-level-add`, h.textContent = s(`drawingSettings.addLevel`), h.disabled = d().length >= x, h.addEventListener(`click`, () => {
        let e = d().at(-1)?.value ?? 0;
        p([...d(), {
            value: Math.round((e + S) * 1e3) / 1e3,
            visible: !0
        }]), i.redraw([`.tcw-level-row:last-child input[type="number"]`])
    }), l.appendChild(h), l
}
var P = 240,
    F = 40,
    I = 4e3,
    L = 10,
    R = [`left`, `center`, `right`],
    z = [`top`, `middle`, `bottom`];

function B(e, t, n, r = !1) {
    let i = document.createElement(`label`);
    i.className = `tcw-inline-check`;
    let a = document.createElement(`input`);
    if (a.type = `checkbox`, a.checked = t, a.setAttribute(`aria-label`, e), a.addEventListener(`change`, () => n(a.checked)), i.append(a), !r) {
        let t = document.createElement(`span`);
        t.textContent = e, i.append(t)
    }
    return i
}

function V(e, t, n, r, i, a, c = !1) {
    let l = E(),
        u = document.createElement(`textarea`);
    u.className = `tcw-indi-input tcw-drawing-text`, u.rows = 3, u.value = t.text ?? ``, u.addEventListener(`input`, () => n({
        text: u.value
    }));
    let d = m(r(`drawingSettings.text`), u);
    d.classList.add(`tcw-text-row`), l.appendChild(d);
    let f = O(s(v.map(e => ({
        value: String(e),
        label: `${e} px`
    })), String((t.fontSize === b ? void 0 : t.fontSize) ?? i?.fontSize ?? y), e => n({
        fontSize: Number(e)
    })), r(`drawingSettings.fontSize`));
    l.appendChild(D(r(`drawingSettings.fontSize`), f, B(r(`drawingSettings.bold`), t.bold === !0, e => n({
        bold: e
    })), B(r(`drawingSettings.italic`), t.italic === !0, e => n({
        italic: e
    })))), l.appendChild(D(r(`drawingSettings.textColor`), O(o(t.textColor ?? a ?? t.color, e => n({
        textColor: e
    })), r(`drawingSettings.textColor`)))), e.appendChild(l), i && e.appendChild(U(t, n, r, i)), c && e.appendChild(H(t, n, r))
}

function H(e, t, n) {
    let r = E();
    return r.appendChild(D(n(`drawingSettings.align`), O(s(R.map(e => ({
        value: e,
        label: n(`drawingSettings.align.${e}`)
    })), e.textAlign ?? `center`, e => t({
        textAlign: e
    })), n(`drawingSettings.align`)))), r.appendChild(D(n(`drawingSettings.vAlign`), O(s(z.map(e => ({
        value: e,
        label: n(`drawingSettings.vAlign.${e}`)
    })), e.textVAlign ?? `top`, e => t({
        textVAlign: e
    })), n(`drawingSettings.vAlign`)))), r
}

function U(t, n, r, i) {
    let a = E();
    a.appendChild(D(r(`drawingSettings.align`), O(s(R.map(e => ({
        value: e,
        label: r(`drawingSettings.align.${e}`)
    })), t.textAlign ?? `left`, e => n({
        textAlign: e
    })), r(`drawingSettings.align`))));
    let c = e(t) ?? p(t.color, C);
    a.appendChild(D(r(`drawingSettings.background`), B(r(`drawingSettings.background`), t.textBackground ?? i.box, e => n({
        textBackground: e
    }), !0), O(o(c, e => n({
        fillColor: p(e, d(c))
    })), r(`drawingSettings.backgroundColor`)))), a.appendChild(D(r(`drawingSettings.border`), B(r(`drawingSettings.border`), t.textBorder ?? i.border, e => n({
        textBorder: e
    }), !0), O(o(t.borderColor ?? t.color, e => n({
        borderColor: e
    })), r(`drawingSettings.borderColor`))));
    let l = t.textWrap ?? i.wrap,
        u = l > 0 ? l : i.wrap > 0 ? i.wrap : P,
        m = l > 0,
        h = O(f(u, {
            min: F,
            max: I,
            step: L
        }, e => {
            u = e, m && n({
                textWrap: e
            })
        }), r(`drawingSettings.wrapWidth`));
    return h.disabled = !m, a.appendChild(D(r(`drawingSettings.wrap`), B(r(`drawingSettings.wrap`), m, e => {
        m = e, h.disabled = !e, n({
            textWrap: e ? u : 0
        })
    }, !0), h)), a
}

function W(e, t, n, r) {
    let a = E();
    t.forEach((e, t) => {
        let o = i(r(`drawingSettings.point`), {
                n: t + 1
            }),
            s = n.toWallTime(e.time),
            c = document.createElement(`input`);
        c.type = `date`, c.className = `tcw-indi-input`, c.value = s.date;
        let l = document.createElement(`input`);
        l.type = `time`, l.className = `tcw-indi-input`, l.value = s.time;
        let u = () => {
            let e = n.fromWallTime(c.value, l.value);
            e !== null && n.move(t, {
                time: e
            })
        };
        c.addEventListener(`change`, u), l.addEventListener(`change`, u);
        let d = D(o, O(G(e.price, n, e => n.move(t, {
            price: e
        })), `${o}: ${r(`drawingSettings.price`)}`), O(c, `${o}: ${r(`drawingSettings.date`)}`), O(l, `${o}: ${r(`drawingSettings.time`)}`));
        d.classList.add(`tcw-draw-point`), a.appendChild(d)
    }), e.appendChild(a)
}

function G(e, t, n) {
    let r = t.roundPrice ?? (e => e),
        i = t.priceStep?.(),
        a = f(r(e), {
            step: i !== void 0 && i > 0 ? i : `any`
        }, e => {
            let t = r(e);
            a.value = String(t), n(t)
        });
    return a
}
var K = 12,
    q = `t:`,
    J = 1,
    Y = class {
        backdrop;
        modal;
        titleEl;
        tabsEl;
        bodyEl;
        templateBtn;
        menu = null;
        tabButtons = [];
        target = null;
        style;
        options = {};
        anchors = [];
        intervals = null;
        tab = `style`;
        returnFocus = null;
        uid = J++;
        constructor(e, t, n = a) {
            this.callbacks = t, this.t = n, this.backdrop = document.createElement(`div`), this.backdrop.className = `tcw-modal-backdrop`, this.backdrop.hidden = !0;
            let i = !1;
            this.backdrop.addEventListener(`pointerdown`, e => {
                i = e.target === this.backdrop
            }), this.backdrop.addEventListener(`click`, e => {
                e.target === this.backdrop && i && this.close(!0), i = !1
            }), this.modal = document.createElement(`div`), this.modal.className = `tcw-modal tcw-modal-narrow tcw-drawing-settings`, this.modal.setAttribute(`role`, `dialog`), this.modal.setAttribute(`aria-modal`, `true`), this.modal.setAttribute(`aria-labelledby`, `tcw-draw-title-${this.uid}`), this.modal.tabIndex = -1, this.modal.addEventListener(`keydown`, e => this.onKeyDown(e));
            let o = document.createElement(`div`);
            o.className = `tcw-modal-header`, this.titleEl = document.createElement(`h3`), this.titleEl.id = `tcw-draw-title-${this.uid}`;
            let s = document.createElement(`button`);
            s.type = `button`, s.className = `tcw-modal-close`, s.setAttribute(`aria-label`, this.t(`common.close`)), s.innerHTML = r(`x`, 16), s.addEventListener(`click`, () => this.close(!0)), o.append(this.titleEl, s), this.tabsEl = document.createElement(`div`), this.tabsEl.className = `tcw-modal-tabs`, this.tabsEl.setAttribute(`role`, `tablist`), this.tabsEl.addEventListener(`keydown`, e => this.onTabKey(e)), this.bodyEl = document.createElement(`div`), this.bodyEl.className = `tcw-modal-body`, this.bodyEl.id = `tcw-draw-panel-${this.uid}`, this.bodyEl.setAttribute(`role`, `tabpanel`), this.templateBtn = this.footerButton(`template`, `tcw-footer-menu`, () => this.openTemplates()), this.modal.append(o, this.tabsEl, this.bodyEl, this.buildFooter()), this.backdrop.appendChild(this.modal), e.appendChild(this.backdrop)
        }
        buildFooter() {
            this.templateBtn.setAttribute(`aria-haspopup`, `menu`), this.templateBtn.setAttribute(`aria-expanded`, `false`), this.templateBtn.innerHTML = `<span></span>${r(`chevronDown`,12)}`, this.templateBtn.querySelector(`span`).textContent = this.t(`settings.template`);
            let e = document.createElement(`div`);
            e.className = `tcw-footer-end`, e.append(this.footerButton(`cancel`, `tcw-footer-cancel`, () => this.close(!0), this.t(`common.cancel`)), this.footerButton(`ok`, `tcw-done-btn`, () => this.close(!1), this.t(`drawingSettings.ok`)));
            let t = document.createElement(`div`);
            return t.className = `tcw-modal-footer`, t.append(this.templateBtn, e), t
        }
        open(e, t = {}) {
            this.target && this.close(!1), this.returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null, this.target = e, this.style = {
                ...e.style
            }, this.options = structuredClone(e.options), this.anchors = e.anchors.map(e => ({
                ...e
            })), this.intervals = e.intervals ?? null, this.titleEl.textContent = e.name, this.tab = t.tab === `text` && e.text ? `text` : `style`, this.callbacks.onBegin(e.id);
            try {
                this.renderTabs(), this.renderBody()
            } catch (t) {
                throw this.target = null, this.callbacks.onEnd(e.id, !0), t
            }
            this.backdrop.hidden = !1;
            let n = this.tab === `text` ? this.bodyEl.querySelector(`textarea`) : null;
            n ? (n.focus(), n.select()) : (this.tabButtons[0] ?? this.modal).focus()
        }
        close(e) {
            let t = this.target;
            if (!t) return;
            let n = document.activeElement;
            !e && (n instanceof HTMLInputElement || n instanceof HTMLTextAreaElement) && this.modal.contains(n) && n.dispatchEvent(new Event(`change`)), this.target = null, this.menu?.close(), this.backdrop.hidden = !0, this.callbacks.onEnd(t.id, e), this.returnFocus?.isConnected && this.returnFocus.focus(), this.returnFocus = null
        }
        isOpen() {
            return this.target !== null
        }
        editing() {
            return this.target?.id ?? null
        }
        destroy() {
            this.close(!0), this.menu?.destroy(), this.backdrop.remove()
        }
        tabs() {
            let e = this.target;
            return e ? [`style`, ...e.text ? [`text`] : [], ...e.coordinates !== !1 && e.anchors.length <= K ? [`coordinates`] : [], `visibility`] : []
        }
        renderTabs() {
            this.tabButtons = this.tabs().map(e => {
                let t = document.createElement(`button`);
                return t.type = `button`, t.className = `tcw-modal-tab`, t.id = `tcw-draw-tab-${this.uid}-${e}`, t.setAttribute(`role`, `tab`), t.setAttribute(`aria-controls`, this.bodyEl.id), t.dataset.tab = e, t.textContent = this.t(`drawingSettings.tab.${e}`), t.addEventListener(`click`, () => this.selectTab(e)), t
            }), this.tabsEl.replaceChildren(...this.tabButtons), this.markTabs()
        }
        markTabs() {
            for (let e of this.tabButtons) {
                let t = e.dataset.tab === this.tab;
                e.classList.toggle(`tcw-active`, t), e.setAttribute(`aria-selected`, String(t)), e.tabIndex = t ? 0 : -1, t && this.bodyEl.setAttribute(`aria-labelledby`, e.id)
            }
        }
        selectTab(e, t = !1) {
            this.tab = e, this.markTabs(), this.renderBody(), t && this.tabButtons.find(t => t.dataset.tab === e)?.focus()
        }
        onTabKey(e) {
            let t = this.tabButtons.map(e => e.dataset.tab),
                n = t.indexOf(this.tab),
                [r, i] = this.modal.closest(`[dir]`)?.getAttribute(`dir`) === `rtl` ? [`ArrowLeft`, `ArrowRight`] : [`ArrowRight`, `ArrowLeft`],
                a = e.key === r ? (n + 1) % t.length : e.key === i ? (n - 1 + t.length) % t.length : e.key === `Home` ? 0 : e.key === `End` ? t.length - 1 : -1;
            a < 0 || (e.preventDefault(), this.selectTab(t[a], !0))
        }
        onKeyDown(e) {
            if (e.key === `Escape`) {
                e.preventDefault(), e.stopPropagation(), this.close(!0);
                return
            }
            n(e, this.modal)
        }
        renderBody() {
            this.bodyEl.replaceChildren();
            let e = this.target;
            if (e) switch (this.tab) {
                case `text`:
                    V(this.bodyEl, this.style, e => this.setStyle(e), this.t, e.textLayout, e.textColor, e.textPlace);
                    break;
                case `coordinates`:
                    W(this.bodyEl, this.anchors, {
                        toWallTime: this.callbacks.toWallTime,
                        fromWallTime: this.callbacks.fromWallTime,
                        roundPrice: this.callbacks.roundPrice,
                        priceStep: this.callbacks.priceStep,
                        move: (e, t) => this.setAnchor(e, t)
                    }, this.t);
                    break;
                case `visibility`:
                    h(this.bodyEl, this.intervals, e => this.setIntervals(e), this.t);
                    break;
                default:
                    k(this.bodyEl, {
                        style: () => this.style,
                        options: () => this.options,
                        defs: e.defs,
                        fill: e.fill
                    }, {
                        style: e => this.setStyle(e),
                        options: e => this.setOptions(e),
                        redraw: (e = []) => {
                            this.renderBody();
                            for (let t of e) {
                                let e = this.bodyEl.querySelector(t);
                                if (e) {
                                    e.focus();
                                    break
                                }
                            }
                        }
                    }, this.t)
            }
        }
        change(e) {
            this.target && this.callbacks.onChange(this.target.id, e)
        }
        setStyle(e) {
            this.target && (this.style = {
                ...this.style,
                ...e
            }, this.change({
                style: e
            }))
        }
        setOptions(e) {
            this.target && (this.options = {
                ...this.options,
                ...structuredClone(e)
            }, this.change({
                options: e
            }))
        }
        setAnchor(e, t) {
            this.target && (this.anchors = this.anchors.map((n, r) => r === e ? {
                ...n,
                ...t
            } : n), this.change({
                anchors: this.anchors.map(e => ({
                    ...e
                }))
            }))
        }
        setIntervals(e) {
            this.target && (this.intervals = e, this.change({
                intervals: e
            }))
        }
        openTemplates() {
            let e = this.target;
            if (!e) return;
            if (this.menu?.isOpen()) {
                this.menu.close();
                return
            }
            let t = this.callbacks.templates,
                n = t?.list(e.type) ?? [],
                r = [...n.map((e, t) => ({
                    id: `${q}${t}`,
                    label: e.name,
                    icon: `layers`,
                    remove: i(this.t(`templates.delete`), {
                        name: e.name
                    })
                })), ...n.length > 0 ? [`separator`] : [], ...t ? [{
                    id: `save`,
                    label: this.t(`settings.saveTemplate`),
                    icon: `save`
                }] : [], ...this.callbacks.onSaveDefault ? [{
                    id: `default`,
                    label: this.t(`drawingSettings.saveDefault`),
                    icon: `pin`
                }] : [], {
                    id: `reset`,
                    label: this.t(`settings.resetToDefaults`),
                    icon: `reset`
                }],
                a = e => n[Number(e.slice(2))];
            this.menu ??= new u(this.modal, this.t(`settings.template`));
            let o = this.templateBtn.getBoundingClientRect(),
                s = this.modal.getBoundingClientRect();
            this.menu.open(r, o.left - s.left, o.top - s.top, n => {
                n === `save` ? t?.save({
                    type: e.type,
                    style: {
                        ...this.style
                    },
                    options: structuredClone(this.options)
                }) : n === "default" ? this.callbacks.onSaveDefault?.(e.type, structuredClone(this.options)) : n === `reset` ? this.resetOptions() : n.startsWith(q) && this.applyTemplate(a(n))
            }, this.templateBtn, e => {
                let n = a(e);
                n && t?.remove(n.name, n.type)
            })
        }
        applyTemplate(e) {
            let n = this.target;
            !e || !n || (Object.keys(e.style).length > 0 && this.setStyle(e.style), e.options && this.setOptions(t(n.defs, e.options)), this.renderBody())
        }
        resetOptions() {
            let e = this.target;
            if (!e) return;
            let t = {};
            for (let [n, r] of Object.entries(e.defs)) t[n] = structuredClone(r.default);
            this.setOptions(t), this.renderBody()
        }
        footerButton(e, t, n, r) {
            let i = document.createElement(`button`);
            return i.type = `button`, i.className = t, i.dataset.act = e, r && (i.textContent = r), i.addEventListener(`click`, n), i
        }
    };
export {
    Y as WidgetDrawingSettings
};