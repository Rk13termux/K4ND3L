# ANÁLISIS — Reconocimiento de `site/assets/` (sin código)

Solo lectura. Fuentes principales:

- `site/assets/dist-CAYyRfQ1.js` (41180 líneas): envoltorios de adapter, resampler, wrappers jsapi/WS/polling, normalizadores de SymbolInfo, descriptors de indicadores, serializador de estado.
- `site/assets/widget-B23Recap.js` (26433 líneas): host `Ff` (exportado como `ChartWidget`).
- `site/assets/LayoutSession-B8Eug2vV-DmjDyMGG.js`: núcleo del chart (clase `Wa`, exportada a widget como `un`), execution, plugins, layouts.
- `site/assets/dist-CkmDLZ_z.js`: helpers compartidos (timezone, sesiones, parsers).
- Nota: también existen `dist-DRoDxpoE.js` y `dist-CkmDLZ_z.js` con partes del chart; se cita solo donde aporta evidencia.

---

## 1. Firma del constructor del host `Ff` y forma del objeto de opciones

- Clase: `var Ff = class {` — `widget-B23Recap.js:22483`.
- Firma exacta: `constructor(e, t = {})` — `widget-B23Recap.js:22621`.
  - `e` = contenedor DOM: `buildRoot(e, ...)` hace `e.appendChild(this.root)` — `widget-B23Recap.js:22742-22744`.
  - `t` = objeto de opciones; se normaliza: `let n = Pf(t); this.options = n;` — `widget-B23Recap.js:22622-22623`.
- Normalizador `Pf(e)` — `widget-B23Recap.js:22474-22482`:
  - sin `feed` devuelve `e` tal cual (22475);
  - con `feed` y `adapter` a la vez lanza `TypeError("A widget takes an adapter or a feed, not both")` (22476);
  - con solo `feed` devuelve `{...e, adapter: nt(e.feed), feed: void 0}` (22477-22481).
  - `nt` = `_A` de `dist-CAYyRfQ1.js` (import `an as nt`, `widget-B23Recap.js:98`; export `_A as an`, `dist-CAYyRfQ1.js:41180`; `_A` crea `new vA(e)`, `dist-CAYyRfQ1.js:31141-31146`).
- Campos del objeto de opciones observados (evidencia de lectura):
  - `feed` / `adapter`: `widget-B23Recap.js:22475-22481`, `24805-24807`.
  - `symbols`, `symbol`: `22635`, `22722`.
  - `timeframe`, `timeframes`: `22715-22720`.
  - `chartOptions`: `22637`, `22874` (se extiende en el constructor del chart).
  - `chartOptions.features` y flag `trading`: `22698`, `22685`, `23344`; `depthLadder`: `23386`; `orderRules`: `23340`.
  - `locale`, `messages`: `22668`. `theme`: `22674`. `ui`: `22673`. `dir`: `22744`.
  - `persistLayouts` (`keyPrefix`, `debounceMs`): `22668-22670`. `persistSettings` (`key`): `22672` + `14881-14883`.
  - `historyLimit`: `24809`. `historyPageSize`: `24810`.
  - `plugins`: `22875`. `watchlist`: `22847`. `shareUrl`: `21211`. `onPanelChange`: `22845`.
  - Del grid (`pp`): `storage`, `autoSave`, `debounceMs`, `openLast`: `26389`, `26402-26403`, `26419`.
- **Objeto de opciones observado en runtime (etapa 1, sustituye a la lectura estática):**
  - Entorno: `web/boot.ts` hace `new Host(container, options)` en `http://localhost:8080/web/`; la traza llega a `window.__probeLog` y a `POST /log` del bridge como `#1 BOOT:options`.
  - `Object.keys(options)` observado: `["adapter","symbols","symbol","timeframe","historyPageSize","chartOptions"]`.
  - Valores observados: `adapter` = `{name:"probe"}`, `symbols` = `["EURUSD","GBPUSD","XAUUSD","BTCUSD"]`, `symbol` = `"EURUSD"`, `timeframe` = `"5m"`, `historyPageSize` = `300`, `chartOptions` = `{features:{trading:true}}`.
  - Lectura: en el camino de adapter crudo el host consume solo esas seis claves; `historyLimit`, `locale`, `theme`, `persistLayouts`… no son necesarios para arrancar (usa sus defaults: `historyLimit` observado en `connect()` = `500`).
  - Otras llamadas observadas al arrancar (orden real): `on(connectionChange)`, `on(tick)`, `on(bar)`, `on(error)`, `on(symbolInfo)`, `fetchHistory("EURUSD","5m",500)`, `resolveSymbol("EURUSD")`, `connect({symbol:"EURUSD",timeframe:"5m"})`, y en ejecución `setMultiplier(null,"EURUSD")` + `on/off` de `orders|positions|error|fill|account|marginCall` + `connect({brackets:"place"})`.
