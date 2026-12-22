---
name: buena-onda-research
description: >-
  Research a specific video topic or discover high-potential new topics for
  Buena Onda using 3 parallel research scouts (Web/Cultural deep-dive, YouTube
  browser scout, and Instagram browser scout). Reads brand/channel-context.md
  and research/tracker.md to stay aligned with channel identity and avoid
  duplicates, writes research/<slug>.md, and tracks topic status until
  publishing without adding un-published ideas to brand/channel-context.md.
---

# Buena Onda Topic Research Workflow

Use this skill whenever the user wants to **deep-dive a video topic** or **discover fresh topic ideas** for Buena Onda before packaging or scripting.

## Step 0: Detect Mode

Determine which mode applies (ask briefly only if unclear):
- **Topic Deep-Dive (`deep-dive`):** User names a topic (e.g., *"research Mexican street food"* or *"deep dive into Día de los Muertos vs Pitru Paksha"*).
- **Topic Discovery (`discovery`):** User wants new topic suggestions based on Buena Onda's identity, a content pillar, or what is currently working on YouTube/Instagram.

## Step 1: Load Channel Context & Check Duplicates

1. Read [`brand/channel-context.md`](../../../brand/channel-context.md) to load:
   - Mission, hosts (**Khajan Pandey** & **Maestro Jorge Ambriz**), dual target audience, and 3 content pillars.
   - Already-**published** episodes so you never pitch a duplicate angle.
2. Read [`research/tracker.md`](../../../research/tracker.md) to check `idea`, `researching`, `researched`, `in-progress`, and `parked` topics.
3. Choose a clean kebab-case `<slug>` (e.g., `dia-de-muertos-vs-pitru-paksha` or `discovery-2026-12`) and add/update a row in `research/tracker.md` with `status: researching`.

## Step 2: Launch 3 Parallel Research Scouts

Read [Scout Prompt Templates](./references/scout-prompts.md) and launch all **3 scouts in parallel** in the same turn (no waiting sequentially):

1. **Scout 1 — Web & Cultural Deep-Dive (`research` subagent, or parallel `search_web` calls):**
   Finds verified facts, surprising cultural parallels (Mexico/Spanish ↔ Bharat/Hindi), authentic idioms, and common learner questions with source URLs.
2. **Scout 2 — YouTube Browser Scout (`browser` subagent, `Model: "flash"`):**
   Searches `youtube.com` for both Long-Form videos and Shorts in the topic/niche. Captures winning title formats, hook cues, view/recency signals, and clear content gaps Buena Onda can own.
3. **Scout 3 — Instagram Browser Scout (`browser` subagent, `Model: "flash"`):**
   Searches public Instagram Reels / Explore pages for hook pacing, visual formats, comment triggers, and trending Spanish/culture angles. **If Instagram blocks browsing behind a login wall**, do not try to bypass it — gracefully run targeted `search_web` queries for public Reels/trends and note `"web-search fallback (login-gated)"` in the brief.

Stop calling tools after launching subagents and wait for all 3 reports to arrive.

## Step 3: Synthesize into `research/<slug>.md`

Create `research/<slug>.md` following [`research/_template.md`](../../../research/_template.md):
- Keep it crisp and decision-ready (**1–2 pages max** — synthesize, don't paste raw dumps).
- Merge all 3 scouts into:
  1. **Executive Verdict & Why Buena Onda Wins This**
  2. **Top Ranked Angles / Candidate Topics** (3–5 ranked options for `discovery`, or 3 sharp angles for `deep-dive`)
  3. **YouTube & Instagram Landscape** (patterns + gaps)
  4. **Verified Facts, Cultural Parallels & Bilingual Hook Seeds** (`ES` / `EN` / optional Hindi + source URLs)
  5. **Decision & Next Step**
- Keep frontmatter `status: researched` and `published_in_channel_context: false`.

## Step 4: Update Status Tracker (Strict Promotion Rule)

1. Update the row in `research/tracker.md` to `status: researched`, with a markdown link to `research/<slug>.md` and a 1-line note summarizing the top angle.
2. **Hard Rule — Protect `brand/channel-context.md`:**
   - **NEVER** add researched, candidate, packaging, scripting, or editing topics to `brand/channel-context.md`.
   - Only promote a topic into `brand/channel-context.md` **after** the user confirms it is `published` on YouTube and/or Instagram.
3. Present a concise summary of the top ranked angle(s), link to `research/<slug>.md`, and ask the user which angle they want to move to `packaging` (or mark `parked`).
