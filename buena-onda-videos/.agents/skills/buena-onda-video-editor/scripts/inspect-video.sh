#!/usr/bin/env bash
set -euo pipefail

if [ "$#" -lt 2 ]; then
  echo "Usage: $0 <video-file> <output-dir>"
  exit 1
fi

VIDEO="$1"
OUT_DIR="$2"

mkdir -p "$OUT_DIR/chunks"

echo "=== 1. Video Metadata ==="
ffprobe -v error -show_entries format=duration,size,bit_rate -show_entries stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels -of default=noprint_wrappers=1 "$VIDEO"

echo ""
echo "=== 2. Extracting Audio & 20s Chunks ==="
ffmpeg -y -i "$VIDEO" -vn -ac 1 -ar 16000 -b:a 48k "$OUT_DIR/audio.mp3" 2>/dev/null
ffmpeg -y -i "$OUT_DIR/audio.mp3" -f segment -segment_time 20 -c copy "$OUT_DIR/chunks/chunk_%02d.mp3" 2>/dev/null
ls -lh "$OUT_DIR/chunks/"

echo ""
echo "=== 3. Generating Contact Sheet ==="
ffmpeg -y -i "$VIDEO" -vf "fps=1/15,scale=480:-1,tile=4x4" -frames:v 1 "$OUT_DIR/contact_sheet.jpg" 2>/dev/null
ls -lh "$OUT_DIR/contact_sheet.jpg"

echo ""
echo "=== 4. Detecting Speech Pauses (>= 0.25s) ==="
ffmpeg -i "$OUT_DIR/audio.mp3" -af "silencedetect=noise=-30dB:d=0.25" -f null - 2>&1 \
  | grep -E "silence_start|silence_end" \
  | tee "$OUT_DIR/silences.txt"

echo ""
echo "Inspection complete. Output saved in: $OUT_DIR"