- No hay typedef/JSDoc del objeto de opciones: NO ENCONTRADO (greps: `@typedef`, `options.*=.*{` no aportan; la forma solo se deduce de las lecturas anteriores).

## 2. `resolveSymbol`: qué recibe y qué campos se leen del retorno

**Recibe: string (símbolo), nunca objeto.**

- `dist-CAYyRfQ1.js:31918-31921` (Binance): `async resolveSymbol(e)` … `t.symbol === e` (compara contra strings).
- `dist-CAYyRfQ1.js:32356-32357` (mock): `this.options.symbols?.find(t => t.symbol === e) ?? null`.
- `dist-CAYyRfQ1.js:33456-33461` (wrapper jsapi): `resolveSymbol(e)` → `pM(await o(e))`, donde `o(t)` promesa-resuelve `t` como símbolo — `33376-33378`.
- Núcleo: `resolveStreamSymbol(e, t)` llama `r(t)` donde `t` es el símbolo — `LayoutSession-B8Eug2vV-DmjDyMGG.js:5986-5994`; llamadas: `resolveStreamSymbol(t.adapter, t.symbol)` en `5162` y `5198`.
- Wrapper `$k` solo reenvía: `e.resolveSymbol && (this.resolveSymbol = e => this.resolveShared(e))` — `dist-CAYyRfQ1.js:30692`, `30775-30787`.

**Campos leídos del retorno:**

- `timeZone` → zona de cambio/sesión del símbolo:
  - `keepZone` lee `r(info)` y valida `d(n) && !m(n)` — `dist-CAYyRfQ1.js:30788-30795`.
  - `r` = import `$t` (`dist-CAYyRfQ1.js:8`) = `re` de `dist-CkmDLZ_z.js:255-257` → `return e?.timeZone`.
  - `d` = import `Dt` (`dist-CAYyRfQ1.js:16`) = `$e` validador de timezone — `dist-CkmDLZ_z.js:630-637`.
  - `m` = import `Ft` (`dist-CAYyRfQ1.js:19`) = `x` que detecta UTC (`UTC`, `Etc/UTC`, `GMT`…) — `dist-CkmDLZ_z.js:707-709` + `611`.
  - Núcleo: `getExchangeTimeZone()` = `[e(this.symbolInfo), this.marketConfig?.timeZone].find(e => e && r(e))` — `LayoutSession:5892-5894` (mismos helpers: import `$t as e`, `Dt as r`, `LayoutSession:2`, `5`).
- `sessions` (ventanas `start`/`end` en `"HH:MM"`):
  - `useSymbolInfo`: `n.sessions?.map(...)` y flatMap a `startMinute`/`endMinute` — `LayoutSession:5948-5959`.
  - día inicial: `v(this.symbolInfo?.sessions)` — `LayoutSession:5901`, `5940` (`v` = `bn` → `ae` de `dist-CkmDLZ_z.js:268-289`).
- `minTick`, `pricePrecision`, `exchange`: `LayoutSession:5951`.
- `symbol` (identidad/merge): `LayoutSession:5977-5984`, `5982`, `5994-5995`.
- Normalización de formato TradingView → interno (`pM`): lee `ticker`/`name` → `symbol`, `description`, `listed_exchange`/`exchange`, `type`, `timezone` → `timeZone`, `session` → `sessions`, `pricescale`/`minmov` → `minTick` y `pricePrecision`, `currency_code` → `currency`, `logo_urls` → `logo` — `dist-CAYyRfQ1.js:33264-33284`.

## 3. Orden real de argumentos de `fetchHistoryBefore` y qué es el tercero

Orden: **`(symbol, timeframe, before, count)` — el tercero es TIEMPO (timestamp ms), no índice; el cuarto es el número de barras.**

