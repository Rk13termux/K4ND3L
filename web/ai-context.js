// web/ai-context.js — Construye el contexto de análisis para K4ND3L AI.
// Lee las últimas 50 velas del gráfico y calcula métricas/estructura de mercado.

function safeNum(n) {
  const v = Number(n);
  return Number.isFinite(v) ? v : 0;
}

function round(v, digits = 6) {
  const f = 10 ** digits;
  return Math.round(v * f) / f;
}

function getChart() {
  return window.__tc || window.__host?.getChart?.() || null;
}

function getHost() {
  return window.__host || null;
}

function getSymbol() {
  const host = getHost();
  return host?.state?.symbol || host?.getChart?.()?.getSymbol?.() || 'UNKNOWN';
}

function getTimeframe() {
  const host = getHost();
  return host?.state?.timeframe || host?.getChart?.()?.getTimeframe?.() || 'UNKNOWN';
}

function getDigits() {
  const chart = getChart();
  const info = chart?.getSymbolInfo?.() || chart?.symbolInfo || null;
  if (info && Number.isFinite(Number(info.digits))) return Number(info.digits);
  // Heurística por precio
  const bars = chart?.getData?.() || [];
  const last = bars[bars.length - 1];
  if (!last) return 2;
  const p = String(last.close || '');
  const dot = p.indexOf('.');
  return dot >= 0 ? Math.min(8, p.length - dot - 1) : 2;
}

function enrichOne(bar, index, digits) {
  const open = safeNum(bar.open);
  const high = safeNum(bar.high);
  const low = safeNum(bar.low);
  const close = safeNum(bar.close);
  const volume = safeNum(bar.volume);
  const range = Math.max(0, high - low);
  const body = Math.abs(close - open);
  const upperWick = Math.max(0, high - Math.max(open, close));
  const lowerWick = Math.max(0, Math.min(open, close) - low);
  let direction = 'doji';
  if (close > open) direction = 'bullish';
  else if (close < open) direction = 'bearish';
  return {
    index,
    time: safeNum(bar.time),
    open: round(open, digits),
    high: round(high, digits),
    low: round(low, digits),
    close: round(close, digits),
    volume: round(volume, 4),
    range: round(range, digits),
    body: round(body, digits),
    upperWick: round(upperWick, digits),
    lowerWick: round(lowerWick, digits),
    direction,
  };
}

