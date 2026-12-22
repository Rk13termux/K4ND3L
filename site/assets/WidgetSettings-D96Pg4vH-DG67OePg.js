import {
    In as e
} from "./dist-CkmDLZ_z.js";
import {
    a as t,
    n,
    r,
    t as i
} from "./focusTrap-CjHux1VG-DPaiIiDc.js";
import {
    a
} from "./i18n-99vhGyOJ-Cw3ewHFr.js";
import {
    f as o,
    o as s
} from "./settingsControls-diB2nlGj-CynH_fxk.js";
import {
    _ as c,
    b as l,
    c as u,
    g as d,
    i as f,
    l as p,
    n as m,
    o as h,
    r as g,
    s as _,
    t as v,
    v as y,
    y as b
} from "./widgetLocales-_AzjgWSE-DLnno73z.js";
var x = 0,
    S = 0,
    C = 20;

function w(e) {
    let t = document.createElement(`div`);
    if (t.className = `tcw-settings-section`, e) {
        let n = document.createElement(`div`);
        n.className = `tcw-settings-section-title`, n.textContent = e, t.appendChild(n), t.setAttribute(`role`, `group`), t.setAttribute(`aria-label`, e)
    }
    return t
}

function T(e) {
    let t = document.createElement(`div`);
    t.className = `tcw-settings-row`;
    let n = document.createElement(`span`);
    return n.className = `tcw-settings-label`, n.textContent = e, t.appendChild(n), t
}

function E(e, t, n, r, i) {
    let a = T(e),
        s = document.createElement(`div`);
    s.className = `tcw-color-picker-wrap`;
    let c = document.createElement(`input`);
    c.type = `color`, c.setAttribute(`aria-label`, e);
    let l = document.createElement(`span`);
    l.className = `tcw-color-hex`, l.id = `tcw-color-${++x}`, c.setAttribute(`aria-describedby`, l.id);
    let u = null,
        d = t => {
            c.value = o(t ?? r.start?.()), l.textContent = t ?? i(`settings.auto`), a.classList.toggle(`tcw-color-auto`, t === null), t !== null && r.start && !u ? (u = document.createElement(`button`), u.type = `button`, u.className = `tcw-color-auto-btn`, u.textContent = i(`settings.auto`), u.setAttribute(`aria-label`, `${e}: ${i(`settings.auto`)}`), u.addEventListener(`click`, () => {
                n(null), c.focus(), d(r.read())
            }), s.appendChild(u)) : t === null && u && (u.remove(), u = null)
        };
    return c.addEventListener(`input`, () => {
        n(c.value), d(c.value)
    }), s.append(c, l), a.appendChild(s), d(t), {
        row: a,
        sync: () => d(r.read())
    }
}

function D(e, t, n) {
    let r = T(e),
        i = document.createElement(`button`);
    return i.type = `button`, i.className = `tcw-toggle${t?` tcw-on`:``}`, i.setAttribute(`role`, `switch`), i.setAttribute(`aria-checked`, String(t)), i.setAttribute(`aria-label`, e), i.addEventListener(`click`, () => {
        let e = !i.classList.contains(`tcw-on`);
        i.classList.toggle(`tcw-on`, e), i.setAttribute(`aria-checked`, String(e)), n(e)
    }), r.appendChild(i), r
}

function O(e, t, n, r) {
    let i = T(e),
        a = document.createElement(`select`);
    a.className = `tcw-settings-select`, a.setAttribute(`aria-label`, e);
    for (let e of n) {
        let n = document.createElement(`option`);
        n.value = e.value, n.textContent = e.label, e.value === t && (n.selected = !0), a.appendChild(n)
    }
    return n.some(e => e.value === t) || (a.selectedIndex = -1), a.addEventListener(`change`, () => r(a.value)), i.appendChild(a), i
}

