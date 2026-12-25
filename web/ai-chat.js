// web/ai-chat.js — Chat K4ND3L AI como página del dock lateral.
// Usa /api/ai/chat (bridge -> Omniroute) y contexto real del gráfico cuando aplica.

import { buildChartContext } from './ai-context.js?v=1';

const STYLE_ID = 'k4nd3l-ai-style';
const STORAGE_KEY = 'k4nd3l.ai.chat';
const CHATS_KEY = 'k4nd3l.ai.chats';
const ACTIVE_CHAT_KEY = 'k4nd3l.ai.activeChatId';

const CHAT_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" class="tc-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path><path d="M8 9h8M8 13h5"></path></svg>`;

function ensureStyle() {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `
  .kai-root { display: flex; flex-direction: column; height: 100%; min-height: 0; background: #000000; color: #ffffff; }
  .kai-top {
    display: flex; align-items: center; justify-content: space-between; gap: 8px;
    padding: 8px 12px; border-bottom: 1px solid #1a1a1a;
  }
  .kai-sub {
    font: 12px/1.3 system-ui, -apple-system, sans-serif; color: #ffffff; opacity: .75;
    min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  }
  .kai-clear {
    padding: 4px 8px; border-radius: 8px; border: 1px solid #242424; background: transparent;
    color: #ffffff; font: 11px/1 system-ui, -apple-system, sans-serif; cursor: pointer; opacity: .85;
  }
  .kai-clear:hover { border-color: #003399; opacity: 1; }

  .kai-head-btn {
    width: 28px; height: 28px; border-radius: 8px; border: 1px solid transparent;
    background: transparent; color: #ffffff; cursor: pointer; display: inline-flex;
    align-items: center; justify-content: center; padding: 0; margin-right: 4px;
  }
  .kai-head-btn:hover { border-color: #003399; background: rgba(0,51,153,.18); }
  .kai-head-btn svg { width: 14px; height: 14px; stroke: currentColor; fill: none; stroke-width: 1.75; }
  .kai-head-spacer { margin-left: auto; display: inline-flex; align-items: center; }
  .tcw-dock.kai-expanded .tcw-dock-panel { width: min(720px, calc(100vw - 72px)) !important; }
  .tcw-dock.kai-expanded { --tcw-dock-w: min(720px, calc(100vw - 72px)); }

  .kai-history {
    display: none; flex-direction: column; border-bottom: 1px solid #1a1a1a;
    background: #050505; max-height: 45%; min-height: 120px;
  }
  .kai-history.open { display: flex; }
  .kai-history-head {
    padding: 10px 12px; font: 600 12px/1.2 system-ui, -apple-system, sans-serif;
    color: #ffffff; border-bottom: 1px solid #1a1a1a;
  }
  .kai-history-list { overflow-y: auto; padding: 8px; display: flex; flex-direction: column; gap: 6px; }
  .kai-chat-item {
    display: flex; gap: 8px; align-items: flex-start; padding: 10px; border-radius: 10px;
    border: 1px solid #1a1a1a; background: #0a0a0a; cursor: pointer;
  }
  .kai-chat-item:hover { border-color: #003399; }
  .kai-chat-item.active { border-color: #003399; background: rgba(0,51,153,.10); }
  .kai-chat-meta { flex: 1; min-width: 0; }
  .kai-chat-title { font: 600 12px/1.3 system-ui, -apple-system, sans-serif; color: #ffffff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .kai-chat-desc { font: 11px/1.35 system-ui, -apple-system, sans-serif; color: #ffffff; opacity: .72; margin-top: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .kai-chat-del {
    width: 24px; height: 24px; border-radius: 6px; border: 1px solid #242424; background: transparent;
    color: #ffffff; cursor: pointer; font-size: 12px; line-height: 1; flex: 0 0 auto;
  }
  .kai-chat-del:hover { border-color: #5a1a1a; }
  .kai-empty { padding: 12px; font: 12px/1.4 system-ui, -apple-system, sans-serif; color: #ffffff; opacity: .75; }
  .kai-actions {
    display: flex; gap: 8px; padding: 10px 12px; border-bottom: 1px solid #1a1a1a; flex-wrap: wrap;
  }
  .kai-action {
    padding: 7px 10px; border-radius: 999px; border: 1px solid #242424; background: #0a0a0a;
    color: #ffffff; font: 12px/1.2 system-ui, -apple-system, sans-serif; cursor: pointer;
    transition: border-color .15s ease, background .15s ease;
  }
  .kai-action:hover { border-color: #003399; background: #0f0f0f; }

  .kai-msgs {
    flex: 1; min-height: 0; overflow-y: auto; padding: 14px 12px; display: flex; flex-direction: column; gap: 10px;
    scroll-behavior: smooth;
  }
  .kai-msg {
    max-width: 92%; padding: 10px 12px; border-radius: 14px;
    font: 13px/1.6 system-ui, -apple-system, sans-serif;
    border: 1px solid #1f1f1f; animation: kai-msg-in .16s ease-out;
    word-wrap: break-word; overflow-wrap: break-word;
  }
  @keyframes kai-msg-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
  .kai-msg.user { align-self: flex-end; background: #003399; color: #ffffff; border-color: #003399; border-bottom-right-radius: 6px; }
  .kai-msg.assistant { align-self: stretch; max-width: 100%; background: #0a0a0a; color: #ffffff; border-bottom-left-radius: 6px; }
  .kai-msg.error { align-self: stretch; max-width: 100%; background: #0a0a0a; color: #ffffff; border-color: #5a1a1a; }
  .kai-msg.meta { align-self: center; max-width: 100%; background: transparent; color: #ffffff; opacity: .8; border: none; font-size: 12px; padding: 6px 8px; text-align: center; }

  .kai-msg p { margin: 0 0 8px 0; }
  .kai-msg p:last-child { margin-bottom: 0; }
  .kai-msg ul, .kai-msg ol { margin: 6px 0 8px 18px; padding: 0; }
  .kai-msg li { margin: 4px 0; }
  .kai-msg code { background: rgba(255,255,255,.08); padding: 1px 5px; border-radius: 5px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.92em; }
  .kai-msg pre { background: #050505; border: 1px solid #1f1f1f; padding: 10px; border-radius: 8px; overflow-x: auto; margin: 8px 0; }
  .kai-msg pre code { background: transparent; padding: 0; }
  .kai-msg strong { font-weight: 600; color: #ffffff; }
  .kai-msg h1, .kai-msg h2, .kai-msg h3, .kai-msg h4 { margin: 10px 0 6px 0; font-weight: 700; line-height: 1.3; color: #ffffff; }
  .kai-msg h1 { font-size: 16px; }
  .kai-msg h2 { font-size: 15px; }
  .kai-msg h3, .kai-msg h4 { font-size: 14px; }
  .kai-msg hr { border: 0; border-top: 1px solid #2a2a2a; margin: 10px 0; }
  .kai-table-wrap { width: 100%; overflow-x: auto; margin: 10px 0 12px 0; border: 1px solid #1f1f1f; border-radius: 10px; background: #050505; }
  .kai-msg table { width: 100%; border-collapse: separate; border-spacing: 0; min-width: 320px; font-size: 12px; line-height: 1.45; }
  .kai-msg th, .kai-msg td { padding: 9px 10px; border-bottom: 1px solid #1a1a1a; text-align: left; vertical-align: top; }
  .kai-msg th { background: #0f0f0f; color: #ffffff; font-weight: 700; white-space: nowrap; border-bottom: 1px solid #003399; }
  .kai-msg tr:last-child td { border-bottom: none; }
  .kai-msg tbody tr:nth-child(even) td { background: rgba(255,255,255,.02); }
  .kai-msg tbody tr:hover td { background: rgba(0,51,153,.12); }
  .kai-msg td:first-child, .kai-msg th:first-child { min-width: 120px; }

  .kai-typing {
    align-self: flex-start; background: #0a0a0a; border: 1px solid #1f1f1f; border-radius: 14px;
    border-bottom-left-radius: 6px; padding: 10px 12px; display: none; gap: 5px; align-items: center;
    margin: 0 12px 4px 12px;
  }
  .kai-typing.show { display: inline-flex; }
  .kai-dot {
    width: 7px; height: 7px; border-radius: 50%; background: #ffffff; opacity: .35;
    animation: kai-bounce 1.2s infinite ease-in-out;
  }
  .kai-dot:nth-child(2) { animation-delay: .15s; }
  .kai-dot:nth-child(3) { animation-delay: .3s; }
  @keyframes kai-bounce { 0%, 80%, 100% { transform: translateY(0); opacity: .35; } 40% { transform: translateY(-4px); opacity: .95; } }

  .kai-input-wrap {
    border-top: 1px solid #1a1a1a; padding: 10px; display: flex; gap: 8px; align-items: flex-end;
    background: #000000;
  }
  .kai-input {
    flex: 1; min-width: 0; resize: none; min-height: 42px; max-height: 150px;
    padding: 10px 11px; border-radius: 12px; border: 1px solid #242424; background: #0a0a0a; color: #ffffff;
    font: 13px/1.45 system-ui, -apple-system, sans-serif; outline: none;
    transition: border-color .15s ease;
  }
  .kai-input:focus { border-color: #003399; }
  .kai-input::placeholder { color: rgba(255,255,255,.45); }
  .kai-send {
    height: 42px; min-width: 42px; padding: 0 12px; border-radius: 12px; border: 1px solid #003399;
    background: #003399; color: #ffffff; cursor: pointer; font: 600 13px/1 system-ui, -apple-system, sans-serif;
    transition: filter .15s ease, transform .1s ease;
  }
  .kai-send:hover { filter: brightness(1.12); }
  .kai-send:active { transform: scale(.98); }
  .kai-send:disabled { opacity: .55; cursor: default; filter: none; transform: none; }
  `;
  document.head.appendChild(style);
}

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderMarkdown(text) {
  const codeBlocks = [];
  let s = String(text ?? '').replace(/\r\n/g, '\n');

  // Bloques de código
  s = s.replace(/```([\s\S]*?)```/g, (_, code) => {
    const idx = codeBlocks.length;
    codeBlocks.push(`<pre><code>${escapeHtml(code.trim())}</code></pre>`);
    return `@@CODEBLOCK_${idx}@@`;
  });

  // Escapar HTML
  s = escapeHtml(s);

  // Inline code
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  // Negrita y cursiva
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^\*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');

  // Encabezados
  s = s.replace(/^#### (.+)$/gm, '<h4>$1</h4>');
  s = s.replace(/^### (.+)$/gm, '<h3>$1</h3>');
  s = s.replace(/^## (.+)$/gm, '<h2>$1</h2>');
  s = s.replace(/^# (.+)$/gm, '<h1>$1</h1>');

  // Separador horizontal
  s = s.replace(/^\s*---+\s*$/gm, '<hr>');

  const lines = s.split('\n');
  const out = [];
  let listMode = null; // 'ul' | 'ol'
  let inTable = false;
  let tableRows = [];

  const flushList = () => {
    if (listMode) { out.push(`</${listMode}>`); listMode = null; }
  };

  const isTableLine = (line) => /^\s*\|.*\|\s*$/.test(line);
  const isTableSep = (line) => /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(line) && line.includes('-');

  const flushTable = () => {
    if (!inTable) return;
    const rows = tableRows.filter((r) => !isTableSep(r));
    if (rows.length) {
      const parseRow = (row) => row.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
      const header = parseRow(rows[0]);
      const body = rows.slice(1).map(parseRow);
      out.push('<div class="kai-table-wrap"><table><thead><tr>');
      for (const cell of header) out.push(`<th>${cell}</th>`);
      out.push('</tr></thead><tbody>');
      for (const row of body) {
        out.push('<tr>');
        for (let i = 0; i < header.length; i++) out.push(`<td>${row[i] ?? ''}</td>`);
        out.push('</tr>');
      }
      out.push('</tbody></table></div>');
    }
    inTable = false;
    tableRows = [];
  };

  for (const line of lines) {
    if (isTableLine(line)) {
      flushList();
      inTable = true;
      tableRows.push(line);
      continue;
    }
    if (inTable) flushTable();

    const ul = line.match(/^\s*[-*]\s+(.*)$/);
    const ol = line.match(/^\s*\d+[.)]\s+(.*)$/);
    if (ul) {
      if (listMode !== 'ul') { flushList(); out.push('<ul>'); listMode = 'ul'; }
      out.push(`<li>${ul[1]}</li>`);
      continue;
    }
    if (ol) {
      if (listMode !== 'ol') { flushList(); out.push('<ol>'); listMode = 'ol'; }
      out.push(`<li>${ol[1]}</li>`);
      continue;
    }
    flushList();
    out.push(line);
  }
  flushList();
  if (inTable) flushTable();

  s = out.join('\n');

  s = s
    .split(/\n{2,}/)
    .map((block) => {
      const b = block.trim();
      if (!b) return '';
      if (
        b.startsWith('<ul>') || b.startsWith('<ol>') || b.startsWith('<pre>') ||
        b.startsWith('<h1>') || b.startsWith('<h2>') || b.startsWith('<h3>') || b.startsWith('<h4>') ||
        b.startsWith('<hr>') || b.startsWith('<div class="kai-table-wrap">')
      ) return b;
      // Si contiene bloques ya formateados, no envolver todo en <p>
      if (/<\/(ul|ol|pre|table|div|h1|h2|h3|h4)>/.test(b) || /<(hr)>/.test(b)) return b;
      return `<p>${b.replace(/\n/g, '<br>')}</p>`;
    })
    .filter(Boolean)
    .join('');

  s = s.replace(/@@CODEBLOCK_(\d+)@@/g, (_, i) => codeBlocks[Number(i)] || '');
  return s;
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function loadChats() {
  try {
    const raw = localStorage.getItem(CHATS_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    if (Array.isArray(arr) && arr.length) return arr;
  } catch (_) {}
  // Migración desde el formato antiguo (un solo chat)
  try {
    const rawOld = localStorage.getItem(STORAGE_KEY);
    const oldMsgs = rawOld ? JSON.parse(rawOld) : [];
    if (Array.isArray(oldMsgs) && oldMsgs.length) {
      const chat = {
        id: uid(),
        title: oldMsgs.find((m) => m.role === 'user')?.content?.slice(0, 42) || 'Chat 1',
        description: 'Conversación migrada',
        messages: oldMsgs.slice(-30),
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      localStorage.setItem(CHATS_KEY, JSON.stringify([chat]));
      localStorage.setItem(ACTIVE_CHAT_KEY, chat.id);
      return [chat];
    }
  } catch (_) {}
  return [];
}

function saveChats(chats) {
  try { localStorage.setItem(CHATS_KEY, JSON.stringify(chats.slice(0, 30))); } catch (_) {}
}

function getActiveChatId() {
  try { return localStorage.getItem(ACTIVE_CHAT_KEY) || ''; } catch (_) { return ''; }
}
function setActiveChatId(id) {
  try { localStorage.setItem(ACTIVE_CHAT_KEY, id); } catch (_) {}
}

function newChatObject() {
  const n = new Date();
  const hh = String(n.getHours()).padStart(2, '0');
  const mm = String(n.getMinutes()).padStart(2, '0');
  return {
    id: uid(),
    title: `Nuevo chat ${hh}:${mm}`,
    description: 'Sin mensajes aún',
    messages: [],
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
}

function chatDescription(messages, chartContext) {
  const symbol = chartContext?.symbol || '';
  const tf = chartContext?.timeframe || '';
  const lastUser = [...messages].reverse().find((m) => m.role === 'user')?.content || '';
  const base = symbol && tf ? `${symbol} ${tf}` : 'Chat general';
  const tail = lastUser ? ` · ${lastUser.slice(0, 40)}` : '';
  return (base + tail).slice(0, 80);
}

async function askAI(messages, chartContext) {
  const resp = await fetch('/api/ai/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, chartContext, stream: false }),
  });
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok || !data.ok) {
    throw new Error(data.error || `Error HTTP ${resp.status}`);
  }
  return data.reply || '';
}

function autoGrow(textarea) {
  textarea.style.height = 'auto';
  textarea.style.height = Math.min(textarea.scrollHeight, 150) + 'px';
}

export function initAiChat() {
  ensureStyle();

  const root = el('div', 'kai-root');
  root.innerHTML = `
    <div class="kai-top">
      <div class="kai-sub">Asistente de trading</div>
      <button type="button" class="kai-clear" title="Limpiar conversación actual">Limpiar</button>
    </div>
    <div class="kai-history">
      <div class="kai-history-head">Conversaciones guardadas</div>
      <div class="kai-history-list"></div>
    </div>
    <div class="kai-actions">
      <button type="button" class="kai-action" data-prompt="Analiza las últimas 50 velas y dame el contexto más importante.">Analizar 50 velas</button>
      <button type="button" class="kai-action" data-prompt="Detecta la estructura de mercado actual: tendencia, rango, BOS o CHOCH.">Estructura</button>
      <button type="button" class="kai-action" data-prompt="Lee la última vela: tamaño, cuerpo, mechas y qué significa.">Última vela</button>
    </div>
    <div class="kai-msgs"></div>
    <div class="kai-typing" aria-hidden="true"><span class="kai-dot"></span><span class="kai-dot"></span><span class="kai-dot"></span></div>
    <div class="kai-input-wrap">
      <textarea class="kai-input" rows="1" placeholder="Escribe un mensaje..."></textarea>
      <button type="button" class="kai-send">Enviar</button>
    </div>
  `;

  const msgsEl = root.querySelector('.kai-msgs');
  const input = root.querySelector('.kai-input');
  const sendBtn = root.querySelector('.kai-send');
  const subEl = root.querySelector('.kai-sub');
  const typingEl = root.querySelector('.kai-typing');
  const clearBtn = root.querySelector('.kai-clear');
  const historyEl = root.querySelector('.kai-history');
  const historyListEl = root.querySelector('.kai-history-list');

  let chats = loadChats();
  let activeId = getActiveChatId();
  let active = chats.find((c) => c.id === activeId) || chats[0] || null;
  if (!active) {
    active = newChatObject();
    chats.unshift(active);
    saveChats(chats);
  }
  activeId = active.id;
  setActiveChatId(activeId);
  let loading = false;

  const scrollDown = () => { requestAnimationFrame(() => { msgsEl.scrollTop = msgsEl.scrollHeight; }); };

  const persist = () => {
    active.updatedAt = Date.now();
    chats = [active, ...chats.filter((c) => c.id !== active.id)].slice(0, 30);
    saveChats(chats);
    setActiveChatId(active.id);
  };

  const renderHistory = () => {
    historyListEl.replaceChildren();
    if (!chats.length) {
      historyListEl.appendChild(el('div', 'kai-empty', 'No hay conversaciones guardadas.'));
      return;
    }
    for (const chat of chats) {
      const item = el('div', `kai-chat-item${chat.id === active.id ? ' active' : ''}`);
      const meta = el('div', 'kai-chat-meta');
      meta.appendChild(el('div', 'kai-chat-title', chat.title || 'Chat'));
      meta.appendChild(el('div', 'kai-chat-desc', chat.description || 'Sin descripción'));
      const del = el('button', 'kai-chat-del', 'x');
      del.type = 'button';
      del.title = 'Eliminar chat';
      del.addEventListener('click', (e) => {
        e.stopPropagation();
        chats = chats.filter((c) => c.id !== chat.id);
        if (active.id === chat.id) {
          active = chats[0] || newChatObject();
          if (!chats.find((c) => c.id === active.id)) chats.unshift(active);
          activeId = active.id;
          setActiveChatId(activeId);
        }
        saveChats(chats);
        render();
        renderHistory();
      });
      item.addEventListener('click', () => {
        active = chat;
        activeId = chat.id;
        setActiveChatId(activeId);
        historyEl.classList.remove('open');
        render();
        renderHistory();
      });
      item.appendChild(meta);
      item.appendChild(del);
      historyListEl.appendChild(item);
    }
  };

  const render = () => {
    msgsEl.replaceChildren();
    const messages = active.messages || [];
    if (messages.length === 0) {
      msgsEl.appendChild(el('div', 'kai-msg meta', 'Pregúntame lo que necesites. Puedo analizar el gráfico o responder como chat normal.'));
    }
    for (const m of messages) {
      const node = el('div', `kai-msg ${m.role === 'user' ? 'user' : m.role === 'error' ? 'error' : 'assistant'}`);
      if (m.role === 'assistant') {
        node.innerHTML = renderMarkdown(m.content);
      } else {
        node.textContent = m.content;
      }
      msgsEl.appendChild(node);
    }
    scrollDown();
  };

  const setLoading = (v) => {
    loading = v;
    sendBtn.disabled = v;
    sendBtn.textContent = v ? '...' : 'Enviar';
    typingEl.classList.toggle('show', v);
    scrollDown();
  };

  const updateSub = () => {
    try {
      const ctx = buildChartContext(1);
      subEl.textContent = `${ctx.symbol} · ${ctx.timeframe} · contexto de 50 velas listo`;
    } catch (_) {
      subEl.textContent = 'Asistente de trading';
    }
  };

  const createNewChat = () => {
    active = newChatObject();
    activeId = active.id;
    chats = [active, ...chats.filter((c) => c.id !== active.id)];
    saveChats(chats);
    setActiveChatId(activeId);
    historyEl.classList.remove('open');
    render();
    renderHistory();
    input.focus();
  };

  const send = async (text) => {
    const content = (text || input.value || '').trim();
    if (!content || loading) return;
    input.value = '';
    autoGrow(input);

    const isFirst = (active.messages || []).filter((m) => m.role === 'user').length === 0;
    if (isFirst) {
      active.title = content.slice(0, 42);
    }

    active.messages.push({ role: 'user', content });
    persist();
    render();
    renderHistory();
    setLoading(true);
    updateSub();

    let context;
    try {
      context = buildChartContext(50);
    } catch (err) {
      context = { error: String(err?.message || err), candles: [] };
    }
    active.description = chatDescription(active.messages, context);
    persist();
    renderHistory();

    try {
      const reply = await askAI(
        active.messages.filter((m) => m.role === 'user' || m.role === 'assistant').map((m) => ({ role: m.role, content: m.content })),
        context,
      );
      active.messages.push({ role: 'assistant', content: reply });
      active.description = chatDescription(active.messages, context);
      persist();
    } catch (err) {
      active.messages.push({ role: 'error', content: `Error: ${err.message}` });
      persist();
    } finally {
      setLoading(false);
      render();
      renderHistory();
    }
  };

  sendBtn.addEventListener('click', () => send());
  input.addEventListener('input', () => autoGrow(input));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  });
  root.querySelectorAll('.kai-action').forEach((btn) => {
    btn.addEventListener('click', () => send(btn.getAttribute('data-prompt') || ''));
  });
  clearBtn.addEventListener('click', () => {
    active.messages = [];
    active.description = 'Sin mensajes aún';
    persist();
    render();
    renderHistory();
    input.focus();
  });

  render();
  renderHistory();

  const host = window.__host;
  if (host && typeof host.addDockPage === 'function') {
    const iconWrap = document.createElement('div');
    iconWrap.innerHTML = CHAT_ICON_SVG;
    host.addDockPage({
      id: 'aiChat',
      label: 'AI Chat',
      icon: iconWrap.firstElementChild,
      element: root,
      onShow: () => {
        updateSub();
        scrollDown();
        input.focus();
      },
    });

    const installHeaderButtons = () => {
      const page = document.querySelector('.tcw-dock-host-page[data-page="aiChat"]');
      const header = page?.querySelector('.tcw-dock-host-header');
      const closeBtn = header?.querySelector('.tcw-dock-host-close');
      if (!header || !closeBtn || header.querySelector('.kai-expand-btn')) return;

      const spacer = document.createElement('span');
      spacer.className = 'kai-head-spacer';

      const makeBtn = (cls, title, svg) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `kai-head-btn ${cls}`;
        b.title = title;
        b.setAttribute('aria-label', title);
        b.innerHTML = svg;
        return b;
      };

      const newBtn = makeBtn('kai-new-btn', 'Nuevo chat', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>');
      const listBtn = makeBtn('kai-list-btn', 'Historial de chats', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"></path></svg>');
      const expandBtn = makeBtn('kai-expand-btn', 'Expandir chat', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path></svg>');

      const setExpandIcon = (expanded) => {
        expandBtn.title = expanded ? 'Contraer chat' : 'Expandir chat';
        expandBtn.setAttribute('aria-label', expanded ? 'Contraer chat' : 'Expandir chat');
        expandBtn.innerHTML = expanded
          ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14h6v6M20 10h-6V4M10 14l-7 7M14 10l7-7"></path></svg>'
          : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path></svg>';
      };

      newBtn.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); createNewChat(); });
      listBtn.addEventListener('click', (e) => {
        e.preventDefault(); e.stopPropagation();
        historyEl.classList.toggle('open');
        renderHistory();
      });
      expandBtn.addEventListener('click', (e) => {
        e.preventDefault(); e.stopPropagation();
        const dock = document.querySelector('.tcw-dock');
        const expanded = !dock?.classList.contains('kai-expanded');
        dock?.classList.toggle('kai-expanded', expanded);
        setExpandIcon(expanded);
      });

      header.insertBefore(spacer, closeBtn);
      header.insertBefore(newBtn, closeBtn);
      header.insertBefore(listBtn, closeBtn);
      header.insertBefore(expandBtn, closeBtn);
    };
    installHeaderButtons();
    setTimeout(installHeaderButtons, 300);
    setTimeout(installHeaderButtons, 1000);
  } else {
    console.warn('K4ND3L AI: addDockPage no disponible');
  }

  window.__k4nd3lAI = { send, context: buildChartContext, newChat: createNewChat, chats: () => chats };
}
