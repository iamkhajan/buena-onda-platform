---
name: buena-onda-packaging
description: >-
  Lock a Buena Onda video's core angle, ranked title options, thumbnail and
  Instagram Reel cover concepts, 3-second spoken hooks, and chapter beat
  skeleton in packaging/<slug>.md before scripting. Use whenever advancing a
  researched topic into packaging, aligning deliverables across YouTube
  Long-Form, YouTube Shorts, and Instagram Reels, or weaving in cross-cultural
  India ↔ Mexico twists.
---

# Buena Onda Packaging Workflow

Use this skill after `buena-onda-research` (or whenever a topic's angle is ready to lock) to create a crisp, approval-ready packaging brief **before** writing the full bilingual script.

## Inputs & Parameters

- **`<slug>`** *(required)* — topic slug matching `research/<slug>.md` (or new slug if packaging directly).
- **`research_path`** *(optional)* — defaults to `research/<slug>.md`.
- **`angle` / `twists`** *(optional)* — chosen angle or India ↔ Mexico twist to emphasize.
- **`--force`** *(optional)* — overwrite or regenerate an existing `packaging/<slug>.md`.

## Step 0: Precondition & Already-Done Guard

1. **Already-Done Guard:** Check if `packaging/<slug>.md` already exists. If it exists and `--force` was **not** passed (especially if Section 8 **Packaging Approval Gate** is already checked or `status` is past `packaging`), **do not overwrite or recreate it** — report the existing file path, locked title/thumbnail picks, and current status, and ask whether to reuse it or revise (`--force`).
2. **Upstream Check:** Read `research/<slug>.md` if present:
   - If `verdict: SKIP` or `status: parked`, warn the user and confirm they want to revive the topic before packaging.
   - If `research/<slug>.md` does not exist, briefly confirm the user wants to package without prior research (or offer to run `buena-onda-research` first).

## Step 1: Load Context

1. Read [`brand/channel-context.md`](../../../brand/channel-context.md) for host dynamic (**Khajan Pandey** & **Maestro Jorge Ambriz**), visual palette, fonts, and already-published episodes.
2. Read `research/<slug>.md` (if present) and [`research/tracker.md`](../../../research/tracker.md) to verify facts, hooks, and current pipeline status.
3. Read [Thumbnail & Cover Guide](../buena-onda-video-editor/references/thumbnail-and-cover-guide.md) and [Publishing Guide](../buena-onda-publish/references/publishing-guide.md) for copy limits and platform safe zones:
   - **YouTube Long-Form title:** `<= 100 chars` (aim `<= 65`) · Thumbnail `1280×720`, `< 2 MB` (keep bottom-right clear).
   - **YouTube Short title:** `<= 100 chars` (aim `<= 60`, include `#Shorts`) · Always open on **Khajan** asking the hook question.
   - **Instagram Reel:** First-line caption hook `<= 125 chars` · Cover `1080×1920` with headline & faces inside `1080×1080` center square (`y: 420–1500`).

## Step 2: Lock Core Angle & Deliverable Lineup

Infer target formats and twists from `research/<slug>.md` and user input (only ask if missing or ambiguous):
- Target formats (`Long-Form 16:9`, `YouTube Shorts 9:16`, `Instagram Reels 9:16`).
- Any user-requested twists, regional examples, or India ↔ Mexico parallels.
- Clean learner–teacher dynamic: **Khajan** asks the opening hook question in learner-friendly Spanish (plus Hindi/India context when natural) → **Maestro Jorge** responds with authentic Mexican Spanish and cultural nuance.

## Step 3: Draft `packaging/<slug>.md`

Create `packaging/<slug>.md` following [`packaging/_template.md`](../../../packaging/_template.md) (**1–2 pages max** — crisp and decision-ready, not a full script):

1. **Core Angle & Episode Promise**
2. **Deliverable Lineup** (Long-Form + 2–3 Shorts/Reels)
3. **Ranked Title Options** (3 per format, respecting character limits & Spanish accents `áéíóúñ¿¡`)
4. **Thumbnail & Instagram Reel Cover Concepts** (2–3 distinct concepts with 3–5 word copy, layout, Buena Onda palette, safe zones, and engine choice: `canva-thumbnail-maker` / Remotion `<Still>` / `image-generator`)
5. **Exact 3-Second Spoken Hooks** (Cold Open: `ES` + `EN` + optional `Hindi`, Khajan → Jorge)
6. **Episode Beat Skeleton** (4–6 chapters — outline only; full dialogue belongs in Step 3 Scripting)
7. **Viewer Comment Triggers & Pinned Comment**
8. **Packaging Approval Gate** (Title choice, Thumbnail choice, Ready for Scripting)

Keep frontmatter `status: "packaging"` and `published_in_channel_context: false`.

## Step 4: Update Tracker & Mandatory Human Gate

Steps 1–3 run autonomously once inputs pass Step 0. **Always pause here for user confirmation** before moving to Step 3 (`buena-onda-script`):

1. If `research/<slug>.md` exists, update its frontmatter to `status: "packaging"` (and link `../packaging/<slug>.md` under Section 5).
2. Update the `<slug>` row in `research/tracker.md` to `status: packaging` with a link to `packaging/<slug>.md` and a 1-line note of the locked angle/twist.
3. **Hard Rule — Protect `brand/channel-context.md`:** Never add packaging, scripting, or in-progress topics to `brand/channel-context.md` until `status: published`.
4. Present a concise summary of the recommended titles, thumbnail/cover concepts, Short lineup, and beat skeleton, and ask the user to lock their Title, Thumbnail & Hook picks before moving to `buena-onda-script`.
