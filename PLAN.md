# PLAN — Ejecución por etapas del chart TradeCampus con MT5

Referencias: `ANALISIS.md` (reconocimiento), `AGENTS.md` (contrato verificado y correcciones).

Reglas que gobernán este plan:

- `AGENTS.md:50-52`: Analizar → `ANALISIS.md` → `PLAN.md` → ejecutar por etapas. No se pasa a la etapa siguiente sin que la anterior cumpla su criterio.
- `AGENTS.md:22`: un cambio, un commit; si no compila, no se commitea.
- Etapas 1 y 2: sondeo puro. No implementan MT5; solo registran llamadas.
- Ninguna etapa afirma nada no observado: toda afirmación de éxito tiene una evidencia verificable.

Cobertura de secciones de `ANALISIS.md`: §1 → etapas 1 y 6; §2 → 1 y 3; §3 → 1 y 3; §4 → 3; §5 → 3; §6 → 2 y 4; §7 → 1 y 3; §8 → 3; §9 → 6; §10 → 5.

---

## Etapa 1 — Sonda del contrato de datos (sondeo puro, sin MT5)

**Hueco de `ANALISIS.md` que cubre:** §2 (`ANALISIS.md:37-60`, `resolveSymbol` recibe string), §3 (`:62-71`, orden de `fetchHistoryBefore` y tercero = tiempo), §7 (`:127-142`, `historyPageSize` sin default en el widget) y §1 (`:13-35`, forma de las opciones observadas solo por lectura estática). De `HUECOS.md`: punto 1 (opciones de `Ff`).

**Trabajo:**

- Instrumentar `web/probe-adapter.js` y `web/probe-exec.js` con un registro de llamadas: cada método que el host invoque se apunta con su número de orden (`#n`), su nombre y sus argumentos completos. El timestamp lo aporta el bridge al recibir el `POST /log`; la pila (`new Error().stack`) se omite a propósito: el orden de llamadas ya lo da `#n` y las cuatro comprobaciones de abajo no la necesitan.
- El adapter de esta etapa responde con datos de prueba estáticos (barras inventadas en archivo, SymbolInfo de archivo). No hay bridge, no hay MT5, no hay red hacia el EA.
- Registrar además `Object.keys` del objeto de opciones recién pasado al constructor del host al arrancar.

**Cómo lo verifica por observación:**

- Traza en consola con una entrada por llamada real: `fetchHistory(symbol, timeframe, count)`, `fetchHistoryBefore(symbol, timeframe, before, count)`, `resolveSymbol(symbol)`, `searchSymbols(query, {signal, limit})`, `connect({adapter, symbol, timeframe, historyLimit, historyPageSize})`.
- Comprobación 1: el tercer argumento de `fetchHistoryBefore` observado es un timestamp en ms dentro del rango de tiempo de las barras ya mostradas (no un índice pequeño). Evidencia: valor numérico de la traza frente a `bar.time` de la primera barra visible.
- Comprobación 2: el primer argumento de `resolveSymbol` observado es un string (`typeof === 'string'` registrado en la traza).
- Comprobación 3: `connect()` registrado incluye `historyPageSize: 300` (valor fijado en `AGENTS.md:35`).
- Comprobación 4: la lista `Object.keys(options)` observada se vuelca en `ANALISIS.md` §1 como dato de runtime (sustituye la afirmación estática por una observada).

**Criterio de salida:** las cuatro comprobaciones tienen salida en la traza y coinciden con el contrato de `AGENTS.md:24-35`. Si alguna difiere, se corrige el contrato en `AGENTS.md` antes de continuar; no se avanza con diferencias abiertas.

---

## Etapa 2 — Sonda de la superficie de ejecución (sondeo puro, sin MT5)

**Hueco de `ANALISIS.md` que cubre:** §6 (`ANALISIS.md:104-125`), en concreto el NO ENCONTRADO de `:117` (caller de `connectExecution` fuera de `LayoutSession`) y la generación de `clientOrderId` (`:119-125`). De `HUECOS.md`: punto 2.

**Trabajo:**

- Registrar (envolver) `connectExecution` antes de que el host pueda invocarlo, para capturar quién llama, con qué argumentos y con qué pila.
- Conectar un execution adapter de registro: implementa la interfaz mínima para que `qi` emita sus comandos, y anota cada comando (`orderPlace`, `orderModify`, `orderCancel`, `positionModify`, `positionClose`, `positionReverse`, `bracketPlace`) y cada evento recibido (`orders`, `positions`, `error`, `fill`, `account`, `marginCall`, `executionChange`, `orderPlaced`, `executionError`).
- No hay bridge ni EA: las respuestas son de registro, no de ejecución real.

**Cómo lo verifica por observación:**

