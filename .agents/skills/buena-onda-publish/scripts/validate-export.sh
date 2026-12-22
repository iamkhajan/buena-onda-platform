#!/usr/bin/env bash
set -euo pipefail

if [ "$#" -lt 1 ] || [ "${1:-}" = "--help" ] || [ "${1:-}" = "-h" ]; then
  echo "Usage: $0 <video-path> [short|reel|long]"
  echo "  short (default): 9:16 1080x1920, <= 60s ideal (<= 180s max)"
  echo "  reel:            9:16 1080x1920, <= 90s"
  echo "  long:            16:9 1920x1080"
  exit 1
fi

VIDEO="$1"
TARGET="${2:-short}"

case "$TARGET" in
  short|reel|long) ;;
  *)
    echo "FAIL: Unknown target '$TARGET' (expected: short, reel, or long)"
    exit 1
    ;;
esac

if [ ! -f "$VIDEO" ]; then
  echo "FAIL: Video file not found: $VIDEO"
  exit 1
fi

if ! command -v ffprobe >/dev/null 2>&1; then
  echo "FAIL: ffprobe is required but not found in PATH"
  exit 1
fi

FAIL_COUNT=0
WARN_COUNT=0

pass() { echo "[PASS] $1"; }
warn() { echo "[WARN] $1"; WARN_COUNT=$((WARN_COUNT + 1)); }
fail() { echo "[FAIL] $1"; FAIL_COUNT=$((FAIL_COUNT + 1)); }

echo "=== Validating Export ($TARGET): $VIDEO ==="

# Container metadata
FORMAT_INFO=$(ffprobe -v error -show_entries format=duration,size,bit_rate -of default=noprint_wrappers=1 "$VIDEO")
DURATION=$(echo "$FORMAT_INFO" | awk -F= '$1=="duration"{print $2}' | head -n1)
SIZE_BYTES=$(echo "$FORMAT_INFO" | awk -F= '$1=="size"{print $2}' | head -n1)

# Video stream metadata
V_INFO=$(ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,pix_fmt,width,height,r_frame_rate -of default=noprint_wrappers=1 "$VIDEO")
V_CODEC=$(echo "$V_INFO" | awk -F= '$1=="codec_name"{print $2}' | head -n1)
PIX_FMT=$(echo "$V_INFO" | awk -F= '$1=="pix_fmt"{print $2}' | head -n1)
WIDTH=$(echo "$V_INFO" | awk -F= '$1=="width"{print $2}' | head -n1)
HEIGHT=$(echo "$V_INFO" | awk -F= '$1=="height"{print $2}' | head -n1)
R_FPS=$(echo "$V_INFO" | awk -F= '$1=="r_frame_rate"{print $2}' | head -n1)

# Audio stream metadata
A_INFO=$(ffprobe -v error -select_streams a:0 -show_entries stream=codec_name,sample_rate,channels -of default=noprint_wrappers=1 "$VIDEO")
A_CODEC=$(echo "$A_INFO" | awk -F= '$1=="codec_name"{print $2}' | head -n1)
SAMPLE_RATE=$(echo "$A_INFO" | awk -F= '$1=="sample_rate"{print $2}' | head -n1)
CHANNELS=$(echo "$A_INFO" | awk -F= '$1=="channels"{print $2}' | head -n1)

# Derived numeric values (using awk for portable float math)
SIZE_MB=$(awk -v b="${SIZE_BYTES:-0}" 'BEGIN { printf "%.2f", b / (1024 * 1024) }')
DUR_FMT=$(awk -v d="${DURATION:-0}" 'BEGIN { printf "%.2f", d }')
FPS_VAL=$(awk -v f="${R_FPS:-0/1}" 'BEGIN { split(f, p, "/"); if (p[2]+0 == 0) printf "0"; else printf "%.2f", p[1]/p[2] }')

echo "Metadata: ${WIDTH:-?}x${HEIGHT:-?} | ${FPS_VAL} fps | ${DUR_FMT}s | ${SIZE_MB} MB | v:${V_CODEC:-none}/${PIX_FMT:-none} | a:${A_CODEC:-none}/${SAMPLE_RATE:-?}Hz/${CHANNELS:-?}ch"
echo ""

# 1. Video stream checks
if [ -z "$V_CODEC" ]; then
  fail "No video stream found"
