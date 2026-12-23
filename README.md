# ⚡ K4ND3L

> **Terminal de trading profesional, local y multi-dispositivo.**
> Conecta tu MetaTrader 5 a un gráfico web moderno y controla tu cuenta desde cualquier navegador.

![MetaTrader 5](https://img.shields.io/badge/MetaTrader-5-1a4fbf?style=flat-square&logo=meta&logoColor=white)
![Web Terminal](https://img.shields.io/badge/Web_Terminal-listo-22c55e?style=flat-square)
![Multi-dispositivo](https://img.shields.io/badge/Multi--dispositivo-LAN-a855f7?style=flat-square)
![Hecho por K4ND3L](https://img.shields.io/badge/by-Sebasti%C3%A1n_Lara-0b0e14?style=flat-square)

---

## 🚀 Qué es K4ND3L

**K4ND3L** es una terminal de trading que une lo mejor de dos mundos: la potencia de ejecución de **MetaTrader 5** y la experiencia visual de un **gráfico web profesional**.

Tu cuenta de MT5 corre donde tú quieras, y K4ND3L te da un panel limpio, rápido y moderno en el navegador: velas en tiempo real, todos los símbolos de tu bróker, gestión de posiciones y órdenes, todo desde una sola pantalla.

---

## ✨ Capacidades

| | Capacidad | Descripción |
|---|---|---|
| 📈 | **Gráfico profesional** | Velas japonesas, volumen, múltiples marcos temporales, zoom y desplazamiento fluidos |
| 🌐 | **Acceso desde cualquier dispositivo** | Abre la terminal desde el PC, el móvil o la tablet dentro de tu red |
| 🏦 | **Todos los símbolos de tu bróker** | El catálogo completo de MT5, con sus especificaciones reales |
| 💹 | **Precios en tiempo real** | Datos de mercado directos de tu terminal MT5 |
| 👤 | **Cuenta en vivo** | Balance, equity, margen libre, margen usado y nivel de margen actualizados continuamente |
| 📊 | **Panel de posiciones** | Posiciones abiertas con entrada, precio actual y ganancia/pérdida en vivo |
| 🎯 | **Gestión de SL y TP** | Ajusta Stop Loss y Take Profit por posición, o arrastrando las líneas en el gráfico |
| 🛒 | **Ejecución de órdenes** | Compra y venta (mercado, límite, stop) desde la propia interfaz |
| 🔄 | **Invertir posiciones** | Cierra una posición y abre la contraria en un clic |
| ⭐ | **Watchlist personal** | Tus símbolos favoritos siempre a mano, con listas y persistencia |
| 🎨 | **Iconos por categoría** | Forex, cripto, sintéticos, acciones, índices y materias primas, cada uno con su identidad visual |
| 🔍 | **Buscador inteligente** | Encuentra símbolos por nombre o descripción entre cientos de instrumentos |
| 💾 | **Todo persiste** | Tus preferencias, el último gráfico y tus listas sobreviven a reinicios |
| 🖥️ | **Arranque en un comando** | Enciende o apaga toda la terminal con un solo script |

---

## 🧭 Potencial

K4ND3L está pensado para crecer contigo:

- **Tu escritorio de trading completo en el navegador**: sin depender de la interfaz pesada del terminal.
- **Multi-pantalla y multi-dispositivo**: el mismo motor de MT5 servido a varios clientes a la vez.
- **Automatización**: una base sólida para conectar estrategias, alertas y bots.
- **Personalización total**: iconos, categorías, paneles y estilos ajustables a tu forma de operar.
- **Extensible**: la arquitectura está preparada para añadir indicadores, herramientas de dibujo y nuevas fuentes de datos.

---

## 🛠️ Stack

| Capa | Tecnología |
|---|---|
| 📊 Gráfico | TradingView Charting Library (empaquetada) |
| 🌐 Interfaz | HTML + JavaScript + TypeScript |
| 🔌 Puente | Node.js + SQLite |
| 📡 Terminal | MetaTrader 5 (Expert Advisor MQL5) |
| 🚦 Servidor web | Caddy |

---

## ⚡ Arranque rápido

```bash
cd NEWWEBGRAFICO
./k4nd3l.sh start     # enciende la terminal
./k4nd3l.sh status    # estado de los servicios
./k4nd3l.sh stop      # apaga todo
```

Luego abre **`http://<tu-ip>:8080/`** desde tu navegador y carga el EA de MT5 para conectar tu cuenta.

---

## 👨‍💻 Creador

<div align="center">

### **Sebastián Lara**

*Profesional en Vibe Coding y Hacking Ético*

Construyó K4ND3L combinando velocidad de desarrollo con conciencia de seguridad: software rápido, limpio y pensado para operar con datos sensibles (cuentas de trading) de forma local y controlada.

</div>

---

## 🔐 Seguridad

- Todo corre **en local / tu red**: cuenta, credenciales y datos de mercado no salen de tu entorno.
- Sin servidores de terceros, sin custodia de tu dinero, sin almacenamiento de contraseñas de bróker.
- Tu capital permanece siempre en tu cuenta de MT5.

---

## ⚠️ Aviso

Operar con productos apalancados (CFD, índices sintéticos, divisas) conlleva riesgo y puede generar pérdidas. K4ND3L no gestiona tu dinero ni garantiza resultados. Usa solo capital que puedas permitirte arriesgar.

---

<div align="center">

**K4ND3L** · *Hecho con precisión para traders que quieren control total.*

</div>
