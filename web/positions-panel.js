// web/positions-panel.js — Panel de posiciones registrado como página del dock del host.
// Se registra con host.addDockPage, así que al pulsar "Posiciones" en la barra
// lateral el dock se expanda mostrando el contenido de Posiciones,
// igual que Watchlist, Price alerts, Data window, etc.
// El host aporta el cabezal de la página (título "Posiciones" y botón cerrar).

const STYLE_ID = 'tcwp-style';

// Icono del botón de la barra (mismo que el de la posición).
const POSITIONS_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" class="tc-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3.5" y="7" width="17" height="13" rx="2"></rect><path d="M8.5 7V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2V7M3.5 12.5h17"></path></svg>`;

function ensureStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
    .tcwp-root { display: flex; flex-direction: column; height: 100%; min-height: 0; }
    .tcwp-list { overflow-y: auto; padding: 6px; flex: 1; min-height: 0; }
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

export function initPositionsPanel() {
    ensureStyle();

    // Contenido del panel. El host (addDockPage) añade el cabezal
    // (título "Posiciones" y botón cerrar) al envolver este elemento.
    const root = document.createElement('div');
    root.className = 'tcwp-root';
    root.innerHTML = `
      <div class="tcwp-msg"></div>
      <div class="tcwp-list"><div class="tcwp-empty">Cargando…</div></div>
    `;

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

    // Registrar la página en el dock del host: el host crea el botón
    // "Posiciones" en la barra y, al pulsarlo, expande el panel del dock
    // mostrando este contenido, igual que las opciones nativas.
    const host = window.__host;
    if (host && typeof host.addDockPage === 'function') {
        const iconWrap = document.createElement('div');
        iconWrap.innerHTML = POSITIONS_ICON_SVG;
        host.addDockPage({
            id: 'positions',
            label: 'Posiciones',
            icon: iconWrap.firstElementChild,
            element: root,
            onShow: () => { render(); },
        });
    }

    // Refresco periódico mientras la página está abierta
    setInterval(() => {
        try {
            if (window.__host?.getOpenPanel?.() === 'positions') render();
        } catch (_) {}
    }, 5000);

    window.__positionsPanel = { render, send: sendCommand };
}