- Envoltorio del resampler: `fetchHistoryBefore = (e, t, n, r) => this.historyBefore(e, t, n, r)` — `dist-CAYyRfQ1.js:30692`; cuerpo `historyBefore(e, t, n, r)` — `30811-30824`.
- Uso del tercero como tiempo: `c.filter(e => e.time < n)` — `dist-CAYyRfQ1.js:30821`; en `extendBack`: `let n = s[0].time` y `o(e, t, n, …)` — `30850-30851`.
- Mock: `async fetchHistoryBefore(e, t, n, r)` genera barras con `time: n - (e + 1) * i` (siendo `i = Se(t)` = duración del timeframe) y `Array(Math.max(0, r))` barras — `dist-CAYyRfQ1.js:32332-32351` (32333, 32335, 32343).
- Puente adapter→feed: `fetchHistoryBefore = (e, t, n, r) => this.feed.getBars({symbol: e, timeframe: t, countBack: r, before: n, signal})` — `dist-CAYyRfQ1.js:31157-31163`. Inverso: `getBars` llama `e.fetchHistoryBefore(t, n, i, r)` con `i = before`, `r = countBack` — `31266-31271`.
- Wrapper WS/polling: pass-through `(e, n, r, i) => t(e, n, r, i)` — `dist-CAYyRfQ1.js:32516-32517` y `32647-32648`.
- Núcleo: `history.setLoader((e, t) => i.call(r, s, a, e, t), t)` — `LayoutSession:3918`; el loader se invoca como `(before, count)` (`maybeLoad(Math.max(0, Math.floor(n)), Math.max(Fa, r - n))` — `LayoutSession:3905`).

## 4. Método/evento que entrega las velas en vivo

Es el **evento `bar`** (payload `{bar, closed}`), más `tick`, `barClose`, `snapshot`, `connectionChange`, `error`, `symbolInfo` — lista `nA`, `dist-CAYyRfQ1.js:30954`.

Cadena completa:

- Suscripción del wrapper de feed: `vA.subscribe` llama `this.feed.subscribeBars(e, {bar, tick, connection, symbolInfo, error})` — `dist-CAYyRfQ1.js:31182-31214` (callback `bar` emite `bar` en `31193-31199`).
- Puente adapter→feed `bA`: `['bar', e => { let {bar, closed} = e.data; n.bar(t, r) }]` — `dist-CAYyRfQ1.js:31278-31300`.
- Fuentes:
  - WS `_j`: `onmessage` → `parseMessage` → `this.emitEvent('bar', {bar, closed})` — `dist-CAYyRfQ1.js:32568-32586` (32579-32582).
  - Polling `vj`: `poll()` emite `bar` cerrada/abierta — `dist-CAYyRfQ1.js:32673-32704` (32691-32699).
  - Tick-mode `iA`: `subscribeTrades` → builder → `this.emit('bar', {bar, closed})` — `dist-CAYyRfQ1.js:31056-31065`.
- Resampler `$k`: en el constructor `this.listen('bar', e => this.onBar(e))` — `dist-CAYyRfQ1.js:30692`; `onBar(e)` compone la barra del timeframe mayor y re-emite `bar` — `30884-30914` (emisión en `30910-30913`); `listen` usa `inner.on/off` — `30937-30940`.
- Consumidor final: `CA.listen` → `e.bar(n, r)` (adapter normal) — `dist-CAYyRfQ1.js:31336-31343`; `SA.listen/subscribeBars` (feed) — `31310-31326`.
- Núcleo del chart: `streamManager.on('snapshot'|'tick'|'barClose'|'barCorrection'|'barUpdate')` — `LayoutSession:5097-5119`; barras aplicadas en `appendBar`/`updateLastBar` — `3920-3955`.

## 5. Métodos opcionales y cómo se detectan