function mean(values) {
  if (!values.length) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

function detectSwings(candles, n = 2) {
  const swings = [];
  for (let i = n; i < candles.length - n; i++) {
    const cur = candles[i];
    let isHigh = true;
    let isLow = true;
    for (let j = 1; j <= n; j++) {
      if (!(cur.high > candles[i - j].high && cur.high > candles[i + j].high)) isHigh = false;
      if (!(cur.low < candles[i - j].low && cur.low < candles[i + j].low)) isLow = false;
    }
    if (isHigh) swings.push({ type: 'high', index: cur.index, time: cur.time, price: cur.high });
    if (isLow) swings.push({ type: 'low', index: cur.index, time: cur.time, price: cur.low });
  }
  return swings.slice(-12); // últimos swings
}

function labelStructure(swings) {
  const highs = swings.filter((s) => s.type === 'high').slice(-4);
  const lows = swings.filter((s) => s.type === 'low').slice(-4);
  const labels = [];

  for (let i = 1; i < highs.length; i++) {
    const prev = highs[i - 1].price;
    const cur = highs[i].price;
    labels.push({ at: highs[i].index, kind: cur > prev ? 'HH' : cur < prev ? 'LH' : 'EH', price: cur });
  }
  for (let i = 1; i < lows.length; i++) {
    const prev = lows[i - 1].price;
    const cur = lows[i].price;
    labels.push({ at: lows[i].index, kind: cur > prev ? 'HL' : cur < prev ? 'LL' : 'EL', price: cur });
  }

  const lastHigh = highs[highs.length - 1];
  const prevHigh = highs[highs.length - 2];
  const lastLow = lows[lows.length - 1];
  const prevLow = lows[lows.length - 2];

  let bias = 'rango';
  if (lastHigh && prevHigh && lastLow && prevLow) {
    if (lastHigh.price > prevHigh.price && lastLow.price > prevLow.price) bias = 'alcista';
    else if (lastHigh.price < prevHigh.price && lastLow.price < prevLow.price) bias = 'bajista';
  } else if (lastHigh && prevHigh) {
    bias = lastHigh.price > prevHigh.price ? 'alcista' : 'bajista';
  } else if (lastLow && prevLow) {
    bias = lastLow.price > prevLow.price ? 'alcista' : 'bajista';
  }

  return { bias, labels, lastHigh: lastHigh || null, lastLow: lastLow || null, prevHigh: prevHigh || null, prevLow: prevLow || null };
}

function detectEvents(candles, structure) {
  const events = [];
  if (candles.length < 3) return events;
  const last = candles[candles.length - 1];
  const prev = candles[candles.length - 2];
  const { lastHigh, lastLow, prevHigh, prevLow, bias } = structure;

  if (lastHigh && last.close > lastHigh.price && prev.close <= lastHigh.price) {
    events.push({ type: 'BOS_UP', detail: `Cierre sobre el último swing high (${lastHigh.price})` });
    if (bias === 'bajista') events.push({ type: 'CHOCH', detail: 'Ruptura alcista contra sesgo bajista previo' });
  }
  if (lastLow && last.close < lastLow.price && prev.close >= lastLow.price) {
    events.push({ type: 'BOS_DOWN', detail: `Cierre bajo el último swing low (${lastLow.price})` });
    if (bias === 'alcista') events.push({ type: 'CHOCH', detail: 'Ruptura bajista contra sesgo alcista previo' });
  }

  // Vela destacada (rango grande)
  const ranges = candles.map((c) => c.range);
  const avgRange = mean(ranges);
  const maxRange = Math.max(...ranges, 0);
  if (maxRange > 0 && last.range >= maxRange * 0.95) {
    events.push({ type: 'LARGE_CANDLE', detail: `La última vela tiene rango extremo (${last.range}) frente al promedio (${round(avgRange, 6)})` });
  }

  // Rechazo por mecha
  if (last.range > 0) {
    if (last.upperWick / last.range >= 0.6) events.push({ type: 'REJECTION_UP', detail: 'Rechazo superior (mecha superior dominante)' });
    if (last.lowerWick / last.range >= 0.6) events.push({ type: 'REJECTION_DOWN', detail: 'Rechazo inferior (mecha inferior dominante)' });
  }

  // Niveles de referencia
  const levels = [];
  if (lastHigh) levels.push({ kind: 'resistance', price: lastHigh.price, source: 'last_swing_high' });
  if (prevHigh && prevHigh !== lastHigh) levels.push({ kind: 'resistance', price: prevHigh.price, source: 'prev_swing_high' });
  if (lastLow) levels.push({ kind: 'support', price: lastLow.price, source: 'last_swing_low' });
  if (prevLow && prevLow !== lastLow) levels.push({ kind: 'support', price: prevLow.price, source: 'prev_swing_low' });

  return { events, levels };
}

export function buildChartContext(maxCandles = 50) {
  const chart = getChart();
  const bars = (chart?.getData?.() || []).slice(-maxCandles);
  const digits = getDigits();
  const symbol = getSymbol();
  const timeframe = getTimeframe();

  const candles = bars.map((b, i) => enrichOne(b, i - bars.length, digits));
  const ranges = candles.map((c) => c.range);
  const bodies = candles.map((c) => c.body);

  const swings = detectSwings(candles, 2);
  const structure = labelStructure(swings);
  const { events, levels } = detectEvents(candles, structure);

  const last = candles[candles.length - 1] || null;
  const prev = candles[candles.length - 2] || null;

  return {
    symbol,
    timeframe,
    digits,
    candleCount: candles.length,
    generatedAt: Date.now(),
    lastPrice: last ? last.close : null,
    lastCandle: last,
    previousCandle: prev,
    stats: {
      avgRange: round(mean(ranges), digits),
      maxRange: round(Math.max(0, ...ranges), digits),
      minRange: round(ranges.length ? Math.min(...ranges) : 0, digits),
      avgBody: round(mean(bodies), digits),
      bullishCount: candles.filter((c) => c.direction === 'bullish').length,
      bearishCount: candles.filter((c) => c.direction === 'bearish').length,
      dojiCount: candles.filter((c) => c.direction === 'doji').length,
    },
    structure: {
      bias: structure.bias,
      swings,
      labels: structure.labels,
      events,
      levels,
    },
    candles,
  };
}