else
  if [ "$V_CODEC" = "h264" ]; then
    pass "Video codec is h264"
  else
    fail "Video codec is '$V_CODEC' (expected h264 for YouTube/Instagram compatibility)"
  fi

  if [ "$PIX_FMT" = "yuv420p" ]; then
    pass "Pixel format is yuv420p"
  else
    fail "Pixel format is '$PIX_FMT' (expected yuv420p)"
  fi

  case "$TARGET" in
    short|reel)
      if [ "$WIDTH" = "1080" ] && [ "$HEIGHT" = "1920" ]; then
        pass "Resolution is 1080x1920 (9:16)"
      else
        fail "Resolution is ${WIDTH}x${HEIGHT} (expected 1080x1920 for $TARGET)"
      fi
      ;;
    long)
      if [ "$WIDTH" = "1920" ] && [ "$HEIGHT" = "1080" ]; then
        pass "Resolution is 1920x1080 (16:9)"
      else
        fail "Resolution is ${WIDTH}x${HEIGHT} (expected 1920x1080 for long-form)"
      fi
      ;;
  esac
fi

# 2. Audio stream checks
if [ -z "$A_CODEC" ]; then
  fail "No audio stream found"
else
  if [ "$A_CODEC" = "aac" ]; then
    pass "Audio codec is aac"
  else
    warn "Audio codec is '$A_CODEC' (aac is recommended)"
  fi

  if [ "$SAMPLE_RATE" = "44100" ] || [ "$SAMPLE_RATE" = "48000" ]; then
    pass "Audio sample rate is ${SAMPLE_RATE}Hz"
  else
    warn "Audio sample rate is ${SAMPLE_RATE:-unknown}Hz (44100 or 48000 recommended)"
  fi
fi

# 3. Duration checks
if [ -z "$DURATION" ]; then
  fail "Could not determine duration"
else
  if [ "$TARGET" = "short" ]; then
    IS_OVER_180=$(awk -v d="$DURATION" 'BEGIN { print (d > 180) ? 1 : 0 }')
    IS_OVER_60=$(awk -v d="$DURATION" 'BEGIN { print (d > 60) ? 1 : 0 }')
    if [ "$IS_OVER_180" -eq 1 ]; then
      fail "Short duration ${DUR_FMT}s exceeds 180s YouTube Shorts maximum"
    elif [ "$IS_OVER_60" -eq 1 ]; then
      warn "Short duration ${DUR_FMT}s exceeds 60s ideal retention target (within 180s limit)"
    else
      pass "Short duration ${DUR_FMT}s (<= 60s)"
    fi
  elif [ "$TARGET" = "reel" ]; then
    IS_OVER_90=$(awk -v d="$DURATION" 'BEGIN { print (d > 90) ? 1 : 0 }')
    IS_OVER_60=$(awk -v d="$DURATION" 'BEGIN { print (d > 60) ? 1 : 0 }')
    if [ "$IS_OVER_90" -eq 1 ]; then
      warn "Reel duration ${DUR_FMT}s exceeds 90s recommended Instagram Reels limit"
    elif [ "$IS_OVER_60" -eq 1 ]; then
      warn "Reel duration ${DUR_FMT}s is between 60s and 90s (<= 60s performs best)"
    else
      pass "Reel duration ${DUR_FMT}s (<= 60s)"
    fi
  else
    IS_SHORT_LONG=$(awk -v d="$DURATION" 'BEGIN { print (d < 30) ? 1 : 0 }')
    if [ "$IS_SHORT_LONG" -eq 1 ]; then
      warn "Long-form duration ${DUR_FMT}s is under 30s"
    else
      pass "Long-form duration ${DUR_FMT}s"
    fi
  fi
fi

# 4. File size sanity check
IS_HUGE=$(awk -v s="$SIZE_MB" 'BEGIN { print (s > 1024) ? 1 : 0 }')
IS_EMPTY=$(awk -v b="${SIZE_BYTES:-0}" 'BEGIN { print (b <= 0) ? 1 : 0 }')
if [ "$IS_EMPTY" -eq 1 ]; then
  fail "File size is 0 bytes"
elif [ "$IS_HUGE" -eq 1 ]; then
  warn "File size is ${SIZE_MB} MB (> 1 GB — consider re-encoding or checking CRF)"
else
  pass "File size is ${SIZE_MB} MB"
fi

echo ""
echo "Summary: ${FAIL_COUNT} FAIL, ${WARN_COUNT} WARN"

if [ "$FAIL_COUNT" -gt 0 ]; then
  exit 1
fi
exit 0
