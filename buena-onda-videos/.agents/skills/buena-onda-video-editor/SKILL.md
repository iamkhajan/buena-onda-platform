---
name: buena-onda-video-editor
description: >-
  End-to-end workflow for editing Buena Onda Spanish-learning conversation videos
  (learner + Spanish teacher) in Remotion into a branded 16:9 long-form YouTube
  video and high-retention 9:16 YouTube Shorts with bilingual (ES + EN) subtitles,
  chapters, lower-thirds, and visual explainers. Use when the user provides a new
  raw video recording to edit for YouTube or Shorts in this workspace.
---

# Buena Onda Video Editor Workflow

Follow this runbook whenever a new raw Spanish-learning conversation video is provided for YouTube long-form, YouTube Shorts, and/or Instagram Reels editing plus thumbnail creation. Also consult the installed `remotion-best-practices` and `remotion-interactivity` skills for Remotion API rules.

## Inputs, Preconditions & Already-Done Guard

- **Inputs:**
  - **`<slug>`** *(required)* — topic slug matching `buena-onda-videos/public/<slug>/`.
  - **Source footage** *(required)* — raw or pre-cleaned `.mp4` in `buena-onda-videos/public/<slug>/` (never overwrite the original recording).
  - **Upstream docs (read first):** `buena-onda-videos/topics/<slug>/workflow.md` (script + Edit & Animation Plan + B-roll list), `packaging/<slug>.md` (locked titles, hooks, thumbnail concept), and `brand/channel-context.md`.
  - **Optional flags:** sub-stage (`edit` | `render` | `thumbnails`) or `--force` to redo existing outputs.
- **Step 0 Guard:**
  1. **Require footage:** If no source `.mp4` exists in `buena-onda-videos/public/<slug>/`, **stop** and ask the user for the recording (only thumbnails may be drafted early if requested).
  2. **Already-Done Guard:** Check for non-placeholder `src/topics/<slug>/compositions.tsx`, rendered `out/<slug>/*.mp4`, and `topics/<slug>/thumbnails/*`. Skip already-completed sub-stages and report what exists unless `--force` or the user explicitly asks to redo them.
  3. **Update tracker:** Update the `<slug>` row in `research/tracker.md` (and frontmatter in `packaging/<slug>.md` / `research/<slug>.md` if present) to `status: editing`. Never add un-published topics to `brand/channel-context.md`.

### Tool Matrix (Use the Right Tool per Job)

| Tool | Role in Step 4 |
| :--- | :--- |
| **FFmpeg** | Raw inspection (`inspect-video.sh`), `silencedetect`, non-destructive filler/silence cleaning (`edl.json` + `build_clean_video.py`), matched `xfade` + `acrossfade` dead-air tightening (`0ms` A/V drift), ambient audio bed (`ambient-bed.mp3`), and extracting clean speaker stills for thumbnails. |
| **Remotion** | Branded `16:9` & `9:16` compositions, J-Cut Noir Opening, Brand Intro Plug-In (`public/brand/Introduction-long.mp4` / `Introduction-shorts.mp4`), `<TransitionSeries>` dissolves, Ken Burns B-roll cutaways, `50/50` split-screen Shorts with progress trackers, kinetic callouts, bilingual subtitles, and `<Still>` thumbnails. |
| **Image Generator / Canva MCP** | Text-free editorial B-roll illustrations (`public/<slug>/references/`) and editable thumbnails / Instagram Reel covers (`topics/<slug>/thumbnails/`). |

## Step 1: Inspect the Raw Video (Non-Destructive)

