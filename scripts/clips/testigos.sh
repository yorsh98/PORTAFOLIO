#!/usr/bin/env bash
# Recorta el mismo tramo (84 s a 101 s) de cada versión de "Derechos como testigo V1.3", sin audio.
# Uso: scripts/clips/testigos.sh CARPETA   (con presentadora.mp4, ilustrado.mp4, caricatura.mp4, arcade.mp4, codigo.mp4, blender.mp4, wan-guiado.mp4, wan.mp4)
set -euo pipefail
IN=$1; ROOT=$(cd "$(dirname "$0")/../.." && pwd); OUT=$ROOT/public/videos/testigos; mkdir -p "$OUT"
X="-an -c:v libx264 -preset slow -pix_fmt yuv420p -movflags +faststart"
uno() { # fotogramas clave cada 0,5 s para que el cambio de estilo caiga en el mismo instante
  ffmpeg -v error -y -ss 84 -t 17 -i "$IN/$1.mp4" -vf "fps=30,scale=1280:-2" $X -crf 27 -maxrate 1000k -bufsize 2000k -g 15 "$OUT/$1.mp4"
  ffmpeg -v error -y -ss 99 -i "$IN/$1.mp4" -frames:v 1 -vf "scale=1280:-2" -c:v libwebp -quality 80 "$OUT/$1.webp"
  ffmpeg -v error -y -ss 99 -i "$IN/$1.mp4" -frames:v 1 -vf "scale=400:-2" -c:v libwebp -quality 78 "$OUT/$1-min.webp"
}
export -f uno; export IN OUT X
printf '%s\n' presentadora ilustrado caricatura arcade codigo blender wan-guiado wan | xargs -P 3 -I{} bash -c 'uno {}'
# Tarjeta de "Obras": la misma escena saltando de un estilo a otro sin perder el segundo
S=(presentadora ilustrado arcade blender wan caricatura); A=(); F=""; i=0
for s in "${S[@]}"; do A+=(-i "$OUT/$s.mp4"); F+="[$i]trim=$(echo "$i*2.8" | bc):$(echo "($i+1)*2.8" | bc),setpts=PTS-STARTPTS,scale=800:-2[v$i];"; i=$((i+1)); done
ffmpeg -v error -y "${A[@]}" -filter_complex "${F}$(for ((k=0;k<i;k++)); do printf '[v%d]' $k; done)concat=n=$i:v=1[o]" -map '[o]' $X -crf 27 "$ROOT/public/videos/videos-testigos-sm.mp4"