- Lista `gA` (métodos opcionales copiados si existen): `['resolveSymbol', 'searchSymbols', 'subscribeQuotes', 'fetchNews', 'fetchTrades', 'subscribeTrades']` — `dist-CAYyRfQ1.js:31139`; copia condicional `hA` — `31133-31138`; usada en `yA` — `31275` y en `vA` — `31163`.
- Detección explícita por presencia:
  - `$k`: `e.fetchHistoryBefore && …`, `e.searchSymbols && …`, `e.resolveSymbol && …`, `e.subscribeQuotes && …`, `e.fetchNews && …`, `e.fetchTrades && …`, `e.subscribeTrades && …` — `dist-CAYyRfQ1.js:30692`.
  - `iA`: mismas comprobaciones (menos `fetchHistoryBefore`) — `31023`.
  - `_j` / `vj`: `let t = e.fetchHistoryBefore; t && (this.fetchHistoryBefore = …)`, `e.searchSymbols &&`, `e.resolveSymbol &&` — `32516-32517`, `32647-32648`.
  - jsapi: `typeof e.searchSymbols == 'function'` — `33464`; `typeof e.subscribeQuotes == 'function' && typeof e.unsubscribeQuotes == 'function'` — `33481`.
  - Tick-mode requiere `fetchTrades` + `subscribeTrades` (`sA`) — `31107-31109`; feed requiere `getBars` + `subscribeBars` (`pA`) — `31122-31124`.
- `pagesBack`:
  - Lectura como flag: `e.pagesBack !== !1 && (this.fetchHistoryBefore = (e, t, n, r) => this.feed.getBars({...}))` — `dist-CAYyRfQ1.js:31157-31163` (en `vA`).
  - Derivación: `pagesBack: typeof e.fetchHistoryBefore == 'function'` — `dist-CAYyRfQ1.js:31265` (en `yA`).
  - Uso defensivo: `this.inner.fetchHistoryBefore?.bind(...)` — `30846`.
- Opcionales adicionales de adaptadores WS/polling: `supportedTimeframes` (`31157`, `31262-31264`), `wsUrl`, `subscribeMessage`, `unsubscribeMessage`, `parseMessage`, `decode`, `socketFactory` (`32553`, `32565-32567`, `32573`, `32599-32615`), `fetchBars`, `intervalMs`, `pollLimit` (`32660`, `32678`, `32711`).

## 6. Execution adapter: nombre, construcción y `clientOrderId`

**Nombre y construcción**

- Campo: `executionAdapter = null` en la clase `Wa` — `LayoutSession:3247` (clase en `3229`).
- Constructor/registro: `connectExecution(e, t = {})` — `LayoutSession:5215-5261`:
  - exige `features.trading` — `5216`;
  - `this.executionAdapter = e`, `e.setMultiplier?.(contractMultiplier, symbol)` — `5217`;
  - `this.executionBrackets = t.brackets ?? 'place'` — `5217`;
  - cableado mediante `qi(e, {...})` — `5217-5256` (función `qi` definida en `2674-2760`);
  - `e.connect(t)` en promesa con error → evento `executionError` — `5258-5261`;
  - evento `executionChange {connected: true}` — `5256`; desconexión `disconnectExecution()` — `5266-5272`; getter `getExecutionAdapter()` — `5290-5292`.
- `qi` conecta el adapter con el eventBus: eventos `orders/positions/error/fill/account/marginCall` — `LayoutSession:2697-2707`; comandos `orderModify/orderCancel/positionModify/positionClose/positionReverse` (mapa `Ui`, `2603-2608`, bucle `2712-2722`); `orderPlace` → `e.placeOrder(r, i)` — `2723-2736`; `bracketPlace` — `2737+`.
- NO ENCONTRADO: caller de `connectExecution(` fuera de `LayoutSession-B8Eug2vV-DmjDyMGG.js`. Greps: `connectExecution\(` en `site/assets` → 4 matches, todos en ese archivo (`5215`, `5217`, `5266`, `7008`). Es decir: el host (fuera del volcado o en `web/`) debe invocarlo; en `site/` no hay llamada.

**`clientOrderId`**

- Se genera al crear la intención: `placeOrderIntent(e)` → `withClientOrderId(e)` — `LayoutSession:4966-4979` (si `t.clientOrderId` no existe, lo añade en `4976-4979`).
- Formato: `nextClientOrderId()` = `` `tc-${this.clientOrderMark}-${Date.now().toString(Na)}-${this.clientOrderSeq.toString(Na)}` `` — `LayoutSession:4981-4983`, con `Na = 36` (`3205`) y `clientOrderMark` aleatorio (`3255`).
- Se devuelve al llamador: `placeOrderIntent` retorna el intent con el id — `LayoutSession:4966-4969`; el host lo lee: `let n = this.chart.placeOrderIntent(e)?.clientOrderId` — `widget-B23Recap.js:23296`.
- El adapter recibe ids también por `qi`: `orderId: () => { let e = t.newClientOrderId?.(); return e === void 0 ? {} : {clientOrderId: e} }` — `LayoutSession:2680-2685`, con `newClientOrderId: () => this.nextClientOrderId()` — `5229`; usado en reverse (`2634`) y brackets (`2748`).
- Eventos: `onOrderPlaced` → `orderPlaced {intent, order}` (`LayoutSession:5225-5228`), leído como `e.payload.intent.clientOrderId` (`widget-B23Recap.js:23361-23364`); errores → `executionError` con `clientOrderId` (`LayoutSession:2727-2735`; `widget-B23Recap.js:23365-23371`).

