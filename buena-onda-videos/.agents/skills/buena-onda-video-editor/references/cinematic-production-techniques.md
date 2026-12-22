# Buena Onda Cinematic Production Keyphrases & Recipes

Reusable production vocabulary extracted from Buena Onda studio workflows (including MasterClass-inspired documentary editing). When the user names any keyphrase below in a prompt, apply the corresponding pattern directly.

---

## 1. J-Cut Noir Opening (Audio-First Reveal)

**What it is:** Audio leads visuals. Frame 0 opens on deep charcoal darkness (`#070A0F`) while the speaker's voice and a subtle ambient synth bed play in the background. After ~`0.2s` (`6 frames`), a full-screen editorial illustration rises cinematically out of darkness (`opacity: 0 → 0.86`, slow pull-in `scale: 1.14 → 1.02`) beneath a radial noir spotlight vignette, accompanied by a frosted eyebrow pill + animated accent hairline + bold centered phrase headline. After the opening phrase finishes, the noir layer smoothly dissolves (`12 frames`) to reveal the speaker on camera.

**When to use:** Cold opens where you want a high-production documentary / MasterClass trailer feel instead of starting immediately on a flat webcam frame.

**Reference implementation:** `AudioFirstNoirReveal` in `src/topics/hindi-spanish-1/components/HindiSpanishVisuals.tsx` (supports both `16:9` and `9:16` via `isVertical`).

---

## 2. Cold Open → Brand Intro Plug-In

**What it is:** Place the 1–2 line hook phrase **before** the brand intro bumper, then launch the main discussion immediately after:
1. **Cold Open (`3–5s`)**: Opening phrase / teaser (e.g., Spanish phrase + Hindi hook), trimmed past any opening countdown/slate.
2. **Brand Intro Bumper**:
   - Long-Form (`16:9`): `public/brand/Introduction-long.mp4` (trim opening/trailing silence, e.g. `0.20s → 8.97s`).
   - Short-Form (`9:16`): `public/brand/Introduction-shorts.mp4` (full-screen native vertical, e.g. `0.13s → 9.47s`).
3. **Main Discussion**: Starts directly on the core question/explanation.

**Guardrail:** Never place overlays on top of the 3D keyboard brand intro video; let the brand bumper play clean.

---

## 3. Dead-Air Tightening (Matched `xfade` + `acrossfade`)

**What it is:** Non-destructively remove awkward pauses (`>= 0.75s`) from the source recording while keeping natural `0.18–0.28s` conversational breaths, saving tightened derivatives (`cold-open-tight.mp4`, `main-tight.mp4`) without ever overwriting the original `clean-conversation.mp4`.

**Critical A/V Sync Rule:** Always keep the video `xfade` duration **strictly identical** to the audio `acrossfade` duration (`0.10–0.12s`) at every join, and compute each cumulative `offset` as `prevCumDuration - fadeDuration`. This guarantees `0ms` lip-sync drift and zero audio clicks/pops:

```bash
# Example 2-clip join (d = 0.12s): L0 = 2.04s -> offset = 2.04 - 0.12 = 1.92s
ffmpeg -y -i public/<slug>/clean-conversation.mp4 -filter_complex "
[0:v]trim=start=1.28:end=3.32,setpts=PTS-STARTPTS[v0];
[0:a]atrim=start=1.28:end=3.32,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.05[a0];
[0:v]trim=start=4.22:end=6.04,setpts=PTS-STARTPTS[v1];
[0:a]atrim=start=4.22:end=6.04,asetpts=PTS-STARTPTS,afade=t=out:st=1.72:d=0.10[a1];
[v0][v1]xfade=transition=fade:duration=0.12:offset=1.92[vout];
[a0][a1]acrossfade=d=0.12:c1=tri:c2=tri[aout]
" -map "[vout]" -map "[aout]" -c:v libx264 -preset fast -crf 16 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 public/<slug>/cold-open-tight.mp4
```

---

## 4. Ambient Synth Bed & Audio J-Cut / L-Cut Envelopes

