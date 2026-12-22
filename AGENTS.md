# Proyecto: chart TradeCampus en local con MT5

## Objetivo
Correr el gráfico de tradecampus.app en localhost con datos y órdenes de MetaTrader 5.
Deriv queda como fuente secundaria, no principal.

## Mapa
- `site/` volcado crudo del sitio. SOLO LECTURA, referencia.
- `site/assets/dist-CAYyRfQ1.js` core del chart + envoltorios de adapter.
- `site/assets/widget-B23Recap.js` host del widget (clase `Ff`).
- `web/host.js` copia del host con `export { Ff as Host }` añadido al final.
- `web/` app propia: index.html, boot.ts, probe-adapter.js, probe-exec.js, host.js.
- `bridge/` servidor local Fastify en 127.0.0.1:8100.

## Reglas duras
1. Nunca editar `site/assets/*.js`. Son minificados. Solo copiar.
2. Nunca renombrar identificadores minificados (`Ff`, `un`, `pp`).
3. No sustituir la librería de gráficos. Es TradingView Charting Library empaquetada.
4. Todo fetch va a `http://127.0.0.1:8100`. Nunca a tradecampus.app ni a Deriv.
5. Sin Supabase, sin sesión, sin server functions. Sesión falsa si hace falta.
6. TypeScript solo en `web/` y `bridge/`. Nada de refactors cosméticos.
7. Un cambio, un commit. Si no compila, no se commitea.

## Contrato del adapter (verificado en ANALISIS.md)
- `fetchHistory(symbol, timeframe, count) -> Promise<Bar[]>`
- `fetchHistoryBefore(symbol, timeframe, beforeTimeMs, count) -> Promise<Bar[]>`
- `resolveSymbol(symbol) -> Promise<SymbolInfo>`  // string, no objeto
- `searchSymbols(query, {signal, limit}) -> Promise<SymbolInfo[]>`
- `subscribeQuotes(symbols, cb) -> unsubscribe`
- Bar = `{time, open, high, low, close, volume}`, time en ms
- SymbolInfo = `{symbol, ticker, name, description, listed_exchange, type,
  timezone: "UTC", session: "0000-2400:1234567",
  pricescale: 10**digits, minmov: 1, currency_code, logo_urls}`
- NO existe `digits`. NO existe `defaultHistoryLimit` para adapter propio.
- `historyPageSize` en `connect()` es el límite real de paginación. Usa 300.

## Ejecución
- Se conecta a mano: `host.getChart().connectExecution(exec, { brackets: 'place' })`
- Requiere `features.trading: true`
- Comandos de `qi`: `orderPlace`, `orderModify`, `orderCancel`, `positionModify`,
  `positionClose`, `positionReverse`, `bracketPlace`
- Eventos: `orders`, `positions`, `error`, `fill`, `account`, `marginCall`
- `connect`, `disconnect`, `setMultiplier` los llama la librería, no tú

## Protocolo MT5 (bridge)
`GET /candles`, `GET /symbol`, `GET /symbols`, `GET /quotes` (WS),
`GET /ea/poll`, `POST /ea/result`, `POST /ea/rates`, `POST /ea/symbols`, `POST /ea/heartbeat`,
`POST /log`. Códigos: 10009 ok, 10016 stops cerca, 10018 mercado cerrado, 10027 algo off.

## Flujo obligatorio
Analizar → escribir ANALISIS.md → escribir PLAN.md → ejecutar por etapas.
Nunca pasar a la etapa siguiente sin que la anterior cumpla su criterio.

## Definición de hecho
`pnpm dev` levanta en :8080, el chart pinta velas de MT5, consola sin errores,
`pnpm typecheck` limpio, y `git log` muestra un commit por etapa.
