#!/usr/bin/env python3
"""
Builds a non-destructive, filler-free, silence-trimmed master video
(`clean-conversation.mp4`) and an exact timestamp map (`edl.json`)
from the raw recording.
"""
import json
import re
import subprocess
from pathlib import Path

RAW_VIDEO = Path("Grabacion  - 2026_12_12 11_00 PST - Recording.mp4")
SILENCES_FILE = Path(
    "/Users/khajanpandey/.gemini/antigravity-cli/brain/5e3d5370-51a1-4f25-8968-77f9a1be55f7/scratch/inspect/silences.txt"
)
OUT_VIDEO = Path("clean-conversation.mp4")
OUT_EDL = Path("edl.json")

# Content boundaries (trims opening "Grabando." slate and closing outtake)
CONTENT_START = 2.55
CONTENT_END = 405.10

# Explicit filler words / stutters / false starts to remove (source seconds)
EXPLICIT_CUTS = [
    (46.85, 48.05, "duplicate 'trabajo'"),
    (77.65, 83.48, "Jorge 'Mhm / Mmm / s-'"),
    (84.45, 85.22, "Jorge 'eh que' before 'cada vez'"),
    (198.20, 198.90, "Jorge slip 'el mes' before 'el día de la luna'"),
    (234.35, 235.22, "Khajan filler 'y ah'"),
    (242.45, 243.48, "Khajan stutter 'sincroni-'"),
    (271.20, 272.85, "Jorge 'Mmm' before 'es muy interesante'"),
    (287.15, 288.18, "Khajan standalone 'ah'"),
    (302.75, 303.44, "Khajan stutter 'cres-'"),
    (319.95, 320.72, "Khajan slip 'un mas' before 'un mes extra'"),
    (322.35, 324.15, "Khajan duplicate 'llamado'"),
    (325.95, 328.92, "Khajan stumble 'como el me- extra mes'"),
    (374.40, 376.72, "pause + Jorge 'Ah,' before 'al final'"),
    (379.85, 383.65, "Jorge stumble 'miran al cielo eh a como'"),
]

# Original natural playback speed (1.0x)
PLAYBACK_SPEED = 1.0

# Silence compression rules:
# Any silence gap >= MAX_SILENCE_S gets trimmed down to KEEP_PAD_BEFORE + KEEP_PAD_AFTER
MAX_SILENCE_S = 0.52
KEEP_TAIL = 0.14   # breath after speech ends
KEEP_LEAD = 0.14   # breath before next speech begins


def merge_intervals(intervals):
    if not intervals:
        return []
    intervals = sorted(intervals)
    merged = [list(intervals[0])]
    for s, e in intervals[1:]:
        if s <= merged[-1][1] + 0.02:
            merged[-1][1] = max(merged[-1][1], e)
        else:
            merged.append([s, e])
    return [(round(s, 3), round(e, 3)) for s, e in merged]


