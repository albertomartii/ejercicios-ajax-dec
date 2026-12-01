#!/usr/bin/env bash
# Uso:
#   ./crear-ejercicio.sh "Título del ejercicio" ["Descripción opcional"]
#   ./crear-ejercicio.sh 7 "Título del ejercicio" ["Descripción opcional"]
# Si no pasas número, usa el siguiente libre (ejercicio-01, ejercicio-02…).

set -euo pipefail
shopt -u patsub_replacement 2>/dev/null || true   # evita que "&" en el título se interprete (bash 5.2+)

carpeta_raiz="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
carpeta_plantilla="$carpeta_raiz/plantilla"

if [[ $# -eq 0 ]]; then
  echo 'Uso: ./crear-ejercicio.sh [numero] "Título" ["Descripción"]'
  exit 1
fi

# ¿El primer argumento es un número?
if [[ "$1" =~ ^[0-9]+$ ]]; then
  numero_ejercicio=$((10#$1))
  shift
else
  numero_mas_alto_existente=0
  for carpeta_existente in "$carpeta_raiz"/ejercicio-*/; do
    [[ -d "$carpeta_existente" ]] || continue
    nombre_carpeta_existente="$(basename "$carpeta_existente")"
    numero_carpeta_existente="${nombre_carpeta_existente#ejercicio-}"
    [[ "$numero_carpeta_existente" =~ ^[0-9]+$ ]] || continue
    numero_carpeta_existente=$((10#$numero_carpeta_existente))
    if (( numero_carpeta_existente > numero_mas_alto_existente )); then
      numero_mas_alto_existente=$numero_carpeta_existente
    fi
  done
  numero_ejercicio=$((numero_mas_alto_existente + 1))
fi

numero_con_ceros="$(printf '%02d' "$numero_ejercicio")"
titulo_ejercicio="${1:-Ejercicio $numero_con_ceros}"
descripcion_ejercicio="${2:-Descripción del ejercicio.}"

carpeta_destino="$carpeta_raiz/ejercicio-$numero_con_ceros"

if [[ -e "$carpeta_destino" ]]; then
  echo "✗ Ya existe $(basename "$carpeta_destino"). No se sobrescribe." >&2
  exit 1
fi

mkdir "$carpeta_destino"

for archivo_plantilla in "$carpeta_plantilla"/*; do
  [[ -f "$archivo_plantilla" ]] || continue
  contenido_archivo="$(cat "$archivo_plantilla")"
  contenido_archivo="${contenido_archivo//\{\{NUMERO\}\}/$numero_con_ceros}"
  contenido_archivo="${contenido_archivo//\{\{TITULO\}\}/$titulo_ejercicio}"
  contenido_archivo="${contenido_archivo//\{\{DESCRIPCION\}\}/$descripcion_ejercicio}"
  printf '%s\n' "$contenido_archivo" > "$carpeta_destino/$(basename "$archivo_plantilla")"
done

echo "✓ Creado $(basename "$carpeta_destino") → \"$titulo_ejercicio\""