- Traza con `Error().stack` en la invocación de `connectExecution`: el frame llamante identifica el módulo (`web/boot.ts` propio o chunk del volcado). Evidencia esperada: una traza concreta, no una deducción.
- Traza con el argumento `e` (execution adapter) y `t` (`{brackets}`) tal y como llegan.
- Traza de `placeOrderIntent`: presencia y valor observado de `clientOrderId` con formato `tc-<marca>-<base36>-<base36>` (`ANALISIS.md:122`), y su devolución al llamador (`widget-B23Recap.js:23296`).
- Traza de eventos: `executionChange {connected: true}` observado tras la conexión (`ANALISIS.md:115`).

**Criterio de salida:** existe al menos una traza de llamante de `connectExecution` y una traza completa comando→evento para `orderPlace`. Si el llamante no aparece porque nadie lo invoca, la evidencia registrada es la ausencia (traza vacía tras usar la UI de trading) y el hueco queda cerrado como "responsabilidad del boot, sin caller en el volcado".

---

## Etapa 3 — Bridge MT5 de solo lectura

**Hueco de `ANALISIS.md` que cubre:** §3 (`:62-71`, argumentos de `fetchHistoryBefore`), §4 (`:73-87`, evento `bar` en vivo), §5 (`:89-102`, métodos opcionales: se implementan `searchSymbols` y `subscribeQuotes` y se observa que la librería funciona sin `fetchNews`/`fetchTrades`), §7 (`:135-141`, `historyPageSize = 300`), §8 (`:144-161`, campos de `SymbolInfo` para precio y sesión; `digits` no existe, `AGENTS.md:34`).

**Trabajo:**

- `bridge/`: Fastify en `127.0.0.1:8100` con `GET /candles`, `GET /symbol`, `GET /symbols`, `GET /quotes` (WS), `POST /log` (`AGENTS.md:45-48`).
- `web/adapter.ts`: `fetchHistory`, `fetchHistoryBefore(symbol, timeframe, beforeTimeMs, count)`, `resolveSymbol` (string), `searchSymbols`, `subscribeQuotes`; sin `defaultHistoryLimit` (`AGENTS.md:34`); `historyPageSize: 300` en `connect()`.
- `SymbolInfo` con los campos que la librería lee de verdad: `timezone`, `session`, `pricescale`/`minmov`, `listed_exchange`, `symbol` (`ANALISIS.md:148-161`).

**Cómo lo verifica por observación:**

- Pintado: el chart muestra velas cuyo primer y último `time`/`open`/`close` coinciden con los del terminal MT5 para el mismo símbolo y timeframe (comparación visual y por log del bridge).
- Paginación: al hacer scroll atrás, el bridge recibe `beforeTimeMs` decrecientes y `count = 300` (log de `GET /candles`); ninguna llamada con índice en lugar de tiempo.
- Sesión: la sombra de sesión y los cortes de día se pintan con el horario devuelto por `GET /symbol` (`timeZone` + `session`); evidencia: visual frente al horario de MT5.
- Precio: el eje usa los decimales de `pricescale`/`minmov`; evidencia: mismos decimales que el terminal.
- Vivo: al llegar un tick en MT5, el bridge emite por WS y el chart actualiza la barra; evidencia: traza de mensaje WS y cambio visible sin recargar.
- Red: en DevTools solo aparecen peticiones a `127.0.0.1:8100` (regla 4 de `AGENTS.md:19`).
- Opcionales: el chart arranca y opera sin `fetchNews`/`fetchTrades`/`fetchTrades` en el adapter; evidencia: consola sin errores por método ausente.

**Criterio de salida:** velas MT5 pintadas, scroll con `beforeTimeMs` y `count=300`, sesión y decimales correctos, actualización en vivo, consola sin errores, solo tráfico al bridge. `pnpm typecheck` limpio y un commit de la etapa.

---

## Etapa 4 — Ejecución real sobre MT5

**Hueco de `ANALISIS.md` que cubre:** §6 completo (`:104-125`): construcción del execution adapter, comandos/eventos de `qi`, `clientOrderId`. Usa el llamante observado en la etapa 2.

**Trabajo:**

- Adapter de ejecución sobre el bridge (`POST /ea/poll`, `POST /ea/result`, `POST /ea/rates`, códigos `10009/10016/10018/10027`, `AGENTS.md:47-48`).
- Conexión manual: `host.getChart().connectExecution(exec, { brackets: 'place' })` con `features.trading: true` (`AGENTS.md:38-39`).
- `connect`, `disconnect` y `setMultiplier` los llama la librería (`AGENTS.md:43`): el adapter solo expone esos métodos.

**Cómo lo verifica por observación:**

