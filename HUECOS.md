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