def main():
    text = SILENCES_FILE.read_text()
    starts = [float(x) for x in re.findall(r"silence_start: ([0-9.]+)", text)]
    ends = [float(x) for x in re.findall(r"silence_end: ([0-9.]+)", text)]
    silences = list(zip(starts, ends))

    cuts = []
    # Add long silence trims
    for s, e in silences:
        if e <= CONTENT_START or s >= CONTENT_END:
            continue
        cs = max(s, CONTENT_START)
        ce = min(e, CONTENT_END)
        dur = ce - cs
        if dur >= MAX_SILENCE_S:
            cut_s = cs + KEEP_TAIL
            cut_e = ce - KEEP_LEAD
            if cut_e - cut_s >= 0.12:
                cuts.append((cut_s, cut_e))

    # Add explicit filler/stumble cuts
    for s, e, _label in EXPLICIT_CUTS:
        cuts.append((s, e))

    merged_cuts = merge_intervals(cuts)

    # Invert cuts to get keep segments within [CONTENT_START, CONTENT_END]
    keeps = []
    cursor = CONTENT_START
    for cs, ce in merged_cuts:
        if cs > cursor + 0.08:
            keeps.append((round(cursor, 3), round(cs, 3)))
        cursor = max(cursor, ce)
    if CONTENT_END > cursor + 0.08:
        keeps.append((round(cursor, 3), round(CONTENT_END, 3)))

    print(f"Total keep segments: {len(keeps)}")
    total_src = CONTENT_END - CONTENT_START
    total_kept = sum(e - s for s, e in keeps)
    print(f"Content span: {total_src:.2f}s -> Clean duration: {total_kept:.2f}s (removed {total_src - total_kept:.2f}s)")

    # Build EDL mapping
    edl = []
    out_cursor = 0.0
    for idx, (s, e) in enumerate(keeps):
        dur = round(e - s, 3)
        edl.append({
            "index": idx,
            "src_start": s,
            "src_end": e,
            "dur": dur,
            "out_start": round(out_cursor, 3),
            "out_end": round(out_cursor + dur, 3),
        })
        out_cursor += dur

    OUT_EDL.write_text(json.dumps({
        "raw_file": str(RAW_VIDEO),
        "content_start": CONTENT_START,
        "content_end": CONTENT_END,
        "playback_speed": PLAYBACK_SPEED,
        "clean_duration_1x": round(out_cursor, 3),
        "clean_duration": round(out_cursor / PLAYBACK_SPEED, 3),
        "explicit_cuts": EXPLICIT_CUTS,
        "segments": edl,
    }, indent=2))

    # Build ffmpeg filter_complex script file
    filter_lines = []
    concat_inputs = []
    fade_s = 0.018
    for seg in edl:
        i = seg["index"]
        s = seg["src_start"]
        e = seg["src_end"]
        d = seg["dur"]
        f_in = min(fade_s, d / 4)
        f_out_start = max(0.0, d - f_in)
        filter_lines.append(
            f"[0:v]trim=start={s}:end={e},setpts=PTS-STARTPTS,fps=30[v{i}];"
        )
        filter_lines.append(
            f"[0:a]atrim=start={s}:end={e},asetpts=PTS-STARTPTS,"
            f"afade=t=in:st=0:d={f_in:.3f},afade=t=out:st={f_out_start:.3f}:d={f_in:.3f}[a{i}];"
        )
        concat_inputs.append(f"[v{i}][a{i}]")

    if PLAYBACK_SPEED == 1.0:
        filter_lines.append(
            "".join(concat_inputs)
            + f"concat=n={len(edl)}:v=1:a=1[vout][acat];"
            + "[acat]loudnorm=I=-16:TP=-1.5:LRA=11[aout]"
        )
    else:
        filter_lines.append(
            "".join(concat_inputs)
            + f"concat=n={len(edl)}:v=1:a=1[vcat][acat];"
            + f"[vcat]setpts=PTS/{PLAYBACK_SPEED},fps=30[vout];"
            + f"[acat]atempo={PLAYBACK_SPEED},loudnorm=I=-16:TP=-1.5:LRA=11[aout]"
        )

    filter_str = "\n".join(filter_lines)
    filter_path = Path("/Users/khajanpandey/.gemini/antigravity-cli/brain/5e3d5370-51a1-4f25-8968-77f9a1be55f7/scratch/filter_clean.txt")
    filter_path.write_text(filter_str)

    cmd = [
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "warning",
        "-i", str(RAW_VIDEO),
        "-filter_complex", filter_str,
        "-map", "[vout]",
        "-map", "[aout]",
        "-c:v", "libx264", "-preset", "fast", "-crf", "18", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
        "-movflags", "+faststart",
        str(OUT_VIDEO),
    ]
    print("Running ffmpeg to render clean-conversation.mp4...")
    subprocess.run(cmd, check=True)
    print(f"Done! Wrote {OUT_VIDEO} and {OUT_EDL}")


if __name__ == "__main__":
    main()