## 7. Opciones que controlan `defaultHistoryLimit` y `historyPageSize`

**`defaultHistoryLimit`**

- Leído en el adaptador WS `_j`: `n ?? this.opts.defaultHistoryLimit ?? 500` — `dist-CAYyRfQ1.js:32537`.
- Leído en el adaptador de polling `vj`: `n ?? this.opts.defaultHistoryLimit ?? 500` (vía `opts.fetchBars`) — `dist-CAYyRfQ1.js:32660`.
- NO ENCONTRADO quién lo asigna. Grep `defaultHistoryLimit` en `site/assets` → solo esos 2 matches (lecturas). No aparece en `widget-B23Recap.js` ni en `LayoutSession-B8Eug2vV-DmjDyMGG.js`.

**`historyPageSize`**

- Opción del host del widget, pasada al chart: `historyPageSize: this.options.historyPageSize` dentro de `this.chart.connect({adapter, symbol, timeframe, historyLimit, historyPageSize})` — `widget-B23Recap.js:24805-24810`.
- Consumida por el chart: `this.useStreamHistory(t.adapter, t.historyPageSize)` — `LayoutSession:5101`.
- `useStreamHistory(e, t, n = !0)` → `this.history.setLoader((e, t) => i.call(r, s, a, e, t), t)` — `LayoutSession:3908-3918`.
- `pageSize` del loader: `pageSize = 500` por defecto, `setLoader(e, t = 500)` → `this.pageSize = Math.max(1, Math.floor(t))` — `LayoutSession:1898-1909`; se usa como cantidad por página: `await e(t, this.pageSize)` — `1947`. También `setHostHistoryLoader` pasa `t?.pageSize` — `3882`.
- NO ENCONTRADO valor por defecto de la opción en el propio widget: grep `historyPageSize` en `site/assets` → 2 matches (`widget-B23Recap.js:24810`, `LayoutSession-B8Eug2vV-DmjDyMGG.js:5101`).
- Relacionado (no pedido, pero same family): `historyLimit` con default 500 — `widget-B23Recap.js:24809`, `19299`; consumido como `this.config.historyLimit ?? DA` con `DA = 500` — `dist-CAYyRfQ1.js:31482`, `31371`; default del host `historyLimit: 500` — `dist-CkmDLZ_z.js:203-208`.

## 8. Campos de `SymbolInfo` obligatorios para pintar precio y sesión

**Precio**

- `minTick` → `this.priceAxis.setPriceTick(this.symbolInfo?.minTick ?? null)` — `LayoutSession:5951`.
- `pricePrecision` → `applyPricePrecision(this.symbolInfo?.pricePrecision ?? null)` (solo si `marketConfig.pricePrecision` no está definido) — `LayoutSession:5951`; `applyPricePrecision` propaga a viewport, ejes, leyenda, tooltips, alertas, trading — `LayoutSession:6937-6941`.

**Sesión**

- `timeZone` → `getExchangeTimeZone()` — `LayoutSession:5892-5894` (lee `symbolInfo.timeZone` vía helper `e?.timeZone`, `dist-CkmDLZ_z.js:255-257`); aplica en `applyExchangeZone` — `5895-5898`, sombra de sesión `sessionShading.replaceConfig({timeZone: a, ...})` — `5960-5966`, `sessionBreaks.setDayStart` — `5937-5941`, `applyStudyZone` — `5899-5906`.
- `sessions` (`start`/`end` `"HH:MM"` → minutos) → `useSymbolInfo` construye `startMinute`/`endMinute` — `LayoutSession:5948-5959`; día de referencia `v(sessions)` — `5901`, `5940`.

**Compatibilidad**