1. Scaffold the topic folders if they don't exist yet (`cd buena-onda-videos && npm run new-topic -- <slug> "<Title>"`), and place the footage into `public/<slug>/<slug>.mp4` (or `public/<slug>/clean-conversation.mp4` if pre-cleaned — never overwrite the user's original recording).
2. Run the inspection helper script from `buena-onda-videos/` to extract metadata, speech-pause timestamps, a visual contact sheet, and 20-second audio chunks into the conversation scratch directory:
   ```bash
   cd buena-onda-videos && bash .agents/skills/buena-onda-video-editor/scripts/inspect-video.sh "public/<slug>/<file>.mp4" "<scratch-dir>/inspect"
   ```
3. Inspect `<scratch-dir>/inspect/contact_sheet.jpg` and listen to the audio chunks (`chunk_*.mp3`) with `read_file` to note:
   - Speaker names & roles (typically **Khajan Pandey** — *Estudiante de Español* and **Maestro Jorge Ambriz** — *Maestro de Español*).
   - Any opening slate/outtake (e.g., *"grabando, toma dos"*) to trim with `trimBefore`.
   - Any audio glitches/feedback whistles or B-roll cutaways.
   - Exact silence-bounded timestamps for every sentence and topic shift.

## Step 2: Confirm Key Choices (Only If Ambiguous)

Read `topics/<slug>/workflow.md` and `packaging/<slug>.md` first — only ask the user for choices not already locked there:
- **Deliverables**: Long-form `16:9` YouTube (`1920×1080`), `9:16` Shorts (`1080×1920`), or both.
- **Opening & Intro Style**:
  - **J-Cut Noir Opening + Brand Intro Plug-In** *(recommended for high production value)*: Audio + ambient synth bed lead over dark noir while the illustration rises cinematically, revealing the cold-open hook → brand intro bumper (`public/brand/Introduction-long.mp4` / `Introduction-shorts.mp4`) → main discussion.
  - **Standard Intro Card (`4.5s`)**: Bilingual title card before the conversation.
- **Pacing**: **Dead-Air Tightening** (non-destructive silence trimming with matched `xfade` + `acrossfade`) vs. unedited natural pauses.
- **B-Roll Style**: **Full-Screen Editorial B-Roll Cutaways** (MasterClass voiceover continuity) vs. **Right-Side Visual Panels** over talking-head video.
- **Subtitles**: Full **bilingual Spanish + English** (Spanish bold white, natural English `#F6D794`) vs. **Clean / No-Subtitle Mode** (kinetic hook/punchline callouts + B-roll only).
- **Shorts layout**:
  - **50/50 Split-Screen (Warikoo style — recommended for high retention)**: Crossfading B-roll visual stage & progress tracker on top half (`1080×960`), tight chest-up speaker on bottom half (`1080×960`), optional full-screen `9:16` visual punches.
  - **Framed 16:9-in-9:16**: Use when the source video contains wide `16:9` B-roll that must not be cropped.
- **Export**: Preview in Remotion Studio first (default) vs. also render final `.mp4` files.

### Cinematic Production Keyphrases (Quick Reference)

See [Cinematic Production Techniques](./references/cinematic-production-techniques.md) for exact recipes whenever the user invokes any of these production keyphrases:

| Keyphrase | Effect Applied |
| :--- | :--- |
| **J-Cut Noir Opening** | Voice + subtle ambient synth start on dark noir (`#070A0F`); editorial illustration + minimalist title rise out of darkness before dissolving to the speaker. |
| **Cold Open → Brand Intro Plug-In** | Hook phrase plays first → native `Introduction-long.mp4` / `Introduction-shorts.mp4` bumper → main discussion starts cleanly. |
| **Dead-Air Tightening** | Non-destructively remove pauses (`>= 0.75s`) via matched `xfade` + `acrossfade` (`0.10–0.12s`, `0ms` A/V drift) into `cold-open-tight.mp4` & `main-tight.mp4`. |
| **Ambient Synth Bed & Audio Envelopes** | Low-passed harmonic pad from brand intro under cold open & outro + smooth volume fade-in/out on intro bumper. |
| **TransitionSeries Cross-Dissolves** | Smooth `0.53–0.60s` `fade()` transitions between distinct video files (never overlapping decoders of the same file). |
| **Full-Screen Editorial B-Roll Cutaways** | Full-bleed text-free illustrations with Ken Burns motion + minimalist left-bar title sweeping over continuous speaker voiceover. |
| **Crossfading B-Roll Stage & 9:16 Punches** | `0.45s` stacked image crossfades in the Short's top half + full-screen `9:16` cutaway punches on climax beats. |
| **Clean / No-Subtitle Mode** | No running subtitles; keep only kinetic hook/punchline callouts, brief lower-thirds, and B-roll visuals. |
| **Single-Source Scene & Theme Config** | Centralize `TOPIC_THEME` (`titleColor`, `subtitleColor`, accents), `REFERENCE_IMAGES`, and `SCENES` in `data/scenes.ts` + expose color pickers in Studio. |

