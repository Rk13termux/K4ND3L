// bridge/routes/ai.mjs — Proxy de chat hacia Omniroute (OpenAI-compatible).
// Mantiene la clave en el servidor y construye el contexto para el análisis.

const DEFAULT_URL = 'http://127.0.0.1:20128/v1/chat/completions';
const DEFAULT_MODEL = 'gpt-4o-mini';

function env(name, fallback = '') {
  return (process.env[name] || fallback).toString().trim();
}

function clampMessages(messages) {
  if (!Array.isArray(messages)) return [];
  // Mantener solo los últimos mensajes y limitar tamaño por mensaje
  return messages
    .filter((m) => m && typeof m.content === 'string' && (m.role === 'user' || m.role === 'assistant'))
    .slice(-12)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 4000) }));
}

function summarizeContext(ctx) {
  if (!ctx || typeof ctx !== 'object') return 'No hay contexto de gráfico disponible.';
  const candles = Array.isArray(ctx.candles) ? ctx.candles.slice(-50) : [];
  // Compactar para no gastar tokens
  const compact = candles.map((c) => ({
    i: c.index,
    t: c.time,
    o: c.open, h: c.high, l: c.low, c: c.close,
    v: c.volume,
    rng: c.range, body: c.body, uw: c.upperWick, lw: c.lowerWick,
    dir: c.direction,
  }));
  return JSON.stringify({
    symbol: ctx.symbol,
    timeframe: ctx.timeframe,
    candleCount: compact.length,
    lastCandle: ctx.lastCandle || null,
    stats: ctx.stats || null,
    structure: ctx.structure || null,
    candles: compact,
  });
}

function buildSystemPrompt() {
  return [
    'Eres K4ND3L AI, un asistente profesional de trading integrado en la terminal K4ND3L.',
    'Tu especialidad es análisis técnico, lectura de velas, estructura de mercado, gestión de riesgo y contexto operativo.',
    '',
    'Reglas principales:',
    '- Responde primero y de forma directa a lo que el usuario pide.',
    '- Puedes conversar de forma normal cuando el usuario no pida análisis de mercado.',
    '- Cuando la pregunta sea sobre trading o sobre el gráfico, usa el contexto del gráfico (JSON) como fuente principal.',
    '- No inventes precios, velas, noticias, resultados ni datos que no estén en el contexto.',
    '- Si falta un dato para responder con precisión, dilo con claridad.',
    '- Mantén un tono profesional, claro y útil. Sin promesas de ganancias ni asesoría financiera personalizada.',
    '',
    'Cuando el usuario pida análisis de mercado/gráfico:',
    '- Analiza las últimas 50 velas disponibles (OHLC, rango, cuerpo, mechas, dirección).',
    '- Detecta estructura: HH/HL/LH/LL, rango, BOS o CHOCH, y sesgo.',
    '- Menciona velas destacadas por índice/hora y niveles clave (soporte/resistencia).',
    '- Da escenarios condicionales (si rompe X / si pierde Y) e invalidación/riesgo.',
    '- Usa formato claro con secciones solo cuando ayude; no fuerces una plantilla si el usuario pidió algo puntual.',
  ].join('\n');
}

export async function handleChat(req, body) {
  let payload;
  try {
    payload = JSON.parse(body || '{}');
  } catch (err) {
    return { status: 400, body: JSON.stringify({ ok: false, error: 'JSON inválido' }) };
  }

  const url = env('OMNIROUTE_URL', DEFAULT_URL);
  const model = env('OMNIROUTE_MODEL', DEFAULT_MODEL);
  const apiKey = env('OMNIROUTE_API_KEY', '');

  const messages = clampMessages(payload.messages);
  if (messages.length === 0) {
    return { status: 400, body: JSON.stringify({ ok: false, error: 'Falta el mensaje del usuario' }) };
  }

  const contextJson = summarizeContext(payload.chartContext);
  const system = buildSystemPrompt();

  const omnirouteBody = {
    model,
    temperature: 0.2,
    messages: [
      { role: 'system', content: system },
      {
        role: 'user',
        content:
          'Contexto actual del gráfico (JSON). Úsalo solo cuando sea relevante para la pregunta del usuario. ' +
          'Responde primero a lo que el usuario pida.\n\n' +
          contextJson,
      },
      { role: 'assistant', content: 'Contexto recibido. Responderé primero a tu solicitud y usaré los datos del gráfico cuando sea relevante.' },
      ...messages,
    ],
  };

  const headers = { 'Content-Type': 'application/json' };
  if (apiKey) headers['Authorization'] = `Bearer ${apiKey}`;

  try {
    const resp = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(omnirouteBody),
      signal: AbortSignal.timeout(120000),
    });

    const text = await resp.text();
    let data;
    try { data = JSON.parse(text); } catch (_) { data = null; }

    if (!resp.ok) {
      const msg = data?.error?.message || data?.error || text.slice(0, 300) || `HTTP ${resp.status}`;
      return { status: 502, body: JSON.stringify({ ok: false, error: `Omniroute: ${msg}` }) };
    }

    const reply = data?.choices?.[0]?.message?.content
      || data?.choices?.[0]?.text
      || (typeof data?.reply === 'string' ? data.reply : '');

    if (!reply) {
      return { status: 502, body: JSON.stringify({ ok: false, error: 'Omniroute respondió sin contenido', raw: data }) };
    }

    return { status: 200, body: JSON.stringify({ ok: true, reply, model }) };
  } catch (err) {
    const msg = err?.name === 'TimeoutError' ? 'Tiempo de espera agotado al conectar con Omniroute' : err.message;
    return { status: 502, body: JSON.stringify({ ok: false, error: msg }) };
  }
}