- `symbol` (identidad): `LayoutSession:5977-5984`.
- `exchange` (leyenda): `LayoutSession:5951`.
- `digits`: NO ENCONTRADO. Greps: `\bdigits\b` en `dist-CAYyRfQ1.js` → 0 matches; en `widget-B23Recap.js` → 1 match en comentario (`9410`); en `LayoutSession-B8Eug2vV-DmjDyMGG.js` → 0 matches.
- Campos de apoyo (`description`, `type`, `currency`, `logo`) se propagan en `pM` — `dist-CAYyRfQ1.js:33264-33284` — pero no son necesarios para precio ni sesión según el código revisado.

## 9. Registro de plugins de indicadores y forma del descriptor

**Registro**

- Pase desde el host: `plugins: [...e.chartOptions?.plugins ?? [], ...e.plugins ?? []]` en el constructor del chart (`new un(...)`) — `widget-B23Recap.js:22851-22877` (22875). `un` = `Wa` de `LayoutSession` (import `n as un`, `widget-B23Recap.js:175`; export `Wa as n`, `LayoutSession:8150`).
- Chart → gestor: `this.pluginManager = new Vi(this.indicatorEngine, {plugins: t.plugins})` — `LayoutSession:3464-3465`.
- Gestor `Vi` — `LayoutSession:2561-2595`:
  - hereda el registro global si `t.inheritGlobal !== !1` — `2563-2566` (global `zi()` en `2554-2556`);
  - `register(e)` / `unregister(e)` / `list()` — `2568-2576`;
  - `registerIndicator(e)` → `this.add({kind: 'indicator', plugin: e})` — `2577-2581`;
  - `add(e)` → `this.plugins.set(Ii(e), e)` y, si es indicador, `this.indicatorEngine.register(e.plugin)` — `2592-2594`.
- API pública del chart: `registerIndicator(e) { this.pluginManager.registerIndicator(e) }` — `LayoutSession:4296-4297`.
- Registro global: `Li(e)` → `Y.set(Ii(e), e)` — `LayoutSession:2546-2548`, leído por `zi()` — `2554-2556`; exportado como `Li as _` — `LayoutSession:8150`.
- NO ENCONTRADO uso desde el host: grep `registerIndicator|plugin` en `widget-B23Recap.js` → 1 match (`22875`); grep `Li\(` en `LayoutSession-B8Eug2vV-DmjDyMGG.js` → solo la definición (`2546`).
- Registro de built-ins del bundle de página: `registerIndicators()` en `dist-DRoDxpoE.js:2106-2110` (otro chunk, se cita como referencia).

**Descriptor (forma)**

- Clave del plugin por tipo: `indicator:${plugin.descriptor.id}`, `drawing:${plugin.descriptor.type}`, `chartType:${plugin.descriptor.type}`, `overlay:${plugin.descriptor.id}` — `LayoutSession:2532-2543`; `descriptor.layer ?? 'overlay'` — `2529`.
- Ejemplo real (SMA) — `dist-CAYyRfQ1.js:6298-6321`:
  ```
  descriptor = {
    id: `sma`,
    name: `Simple Moving Average`,
    placement: `overlay`,
    defaultConfig: { period: 20, source: `close` },
    shortName: `SMA`,
    inputs: { source: {source: !0}, period: {kind: `int`, min: 1} },
    plots: [{ key: `value`, title: `SMA`, color: 0 }]
  }
  ```
- Uso de esos campos: `descriptor.defaultConfig`, `descriptor.shortName`, `descriptor.inputs`, `descriptor.plots` — `LayoutSession:4783-4784`; `descriptor.placement` — `dist-CAYyRfQ1.js:16524`, `16739`.
- El plugin es una clase con `calculate(e, t)` / `update(...)` / `render(...)` — `dist-CAYyRfQ1.js:6322-6353` (SMA).

## 10. Claves de `localStorage` (dibujos, layouts, ajustes)

**Layouts**

- Por símbolo (estado completo del chart, incluye dibujos): prefijo `tcw:layout:` por defecto — `widget-B23Recap.js:22670` (`t.keyPrefix ?? 'tcw:layout:'`); uso `this.layoutKeyPrefix + e` → `chart.loadStateFromStorage(t)` / `chart.setAutoSave(t, …)` / `chart.saveState(t)` — `widget-B23Recap.js:21344-21364`; escritura real `localStorage.setItem(e, …)` — `dist-CAYyRfQ1.js:35549-35551` (`N.saveToStorage`), lectura `35552-35555`.
- Sesión de layouts del host: prefijo `tcw:layouts:` con claves `<prefijo>index` y `<prefijo>item:<id>` — `LayoutSession:7920-7947`; el host usa `dn()` (export `Wo as r`, `LayoutSession:8150`; import `r as dn`, `widget-B23Recap.js:176`) en `widget-B23Recap.js:21309`.
- Grid: `dn('tcw:grid-layouts:')` → `tcw:grid-layouts:index` y `tcw:grid-layouts:item:<id>` — `widget-B23Recap.js:26389` + `LayoutSession:7920-7947`.