## Step 3: Build Timestamped Bilingual Subtitles

Create `src/topics/<slug>/data/subtitles.ts` with timestamps **relative to the original source file** (`startMs`, `endMs`, `speaker`, `es`, `en`):
- Keep timestamps aligned to the `silencedetect` boundaries from Step 1.
- For Shorts, keep subtitle bites crisp (**4–7 Spanish words / 1.5–2.5s**) for fast mobile pacing.
- Split long sentences at natural pauses so a Short cut never displays words from before the trim point.

## Step 4: Build the Long-Form YouTube Composition (`1920×1080`, `30fps`)

See [Brand & Shorts Layout Guide](./references/brand-and-shorts-guide.md) for fonts, colors, and safe areas.

Place topic code in `src/topics/<slug>/` (with shared theme/image config in `data/scenes.ts`) and reuse shared UI from `src/shared/` (`fonts.ts`, `components/ChapterBadge.tsx`, `components/SpeakerLowerThird.tsx`, `components/CalloutCards.tsx`):
1. **Opening**: Either a **J-Cut Noir Opening → Brand Intro Plug-In** (`cold-open-tight.mp4` + `ambient-bed.mp3` → `public/brand/Introduction-long.mp4`) or a **Bilingual Intro Card (`4.5s`)**.
2. **Main Conversation** (`main-tight.mp4` when silence-tightened, or `clean-conversation.mp4` with `trimBefore` past any opening slate) containing:
   - `<Video src={staticFile("<slug>/<file>.mp4")} objectFit="cover" style={{ width: "100%", height: "100%" }} />`
   - Subtle top/bottom vignette gradient for text legibility.
   - Non-overlapping `<Track>`s: **Full-Screen Editorial B-Roll Cutaways** (or right-side visual explainer panels), **Chapter Badges** (top-left), **Speaker Lower-Thirds**, **Kinetic Phrase Callouts**, and optional **Bilingual Subtitles** (omit in Clean / No-Subtitle Mode).
3. **Outro Recap Card (`4.5–6s`)**: Bilingual recap + viewer CTA (with optional soft `ambient-bed.mp3` swell).
4. Provide ready-to-paste **YouTube Chapters** timestamps in your final response.

## Step 5: Build YouTube Shorts (`1080×1920`, `30fps`, `< 60s` Each)

