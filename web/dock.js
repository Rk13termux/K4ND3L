// web/dock.js — Añade botones propios a la barra lateral derecha del host
// (.tcw-dock-rail), con el mismo estilo que los nativos (tcw-dock-btn + tc-icon).
// La barra la redibuja el host, así que un MutationObserver re-inyecta el botón.

export const ICONS = {
    star: `<svg xmlns="http://www.w3.org/2000/svg" class="tc-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"></path></svg>`,
    positions: `<svg xmlns="http://www.w3.org/2000/svg" class="tc-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3.5" y="7" width="17" height="13" rx="2"></rect><path d="M8.5 7V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2V7M3.5 12.5h17"></path></svg>`,
};

// Añade un botón a la barra lateral. onClick recibe (botón, setActive).
// Devuelve una función para eliminarlo.
export function addDockButton({ icon, label, onClick }) {
    let btn = null;

    const make = () => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'tcw-dock-btn';
        b.title = label;
        b.setAttribute('aria-label', label);
        b.setAttribute('aria-pressed', 'false');
        b.dataset.tcwCustom = label;
        b.innerHTML = icon;
        b.addEventListener('click', () => {
            const active = b.getAttribute('aria-pressed') !== 'true';
            b.setAttribute('aria-pressed', String(active));
            onClick(b, (v) => b.setAttribute('aria-pressed', String(v)));
        });
        return b;
    };

    const attach = () => {
        const rail = document.querySelector('.tcw-dock-rail');
        if (!rail) return;
        if (!btn || !btn.isConnected) {
            btn = make();
            rail.appendChild(btn);
        }
    };

    attach();
    const observer = new MutationObserver(() => attach());
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
        observer.disconnect();
        btn?.remove();
        btn = null;
    };
}
