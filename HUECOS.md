# HUECOS — Puntos sin resolver tras `ANALISIS.md` y las correcciones de `AGENTS.md`

Origen: tabla de NO ENCONTRADO de `ANALISIS.md:224-233` (8 filas).

Tres filas quedaron resueltas por las correcciones de `AGENTS.md` (se listan al final, no cuentan como hueco):

- `digits`: no existe; `SymbolInfo` usa `pricescale`/`minmov` — `AGENTS.md:31-34`.
- `defaultHistoryLimit`: no aplica a un adapter propio — `AGENTS.md:34`.
- `historyPageSize` sin default en el widget: fijado a 300 — `AGENTS.md:35`.

Quedan 5 huecos. Cada uno: por qué sigue abierto, método de sonda y evidencia esperada.

---

## Hueco 1 — Forma completa del objeto de opciones de `Ff`

- **Estado:** `ANALISIS.md:35` y fila `:226`. La forma solo se dedujo de lecturas estáticas de líneas sueltas (`ANALISIS.md:24-34`); no hay typedef/JSDoc.
- **Por qué sigue abierto:** el volcado está minificado; grep `@typedef` y `widgetOptions` en `widget-B23Recap.js` no devolvieron definición.
- **Método de sonda:**
  1. Estático: buscar sourcemaps (`*.map`) junto a `site/assets/*.js` y tipos en `web/` (`*.d.ts`, `web/host.js`).
  2. Dinámico (etapa 1 de `PLAN.md`): registrar `Object.keys` del objeto pasado al constructor del host al arrancar, más las claves que el host lee en tiempo de ejecución (`widget-B23Recap.js:22634-22740`).
- **Evidencia esperada:** una lista cerrada y observada de claves con sus valores de ejemplo en runtime (volcada en `ANALISIS.md` §1). Si existe typedef/sourcemap, su contenido textual.
- **Cierra en:** etapa 1 (`PLAN.md`), con anotación en `ANALISIS.md` §1.

## Hueco 2 — Quién invoca `connectExecution(`

- **Estado:** `ANALISIS.md:117` y fila `:228`. Grep `connectExecution\(` en `site/assets` → 4 matches, todos en `LayoutSession-B8Eug2vV-DmjDyMGG.js` (`5215`, `5217`, `5266`, `7008`); no hay caller en el volcado.
- **Por qué sigue abierto:** la corrección `AGENTS.md:38` fija que la conexión es manual (`host.getChart().connectExecution(exec, { brackets: 'place' })`), pero falta comprobar si ya existe un caller en `web/` o si hay que añadirlo en el boot.
- **Método de sonda:**
  1. Estático: grep `connectExecution` en `web/` (`boot.ts`, `host.js`, `adapter.ts`).
  2. Dinámico (etapa 2 de `PLAN.md`): envolver `connectExecution` antes de arrancar y capturar `new Error().stack` en la invocación; usar la UI de trading si nadie lo llama y registrar la traza resultante (vacía o no).
- **Evidencia esperada:** traza con el frame llamante concreto (módulo + línea), o registro explícito de que tras usar la UI de trading nadie lo invocó y la llamada la pone el boot.
- **Cierra en:** etapa 2 (`PLAN.md`), con anotación en `ANALISIS.md` §6.

## Hueco 3 — Clave de `localStorage` propia de dibujos

- **Estado:** `ANALISIS.md:213` y fila `:230`. No aparece clave dedicada: los dibujos viajan dentro del snapshot de layout (`ANALISIS.md:212`).
- **Por qué sigue abierto:** los greps fueron estáticos (`tcw:` en `dist` → 0; `persistDrawings|drawingStorage|storageKey.*draw` en `widget` → 0) y no cubren escrituras hechas en runtime por la librería.
- **Método de sonda (etapa 5 de `PLAN.md`):**
  1. Spy de `Storage.prototype.setItem`/`removeItem` antes de dibujar.
  2. Secuencia observada: dibujar una línea → esperar debounce de 1500 ms (`widget-B23Recap.js:22670`) → guardar layout → recargar.
  3. Grep complementario de `setItem` en `web/`.
- **Evidencia esperada:** la key exacta escrita durante el dibujo y su contenido JSON con el campo `drawings` (se esperada `tcw:layout:<symbol>` según `ANALISIS.md:201`, pero se registra lo que el spy devuelva, incluida una key `tcw:*` no listada).
- **Cierra en:** etapa 5 (`PLAN.md`), con anotación en `ANALISIS.md` §10.

## Hueco 4 — Registro de indicadores desde el host (`registerIndicator` / `Li`)

