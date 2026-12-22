---
name: buena-onda-production
description: >-
  End-to-end production and publishing workflow for Buena Onda Spanish-learning
  videos (YouTube Long-Form, YouTube Shorts, and Instagram Reels). Use when the
  user wants to plan or start a new video topic, run a pre-recording readiness
  check (script, edit/animation plan, reference images), coordinate FFmpeg and
  Remotion editing, generate thumbnails or Instagram Reel covers (before or
  after export), prepare a metadata publish pack (title, description, hashtags,
  chapters), or upload finished videos to YouTube and Instagram.
---

# Buena Onda Production & Publishing Workflow

Use this runbook to take a Buena Onda video topic smoothly from idea to ready-to-publish YouTube and Instagram uploads. Users can enter at **any** stage — always check what already exists before creating new files.

## Stage 0: Topic Scaffolding & Resume Detection

1. If the topic does not exist yet, scaffold it from `buena-onda-videos/`:
   ```bash
   cd buena-onda-videos && npm run new-topic -- <slug> "<Topic Title>"
   ```
2. Inspect existing folders to determine the current stage and skip completed steps:
   - `buena-onda-videos/topics/<slug>/` (`workflow.md`, `recording-guide.html`, `thumbnails/`, `publish-pack.json`, `publish-pack.md`)
   - `buena-onda-videos/public/<slug>/` (raw/clean `.mp4`, `references/`, `manifest.json`)
   - `buena-onda-videos/out/<slug>/` (rendered `.mp4` exports)
3. Briefly tell the user which stage the topic is in and confirm the target deliverables (`16:9` Long-Form, `9:16` YouTube Short, and/or `9:16` Instagram Reel) if ambiguous.

---

## Stage 1: Pre-Recording Readiness Check (Gate Before Recording)

Read [Pre-Recording Checklist](./references/pre-recording-checklist.md) and confirm all four artifacts before the user records:

1. **Bilingual Script (`buena-onda-videos/topics/<slug>/workflow.md`)**:
   - Clear 3-second opening hook, 3–4 short pillars (`ES` + `EN`, optional Hindi), closing CTA, and a viewer comment prompt.
   - Include explicit **1–2s silence pauses** between speaker turns so Shorts can be cut cleanly.
2. **Edit & Animation Blueprint (inside `workflow.md`)**:
   - Target formats (`16:9` Long-Form, `9:16` YouTube Short, `9:16` Instagram Reel).
   - Planned cut/trim rules (dead-air tightening threshold `>= 0.75s`, Shorts structure opening with **Khajan** asking the hook → **Maestro Jorge** answering).
   - Beat-by-beat table specifying *where to edit*, *what to edit*, *reference image*, *animation/overlay* (J-Cut Noir Opening, Full-Screen B-Roll Cutaway, 50/50 Split Stage, 9:16 Visual Punch, Kinetic Callout, Progress Tracker), and *tool* (`ffmpeg`, `remotion`, `image-generator`, or `canva`).
3. **Reference Images (`buena-onda-videos/public/<slug>/references/`)**:
   - List required text-free editorial illustrations (`01-*.jpg`, etc.) matching the Buena Onda palette (`#070A0F` slate, `#1F9D8B` teal, `#E07A3D` terracotta, `#E6A82E` marigold).
   - Pre-generate them now when possible (or flag which ones remain) and register paths in `buena-onda-videos/public/<slug>/manifest.json`.
4. **Camera & Audio Pre-Flight**:
   - Confirm items from `brand/guides/recording-guide-template.html` (headphones, 16:9 1080p eye-level, centered face for safe 9:16 crop, front lighting, hidden meeting name tags, 3s silent lead-in, 2s silent tail, and optional expressive thumbnail pose).

---

## Stage 2: Post-Production (FFmpeg + Remotion Editing Handoff)

Use the right tool for each job:

| Tool | Role in This Pipeline |
| :--- | :--- |
| **FFmpeg** | Raw inspection (`inspect-video.sh`), `silencedetect`, non-destructive filler/silence cleaning (`edl.json` + `build_clean_video.py`), matched `xfade` + `acrossfade` dead-air tightening (`0ms` A/V drift), ambient audio bed (`ambient-bed.mp3`), optional loudness normalization (`loudnorm` `-14 LUFS`), and extracting clean stills for thumbnails. |
| **Remotion** | Branded `16:9` & `9:16` compositions, J-Cut Noir Opening, Brand Intro Plug-In (`public/brand/Introduction-long.mp4` / `Introduction-shorts.mp4`), `<TransitionSeries>` dissolves, Ken Burns B-roll cutaways, `50/50` split-screen Shorts with progress trackers, kinetic callouts, bilingual subtitles, and `<Still>` thumbnails. |
| **Image Generator / Canva MCP** | Text-free editorial B-roll illustrations (`public/<slug>/references/`) and editable thumbnails/Reel covers (`topics/<slug>/thumbnails/`). |

