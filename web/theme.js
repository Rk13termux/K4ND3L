// web/theme.js — Paleta K4ND3L: fondo negro #000000, relieve morado #003399,
// texto e iconos blancos #ffffff.
// Se inyecta como estilo con selector .tcw-root para sobrescribir
// los tokens de color del host (los declara en una regla .tcw-root).

export function applyK4nd3lTheme() {
  if (document.getElementById('k4nd3l-theme')) return;
  const style = document.createElement('style');
  style.id = 'k4nd3l-theme';
  style.textContent = `
    .tcw-root {
      --tcw-bg: #000000;
      --tcw-bg-surface: #000000;
      --tcw-bg-elevated: #000000;
      --tcw-bg-overlay: #000000;
      --tcw-field-bg: #000000;
      --tcw-field-bg-hover: #000000;
      --tcw-field-bg-focus: #000000;
      --tcw-side-fill: #000000;
      --tcw-chart-card-bg: #000000;
      --tcw-border: #1a1a1a;
      --tcw-border-strong: #2a2a2a;
      --tcw-text: #ffffff;
      --tcw-text-dim: #ffffff;
      --tcw-text-muted: #ffffff;
      --tcw-accent: #003399;
      --tcw-accent-fill: #003399;
      --tcw-accent-hover: #003399;
      --tcw-accent-ink: #ffffff;
      --tcw-accent-soft: rgba(0, 51, 153, 0.14);
      --tcw-accent-glow: rgba(0, 51, 153, 0.22);
      --tcw-accent-line: rgba(0, 51, 153, 0.55);
      --tcw-hover-bg: #003399;
      --tcw-active-bg: #003399;
      --tcw-divider: rgba(0, 51, 153, 0.5);
      --tcw-tooltip-bg: #003399;
      --tcw-tooltip-fg: #ffffff;
      --tcw-ring: 0 0 0 2px rgba(0, 51, 153, 0.5);
    }
  `;
  document.head.appendChild(style);
}