- **Estado:** `ANALISIS.md:176` y fila `:231`. La API existe (`LayoutSession:4296-4297`, global `Li` exportado `Li as _` en `LayoutSession:8150`), pero ningún uso desde el host aparece en el volcado.
- **Por qué sigue abierto:** grep `registerIndicator|plugin` en `widget-B23Recap.js` → 1 match (`22875`, solo el pase de `plugins`); grep `Li\(` en `LayoutSession` → solo la definición (`2546`). No se probó en runtime.
- **Método de sonda (etapa 6 de `PLAN.md`):**
  1. Estático: grep `registerIndicator|plugins` en `web/boot.ts` y `web/host.js`.
  2. Dinámico: registrar un descriptor de prueba por `chart.registerIndicator(...)` y, si falla, por el registro global `Li`; observar el picker de indicadores y `pluginManager.list()`.
- **Evidencia esperada:** el descriptor aparece en el picker con su `shortName`/`id` (clave `indicator:<id>`) y su serie se dibuja; o traza de error que indique qué campo del descriptor rechaza la librería.
- **Cierra en:** etapa 6 (`PLAN.md`), con anotación en `ANALISIS.md` §9.

## Hueco 5 — Clave fija de `localStorage` para alertas

- **Estado:** `ANALISIS.md:218` y fila `:233`. La clave la decide el llamador (`saveAlerts(e)` / `loadAlerts(e)`, `LayoutSession:6285-6289`); grep `saveAlerts\(|loadAlerts\(` en `site/assets` → solo las definiciones (`6285`, `6288`).
- **Por qué sigue abierto:** falta el caller concreto y su string de clave; puede estar en `web/` o no existir si el host no persiste alertas.
- **Método de sonda (etapa 5 de `PLAN.md`):**
  1. Spy de `localStorage.setItem` mientras se crea una alerta desde la UI y otra al recargar.
  2. Grep `saveAlerts|loadAlerts` en `web/`.
- **Evidencia esperada:** la key exacta usada al crear y al cargar alertas con su contenido (array de alertas según `dist-CAYyRfQ1.js:35023-35047`), o la constatación observada de que sin caller del host no se escribe ninguna key de alertas.
- **Cierra en:** etapa 5 (`PLAN.md`), con anotación en `ANALISIS.md` §10.

---

## Filas ya resueltos por las correcciones de `AGENTS.md` (no son hueco)

| Fila de `ANALISIS.md` | Corrección | Evidencia |
|---|---|---|
| `digits` (`:160`, tabla `:229`) | No existe `digits`; se usa `pricescale = 10**digits`, `minmov` | `AGENTS.md:31-34` |
| `defaultHistoryLimit` (`:133`, tabla `:227`) | No existe `defaultHistoryLimit` para adapter propio | `AGENTS.md:34` |
| Default de `historyPageSize` (`:141`, tabla `:232`) | Es el límite real de paginación; usar 300 | `AGENTS.md:35` |

## Hueco 0 — Contrato congelado de los probes (ETAPA 3)

Estado: **CONGELADO** — extraído literalmente de `web/probe-adapter.js` y `web/probe-exec.js` (etapas 1-2). Estos son los métodos, firmas y eventos exactos que el adapter de producción debe replicar. No se modifica sin actualizar también los probes y el HUECOS.md.

### Adaptador de datos (probe-adapter.js)

**Métodos y firmas:**

- `fetchHistory(symbol: string, timeframe: string, count: number) => Promise<Bar[]>` — loguea `#n ADAPTER:fetchHistory symbol timeframe count`
- `fetchHistoryBefore(symbol: string, timeframe: string, before: number, count: number) => Promise<Bar[]>` — tercer argumento es timestamp en ms, cuarto es count; loguea `#n ADAPTER:fetchHistoryBefore symbol timeframe before count`
- `resolveSymbol(symbol: string) => SymbolInfo` — recibe string, devuelve objeto con campos AGENTS (`symbol`, `ticker`, `name`, `description`, `listed_exchange`, `type`, `timezone: "UTC"`, `session: "0000-2400:1234567"`, `pricescale: 10**digits`, `minmov: 1`, `currency_code: "USD"`, `logo_urls: {}`) + campos internos (`exchange: "SYNTH"`, `timeZone: "UTC"`, `sessions: [{start: "00:00", end: "23:59"}]`, `minTick: 1/10**digits`, `pricePrecision: digits`, `basePrice`, `priceSteps: [{from: 0, step: 0.00001}]`, `contractMultiplier: 100000`, `volumeUnit: 0.01`)
- `searchSymbols(query: string, opts: {limit?: number}) => SymbolInfo[]` — loguea `#n ADAPTER:searchSymbols query opts`, usa `opts?.limit ?? 20`
- `subscribeQuotes(symbols: string[], cb: (tick) => void) => unsubscribe` — no-op, loguea `#n ADAPTER:subscribeQuotes symbols typeof cb`
- `connect(config: {symbol: string, timeframe: string, historyLimit?: number, historyPageSize?: number}) => Promise<void>` — loguea `#n ADAPTER:connect config`, inicia emisión de velas cada segundo, emite `connectionChange` (connected/disconnected)
- `disconnect() => Promise<void>` — loguea `#n ADAPTER:disconnect`, para emisión
- `on(type: string, handler: (event: {type, data, timestamp}) => void) => void` — loguea `#n ADAPTER:on type`, registra listener
- `off(type: string, handler: (event: {type, data, timestamp}) => void) => void` — loguea `#n ADAPTER:off type`, elimina listener
- `emit(type: string, data) => void` — loguea `#n ADAPTER:emit type data`, emite a todos los listeners

