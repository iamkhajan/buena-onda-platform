---
name: buena-onda-publish
description: >-
  Validate rendered Buena Onda video exports, build and validate metadata
  publish packs (titles, bilingual descriptions, chapters, hashtags, pinned
  comments) for single or multi-Short/Reel releases, upload Draft/Unlisted to
  YouTube Studio and Instagram/Meta Business Suite, and promote confirmed live
  topics into brand/channel-context.md. Use for Step 5 (Publish) after editing
  and thumbnails are complete.
---

# Buena Onda Publishing Workflow (Step 5)

Use this skill after `buena-onda-video-editor` (Step 4) once rendered MP4(s) exist in `buena-onda-videos/out/<slug>/` and thumbnails/covers exist in `buena-onda-videos/topics/<slug>/thumbnails/`.

## Inputs & Parameters

- **`<slug>`** *(required)* — topic slug matching `buena-onda-videos/out/<slug>/` and `packaging/<slug>.md`.
- **Upstream artifacts:**
  - Rendered MP4(s) in `buena-onda-videos/out/<slug>/` *(required)*.
  - `packaging/<slug>.md` (locked titles, hooks, hashtags, pinned comments) and/or `buena-onda-videos/topics/<slug>/workflow.md` (YouTube chapters).
  - Thumbnails / Reel covers in `buena-onda-videos/topics/<slug>/thumbnails/` *(recommended)*.
  - `brand/channel-context.md` (recurring brand hashtags, voice, hosts).
- **`--force`** *(optional)* — overwrite an existing `publish-pack.json` / `publish-pack.md` instead of re-validating it.
- **`--promote`** *(optional)* — run **Step 6 (Post-Publish Promotion)** after the user confirms the topic is live on YouTube and/or Instagram.

## Step 0: Precondition & Already-Done Guard

1. **Require rendered export(s):** Check `buena-onda-videos/out/<slug>/`. If no `.mp4` exists, **stop** and tell the user to run `buena-onda-video-editor` (Step 4) first.
2. **Check `research/tracker.md`:** If `<slug>` is already marked `published`, **skip** unless the user explicitly asks to publish additional clips/platforms or update metadata/links.
3. **Check existing publish pack:** If `buena-onda-videos/topics/<slug>/publish-pack.json` already exists, **do not overwrite** — run `check-publish-pack.mjs` to re-validate it and report status unless `--force` or the user explicitly asks to regenerate.

## Autonomous Execution (Steps 1–4)

Read [Publishing Guide](./references/publishing-guide.md) before preparing metadata or uploading.

1. **Validate every exported MP4:**
   ```bash
   bash .agents/skills/buena-onda-publish/scripts/validate-export.sh "buena-onda-videos/out/<slug>/<file>.mp4" <short|reel|long>
   ```
   Fix or report any `FAIL` (wrong aspect ratio, missing audio, non-H.264 / non-`yuv420p`, duration limit) before continuing.
2. **Build & validate the Publish Pack:**
   - Read `brand/channel-context.md`, `packaging/<slug>.md`, and `buena-onda-videos/topics/<slug>/workflow.md` so titles, hashtags, pinned comments, and YouTube chapters stay consistent across YouTube Long-Form, YouTube Shorts, and Instagram Reels.
   - If missing (or `--force`), scaffold starter files:
     ```bash
     node .agents/skills/buena-onda-publish/scripts/check-publish-pack.mjs --init <slug> "<Locked Topic Title>"
     ```
   - Populate `publish-pack.json` (use `youtubeShort`/`instagramReel` for single clips, or `youtubeShorts`/`instagramReels` arrays for multi-clip releases) and `publish-pack.md`.
   - Validate:
     ```bash
     node .agents/skills/buena-onda-publish/scripts/check-publish-pack.mjs "buena-onda-videos/topics/<slug>/publish-pack.json"
     ```
   - Fix any `FAIL` before uploading.
3. **Update tracker to `ready_to_publish`:**
   - Update `<slug>` row in `research/tracker.md` (and frontmatter in `packaging/<slug>.md` / `research/<slug>.md` if present) to `status: ready_to_publish`.
   - **Never** touch `brand/channel-context.md` yet.
4. **Stage & Run Browser-Assisted Draft/Unlisted Upload (`browser` subagent):**
   - Copy validated MP4(s) and thumbnail/cover image(s) into `<Artifact Directory Path>/browser_sandbox/uploads/` as clean single-segment filenames.
   - **YouTube Studio** (`https://studio.youtube.com`): upload MP4, fill title/description/chapters/hashtags/tags, attach `1280×720` thumbnail (Long-Form) or note cover frame (Shorts), mark *Not made for kids*, set visibility to **`Unlisted`** (or **`Draft`**).
   - **Instagram / Meta Business Suite** (`https://www.instagram.com` or `https://business.facebook.com`): upload `9:16` MP4 as Reel, upload `1080×1920` cover (check `1:1` profile grid crop preview), paste caption + hashtags, keep as **`Draft`** (or stop on the final share screen).
   - If a login prompt appears, pause immediately and ask the user to sign in, then resume the same browser subagent session.

## Step 5: Mandatory Human Gate (Before Live Publish)

- **Always stop before clicking final Publish / Save Public / Share.**
- Share screenshots and a concise summary of what was staged (titles, descriptions/captions, hashtags, thumbnails, visibility, and any warnings).
- Ask the user to review and click Publish/Share live, then reply when it is published so Step 6 can run.

## Step 6: Post-Publish Promotion (`--promote` — ONLY After User Confirms Live)

Once the user confirms the video is **live (`published`)** on YouTube and/or Instagram:

1. Add the topic to [`brand/channel-context.md`](../../../brand/channel-context.md) Section 6 (**Published Videos Catalog**) with slug, title, pillar, core hook/theme, formats, and workspace folder. *(This is the only workflow step allowed to add topics to `brand/channel-context.md`.)*
2. Update [`research/tracker.md`](../../../research/tracker.md): move the `<slug>` row from Active Pipeline into **Published Archive** with `status: published`.
3. Update frontmatter in `research/<slug>.md` and `packaging/<slug>.md` (if present) to `status: published` and `published_in_channel_context: true`.
