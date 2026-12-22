# Thumbnail & Instagram Reel Cover Guide

Thumbnails and covers can be created **before export** (from the script hook, `buena-onda-videos/public/brand/jorge.jpeg`, `khajan.jpeg`, and `references/` artwork) or **after export** (using crisp speaker frames pulled directly from the rendered or clean MP4).

---

## 1. Platform Specs & Safe Zones

| Asset | Dimensions | Aspect | Format & Limit | Safe Zone & Notes |
| :--- | :--- | :--- | :--- | :--- |
| **YouTube Long-Form Thumbnail** | `1280×720` | `16:9` | PNG or JPG, **`< 2 MB`** | Keep key text/faces away from bottom-right duration timestamp (`~180×70px`). |
| **Instagram Reel Cover** | `1080×1920` | `9:16` | PNG or JPG, `< 8 MB` (JPG preferred for small size) | **Critical:** Keep headline & faces inside the **`1080×1080` center square (`y: 420–1500`)** so the Instagram profile grid crop never slices off text or foreheads. |
| **YouTube Shorts Cover** | `1080×1920` | `9:16` | PNG or JPG | Note: YouTube web Studio selects a frame from inside the Short; save a `1080×1920` cover for reference, mobile upload, or Shorts feed preview frame alignment. |

Output location: `buena-onda-videos/topics/<slug>/thumbnails/`
Suggested filenames:
- `thumb-longform-16x9.png` (or `.jpg` if PNG exceeds 2 MB)
- `cover-reel-9x16.png` (or `.jpg`)
- `thumb-short1-9x16.png`

---

## 2. Optional Post-Export Frame Extraction (FFmpeg)

When generating a thumbnail **after** recording or exporting, extract clean speaker frames with FFmpeg instead of manual screenshots:

```bash
# Extract a sharp single frame at 00:00:12.500
ffmpeg -y -ss 00:00:12.500 -i "buena-onda-videos/public/<slug>/clean-conversation.mp4" \
  -frames:v 1 -q:v 2 "buena-onda-videos/topics/<slug>/thumbnails/frame-khajan.jpg"
```

Tip: Extract 2–3 frames around expressive moments (wide eyes, smiling, gesturing) and inspect them with `read_file` to pick the sharpest non-blurry frame.

---

## 3. Choose Your Creation Engine

Pick whichever workflow fits the topic best (or combine them — e.g. AI background + Remotion/Canva typography):

### Option A: Canva MCP (Fastest Editable Design)
- Best when you want drag-and-drop tweaking afterward or team review in Canva.
- Use the installed `canva-thumbnail-maker` skill (for YouTube `16:9`) or `canva-instagram-post` skill (for `9:16` Reel cover).
- Upload speaker cutouts/frames or reference art, export PNG/JPG into `buena-onda-videos/topics/<slug>/thumbnails/`, and keep the Canva edit URL inside `publish-pack.md`.

### Option B: Remotion `<Still>` (Pixel-Exact Brand Templates)
- Best when matching existing Buena Onda series layouts (see `buena-onda-videos/src/topics/gregorian-vs-indian-calendar/CalendarsThumbnails.tsx`).
- Build a `<Still>` component reusing `HEADING_FONT` (`Plus Jakarta Sans`), `BODY_FONT` (`Inter`), dark slate vignette, and terracotta/teal/gold brand bar.
- Render directly:
  ```bash
  cd buena-onda-videos
  npx remotion still <CompositionId> "topics/<slug>/thumbnails/thumb-longform-16x9.png" --log=error
  ```
- If a PNG exceeds YouTube's `2 MB` limit, convert to high-quality JPG:
  ```bash
  ffmpeg -y -i "buena-onda-videos/topics/<slug>/thumbnails/thumb-longform-16x9.png" \
    -q:v 2 "buena-onda-videos/topics/<slug>/thumbnails/thumb-longform-16x9.jpg"
  ```

### Option C: AI `image-generator` (+ Optional Text Overlay)
- Best for bold editorial/conceptual hero art before recording or when speaker frames aren't dramatic enough.
- Generate a **text-free** base illustration matching Buena Onda colors (`#070A0F`, `#1F9D8B`, `#E07A3D`, `#E6A82E`) with clean negative space for the headline.
- Add crisp Spanish/English text (`3–5 words max`, high contrast) via Remotion `<Still>` or Canva so spelling and accents (`áéíóúñ¿¡`) stay razor-sharp.

---

## 4. Visual QA Checklist (Inspect Every Image with `read_file`)

- [ ] **3–5 punchy words** max — readable at mobile thumbnail size (`~160px` wide).
- [ ] **High contrast** between headline text and background (dark gradient/scrim behind light text).
- [ ] **Correct Spanish accents & punctuation** (`áéíóúñ¿¡`).
- [ ] **Faces clean & unobstructed** (no badges or text crossing eyes/mouth).
- [ ] **Safe zones verified**:
  - YouTube `16:9`: bottom-right timestamp corner clear.
  - Instagram `9:16`: key headline + faces centered inside `y: 420–1500` (`1:1` profile grid crop).
- [ ] **File size checked**: YouTube thumbnails strictly **`< 2 MB`** (validated automatically by `check-publish-pack.mjs`).