**What it is:** Derive a subtle, in-key ambient audio bed (`ambient-bed.mp3`) directly from the warm opening harmonic pad of `public/brand/Introduction-long.mp4` (`0.55s–1.85s`, crossfaded cleanly and low-passed at `900 Hz`, attenuated to ~`0.35`):
- Play under the **J-Cut Noir Opening** (swelling gently into the brand intro) and **Outro Recap Card** so the video never starts or ends on dry room silence.
- Apply smooth `volume` fade-in (`0–12f`) and fade-out (`end-18f → end`) envelopes on the brand intro `<Video>` so its chime tail resolves softly under the first words of the main discussion.

---

## 5. TransitionSeries Cross-Dissolves (Distinct Clips)

**What it is:** Because tightened clips (`cold-open-tight.mp4`, brand intro, `main-tight.mp4`) are **distinct MP4 files** (never overlapping two decoders of the same file!), wrap them in `<TransitionSeries>` with smooth `fade()` transitions (`16f` / `0.53s` between video sections, `18f` / `0.60s` into the Outro Card). Place per-section overlays inside their respective `<TransitionSeries.Sequence>` so overlays transition cleanly with their scene.

---

## 6. Full-Screen Editorial B-Roll Cutaways (Voiceover Continuity)

**What it is:** Instead of keeping the webcam full-screen with a small corner card, alternate cinematically between **talking-head speakers** (human connection, questions, refrains) and **full-screen flat-vector editorial illustrations** (`2.5–4.0s` beats) while the speaker's voice continues uninterrupted underneath:
- `14f` cubic fade-in & fade-out, continuous Ken Burns push-in (`1.0 → 1.09`), subtle dark bottom vignette.
- Minimalist MasterClass typography: thin `7px` vertical accent bar + uppercase tracked eyebrow + bold headline + subtle gold subtitle (`bottom: 72, left: 88` in `16:9`; centered above bottom UI safe area `bottom: 240` in `9:16`).
- Always generate **text-free** custom editorial illustrations into `public/<slug>/references/` matching the Buena Onda dark-slate / teal / terracotta / marigold palette.

**Reference implementation:** `FullScreenBrollCutaway` (`zIndex: 40`) in `src/topics/hindi-spanish-1/components/HindiSpanishVisuals.tsx`.

---

## 7. Crossfading B-Roll Stage & Full-Screen Visual Punches (9:16 Shorts)

**What it is:** Two retention enhancers for `50/50` split-screen Shorts:
1. **Crossfading Top Stage**: Render stacked `<Img>` B-roll layers with `0.45s` (`Easing.inOut(Easing.cubic)`) opacity crossfades and slow Ken Burns zoom rather than hard image swaps, paired with smoothly fading concept pills.
2. **Full-Screen 9:16 Visual Punches**: On 1–2 climax beats (e.g., dramatic example or final punchline), expand a `FullScreenBrollCutaway` (`isVertical={true}`, `zIndex: 40`) over the entire `1080×1920` canvas for `2.5–3.5s`, then dissolve smoothly back to the `50/50` split-screen.

---

## 8. Clean / No-Subtitle Mode

**What it is:** When the user asks to *"keep it simple"* or *"no additional subtitles"*, omit the running bilingual subtitle track completely. Use only:
- Kinetic floating phrase callouts for the opening hook and closing punchline/refrain,
- Brief speaker lower-thirds (`1.5–3.5s`),
- Animated B-roll cutaways / top stage with concise 2–4 word concept titles.

---

## 9. Single-Source Scene & Theme Config (`data/scenes.ts`)

**What it is:** Store `TOPIC_THEME` (`backdrop`, `cardBg`, `titleColor`, `subtitleColor`, accent colors), `REFERENCE_IMAGES`, and `SCENES` in one file (`src/topics/<slug>/data/scenes.ts`) shared by both Long-Form and Short-Form compositions, and expose `titleColor`, `subtitleColor`, `accentColor`, and `imagePath` as editable props in `Interactive.create` schemas so colors and artwork can be changed either in one file or visually in Remotion Studio.