- Orden enviada: `orderPlace` llega al adapter con `clientOrderId` (traza), el EA la ejecuta y el evento `orderPlaced {intent, order}` vuelve con el mismo `clientOrderId` (`ANALISIS.md:125`). Evidencia: par intent→evento con id coincidente.
- La orden aparece en el terminal MT5 (comprobación visual en el historial/ordenes abiertas).
- Errores: respuesta del EA con `10016`/`10018`/`10027` se traduce en evento `executionError` con `command` y `clientOrderId` visibles (`ANALISIS.md:125`).
- Eventos de estado: `orders`, `positions`, `account` llegan tras `executionChange {connected: true}`; evidencia: traza de eventos en orden.
- `connectExecution` se invoca desde el módulo identificado en la etapa 2 (misma traza de llamante).

**Criterio de salida:** una orden completa ida y vuelta con `clientOrderId` correlacionado, estado de cuenta visible en el panel, errores del EA observables como eventos. `pnpm typecheck` limpio y un commit de la etapa.

---

## Etapa 5 — Persistencia: layouts, ajustes, dibujos y alertas

**Hueco de `ANALISIS.md` que cubre:** §10 (`ANALISIS.md:197-218`) y sus dos NO ENCONTRADO: clave propia de dibujos (`:213`) y clave fija de alertas (`:218`). De `HUECOS.md`: puntos 3 y 5.

**Trabajo:**

- Activar `persistLayouts` y `persistSettings` en las opciones del host con los prefijos documentados (`tcw:layout:`, `tcw:layouts:`).
- Dejar que el guardado de dibujos y alertas lo haga la propia librería; el trabajo de esta etapa es observar qué claves escribe, no crear claves nuevas.

**Cómo lo verifica por observación:**

- Spy de `Storage.prototype.setItem`/`getItem` durante la secuencia: dibujar una línea → esperar el debounce de 1500 ms (`widget-B23Recap.js:22670`) → guardar layout → crear una alerta → recargar la página.
- Evidencia esperada 1 (dibujos): la key escrita durante el dibujo y su contenido JSON con el campo `drawings` (p. ej. bajo `tcw:layout:<symbol>`); si aparece una key `tcw:*` no listada en `ANALISIS.md`, se registra y se añade a §10.
- Evidencia esperada 2 (alertas): la key usada al crear/cargar la alerta, con su contenido de array de alertas (`dist-CAYyRfQ1.js:35023-35047`).
- Recarga: tras recargar, el layout, los dibujos y la alerta siguen presentes (observación visual + lectura de la key).
- Ajustes: `tcw:chart-settings` presente tras cambiar un ajuste (`ANALISIS.md:207`).

**Criterio de salida:** keys observadas y anotadas en `ANALISIS.md` §10 (sustituyendo los NO ENCONTRADO por datos), persistencia confirmada tras recarga. Un commit de la etapa.

---

## Etapa 6 — Superficie de opciones e indicadores

**Hueco de `ANALISIS.md` que cubre:** §1 (`:13-35`, forma de las opciones), §9 (`:163-195`, registro de plugins y descriptor) y su NO ENCONTRADO de `:176` (uso de `registerIndicator`/`Li` desde el host). De `HUECOS.md`: puntos 1 y 4.

**Trabajo:**

- Fijar en `web/boot.ts` el objeto de opciones definitivo con las claves observadas en la etapa 1 (las que el host lee de verdad, no todas las posibles).
- Registrar un indicador propio por la vía que la etapa 1/sondeo haya mostrado: `chart.registerIndicator(descriptor)` o el registro global `Li` exportado; si ninguna vía funciona, se registra el intento y su fallo observable.
- Descriptor con la forma verificada en `ANALISIS.md:182-193`: `id`, `name`, `placement`, `defaultConfig`, `shortName`, `inputs`, `plots`.

**Cómo lo verifica por observación:**

- Opciones: cambiar `theme`, `timeframe` y `features` en el objeto de opciones y observar el efecto en la UI (tema, timeframe inicial, features ausentes). Evidencia: estado visual tras el arranque, registrado con `Object.keys` observado en la etapa 1.
- Indicador: el descriptor registrado aparece en el picker de indicadores con su `shortName` y su `id`, y al añadirlo pinta su `plots` sobre el gráfico. Evidencia: entrada visible en el picker + serie dibujada.
- Registro: `pluginManager.list()` refleja el plugin (vía el picker o la leyenda); clave `indicator:<id>` observable.
- Consola sin errores de registro (descriptor incompleto, id duplicado).

**Criterio de salida:** arranque con las opciones observadas aplicadas e indicador propio visible y funcionando. `pnpm dev` en `:8080`, consola sin errores, `pnpm typecheck` limpio, un commit de la etapa.

---

## Definición de hecho (global, `AGENTS.md:54-56`)

`pnpm dev` levanta en `:8080`, el chart pinta velas de MT5, consola sin errores, `pnpm typecheck` limpio y `git log` muestra un commit por etapa. Cada etapa anterior a la última tiene su criterio de salida documentado con la evidencia observada en el momento de cerrarla.