function k(e, t, n, r, i = e => String(e)) {
    let a = T(e),
        o = document.createElement(`div`);
    o.className = `tcw-settings-range`;
    let s = document.createElement(`input`);
    s.type = `range`, s.min = String(n.min), s.max = String(n.max), s.step = String(n.step), s.value = String(t), s.setAttribute(`aria-label`, e);
    let c = document.createElement(`span`);
    return c.className = `tcw-settings-range-val`, c.textContent = i(t), s.addEventListener(`input`, () => {
        let e = Number(s.value);
        c.textContent = i(e), r(e)
    }), o.append(s, c), a.appendChild(o), a
}

function A(e, t, n) {
    let r = new Intl.NumberFormat(n, {
        maximumFractionDigits: C
    }).format;
    return e.step === `1` && Number.isFinite(e.max) ? a(t(`settings.numberWhole`), {
        min: r(Math.max(1, e.min ?? 1)),
        max: r(e.max)
    }) : a(t(`settings.numberAtLeast`), {
        min: r(e.min ?? 0)
    })
}

function j(e, t, n, r, i, a = `en-US`) {
    let o = document.createElement(`div`);
    o.className = `tcw-settings-row tcw-settings-row--number`;
    let s = document.createElement(`label`);
    s.className = `tcw-settings-label`, s.textContent = e, o.appendChild(s);
    let c = document.createElement(`input`);
    c.type = `number`, c.className = `tcw-settings-number`, c.min = `0`, c.step = n.step, Number.isFinite(n.max) && (c.max = String(n.max)), c.placeholder = i(`settings.auto`), c.value = t === null ? `` : String(t), c.setAttribute(`aria-label`, e);
    let l = document.createElement(`div`);
    l.className = `tcw-settings-hint`, l.id = `tcw-number-hint-${++S}`, l.setAttribute(`role`, `status`), c.setAttribute(`aria-describedby`, l.id);
    let u = e => {
        e ? c.removeAttribute(`aria-invalid`) : c.setAttribute(`aria-invalid`, `true`), l.textContent = e ? `` : A(n, i, a)
    };
    return c.addEventListener(`change`, () => {
        if (c.value.trim() === ``) {
            u(!0), r(null);
            return
        }
        let e = Number(c.value),
            t = Number.isFinite(e) && e > 0 && e >= (n.min ?? 0) && e <= n.max && (n.step !== `1` || Number.isInteger(e));
        u(t), t && r(e)
    }), o.append(c, l), o
}
var M = [{
        id: `symbol`,
        icon: `chartType:candlestick`
    }, {
        id: `statusLine`,
        icon: `type`
    }, {
        id: `scales`,
        icon: `ruler`
    }, {
        id: `appearance`,
        icon: `palette`
    }, {
        id: `layers`,
        icon: `layers`
    }, {
        id: `trading`,
        icon: `trendingUp`
    }],
    N = [1, 2, 3, 4],
    P = `t:`,
    F = {
        step: `any`,
        max: 1 / 0,
        min: 1e-8
    },
    I = 100,
    L = 1,
    R = class {
        callbacks;
        t;
        backdrop = null;
        modal = null;
        bodyEl = null;
        tabButtons = [];
        templateBtn = null;
        menu = null;
        currentTab = `symbol`;
        currentSettings = null;
        chartType = null;
        lookRows = [];
        returnFocus = null;
        uid = L++;
        constructor(e, t, n = {}, r = () => document.body) {
            this.available = n, this.host = r, this.callbacks = e, this.t = t
        }
        open(e, t = null, n = `symbol`) {
            this.modal && this.remove(), this.returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null, this.currentSettings = {
                ...e
            }, this.chartType = t, this.currentTab = n, this.buildModal(), this.tabButtons.find(e => e.dataset.tab === n)?.focus()
        }
        isOpen() {
            return this.modal !== null
        }
        follow(e) {
            !this.modal || this.currentSettings && z(this.currentSettings, e) || this.refresh(e)
        }
        refresh(e, t) {
            if (!this.modal) return;
            this.currentSettings = {
                ...e
            }, t !== void 0 && (this.chartType = t);
            let n = this.focusedControl();
            this.renderTabContent(), n !== null && this.focusControl(n)
        }
        focusedControl() {
            let e = document.activeElement;
            if (!this.bodyEl || !(e instanceof HTMLElement) || !this.bodyEl.contains(e)) return null;
            let t = this.panelControls().indexOf(e);
            return t < 0 ? null : t
        }
        focusControl(e) {
            let t = this.panelControls();
            (t[Math.min(e, t.length - 1)] ?? this.tabButtons.find(e => e.dataset.tab === this.currentTab))?.focus()
        }
        panelControls() {
            return this.bodyEl ? [...this.bodyEl.querySelectorAll(n)] : []
        }
        close() {
            this.finish(!0)
        }
        destroy() {
            this.remove()
        }
        finish(e) {
            this.modal && (e ? this.callbacks.onClose() : this.callbacks.onCancel?.(), this.remove(), this.returnFocus?.isConnected && this.returnFocus.focus(), this.returnFocus = null)
        }
        remove() {
            this.menu?.destroy(), this.menu = null, this.backdrop?.remove(), this.backdrop = this.modal = this.bodyEl = this.templateBtn = null, this.tabButtons = []
        }
        buildModal() {
            let e = document.createElement(`div`);
            e.className = `tcw-modal-backdrop`;
            let t = !1;
            e.addEventListener(`pointerdown`, n => {
                t = n.target === e
            }), e.addEventListener(`click`, n => {
                n.target === e && t && this.finish(!1), t = !1
            });
            let n = document.createElement(`div`);
            n.className = `tcw-modal tcw-set`, n.setAttribute(`role`, `dialog`), n.setAttribute(`aria-modal`, `true`), n.setAttribute(`aria-labelledby`, `tcw-set-title-${this.uid}`), n.tabIndex = -1, n.addEventListener(`keydown`, e => {
                if (e.key === `Escape`) {
                    e.preventDefault(), e.stopPropagation(), this.finish(!1);
                    return
                }
                r(e, n)
            }), this.backdrop = e, this.modal = n, n.append(this.buildHeader(), this.buildBody(), this.buildFooter()), e.appendChild(n), this.host().appendChild(e), this.markTabs(), this.renderTabContent()
        }
        buildHeader() {
            let e = document.createElement(`div`);
            e.className = `tcw-modal-header`;
            let t = document.createElement(`h3`);
            t.id = `tcw-set-title-${this.uid}`, t.textContent = this.t(`settings.title`);
            let n = document.createElement(`button`);
            return n.type = `button`, n.className = `tcw-modal-close`, n.setAttribute(`aria-label`, this.t(`common.close`)), n.innerHTML = i(`x`, 16), n.addEventListener(`click`, () => this.finish(!1)), e.append(t, n), e
        }
        buildBody() {
            let e = document.createElement(`div`);
            e.className = `tcw-set-body`;
            let n = document.createElement(`div`);
            n.className = `tcw-set-nav`, n.setAttribute(`role`, `tablist`), n.setAttribute(`aria-orientation`, `vertical`), n.setAttribute(`aria-label`, this.t(`settings.title`)), n.addEventListener(`keydown`, e => this.onTabKey(e)), this.tabButtons = M.map(({
                id: e,
                icon: n
            }) => {
                let r = document.createElement(`button`);
                return r.type = `button`, r.className = `tcw-set-tab`, r.id = `tcw-set-tab-${this.uid}-${e}`, r.dataset.tab = e, r.setAttribute(`role`, `tab`), r.setAttribute(`aria-controls`, `tcw-set-panel-${this.uid}`), r.innerHTML = `${n.startsWith(`chartType:`)?t(n.slice(10),16):i(n,16)}<span></span>`, r.querySelector(`span`).textContent = this.t(`settings.tab.${e}`), r.addEventListener(`click`, () => this.selectTab(e)), r
            }), n.append(...this.tabButtons);
            let r = document.createElement(`div`);
            return r.className = `tcw-modal-body tcw-set-panel`, r.id = `tcw-set-panel-${this.uid}`, r.setAttribute(`role`, `tabpanel`), this.bodyEl = r, e.append(n, r), e
        }
        buildFooter() {
            let e = document.createElement(`div`);
            e.className = `tcw-modal-footer`;
            let t = this.footerButton(`template`, `tcw-footer-menu`, () => this.openTemplates());
            t.setAttribute(`aria-haspopup`, `menu`), t.setAttribute(`aria-expanded`, `false`), t.innerHTML = `<span></span>${i(`chevronDown`,12)}`, t.querySelector(`span`).textContent = this.t(`settings.template`), this.templateBtn = t;
            let n = document.createElement(`div`);
            return n.className = `tcw-footer-end`, n.append(this.footerButton(`cancel`, `tcw-footer-cancel`, () => this.finish(!1), this.t(`common.cancel`)), this.footerButton(`ok`, `tcw-done-btn`, () => this.finish(!0), this.t(`drawingSettings.ok`))), e.append(t, n), e
        }
        footerButton(e, t, n, r) {
            let i = document.createElement(`button`);
            return i.type = `button`, i.className = t, i.dataset.act = e, r && (i.textContent = r), i.addEventListener(`click`, n), i
        }
        markTabs() {
            for (let e of this.tabButtons) {
                let t = e.dataset.tab === this.currentTab;
                e.classList.toggle(`tcw-active`, t), e.setAttribute(`aria-selected`, String(t)), e.tabIndex = t ? 0 : -1, t && this.bodyEl?.setAttribute(`aria-labelledby`, e.id)
            }
        }
        selectTab(e, t = !1) {
            this.currentTab = e, this.markTabs(), this.renderTabContent(), t && this.tabButtons.find(t => t.dataset.tab === e)?.focus()
        }
        onTabKey(e) {
            let t = M.findIndex(e => e.id === this.currentTab),
                n = e.key === `ArrowDown` || e.key === `ArrowRight` ? (t + 1) % M.length : e.key === `ArrowUp` || e.key === `ArrowLeft` ? (t - 1 + M.length) % M.length : e.key === `Home` ? 0 : e.key === `End` ? M.length - 1 : -1;
            n < 0 || (e.preventDefault(), this.selectTab(M[n].id, !0))
        }
        openTemplates() {
            let e = this.templateBtn;
            if (!this.modal || !e) return;
            if (this.menu?.isOpen()) {
                this.menu.close();
                return
            }
            let t = this.callbacks.templates,
                n = (t?.list() ?? []).map(e => ({
                    id: `${P}${e}`,
                    label: e,
                    icon: `layers`,
                    remove: a(this.t(`templates.delete`), {
                        name: e
                    })
                })),
                r = [...n, ...n.length > 0 ? [`separator`] : [], ...t ? [{
                    id: `save`,
                    label: this.t(`settings.saveTemplate`),
                    icon: `save`
                }] : [], {
                    id: `reset`,
                    label: this.t(`settings.resetToDefaults`),
                    icon: `reset`
                }];
            this.menu ??= new s(this.modal, this.t(`settings.template`));
            let i = e.getBoundingClientRect(),
                o = this.modal.getBoundingClientRect();
            this.menu.open(r, i.left - o.left, i.top - o.top, e => {
                e === `reset` ? this.callbacks.onReset() : e === `save` ? t?.save() : e.startsWith(P) && t?.apply(e.slice(2))
            }, e, e => t?.remove(e.slice(2)))
        }
        renderTabContent() {
            if (!(!this.bodyEl || !this.currentSettings)) switch (this.bodyEl.replaceChildren(), this.lookRows = [], this.currentTab) {
                case `symbol`:
                    this.renderSymbolTab(this.currentSettings);
                    break;
                case `statusLine`:
                    this.renderStatusLineTab(this.currentSettings);
                    break;
                case `scales`:
                    this.renderScalesTab(this.currentSettings);
                    break;
                case `appearance`:
                    this.renderAppearanceTab(this.currentSettings);
                    break;
                case `layers`:
                    this.renderLayersTab(this.currentSettings);
                    break;
                case `trading`:
                    for (let e of d)(!e.trading || this.available.trading !== !1) && this.renderLookSection(e);
                    break
            }
        }
        renderSymbolTab(e) {
            this.renderChartTypeSection(), this.addSection(void 0, [D(this.t(`settings.mainSeries`), e.mainSeriesVisible, e => this.patch({
                mainSeriesVisible: e
            })), D(this.t(`settings.extendedHours`), e.extendedHours, e => this.patch({
                extendedHours: e
            }))]);
            let t = this.t(`common.show`);
            this.renderLookSection(p), this.available.volume !== !1 && this.renderLookSection(g, [D(t, e.volumeVisible, e => this.patch({
                volumeVisible: e
            }))]), this.renderLookSection(l, [D(t, e.highLowLines, e => this.patch({
                highLowLines: e
            }))])
        }
        renderStatusLineTab(e) {
            let t = this.available.legend !== !1,
                n = t ? h : h.filter(e => !f.includes(e));
            this.addSection(void 0, [...t ? [D(this.t(`settings.ohlcLegend`), e.legendVisible, e => this.patch({
                legendVisible: e
            }))] : [], ...n.map(e => this.lookRow(e))])
        }
        renderScalesTab(e) {
            let t = [{
                    value: `regular`,
                    label: this.t(`settings.scale.regular`)
                }, {
                    value: `logarithmic`,
                    label: this.t(`settings.scale.logarithmic`)
                }, {
                    value: `percentage`,
                    label: this.t(`settings.scale.percentage`)
                }, {
                    value: `indexedTo100`,
                    label: this.t(`settings.scale.indexedTo100`)
                }].filter(e => e.value !== `logarithmic` || this.available.logScale !== !1),
                n = this.available.exchangeZone?.(),
                r = b(e.timezone, Date.now(), this.t(`settings.timezone.local`), n === void 0 ? void 0 : {
                    label: this.t(`settings.timezone.exchange`),
                    zone: n
                });
            this.addSection(void 0, [O(this.t(`settings.priceScale`), e.scaleMode, t, e => this.patch({
                scaleMode: e
            })), D(this.t(`settings.autoScale`), e.autoScale, e => this.patch({
                autoScale: e
            })), D(this.t(`settings.invertScale`), e.invertScale, e => this.patch({
                invertScale: e
            })), D(this.t(`settings.leftScale`), e.leftPriceScale, e => this.patch({
                leftPriceScale: e
            })), D(this.t(`settings.indicatorValues`), e.indicatorValueLabels, e => this.patch({
                indicatorValueLabels: e
            })), D(this.t(`settings.alignAxisLabels`), e.alignAxisLabels, e => this.patch({
                alignAxisLabels: e
            })), ...this.available.barCountdown === !1 ? [] : [D(this.t(`settings.barCountdown`), e.barCountdown, e => this.patch({
                barCountdown: e
            }))], O(this.t(`settings.timezone`), e.timezone, r, e => this.patch({
                timezone: e
            })), O(this.t(`settings.numberLocale`), e.numberLocale, u(e.numberLocale), e => this.patch({
                numberLocale: e
            }))]), this.addSection(this.t(`settings.section.axes`), c.map(e => this.lookRow(e)))
        }
        renderAppearanceTab(e) {
            let [t, n, r, ...i] = v;
            this.renderLookSection(t), this.renderLookSection(n, [D(this.t(`common.show`), e.gridVisible, e => this.patch({
                gridVisible: e
            }))]), this.renderLookSection(r, [O(this.t(`settings.crosshairMode`), e.crosshairMode, [{
                label: this.t(`settings.crosshair.magnet`),
                value: `magnet`
            }, {
                label: this.t(`settings.crosshair.normal`),
                value: `normal`
            }, {
                label: this.t(`settings.crosshair.hidden`),
                value: `hidden`
            }], e => this.patch({
                crosshairMode: e
            })), O(this.t(`settings.crosshairCursor`), e.crosshairCursor, [{
                label: this.t(`drawing.cursorCross`),
                value: `cross`
            }, {
                label: this.t(`drawing.cursorDot`),
                value: `dot`
            }, {
                label: this.t(`drawing.cursorArrow`),
                value: `arrow`
            }], e => this.patch({
                crosshairCursor: e
            }))]);
            for (let e of i) this.renderLookSection(e)
        }
        renderLayersTab(e) {
            let t = e => `${Math.round(e*100)}%`,
                n = e => this.t(e);
            this.addSection(void 0, [D(n(`settings.volumeProfile`), e.volumeProfileVisible, e => this.patch({
                volumeProfileVisible: e
            }))]), this.addSection(void 0, [D(n(`settings.marketProfile`), e.marketProfileVisible, e => this.patch({
                marketProfileVisible: e
            })), D(n(`settings.marketProfileSplit`), e.marketProfileSplit, e => this.patch({
                marketProfileSplit: e
            })), D(n(`settings.marketProfileLetters`), e.marketProfileLetters, e => this.patch({
                marketProfileLetters: e
            })), k(n(`settings.marketProfileBuckets`), e.marketProfileBuckets, {
                min: 8,
                max: 200,
                step: 1
            }, e => this.patch({
                marketProfileBuckets: e
            })), k(n(`settings.marketProfileOpacity`), e.marketProfileOpacity, {
                min: .05,
                max: 1,
                step: .05
            }, e => this.patch({
                marketProfileOpacity: e
            }), t)]), this.addSection(void 0, [D(n(`settings.depthHeatmap`), e.depthHeatmapVisible, e => this.patch({
                depthHeatmapVisible: e
            })), k(n(`settings.depthHeatmapOpacity`), e.depthHeatmapOpacity, {
                min: .1,
                max: 1,
                step: .05
            }, e => this.patch({
                depthHeatmapOpacity: e
            }), t)]), this.addSection(void 0, [D(n(`settings.swingMarkers`), e.pivotMarkersVisible, e => this.patch({
                pivotMarkersVisible: e
            })), k(n(`settings.swingStrength`), e.pivotStrength, {
                min: 2,
                max: 20,
                step: 1
            }, e => this.patch({
                pivotStrength: e
            })), D(n(`settings.swingStructure`), e.pivotStructureLabels, e => this.patch({
                pivotStructureLabels: e
            }))]), this.addSection(void 0, [D(n(`settings.sessionShading`), e.sessionShadingVisible, e => this.patch({
                sessionShadingVisible: e
            })), D(n(`settings.periodLevels`), e.periodLevelsVisible, e => this.patch({
                periodLevelsVisible: e
            })), O(n(`settings.periodLevelsBasis`), e.periodLevelsPeriod, [{
                value: `day`,
                label: n(`settings.priorDay`)
            }, {
                value: `week`,
                label: n(`settings.priorWeek`)
            }], e => this.patch({
                periodLevelsPeriod: e
            }))])
        }
        addSection(e, t) {
            let n = w(e);
            return n.append(...t), this.bodyEl?.appendChild(n), n
        }
        renderLookSection(e, t = []) {
            this.addSection(this.t(e.title), [...t, ...e.rows.map(e => this.lookRow(e))])
        }
        lookRow(t) {
            let n = this.t(t.label),
                r = () => this.callbacks.styleValue(t.keys[0]),
                i = () => {
                    let e = t.keys.map(e => this.callbacks.styleValue(e));
                    return e.every(t => t === e[0]) && e[0] !== null ? String(e[0]) : ``
                },
                a, o = e => {
                    this.callbacks.onStyleChange(Object.fromEntries(t.keys.map(t => [t, e])));
                    for (let e of this.lookRows) e.el !== a && e.sync()
                },
                s = t.auto ? [{
                    value: ``,
                    label: this.t(`settings.auto`)
                }] : [],
                c;
            switch (e[t.keys[0]]) {
                case `boolean`: {
                    a = D(n, r() === !0, o);
                    let e = a.querySelector(`button`);
                    c = () => {
                        let t = r() === !0;
                        e.classList.toggle(`tcw-on`, t), e.setAttribute(`aria-checked`, String(t))
                    };
                    break
                }
                case `lineStyle`:
                    a = O(n, i(), [...s, ...this.lineStyles()], e => o(e === `` ? null : H(e))), c = () => {
                        a.querySelector(`select`).value = i()
                    };
                    break;
                case `width`: {
                    let e = r(),
                        t = typeof e == `number` && !N.includes(e) ? [...N, e].sort((e, t) => e - t) : N;
                    a = O(n, i(), [...s, ...t.map(e => ({
                        value: String(e),
                        label: `${e}px`
                    }))], e => o(e === `` ? null : Number(e))), c = () => {
                        a.querySelector(`select`).value = i()
                    };
                    break
                }
                default: {
                    let e = r(),
                        i = E(n, typeof e == `string` ? e : null, o, {
                            read: () => {
                                let e = r();
                                return typeof e == `string` ? e : null
                            },
                            start: t.auto ? () => (t.auto?.from ? this.callbacks.styleValue(t.auto.from) : t.auto?.hint) ?? null : void 0
                        }, this.t);
                    a = i.row, c = i.sync
                }
            }
            return this.lookRows.push({
                el: a,
                sync: c
            }), a
        }
        lineStyles() {
            return [{
                value: `solid`,
                label: this.t(`drawingSettings.lineStyle.solid`)
            }, {
                value: `dashed`,
                label: this.t(`drawingSettings.lineStyle.dashed`)
            }, {
                value: `dotted`,
                label: this.t(`drawingSettings.lineStyle.dotted`)
            }]
        }
        renderChartTypeSection() {
            if (!this.bodyEl || !this.currentSettings || !this.chartType) return;
            let e = this.chartType,
                t = this.currentSettings.chartTypeOptions ?? {},
                n = y.find(t => t.value === e),
                r = w(n ? m(n, this.t) : e),
                i = () => this.currentSettings?.chartTypeOptions ?? {},
                a = (e, t) => this.patch({
                    chartTypeOptions: {
                        ...i(),
                        [e]: t
                    }
                }),
                o = (e, t, n, i) => r.appendChild(j(this.t(e), t, n, i, this.t, this.currentSettings?.numberLocale || void 0));
            switch (e) {
                case `renko`: {
                    let e = t.renko ?? {};
                    o(`settings.boxSize`, typeof e.boxSize == `number` ? e.boxSize : null, F, e => a(`renko`, {
                        ...i().renko ?? {},
                        boxSize: e ?? `atr`
                    })), o(`settings.atrPeriod`, e.atrPeriod ?? null, {
                        step: `1`,
                        max: 500
                    }, e => a(`renko`, V(i().renko, `atrPeriod`, e)));
                    break
                }
                case `lineBreak`:
                    o(`settings.lineBreakLines`, t.lineBreak?.lines ?? null, {
                        step: `1`,
                        max: 10
                    }, e => a(`lineBreak`, V(i().lineBreak, `lines`, e)));
                    break;
                case `kagi`:
                    o(`settings.reversal`, t.kagi?.reversal ?? null, F, e => a(`kagi`, V(i().kagi, `reversal`, e))), r.appendChild(O(this.t(`settings.reversalType`), t.kagi?.reversalType ?? `percent`, [{
                        value: `percent`,
                        label: this.t(`settings.reversalType.percent`)
                    }, {
                        value: `price`,
                        label: this.t(`settings.reversalType.price`)
                    }], e => a(`kagi`, {
                        ...i().kagi ?? {},
                        reversalType: e === `price` ? `price` : `percent`
                    })));
                    break;
                case `pointAndFigure`:
                    o(`settings.boxSize`, typeof t.pointAndFigure?.boxSize == `number` ? t.pointAndFigure.boxSize : null, F, e => a(`pointAndFigure`, {
                        ...i().pointAndFigure ?? {},
                        boxSize: e ?? `auto`
                    })), o(`settings.reversalBoxes`, t.pointAndFigure?.reversal ?? null, {
                        step: `1`,
                        max: 10
                    }, e => a(`pointAndFigure`, V(i().pointAndFigure, `reversal`, e)));
                    break;
                case `smoothedHeikinAshi`:
                    o(`settings.smoothingLength`, t.smoothedHeikinAshi?.period ?? null, {
                        step: `1`,
                        max: 500
                    }, e => a(`smoothedHeikinAshi`, V(i().smoothedHeikinAshi, `period`, e)));
                    break;
                case `rangeBars`:
                    o(`settings.barRange`, typeof t.rangeBars?.range == `number` ? t.rangeBars.range : null, F, e => a(`rangeBars`, {
                        range: e ?? `auto`
                    }));
                    break;
                case `footprint`: {
                    let e = t.footprint ?? {};
                    o(`settings.footprintRowSize`, typeof e.rowSize == `number` ? e.rowSize : null, F, e => a(`footprint`, {
                        ...i().footprint ?? {},
                        rowSize: e ?? `auto`
                    })), r.appendChild(O(this.t(`settings.footprintCells`), e.cells ?? `bidAsk`, [{
                        value: `bidAsk`,
                        label: this.t(`settings.footprintCells.bidAsk`)
                    }, {
                        value: `delta`,
                        label: this.t(`settings.footprintCells.delta`)
                    }, {
                        value: `volume`,
                        label: this.t(`settings.volume`)
                    }], e => a(`footprint`, {
                        ...i().footprint ?? {},
                        cells: e === `delta` || e === `volume` ? e : `bidAsk`
                    }))), o(`settings.footprintImbalance`, e.imbalance ?? null, {
                        step: `any`,
                        max: I,
                        min: 0
                    }, e => a(`footprint`, V(i().footprint, `imbalance`, e))), r.appendChild(D(this.t(`settings.footprintTotals`), e.totals !== !1, e => a(`footprint`, {
                        ...i().footprint ?? {},
                        totals: e
                    })));
                    break
                }
            }
            for (let t of _(e)) r.appendChild(this.lookRow(t));
            this.bodyEl.appendChild(r)
        }
        patch(e) {
            this.currentSettings && Object.assign(this.currentSettings, e), this.callbacks.onChange(e)
        }
    };

function z(e, t) {
    return B(e, t)
}

function B(e, t) {
    if (e === t) return !0;
    if (typeof e != `object` || typeof t != `object` || e === null || t === null || Array.isArray(e) !== Array.isArray(t)) return !1;
    let n = e,
        r = t,
        i = new Set([...Object.keys(n), ...Object.keys(r)].filter(e => n[e] !== void 0 || r[e] !== void 0));
    for (let e of i)
        if (!B(n[e], r[e])) return !1;
    return !0
}

function V(e, t, n) {
    let r = {
        ...e ?? {}
    };
    return n === null ? delete r[t] : r[t] = n, r
}

function H(e) {
    return e === `dashed` || e === `dotted` ? e : `solid`
}
export {
    R as WidgetSettings
};