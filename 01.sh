#!/usr/bin/env bash
# 01.sh — volcado del sitio. Uso: bash 01.sh [directorio_destino]
set -uo pipefail

DEST="${1:-$PWD/site}"
mkdir -p "$DEST/assets"
cd "$DEST" || exit 1
echo ">> destino: $(pwd)"

UA='Mozilla/5.0 (X11; Linux x86_64; rv:128.0) Gecko/20100101 Firefox/128.0'
CURL=(curl -sSL --compressed --retry 3 --retry-delay 1 --max-time 25 -A "$UA")

get() {  # get <ruta> <archivo_salida>
  local code
  code=$("${CURL[@]}" -o "$2" -w '%{http_code}' "https://tradecampus.app$1" 2>/dev/null) || return 0
  if [ "$code" = "200" ] && [ -s "$2" ]; then
    printf '  ok  %-55s %s\n' "$1" "$(du -h "$2" | cut -f1)"
  else
    rm -f "$2"; printf '  --  %-55s %s\n' "$1" "$code"
  fi
}

echo ">> HTML de rutas"
i=0
for r in / /dashboard /dashboard/graficos /auth/login /auth; do
  i=$((i+1)); get "$r" "page_$i.html"
done

echo ">> extrayendo referencias"
grep -ah -oE '(assets|__l5e)/[a-zA-Z0-9._/-]+' page_*.html | sort -u > list.txt
echo "   $(wc -l < list.txt) referencias iniciales"

echo ">> descargando chunks (5 pasadas)"
for pass in 1 2 3 4 5; do
  nuevo=0
  while read -r a; do
    [ -z "$a" ] && continue
    [ -f "$a" ] && continue
    mkdir -p "$(dirname "$a")"
    get "/$a" "$a"
    if [ -s "$a" ]; then
      nuevo=$((nuevo+1))
      grep -ah -oE '\./[a-zA-Z0-9._-]+\.js' "$a" | sed 's#^\./#assets/#' >> list.txt
    fi
  done < <(sort -u list.txt)
  sort -u list.txt -o list.txt
  echo "   pasada $pass: $nuevo nuevos, $(wc -l < list.txt) en lista"
  [ "$nuevo" -eq 0 ] && break
done

echo ">> manifest e iconos"
get /manifest.webmanifest manifest.webmanifest
get /favicon.svg favicon.svg

echo
echo ">> RESULTADO"
echo "   archivos: $(find . -type f | wc -l)"
echo "   tamaño:   $(du -sh . | cut -f1)"
echo "   js:       $(find assets -name '*.js' | wc -l)"
echo "   html:     $(find . -name 'page_*.html' | wc -l)"
file assets/*.js 2>/dev/null | grep -c 'JavaScript\|ASCII\|UTF-8' | sed 's/^/   js válidos: /'
