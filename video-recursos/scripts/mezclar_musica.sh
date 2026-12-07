#!/bin/bash
# Mete música de fondo bajita debajo de la voz (regla: todo video lleva música).
# Uso: mezclar_musica.sh <video.mp4> <navidad|energica|original> <salida.mp4> [audio_voz.mp4]
# Si se pasa audio_voz, la voz se toma de ese archivo (para cambiar una música ya mezclada).
set -e
IN="$1"; TIPO="$2"; OUT="$3"; VOZ="${4:-$1}"; S=/home/user/meta-ads-dashboard.html/video-recursos/scripts
T=$(mktemp -d); D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")
case "$TIPO" in
  navidad) python3 "$S/musica_navidad.py" "$D" "$T/m.wav" >/dev/null; VOL=0.12 ;;
  energica) python3 "$S/musica_energica.py" 0.6 $(python3 -c "import math;print(math.ceil(($D-1.2)/1.75))") 0.6 "$T/m.wav" >/dev/null; VOL=0.11 ;;
  *) python3 "$S/musica_original.py" "$D" "$T/m.wav" >/dev/null; VOL=0.13 ;;
esac
ffmpeg -nostdin -v error -y -i "$IN" -i "$VOZ" -i "$T/m.wav" -filter_complex "[2:a]volume=$VOL,afade=t=in:d=0.5,afade=t=out:st=$(python3 -c "print(max(0,$D-1.2))"):d=1.2[m];[1:a][m]amix=inputs=2:duration=first:dropout_transition=0:normalize=0,loudnorm=I=-14:TP=-1.5[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart -t "$D" "$OUT"
rm -rf "$T"