1. **Delegate editing execution to `buena-onda-video-editor`**: Read and follow `buena-onda-videos/.agents/skills/buena-onda-video-editor/SKILL.md` along with its `references/brand-and-shorts-guide.md` and `references/cinematic-production-techniques.md` for all Remotion composition, guardrail, preview, and verification rules.
2. **Validate every rendered MP4** in `buena-onda-videos/out/<slug>/` before generating the publish pack or uploading:
   ```bash
   bash .agents/skills/buena-onda-production/scripts/validate-export.sh "buena-onda-videos/out/<slug>/<file>.mp4" <short|reel|long>
   ```
   Resolve any `FAIL` (e.g., wrong aspect ratio, missing audio, non-H.264/non-`yuv420p`) and review `WARN` items (e.g., duration, bitrate, sample rate) before proceeding.

---

## Stage 3: Thumbnail & Instagram Reel Cover (Before or After Export)

Read [Thumbnail & Cover Guide](./references/thumbnail-and-cover-guide.md) before creating artwork. This stage can run **before export** (using the script hook + `buena-onda-videos/public/brand/jorge.jpeg`, `khajan.jpeg` + reference art) or **after export** (extracting expressive speaker frames from the MP4 with FFmpeg).

1. Pick the best engine for the topic (or ask if unclear):
   - **Canva MCP** (`canva-thumbnail-maker` / `canva-instagram-post`) — editable designs and rapid brand variations.
   - **Remotion `<Still>`** (see `src/topics/gregorian-vs-indian-calendar/CalendarsThumbnails.tsx`) — pixel-exact JSX templates rendered via `npx remotion still <Id> topics/<slug>/thumbnails/<name>.png`.
   - **AI `image-generator`** — bespoke editorial scenes, optionally paired with a Remotion or Canva text overlay.
2. Respect platform safe zones and limits:
   - **YouTube Long-Form**: `1280×720` PNG/JPG (`< 2 MB`).
   - **Instagram Reel Cover**: `1080×1920` PNG/JPG with all key text and faces inside the `1080×1080` center square (`y: 420–1500`) so the profile grid crop stays clean.
   - **YouTube Shorts**: Optional `1080×1920` reference cover; note that YouTube Shorts selects a frame from the video on web (custom thumbnails are typically set via mobile/eligible tools).
3. Save final images in `buena-onda-videos/topics/<slug>/thumbnails/` and visually inspect every generated image with `read_file` to verify contrast, spelling/accents (`áéíóúñ¿¡`), unobstructed faces, and safe zones.

---

## Stage 4: Metadata & Publish Pack

Read [Publishing Guide](./references/publishing-guide.md) for copy limits, hashtag strategy, and schema details.

1. Initialize starter files if they do not exist:
   ```bash
   node .agents/skills/buena-onda-production/scripts/check-publish-pack.mjs --init <slug> "<Topic Title>"
   ```
2. Populate both:
   - `buena-onda-videos/topics/<slug>/publish-pack.json` (structured payload for validation, browser upload, and optional API/Zapier hooks).
   - `buena-onda-videos/topics/<slug>/publish-pack.md` (copy-ready human reference with titles, descriptions, YouTube chapters for long-form, hashtags, pinned comment CTA, and visibility set to `unlisted` or `draft`).
3. Validate the publish pack before uploading:
   ```bash
   node .agents/skills/buena-onda-production/scripts/check-publish-pack.mjs "buena-onda-videos/topics/<slug>/publish-pack.json"
   ```
   Fix any reported `FAIL` (missing video/thumbnail files, titles over 100 chars, captions over 2200 chars, thumbnail over 2 MB) before Stage 5.

---

## Stage 5: Upload to YouTube & Instagram

Follow the full checklist in [Publishing Guide](./references/publishing-guide.md).

- **Default — Browser-Assisted Upload (`browser` subagent)**:
  1. Stage the validated MP4 and thumbnail/cover image as single-segment filenames inside `<Artifact Directory Path>/browser_sandbox/uploads/`.
  2. **YouTube Studio** (`https://studio.youtube.com`): Upload the MP4, fill title/description/chapters/hashtags, attach the `1280×720` thumbnail (or pick the best cover frame for Shorts), select *Not made for kids*, set visibility to `Unlisted` (or `Draft`), and **stop before clicking Publish / Save Public** for user review.
  3. **Instagram / Meta Business Suite** (`https://www.instagram.com` or `https://business.facebook.com`): Upload the `9:16` MP4 as a Reel, upload the `1080×1920` cover (checking the `1:1` profile grid crop preview), paste caption + hashtags, and **stop before clicking Share** (or save as Draft) for user review.
  4. If a login prompt appears, pause and ask the user to sign in, then resume the same browser subagent session.
- **Optional Automation Hooks**: `publish-pack.json` can also feed YouTube Data API v3 (`youtube.upload`), Instagram Graph API (requires a publicly hosted video URL), or the Zapier plugin when the user explicitly requests automated API publishing.
