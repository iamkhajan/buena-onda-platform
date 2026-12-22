# Pre-Recording Readiness Checklist & Blueprint

Use this checklist before hitting record so raw footage edits cleanly into `16:9` YouTube Long-Form, `9:16` YouTube Shorts, and `9:16` Instagram Reels. Aligns with `brand/guides/recording-guide-template.html`.

---

## 1. Camera, Audio & Framing Pre-Flight

- [ ] **Audio echo check**: Both speakers wear headphones/earbuds (zero speaker-to-mic feedback).
- [ ] **Recording spec**: Horizontal `16:9`, `1920×1080` (or highest clean 1080p available), `30fps`, camera at eye level.
- [ ] **Center framing for dual aspect ratio**: Keep both faces centered horizontally (`~32%–68%` of frame) so the same clip works for `16:9` overlays AND tight chest-up `9:16` split-screen crops.
- [ ] **Lighting**: Key light (window or lamp) in front of the speaker; avoid bright windows directly behind.
- [ ] **Clean frame**: Hide meeting platform name tags / floating toolbars if possible so lower-thirds stay clean.
- [ ] **Lead-in & tail pauses**: Smile and hold **3 seconds of silence** before speaking (and after any retake trigger). Hold **2 seconds of silence** after the final word.
- [ ] **Turn-taking pauses**: Leave **1–2 seconds of silence** between Khajan and Maestro Jorge so `silencedetect` and Shorts cut points stay razor-clean with zero overlapping speech.
- [ ] **Optional thumbnail pose**: Hold 2–3 expressive reactions (curious question, smiling thumbs-up, surprised point) right after wrapping so clean stills can be extracted with FFmpeg.

---

## 2. Script Readiness Gate (`topics/<slug>/workflow.md`)

- [ ] **3-second cold-open hook** written in natural Spanish (plus English translation and optional Hindi line).
- [ ] **3–4 crisp pillars** — each point short enough to become a visual beat (`3–5s` changes in Shorts) or its own `<60s` Short/Reel.
- [ ] **Both speakers featured** in every planned Short: Khajan asks the hook question → Maestro Jorge answers.
- [ ] **Closing CTA & comment question** included at the end of the long-form script (and a concise CTA line for Shorts/Reels).
- [ ] **Key vocabulary / numbers / dates / proper nouns** double-checked for Spanish accents (`áéíóúñ¿¡`) before building subtitles or callouts.

---

## 3. Beat-by-Beat Edit & Animation Plan Template

Copy this table into `buena-onda-videos/topics/<slug>/workflow.md` before recording so editing, B-roll generation, and animation work stay predictable:

```markdown
## Edit & Animation Plan

**Target Deliverables:** [ ] Long-Form 16:9  [ ] YouTube Short 9:16  [ ] Instagram Reel 9:16
**Opening Style:** J-Cut Noir Opening + Brand Intro Plug-In / Standard 4.5s Intro Card
**Pacing Rule:** Dead-air tightening on pauses >= 0.75s (matched xfade + acrossfade 0.10–0.12s)
**Subtitle Mode:** Bilingual ES + EN / Clean (No-Subtitle) Mode

| Beat | Spoken Cue / Timestamp | Target Dur | Edit Action (Where / What) | Reference Image | Animation / Overlay | Tool |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Cold Open** | First hook phrase | 3–5s | Trim slate; lead audio 0.2s over dark noir | `references/01-hook.jpg` | J-Cut Noir Opening + kinetic title | `ffmpeg` + `remotion` |
| **Intro** | Brand bumper | ~8–9s | Insert `Introduction-long.mp4` / `Introduction-shorts.mp4` | — | Clean bumper (no overlays) + audio fade | `remotion` |
| **Beat 1** | Core question / context | 10–15s | Cut dead air; keep Khajan on camera | `references/02-context.jpg` | Lower-third + Chapter Badge (`01`) | `ffmpeg` + `remotion` |
| **Beat 2** | Point 1 explanation | 15–20s | Voiceover cutaway on example phrase | `references/03-point1.jpg` | Full-Screen B-Roll Cutaway / 50/50 Stage | `image-generator` + `remotion` |
| **Beat 3** | Climax / contrast beat | 10–15s | Full-screen visual punch on Short | `references/04-climax.jpg` | 9:16 Visual Punch + Kinetic Callout | `remotion` |
| **Outro** | Recap + CTA | 5–6s | Hold tail, swell `ambient-bed.mp3` | — | Bilingual Outro Recap Card + CTA | `ffmpeg` + `remotion` |
```

---

## 4. Reference Image Planning (`public/<slug>/references/`)

Name files sequentially so Remotion `data/scenes.ts` stays clean and sortable:

- `01-<slug-beat>.jpg`
- `02-<slug-beat>.jpg`
- `03-<slug-beat>.jpg`

### Prompt Guidelines for `image-generator`
- **No baked-in text**: Always ask for *"text-free, no words, no letters, no watermarks"* so Remotion handles crisp bilingual typography separately.
- **Consistent Buena Onda palette**: Dark slate backdrop (`#070A0F` / `#0D121A`), jade teal (`#1F9D8B`), warm terracotta (`#E07A3D`), marigold gold (`#E6A82E`), and occasional coral accent (`#FF6B6B`).
- **Editorial style**: Flat-vector / cinematic minimalist editorial illustration with clean focal subject centered (works cleanly in both `16:9` widescreen cutaways and `9:16` / top-half split-screen crops).
- **Register assets**: Record each generated image path and short description in `buena-onda-videos/public/<slug>/manifest.json` under `"references"`.

---

## 5. Quick Readiness Sign-Off

Proceed to recording only when:
- [ ] `workflow.md` has the bilingual script + Edit & Animation Plan filled in.
- [ ] Required reference images are listed (ideally pre-generated in `public/<slug>/references/`).
- [ ] Thumbnail/Reel cover hook concept (3–5 words + visual contrast) is noted.
- [ ] Headphones, 16:9 1080p framing, front lighting, and silent lead-in/tail are checked.
