// bridge/log.mjs — Servidor bridge modular.
// Levanta servidor HTTP en 127.0.0.1:8100 con endpoints de datos y ejecución.
// Sigue el contrato de AGENTS.md y los probes (web/probe-*.js).

import './server.mjs';

// Log de confirmación después de iniciar
setTimeout(() => {
  console.log('Bridge server running at http://127.0.0.1:8100');
}, 500);