# Buena Onda Brand & Shorts Visual Guide

## Brand Typography & Palette

- **Fonts** (`src/fonts.ts` via `@remotion/google-fonts`):
  - Headings / Spanish Primary: `Plus Jakarta Sans` (`600`, `700`, `800`, `latin` subset for full Spanish accents `áéíóúñ¿¡`)
  - Body / English Secondary: `Inter` (`400`, `500`, `600`, `700`, `latin`)
- **Colors**:
  - Deep Slate Backdrop / Glass Cards: `rgba(13, 18, 26, 0.88)` with border `rgba(255, 255, 255, 0.16)`
  - Terracotta (Learner / Section 1): `#E07A3D`
  - Jade Teal (Teacher / Section 2): `#1F9D8B`
  - Marigold Gold (Culture / Section 3): `#E6A82E`
  - Coral Red (Stats / Highlights): `#FF6B6B`
  - Primary Spanish Text: `#FFFFFF`
  - English Translation Text: `#F6D794`

---

## Layout 1: Long-Form YouTube (`1920×1080`, `30fps`)

Speakers sit centered (`~32%–68%` horizontally). Keep faces completely unobstructed:
- **Top-Left (`top: 48, left: 56`)**: Chapter Badge (`01 · La Pregunta / The Question`)
- **Mid-Left (`top: 174, left: 56, width: 410`)**: Key Vocab / Stat Callout cards
- **Bottom-Left (`bottom: 200, left: 56`)**: Speaker Lower-Thirds (`Khajan Pandey`, `Jorge Ambriz`)
- **Right Column (`top: 84, right: 52, width: 472`)**: Animated Visual Explainer / Map / Geography / Quote cards
- **Bottom Center (`bottom: 42`)**: Bilingual Subtitles (`36px` ES + `25px` EN) over a subtle bottom vignette

---

## Layout 2A: High-Retention 50/50 Split-Screen Shorts (`1080×1920`, `30fps`)

Inspired by `@warikoo` Shorts for maximum mobile retention:
- **Top Half (`top: 0, height: 960`, full-bleed)**:
  - Top safe padding `110px` for mobile status bar.
  - Opens with a **curiosity/progress slot tracker** (e.g., `[ ? ] [ ? ] [ ? ]` unlocking live as each point is covered).
  - High-contrast visual cards (rich dark header + crisp light UI card `#F4F2EC` + photos, maps, or animated counters), changing visual state every **3–5 seconds**.
- **Center Seam (`top: ~910–1010`)**:
  - Compact high-contrast **micro-caption pill** directly on the 50/50 split line: **4–7 Spanish words** (`38px` bold white) + compact English line (`24px` `#F6D794`).
  - Zero eye travel between visual above, caption in center, and speaker's eyes below; 100% clear of YouTube Shorts UI.
- **Bottom Half (`top: 960, height: 960`, full-bleed)**:
  - Tight chest-up full-bleed crop of the active speaker (`Khajan` → `Maestro Jorge`), automatically cropping out bottom-left meeting name tags while letting YouTube's bottom/right UI sit harmlessly over the speaker's lower torso/background.

## Layout 2B: Framed 16:9-in-9:16 Shorts (`1080×1920`, `30fps`)

Use when preserving full-width `16:9` B-roll shots is essential:
- **Top Header (`top: 96`)**: Series pill + Spanish hook (`58px`) + English subtitle (`30px`)
- **Middle 16:9 Video Frame (`top: 360, left: 48, width: 984, height: 554`, `borderRadius: 24`)**: Full uncropped 16:9 footage
- **Bilingual Subtitles (`top: 944, left: 48, right: 48`)**: Speaker tag + Spanish (`39px`) + English (`27px`)
- **Bottom Visual Card (`top: 1188, height: 492`)**: Animated map / 2×2 grid / quote / stat card (clears bottom `240px` YouTube Shorts UI safe zone)
