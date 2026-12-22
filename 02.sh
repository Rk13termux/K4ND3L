#!/usr/bin/env bash
# 02.sh — de-minificado e inventario. Uso: bash 02.sh [directorio]
set -uo pipefail

cd "${1:-$PWD/site}" || { echo "no existe ese directorio"; exit 1; }
echo ">> trabajando en $(pwd)"

command -v js-beautify >/dev/null || npm i -g js-beautify

shopt -s nullglob
js=(assets/*.js)
echo ">> ${#js[@]} archivos js"
[ "${#js[@]}" -eq 0 ] && { echo "no hay js, revisa 01.sh"; exit 1; }

npx --yes js-beautify -r "${js[@]}" 2>/dev/null
echo ">> de-minificado listo"

{
  echo "# Inventario"
  for f in "${js[@]}"; do
    printf '\n## %s\n' "$f"
    grep -ah -oE 'new Function|requestAnimationFrame|getContext\(.2d.\)|projector|ticks_history|ohlc|createServerFn|WebSocket|useQuery|_serverFn' "$f" \
      | sort -u | tr '\n' ' '
    echo
  done
} > MAP.md

echo ">> MAP.md generado, $(wc -l < MAP.md) líneas"
grep -c '^## ' MAP.md | sed 's/^/   módulos indexados: /'
