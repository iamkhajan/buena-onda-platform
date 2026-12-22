# Buena Onda Platform

Conversational Spanish-learning & cross-cultural content workspace (**Khajan Pandey** — Spanish learner + **Maestro Jorge Ambriz** — native Spanish speaker from Mexico, bridging Mexico/Spanish and Bharat/Hindi/English).

## Key Files (Read On Demand)

- `brand/channel-context.md` — channel identity, audience, pillars, brand anchors, and **published** videos only.
- `research/tracker.md` — active topic pipeline & lifecycle status (`idea` → `published` | `parked`).
- `buena-onda-videos/` — Remotion studio (`topics/<slug>/`, `public/<slug>/`, `src/topics/<slug>/`, `out/<slug>/`).

## 5-Step Content Workflow

1. **Research** (`buena-onda-research`) — 3 parallel scouts → `research/<slug>.md` + update `research/tracker.md`.
2. **Packaging** *(planned)* — lock core angle, title, thumbnail concept, and 3s hook before scripting.
3. **Script** *(planned)* — bilingual script, pauses & visual cues in `buena-onda-videos/topics/<slug>/workflow.md`.
4. **Edit & Thumbnails** (`buena-onda-video-editor`, `canva-thumbnail-maker` / Remotion `<Still>`).
5. **Publish** *(currently in `buena-onda-production`, to be split into `buena-onda-publish`)* — validate exports & publish pack, upload to YouTube & Instagram.

## Hard Rules

- **Published-only boundary:** Never add un-published or researched topics to `brand/channel-context.md`; promote a topic there only when `status: published`.
- **Non-destructive media:** Never overwrite original raw recordings in `buena-onda-videos/public/<slug>/`.
- **Human review before publishing:** Default uploads to Draft / Unlisted and always stop before clicking final Publish/Share.
- **Baby steps:** Keep workflows modular and simple — one focused skill per step.