Create 2–3 self-contained Shorts registered inside `src/topics/<slug>/compositions.tsx` (under a nested `<Folder name="Shorts">` inside the topic's `<Folder>`), and register the topic component in `src/Root.tsx`:
- **Both Speakers Required**: Every Short **must open on camera with the learner (Khajan)** asking the hook question, then cut cleanly to the **teacher (Maestro Jorge)** answering.
- **High-Retention Pacing**:
  - Open on frame 0 directly with speech (no slow intro card).
  - Include a visible **progress / mystery tracker** (e.g., `? / ? / ?` slots unlocking as each point is revealed) and trigger a visual change every **3–5 seconds**.
  - Every cut point must land inside a verified silence pause (`>= 0.25s`) — zero mid-word cuts.

### Mandatory Remotion Technical Guardrails

Follow these rules to avoid known pitfalls in this project:
1. **Prevent Studio Preview Audio Dropouts (`@remotion/media@4.0.548`)**:
   - When cutting a Short (e.g., 50s) from a longer video (e.g., 3+ min), **always pass `trimBefore` and `durationInFrames` directly onto `<Video>`** (never rely solely on a parent wrapper's `trimBefore`, or Studio preview audio will stop at `compositionDuration - trimBefore`).
   - Mirror the same `trimBefore` and `durationInFrames` on a sibling `<Sequence layout="none">` for subtitles and visual tracks so everything stays locked to the source clock.
2. **Never Overlap Two `<Video>` Decoders of the Same File**:
   - Place consecutive clips from the **same** MP4 as strictly non-overlapping items on a `<Track>` (zero gap, zero overlap).
   - If you want `<TransitionSeries>` cross-dissolves between sections (e.g., Cold Open → Brand Intro → Main Discussion), use **distinct MP4 files** (`cold-open-tight.mp4`, `Introduction-long.mp4` / `Introduction-shorts.mp4`, `main-tight.mp4`) so no two `<Video>` decoders ever open the same file simultaneously.
3. **Props & Types**:
   - Use `objectFit="cover"` directly on `<Video>`, never inside `style`.
   - Components created with `Interactive.create({ layout: "none" })` must accept `readonly style?: React.CSSProperties` and spread `...style` on their root element.
   - Any `type: "number"` field in an `Interactive.create` schema must include `hiddenFromList: false`.

## Step 6: Verify Before Delivering (Human Gate Before Full Render)

1. **Typecheck & Lint**: Run `npm run lint` (`eslint src && tsc`) — must exit with 0 errors and 0 warnings.
2. **Visual Verification**: Render keyframe PNGs with `npx remotion still <CompositionId> <scratch-path> --frame=<n> --log=error` (intro, both speakers, visual panels, and frame 30 of every Short) and inspect every PNG with `read_file` to confirm zero overlapping labels, proper safe areas, and crisp typography.
3. **Audio Cut Verification**: For each Short, render a low-res verification clip (`--scale=0.25 --frames=...`) covering the cut points, extract `.mp3` with `ffmpeg`, and listen with `read_file` to confirm smooth cuts and continuous audio.
4. **Studio Preview & Human Gate**:
   - Ensure Remotion Studio is running (`npx remotion studio`) and share direct `http://localhost:3000/<CompositionId>` preview links.
   - Include exact `npx remotion render <CompositionId> out/<slug>/<file>.mp4` commands — **pause for user approval** before running full MP4 renders unless the user explicitly asked to render right away.

## Step 6B: Thumbnails, Reel Covers & Export Validation

1. **Create Thumbnails & Instagram Reel Covers**: Follow [Thumbnail & Cover Guide](./references/thumbnail-and-cover-guide.md) (Canva MCP `canva-thumbnail-maker` / `canva-instagram-post`, Remotion `<Still>`, or AI `image-generator`; usable before or after export with FFmpeg frame extraction). Save final PNG/JPGs to `buena-onda-videos/topics/<slug>/thumbnails/` and visually inspect every image with `read_file`.
2. **Validate Every Rendered MP4** before handing off to Step 5 (`buena-onda-publish`):
   ```bash
   bash ../.agents/skills/buena-onda-publish/scripts/validate-export.sh "out/<slug>/<file>.mp4" <short|reel|long>
   ```
   *(From repo root: `bash .agents/skills/buena-onda-publish/scripts/validate-export.sh "buena-onda-videos/out/<slug>/<file>.mp4" <short|reel|long>`.)*
3. **Human Gate to Publish:** Share links to the validated MP4(s) and thumbnail/cover image(s), and ask for approval before advancing to `buena-onda-publish` (Step 5).
