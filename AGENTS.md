# TradeCampus local — fork funcional

## Objetivo
Correr el chart en localhost con datos de MT5 y órdenes a MT5. Deriv queda como fuente secundaria.

## Mapa
- `assets/dashboard.graficos-CEELbNCq.js` — página del chart, grid multi-ventana
- `assets/chart-candlestick-*.js` — render de velas, projector
- `assets/deriv-feed-hub-*.js` — cliente WS (protocolo Deriv: ticks_history/ohlc/subscribe)
- `assets/tc-indicators-*.js` — motor de indicadores (new Function, plots/fills, máx 8)
- `assets/chart-analysis-drawings-*.js` — capas ema/structure/sr, herramientas de dibujo
- `assets/LiveDrawLayer-*.js` — capa rAF para laser/pizarra
- `assets/mt5-orders-*.js` — panel de órdenes y validaciones
- `*.functions-*.js` — server functions (POST a /_serverFn/<hash>)

## Contratos que NO se cambian
- Projector: `project(t, p) -> [x,y]`, `priceAtY(y)`, `plot()`
- Indicador: `{id, name, placement, inputs, plots[], fills[], calculate(bars, inputs, ta)}`
- Bar: `{time, open, high, low, close, volume}`, time en ms
- Timeframes: 1m,5m,15m,1h,4h,1d (granularity en segundos)

## Reglas
- Todo fetch va a `http://127.0.0.1:8100` (bridge), nunca a tradecampus.app
- Sesión falsa en localStorage, sin Supabase
- No reescribas el motor de dibujo; solo su fuente de datos
- TypeScript solo en `bridge/`; el frontend se queda en JS

## Definición de hecho
Cada tarea debe compilar, servir en :8080 y mostrar velas de MT5 sin errores en consola.