---
name: buena-onda-script
description: >-
  Write a speaker-labeled bilingual (ES + EN) Buena Onda recording script,
  explicit 3-second hooks, 1–2s turn pauses, two-person recording prep
  checklist, edit/animation beat plan, reference image list, and shareable
  recording-guide.html inside buena-onda-videos/topics/<slug>/. Use whenever
  advancing a packaged topic into Step 3 (Scripting) before recording with
  Khajan Pandey and Maestro Jorge Ambriz.
---

# Buena Onda Scripting & Recording Prep Workflow

Use this skill after `buena-onda-packaging` to turn a locked packaging brief (`packaging/<slug>.md`) into a ready-to-record bilingual script (`workflow.md`) and a shareable two-person recording guide (`recording-guide.html`).

## Inputs & Parameters

- **`<slug>`** *(required)* — topic slug matching `packaging/<slug>.md`.
- **`packaging/<slug>.md`** *(required upstream input)* — locked core angle, title, thumbnail concept, deliverable lineup, 3s hooks, and beat skeleton.
- **`research/<slug>.md`** *(optional)* — verified facts, cultural parallels, and pronunciation terms.
- **`--force`** *(optional)* — rewrite an existing populated `workflow.md` / `recording-guide.html`.

## Step 0: Precondition & Already-Done Guard

1. **Require `packaging/<slug>.md`:** If `packaging/<slug>.md` does **not** exist, **stop** and instruct the user to run `buena-onda-packaging` (Step 2) first.
2. **Check Approval Gate:** Read Section 8 (**Packaging Approval Gate**) of `packaging/<slug>.md`. If Title/Thumbnail/Hook picks are still unchecked or unlocked, flag them and ask the user to confirm before drafting the full script.
3. **Already-Done Guard:** Check if `buena-onda-videos/topics/<slug>/workflow.md` is already populated beyond the starter template or `buena-onda-videos/topics/<slug>/recording-guide.html` already exists. If so and `--force` was **not** passed, **do not overwrite** — summarize the existing files and ask whether to reuse or revise them.

## Step 1: Load Context

1. Read [`brand/channel-context.md`](../../../brand/channel-context.md) for host voice (**Khajan Pandey** — curious Spanish learner from India/Bharat; **Maestro Jorge Ambriz** — warm native Mexican Spanish teacher from CDMX), Shorts rule (Khajan always opens with the hook question), and visual palette.
2. Read `packaging/<slug>.md` (locked title, thumbnail concept, deliverable lineup, 3s hooks, beat skeleton) and `research/<slug>.md` (if present, for verified facts & pronunciation terms).
3. Read [Pre-Recording Checklist](./references/pre-recording-checklist.md) and [`research/tracker.md`](../../../research/tracker.md).

## Step 2: Scaffold Topic Folder (If Missing)

From `buena-onda-videos/`:
```bash
npm run new-topic -- <slug> "<Locked Episode Title>"
```
Do **not** edit `buena-onda-videos/src/Root.tsx` yet — register compositions only during Step 4 (Editing) once footage exists.

## Step 3: Write `workflow.md` & `recording-guide.html`

1. **`buena-onda-videos/topics/<slug>/workflow.md`:**
   - Locked packaging header (Title, Thumbnail concept, Speakers, Target length & formats).
   - **Hook Spotlight:** Clearly state what the hook is, why it works, and the exact Cold Open + Shorts 1–3 spoken hooks.
   - **Quick Facts, Vocab & Cultural Parallel Table** (verified Spanish accents `áéíóúñ¿¡`).
   - **Full Two-Speaker Recording Script (`ES` + `EN`, optional Hindi):** Every turn labeled `Khajan` or `Maestro Jorge`, with explicit **`[PAUSA 1–2s]`** markers between speaker turns so Shorts & dead-air cuts stay razor-clean. Keep Khajan's Spanish natural & learner-friendly and Jorge's authentic Mexican Spanish.
   - **Shorts / Reels Cut Plan (`<60s`):** Exact source blocks + optional 60–90s standalone "Pickup Takes" at the end of the call.
   - **Best Prep for Two-Person Recording:** Audio/echo check, `16:9` `1080p` centered framing for `9:16` crop, front lighting, hidden meeting name tags, 5-min pronunciation warm-up, 3s silent lead-in, retake rule, 2s silent tail, and 2–3 expressive thumbnail poses.
   - **Edit & Animation Plan + Text-Free Reference Image List** (`public/<slug>/references/01-*.jpg`… in Buena Onda palette: `#070A0F`, `#1F9D8B`, `#E07A3D`, `#E6A82E`).

2. **`buena-onda-videos/topics/<slug>/recording-guide.html`:**
   - Shareable, printable side-by-side `ES` / `EN` guide matching `topics/gregorian-vs-indian-calendar/recording-guide.html` (`--teal: #1f9d8b` for Maestro Jorge, `--terracotta: #e07a3d` for Khajan, `--gold: #c98a18` for hooks/tips).
   - Include: interactive two-person prep checklist, Hook Spotlight box, Pronunciation Quick-Card, full side-by-side turns with `PAUSA 1–2s` badges, and Shorts Pickup Takes card.

## Step 4: Update Tracker & Mandatory Human Gate

Steps 1–3 run autonomously once `packaging/<slug>.md` passes Step 0. **Always pause here** for script review and two-person recording before Step 4 (`buena-onda-video-editor`):

1. Update frontmatter `status: "scripting"` in `packaging/<slug>.md` (and check off `Ready for Step 3 (scripting)`) and `research/<slug>.md` (if present).
2. Update the `<slug>` row in `research/tracker.md` to `status: scripting`, linking `buena-onda-videos/topics/<slug>/workflow.md` and noting `recording-guide.html` is ready to share.
3. **Hard Rule — Protect `brand/channel-context.md`:** Never add scripting or un-published topics to `brand/channel-context.md` until `status: published`.
4. Share clickable links to `workflow.md` and `recording-guide.html`, summarize the hook and two-person recording prep highlights, and ask if the user wants any line tweaks or pre-generated B-roll images before recording.