**Eventos emitidos (con payload):**

- `bar {bar: {time, open, high, low, close, volume}, closed: boolean}` — cada segundo, última vela con `closed: false`, anterior con `closed: true`
- `connectionChange {state: "connected" | "disconnected", timestamp}` — al conectar/desconectar
- `error {message: string}` — en caso de fallo

**Datos sintéticos:** deterministas por hash(symbol) + sin(time); `timeframeMs` soporta `m/h/d/w`; default 5m (300000 ms) si formato no reconocido.

### Adapter de ejecución (probe-exec.js)

**Métodos y firmas:**

- `connect(config) => Promise<void>` — loguea `#n EXEC:connect config`
- `disconnect() => void` — loguea `#n EXEC:disconnect`
- `setMultiplier(m: number, symbol: string) => void` — loguea `#n EXEC:setMultiplier multiplier symbol`
- `placeOrder(order: {clientOrderId?, symbol?, side?, type?, volume?, price?, sl?, tp?, comment?}, meta: {clientOrderId?, symbol?}) => Promise<{orderId: string}>` — asíncrona 300 ms, devuelve `{orderId}`; `clientOrderId` se genera si no viene en meta; loguea `#n EXEC:placeOrder order meta`
- `cancelOrder(orderId: string) => void` — loguea `#n EXEC:cancelOrder orderId`
- `modifyOrder(orderId: string, newPrice: number, newQuantity?: number) => void` — loguea `#n EXEC:modifyOrder orderId newPrice newQuantity`
- `modifyPosition(positionId: string, newPrice: number, newQuantity: number) => void` — loguea `#n EXEC:modifyPosition positionId newPrice newQuantity`
- `closePosition(positionId: string) => void` — loguea `#n EXEC:closePosition positionId`
- `reversePosition(positionData: object) => void` — loguea `#n EXEC:reversePosition positionData`
- `placeBracket(order, meta) => void` — loguea `#n EXEC:placeBracket order meta`
- `getPositions() => Promise<{id, symbol, side, quantity, entryPrice}[]>` — loguea `#n EXEC:getPositions`, devuelve `[]`
- `getOrders() => Promise{id, symbol, side, type, price, quantity}[]` — loguea `#n EXEC:getOrders`, devuelve `[]`
- `getAccount() => Promise{balance, equity, freeMargin} | null` — loguea `#n EXEC:getAccount`, devuelve `null`
- `getBidAsk() => {bid: number, ask: number}` — loguea `#n EXEC:getBidAsk`, devuelve `{bid: 1.1, ask: 1.1002}`

**Eventos de qi (suscritos vía `on`):**

- `orders` — el adapter emite esta tipo y el chart lo consume
- `positions` — el adapter emite esta tipo y el chart lo consume
- `error` — el adapter emite esta tipo con `{message, code?, command?, clientOrderId?}`
- `fill` — el adapter emite esta tipo con `{orderId, quantity, price, timestamp}`
- `account` — el adapter emite esta tipo con `{balance, equity, freeMargin}`
- `marginCall` — el adapter emite esta tipo con `{marginLevel}`

**Métodos `on`/`off`/`emit`:**

- `on(event: string, handler: (event: {type, data, timestamp}) => void) => void` — para qi: suscribe `orders|positions|error|fill|account|marginCall`
- `off(event: string, handler: (event: {type, data, timestamp}) => void) => void` — para qi: da de baja el listener
- `emit(event: string, data) => void` — para qi: publica el evento a los listeners suscritos

### boot.ts

- `window.__tc = host.getChart()` — expone el chart para la consola
- `window.__emit = (n: string, p: any) => exec.emit(n, p)` — función de ayuda desde la consola
- `chart.connectExecution(exec, {brackets: 'place'})` — conexión manual de ejecución, exige `features.trading: true`
- `historyPageSize: 300` — límite real de paginación

### Criterio de aceptación (frozen contract)

- fetchHistory/fetchHistoryBefore logs contienen `#n`, nombre, 3-4 argumentos en orden
- resolveSymbol devuelve object con priceSteps, contractMultiplier, volumeUser tal cual
- connect(config) emite connectionChange + empieza velas cada segundo
- on/off/emit en adapter data y adapter ejecución siguen el patrón `#n ADAPTER/EXEC:nombre args`
- placeOrder devuelve {orderId} tras 300 ms simulados
- Ningún método inventa firmas o argumentos; todos coinciden con los probes
