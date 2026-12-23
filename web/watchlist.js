// web/watchlist.js — Watchlist propia del usuario (estilo Market Watch de MT5).
// - Los símbolos favoritos se guardan en localStorage ('tc.watchlist').
// - Alimentan la lista inicial del buscador de símbolos del host (host.symbols).
// - Panel flotante para buscar en todo el catálogo del broker, agregar y quitar.
import { categoryOf } from './symbol-category.js';
import { addDockButton, ICONS } from './dock.js';

const STORAGE_KEY = 'tc.watchlist';
const DEFAULT_LIST = ['EURUSD', 'GBPUSD', 'XAUUSD', 'BTCUSD'];

function load() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [...DEFAULT_LIST];
        const list = JSON.parse(raw);
        return Array.isArray(list) && list.length ? list : [...DEFAULT_LIST];
    } catch (_) {
        return [...DEFAULT_LIST];
    }
}

function save(list) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch (_) {}
}

export function initWatchlist(host) {
    let favorites = load();
    let catalog = null; // cache de /api/symbols
    let catalogPromise = null;

    // Sincroniza la lista con el host: el buscador de símbolos la usa al abrirse
    const syncHost = () => {
        try { host.symbols = [...favorites]; } catch (_) {}
    };
    syncHost();

    const fetchCatalog = () => {
        if (!catalogPromise) {
            catalogPromise = fetch('/api/symbols')
                .then((r) => (r.ok ? r.json() : { symbols: [] }))
                .then((d) => {
                    catalog = d.symbols || [];
                    return catalog;
                })
                .catch(() => {
                    catalog = [];
                    return catalog;
                });
        }
        return catalogPromise;
    };

    // --- UI ---
    const root = document.createElement('div');
    root.className = 'tcwl-root';
    root.innerHTML = `
      <style>
        .tcwl-root { position: fixed; right: 56px; bottom: 42px; z-index: 2147483000;
          font-family: system-ui, -apple-system, sans-serif; font-size: 12px; }
        .tcwl-panel { width: 300px; max-height: 420px;
          display: none; flex-direction: column; background: #131722; color: #e6edf3;
          border: 1px solid #2a2e39; border-radius: 10px; overflow: hidden;
          box-shadow: 0 8px 30px rgba(0,0,0,.6); }
        .tcwl-panel.open { display: flex; }
        .tcwl-head { display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px; border-bottom: 1px solid #2a2e39; font-weight: 600; }
        .tcwl-x { background: none; border: 0; color: #9aa0aa; cursor: pointer; font-size: 14px; }
        .tcwl-search { margin: 8px 10px; padding: 6px 8px; background: #1c2030; color: #e6edf3;
          border: 1px solid #2a2e39; border-radius: 6px; outline: none; }
        .tcwl-list { overflow-y: auto; padding: 0 6px 6px; }
        .tcwl-row { display: flex; align-items: center; gap: 8px; padding: 5px 6px;
          border-radius: 6px; cursor: pointer; }
        .tcwl-row:hover { background: #1c2030; }
        .tcwl-row img { width: 18px; height: 18px; flex: 0 0 18px; }
        .tcwl-name { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .tcwl-desc { color: #7d8590; font-size: 11px; }
        .tcwl-btn { background: none; border: 0; color: #7d8590; cursor: pointer;
          font-size: 13px; padding: 2px 4px; border-radius: 4px; }
        .tcwl-btn:hover { color: #e6edf3; background: #2a2e39; }
        .tcwl-btn.add:hover { color: #22c55e; }
        .tcwl-btn.remove:hover { color: #ef4444; }
        .tcwl-sep { padding: 6px 8px 2px; color: #7d8590; font-size: 10px; text-transform: uppercase;
          letter-spacing: .06em; }
        .tcwl-empty { padding: 10px; color: #7d8590; }
      </style>
      <div class="tcwl-panel">
        <div class="tcwl-head">
          <span>Watchlist</span>
          <button class="tcwl-x" title="Cerrar">✕</button>
        </div>
        <input class="tcwl-search" placeholder="Buscar símbolo (ej: boom, aapl, eurusd)…" />
        <div class="tcwl-list"></div>
      </div>
    `;
    document.body.appendChild(root);

    const panel = root.querySelector('.tcwl-panel');
    const search = root.querySelector('.tcwl-search');
    const listEl = root.querySelector('.tcwl-list');

    const rowFor = (s, favorite) => {
        const cat = categoryOf(s);
        const row = document.createElement('div');
        row.className = 'tcwl-row';
        row.title = s.description || s.symbol;
        row.innerHTML = `
          <img src="${cat.icon}" alt="" />
          <span class="tcwl-name">${s.symbol}</span>
          <span class="tcwl-desc">${(s.description || cat.label).slice(0, 26)}</span>
          <button class="tcwl-btn ${favorite ? 'remove' : 'add'}">${favorite ? '✕' : '+'}</button>
        `;
        // Clic en la fila: cambiar el chart a ese símbolo y cerrar
        row.addEventListener('click', (ev) => {
            if (ev.target.closest('button')) return;
            try { window.__tc?.setSymbol?.(s.symbol); } catch (_) {}
            panel.classList.remove('open');
        });
        row.querySelector('button').addEventListener('click', (ev) => {
            ev.stopPropagation();
            if (favorite) remove(s.symbol);
            else add(s.symbol);
        });
        return row;
    };

    const render = () => {
        const query = search.value.trim().toUpperCase();
        listEl.replaceChildren();

        if (!query) {
            // Sin búsqueda: los favoritos, que es la lista inicial del buscador
            const sep = document.createElement('div');
            sep.className = 'tcwl-sep';
            sep.textContent = 'Favoritos';
            listEl.appendChild(sep);
            if (favorites.length === 0) {
                const empty = document.createElement('div');
                empty.className = 'tcwl-empty';
                empty.textContent = 'Sin símbolos. Busca y pulsa + para agregar.';
                listEl.appendChild(empty);
            }
            for (const name of favorites) {
                const s = (catalog || []).find((x) => x.symbol === name) || { symbol: name, description: name };
                listEl.appendChild(rowFor(s, true));
            }
            return;
        }

        fetchCatalog().then((all) => {
            const matches = all
                .filter((s) => String(s.symbol).toUpperCase().includes(query) ||
                    String(s.description || '').toUpperCase().includes(query))
                .sort((a, b) => {
                    const aFav = favorites.includes(a.symbol) ? 0 : 1;
                    const bFav = favorites.includes(b.symbol) ? 0 : 1;
                    return aFav - bFav || String(a.symbol).length - String(b.symbol).length;
                })
                .slice(0, 40);
            listEl.replaceChildren();
            if (matches.length === 0) {
                const empty = document.createElement('div');
                empty.className = 'tcwl-empty';
                empty.textContent = 'Sin resultados';
                listEl.appendChild(empty);
                return;
            }
            for (const s of matches) listEl.appendChild(rowFor(s, favorites.includes(s.symbol)));
        });
    };

    const add = (name) => {
        if (!favorites.includes(name)) {
            favorites = [...favorites, name];
            save(favorites);
            syncHost();
        }
        render();
    };

    const remove = (name) => {
        favorites = favorites.filter((x) => x !== name);
        save(favorites);
        syncHost();
        render();
    };

    // Botón en la barra lateral derecha (mismo estilo que los nativos)
    addDockButton({
        icon: ICONS.star,
        label: 'Watchlist',
        onClick: (btn, setActive) => {
            const open = panel.classList.toggle('open');
            setActive(open);
            if (open) {
                search.value = '';
                render();
                search.focus();
            }
        },
    });
    root.querySelector('.tcwl-x').addEventListener('click', () => panel.classList.remove('open'));
    search.addEventListener('input', render);
    search.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') {
            const first = listEl.querySelector('.tcwl-row .tcwl-btn.add');
            if (first) first.click();
        }
    });

    // Precarga el catálogo y expone la API para la consola
    fetchCatalog().then(render);
    window.__watchlist = {
        list: () => [...favorites],
        add,
        remove,
        clear: () => { favorites = []; save(favorites); syncHost(); render(); },
    };

    return { add, remove };
}
