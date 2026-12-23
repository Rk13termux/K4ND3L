// web/positions-panel.js — Panel de posiciones integrado en la barra lateral.
// Usa la estructura y clases nativas del dock (.tcw-dock-panel > .tcw-dock-page)
// para que se vea como una página más del host, con SL/TP editables y cierre.
import { addDockButton, ICONS } from './dock.js';

const STYLE_ID = 'tcwp-style';

function ensureStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
    .tcwp-host { position: fixed; top: 41px; right: 43px; bottom: 41px; width: 263px;
      z-index: 2147482000; display: none; pointer-events: none; }
    .tcwp-host.open { display: block; }
    .tcwp-host > .tcw-dock-panel { height: 100%; pointer-events: auto; }
    .tcwp-list { overflow-y: auto; padding: 6px; flex: 1; }
    .tcwp-row { display: grid; grid-template-columns: 1fr auto; gap: 4px 8px;
      padding: 8px; border-radius: 8px; margin-bottom: 4px; background: rgba(255,255,255,.03); }
    .tcwp-sym { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .tcwp-meta { color: #7d8590; font-size: 11px; grid-column: 1 / -1; }
    .tcwp-pnl.up { color: #26a69a; } .tcwp-pnl.down { color: #ef5350; }
    .tcwp-fields { display: flex; gap: 6px; align-items: center; grid-column: 1 / -1; }
    .tcwp-fields input { flex: 1; min-width: 0; padding: 4px 6px; background: rgba(0,0,0,.25);
      color: inherit; border: 1px solid rgba(255,255,255,.12); border-radius: 6px; outline: none; font-size: 12px; }
    .tcwp-fields input:focus { border-color: rgba(255,255,255,.35); }
    .tcwp-btn { padding: 4px 8px; border-radius: 6px; border: 1px solid rgba(255,255,255,.12);
      background: rgba(255,255,255,.04); color: inherit; cursor: pointer; font-size: 12px; }
    .tcwp-btn:hover { border-color: rgba(255,255,255,.35); }
    .tcwp-btn.apply:hover { color: #22c55e; border-color: #22c55e; }
    .tcwp-btn.close:hover { color: #ef4444; border-color: #ef4444; }
    .tcwp-msg { color: #7d8590; padding: 2px 10px; min-height: 16px; font-size: 11px; }
    .tcwp-empty { padding: 10px; color: #7d8590; }
    `;
    document.head.appendChild(style);
}

async function sendCommand(cmd, args) {
    try {
        const resp = await fetch('/api/ea/command', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ cmd, args }),
        });
        const data = await resp.json().catch(() => ({}));
        return data.ok ? `Comando ${cmd} enviado (#${data.seq})` : `Error: ${data.error || resp.status}`;
    } catch (err) {
        return `Error de red: ${err.message}`;
    }
}

const CLOSE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" class="tc-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 6L18 18M18 6L6 18"></path></svg>`;

export function initPositionsPanel() {
    ensureStyle();

    const root = document.createElement('div');
    root.className = 'tcwp-host';
    root.innerHTML = `
      <div class="tcw-dock-panel">
        <div class="tcw-dock-page tcwp-page">
          <div class="tcw-alerts-header">
            <span>Posiciones</span>
            <button class="tcw-alerts-close" type="button" aria-label="Cerrar posiciones">${CLOSE_SVG}</button>
          </div>
          <div class="tcwp-msg"></div>
          <div class="tcwp-list"><div class="tcwp-empty">Cargando…</div></div>
        </div>
      </div>
    `;
    document.body.appendChild(root);

    const listEl = root.querySelector('.tcwp-list');
    const msgEl = root.querySelector('.tcwp-msg');

    const say = (text) => {
        msgEl.textContent = text;
        setTimeout(() => { if (msgEl.textContent === text) msgEl.textContent = ''; }, 4000);
    };

    const render = async () => {
        let positions = [];
        try {
            const resp = await fetch('/api/positions');
            if (resp.ok) positions = (await resp.json()).positions || [];
        } catch (_) {}
        listEl.replaceChildren();
        if (positions.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'tcwp-empty';
            empty.textContent = 'No hay posiciones abiertas.';
            listEl.appendChild(empty);
            return;
        }
        for (const p of positions) {
            const row = document.createElement('div');
            row.className = 'tcwp-row';
            const pnl = p.profit ?? 0;
            row.innerHTML = `
              <span class="tcwp-sym">${p.symbol} · ${p.side === 'sell' ? 'Sell' : 'Buy'} ${p.volume}</span>
              <span class="tcwp-pnl ${pnl >= 0 ? 'up' : 'down'}">${pnl >= 0 ? '+' : ''}${pnl.toFixed(2)}</span>
              <span class="tcwp-meta">Entrada ${p.entry_price} · Actual ${p.price_current} · #${p.ticket}</span>
              <div class="tcwp-fields">
                <input class="tcwp-sl" placeholder="SL" value="${p.sl || ''}" />
                <input class="tcwp-tp" placeholder="TP" value="${p.tp || ''}" />
                <button class="tcwp-btn apply">Aplicar</button>
                <button class="tcwp-btn close">Cerrar</button>
              </div>
            `;
            row.querySelector('.apply').addEventListener('click', async () => {
                const sl = Number(row.querySelector('.tcwp-sl').value) || 0;
                const tp = Number(row.querySelector('.tcwp-tp').value) || 0;
                say(await sendCommand('positionModify', { ticket: p.ticket, sl, tp }));
                setTimeout(render, 1500);
            });
            row.querySelector('.close').addEventListener('click', async () => {
                if (!window.confirm(`¿Cerrar ${p.symbol} ${p.side} ${p.volume}?`)) return;
                say(await sendCommand('closePosition', { ticket: p.ticket }));
                setTimeout(render, 1500);
            });
            listEl.appendChild(row);
        }
    };

    // Botón en la barra lateral, con el mismo estilo que las opciones nativas
    addDockButton({
        icon: ICONS.positions,
        label: 'Posiciones',
        onClick: (btn, setActive) => {
            const open = root.classList.toggle('open');
            setActive(open);
            if (open) render();
        },
    });
    root.querySelector('.tcw-alerts-close').addEventListener('click', () => {
        root.classList.remove('open');
        document.querySelector('.tcw-dock-btn[data-tcw-custom="Posiciones"]')?.setAttribute('aria-pressed', 'false');
    });

    // Refresco periódico mientras el panel está abierto
    setInterval(() => {
        if (root.classList.contains('open')) render();
    }, 5000);

    window.__positionsPanel = { render, send: sendCommand };
}
