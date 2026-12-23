#!/usr/bin/env bash
#+------------------------------------------------------------------+
#| K4ND3L Terminal - arranque y parada del sistema completo         |
#| Uso: ./k4nd3l.sh [start|stop|restart|status]                     |
#| Levanta el bridge (SQLite + API en :8100) y Caddy (app en :8080) |
#+------------------------------------------------------------------+
set -u

DIR="$(cd "$(dirname "$0")" && pwd)"
LOGDIR="$DIR/logs"
BRIDGE_PORT=8100
CADDY_PORT=8080

mkdir -p "$LOGDIR"

# PID que escucha en un puerto (vacío si no hay nadie)
port_pid() {
  ss -ltnp 2>/dev/null | grep ":$1 " | grep -oP 'pid=\K[0-9]+' | head -1
}

# IP local para abrir el chart desde otro dispositivo
lan_ip() {
  hostname -I 2>/dev/null | awk '{print $1}'
}

status() {
  local b c
  b="$(port_pid $BRIDGE_PORT)"
  c="$(port_pid $CADDY_PORT)"
  echo "K4ND3L Terminal"
  if [ -n "$b" ]; then echo "  bridge :$BRIDGE_PORT  ACTIVO (pid $b)"; else echo "  bridge :$BRIDGE_PORT  parado"; fi
  if [ -n "$c" ]; then echo "  caddy  :$CADDY_PORT  ACTIVO (pid $c)"; else echo "  caddy  :$CADDY_PORT  parado"; fi
  if [ -n "$c" ]; then
    echo "  chart:  http://localhost:$CADDY_PORT/"
    local ip; ip="$(lan_ip)"
    [ -n "$ip" ] && echo "  red:    http://$ip:$CADDY_PORT/"
  fi
}

start() {
  if [ -z "$(port_pid $BRIDGE_PORT)" ]; then
    ( cd "$DIR" && nohup node bridge/log.mjs > "$LOGDIR/bridge.log" 2>&1 & )
    sleep 1
  else
    echo "bridge ya estaba corriendo"
  fi

  if [ -z "$(port_pid $CADDY_PORT)" ]; then
    ( cd "$DIR" && nohup caddy run --config Caddyfile > "$LOGDIR/caddy.log" 2>&1 & )
  else
    echo "caddy ya estaba corriendo"
  fi

  sleep 2
  status
}

stop() {
  local b c
  b="$(port_pid $BRIDGE_PORT)"
  c="$(port_pid $CADDY_PORT)"
  [ -n "$b" ] && kill "$b" 2>/dev/null && echo "bridge detenido (pid $b)"
  [ -n "$c" ] && kill "$c" 2>/dev/null && echo "caddy detenido (pid $c)"
  sleep 1
  [ -z "$b$c" ] && echo "nada estaba corriendo"
  return 0
}

case "${1:-start}" in
  start)   start ;;
  stop)    stop ;;
  restart) stop; start ;;
  status)  status ;;
  *)       echo "Uso: $0 [start|stop|restart|status]"; exit 1 ;;
esac