**Ajustes**

- `tcw:chart-settings` (si `persistSettings === true` o sin `key`) — `widget-B23Recap.js:14881-14883`; store `Vo` con `getItem/setItem` — `14892-14899`; activación desde `persistSettings` — `22672`.

**Dibujos**

- Plantillas y favoritos de dibujo: `tcw:draw-templates` — `widget-B23Recap.js:14943`; `tcw:drawing-defaults` — `14991`; `tcw:draw-favorites` — `17319`.
- Los dibujos en sí no tienen clave propia: se guardan dentro del snapshot bajo la clave de layout (`t.drawings` al restaurar — `LayoutSession:6898`; `getDrawings()` al capturar — `widget-B23Recap.js:21172`, `21232`; `saveState` → `N.saveToStorage` — `LayoutSession:6889-6893` → `dist-CAYyRfQ1.js:35549-35551`).
- NO ENCONTRADO clave dedicada a dibujos. Greps: `tcw:` en `dist-CAYyRfQ1.js` → 0 matches; lista completa de `tcw:` en `widget-B23Recap.js` (28 matches) no incluye ninguna clave de dibujos individual; grep `persistDrawings|drawingStorage|storageKey.*draw` en `widget-B23Recap.js` → 0 matches.

**Otras claves presentes (referencia)**

- `tcw:indicator-defaults` (`widget:14745`), `tcw:indicator-templates` (`17228`), `tcw:indicator-favorites` (`22580`), `tcw:tf-favorites` (`22582`), `tcw:tf-custom` (`22583`), `tcw:chart-templates` (`21684`), `tcw:watchlists` (`12868`), `tcw:favoritesBar` (`17354`), `tcw:tape` (`18873`), `tcw:recentCommands` (`25531`), `tcw:dockWidth` (`25548`).
- Alertas: clave la decide el llamador (`saveAlerts(e)` / `loadAlerts(e)` → `alertManager.saveToStorage(e)` — `LayoutSession:6285-6289` → `dist-CAYyRfQ1.js:35023-35047`). NO ENCONTRADO caller con clave fija: grep `saveAlerts\(|loadAlerts\(` en `site/assets` → solo las definiciones (`LayoutSession:6285`, `6288`).

---

## Resumen de NO ENCONTRADO

| Punto | Resultado | Greps probados |
|---|---|---|
| Typedef/JSDoc de las opciones de `Ff` | NO ENCONTRADO | `@typedef`, `widgetOptions` en `widget-B23Recap.js` |
| Quién asigna `defaultHistoryLimit` | NO ENCONTRADO (solo lecturas) | `defaultHistoryLimit` en `site/assets` → 2 matches (`dist:32537`, `dist:32660`) |
| Caller de `connectExecution(` | NO ENCONTRADO fuera de `LayoutSession` | `connectExecution\(` en `site/assets` → 4 matches, todos `LayoutSession:5215,5217,5266,7008` |
| Campo `digits` de SymbolInfo | NO ENCONTRADO | `\bdigits\b` en `dist` (0), `widget` (1 comentario), `LayoutSession` (0) |
| Clave `localStorage` propia de dibujos | NO ENCONTRADO | `tcw:` en `dist` (0); `persistDrawings|drawingStorage|storageKey.*draw` en `widget` (0) |
| Uso de `registerIndicator` / `Li` desde el host | NO ENCONTRADO | `registerIndicator|plugin` en `widget` (1 match: 22875); `Li\(` en `LayoutSession` (solo def. 2546) |
| Valor por defecto de `historyPageSize` en el widget | NO ENCONTRADO | `historyPageSize` en `site/assets` → 2 matches (`widget:24810`, `LayoutSession:5101`) |
| Clave fija de alertas | NO ENCONTRADO | `saveAlerts\(|loadAlerts\(` en `site/assets` → solo defs (`6285`, `6288`) |
