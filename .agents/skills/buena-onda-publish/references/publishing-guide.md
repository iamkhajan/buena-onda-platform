# Publishing Guide (Metadata Pack, Browser Upload & Optional APIs)

Standardizes copy, technical specs, `publish-pack.json`, and safe human-reviewed uploading for **YouTube Shorts**, **YouTube Long-Form**, and **Instagram Reels**.

---

## 1. Platform Copy & Technical Specs

| Spec | YouTube Shorts | YouTube Long-Form | Instagram Reels |
| :--- | :--- | :--- | :--- |
| **Aspect / Resolution** | `9:16` (`1080×1920`) | `16:9` (`1920×1080`) | `9:16` (`1080×1920`) |
| **Codec / Pixel Format** | H.264 (`yuv420p`) + AAC | H.264 (`yuv420p`) + AAC | H.264 (`yuv420p`) + AAC |
| **Recommended Duration** | `<= 60s` *(hard max 180s)* | `3:00–12:00` | `<= 90s` *(best `30–60s`)* |
| **Title / Headline Limit** | `<= 100 chars` *(aim `<= 60`)* | `<= 100 chars` *(aim `<= 65`)* | First-line hook **`<= 125 chars`** |
| **Description / Caption** | `<= 5000 chars` | `<= 5000 chars` *(include Chapters)* | `<= 2200 chars` |
| **Hashtags** | `3–5` targeted (include `#Shorts`) | `3–5` targeted at bottom | `5–8` targeted (mix ES/EN/niche) |
| **Thumbnail / Cover** | In-video frame *(or mobile upload)* | `1280×720`, **`< 2 MB`** | `1080×1920` *(1:1 center safe zone)* |
| **Default Upload State** | `unlisted` or `draft` | `unlisted` or `draft` | `draft` *(or stop before Share)* |

---

## 2. `publish-pack.json` Schema & Example

Save at `buena-onda-videos/topics/<slug>/publish-pack.json` (plus a readable copy in `publish-pack.md`). Generate a starter file with:

```bash
node .agents/skills/buena-onda-publish/scripts/check-publish-pack.mjs --init <slug> "<Topic Title>"
```

All paths (`videoPath`, `thumbnailPath`, `coverPath`) may be relative to the repo root (`buena-onda-videos/...`), relative to `buena-onda-videos/`, or relative to the pack directory.

**Single vs. Multi-Clip Releases:**
- Use `youtubeShort` and `instagramReel` (single objects) for 1-clip releases.
- Use `youtubeShorts` and `instagramReels` (arrays of objects, with optional `"id": "short-1"` label) when releasing 2–3 Shorts/Reels from one Long-Form episode. Both schemas are validated cleanly by `check-publish-pack.mjs`.

```json
{
  "slug": "hindi-spanish-1",
  "topicTitle": "Lo que ha de pasar, pasará (Murphy's Law in Hindi & Spanish)",
  "language": "es",
  "status": "ready_to_publish",
  "youtubeShort": {
    "title": "¿Cómo se dice 'Murphy's Law' en español e hindi? #Shorts",
    "description": "Khajan y el Maestro Jorge comparan dos frases famosas: 'Lo que ha de pasar, pasará' y su versión en hindi.\n\n¡Cuéntanos tu versión en los comentarios!\n\n#AprendeEspañol #SpanishLearning #HindiSpanish #BuenaOnda #Shorts",
    "hashtags": ["#AprendeEspañol", "#SpanishLearning", "#HindiSpanish", "#BuenaOnda", "#Shorts"],
    "tags": ["learn spanish", "spanish conversation", "hindi spanish", "murphy law spanish", "buena onda"],
    "videoPath": "buena-onda-videos/out/hindi-spanish-1/Hindi Spanish Murphy law-Short-9x16.mp4",
    "thumbnailPath": "",
    "visibility": "unlisted",
    "madeForKids": false,
    "pinnedComment": "¿Qué frase similar usan en tu idioma? Escríbela abajo 👇"
  },
  "youtubeLong": {
    "title": "Lo Que Ha De Pasar, Pasará | Frase en Español vs. Ley de Murphy (Hindi)",
    "description": "En esta conversación de Buena Onda, Khajan y el Maestro Jorge exploran...\n\nCapítulos:\n0:00 Gancho\n0:08 Intro\n0:18 La frase en español\n1:45 Ejemplo real\n2:40 Ley de Murphy en hindi\n\n#AprendeEspañol #SpanishConversation #BuenaOnda",
    "hashtags": ["#AprendeEspañol", "#SpanishConversation", "#BuenaOnda"],
    "chapters": [
      "0:00 Gancho",
      "0:08 Intro",
      "0:18 La frase en español"
    ],
    "tags": ["aprende español", "spanish listening practice", "buena onda"],
    "videoPath": "buena-onda-videos/out/hindi-spanish-1/HindiSpanish1-LongForm-16x9.mp4",
    "thumbnailPath": "buena-onda-videos/topics/hindi-spanish-1/thumbnails/thumb-longform-16x9.png",
    "visibility": "unlisted",
    "madeForKids": false,
    "pinnedComment": "¿Eres más de 'todo pasa por algo' o de la Ley de Murphy?"
  },
  "instagramReel": {
    "caption": "“Lo que ha de pasar, pasará” vs. la Ley de Murphy en hindi.\n\nEn este clip, Khajan y el Maestro Jorge practican español real comparando cómo dos culturas ven los imprevistos.\n\nGuarda este video para tu práctica diaria y cuéntanos: ¿cómo dicen esta frase en tu país?",
    "hashtags": ["#AprendeEspañol", "#EspañolReal", "#SpanishPractice", "#HindiSpanish", "#CulturaYIdiomas", "#BuenaOnda"],
    "videoPath": "buena-onda-videos/out/hindi-spanish-1/Hindi Spanish Murphy law-Short-9x16.mp4",
    "coverPath": "buena-onda-videos/topics/hindi-spanish-1/thumbnails/cover-reel-9x16.png",
    "shareToFeed": true,
    "visibility": "draft"
  }
}
```

Validate before uploading:

```bash
node .agents/skills/buena-onda-publish/scripts/check-publish-pack.mjs \
  "buena-onda-videos/topics/<slug>/publish-pack.json"
```

---

## 3. Browser-Assisted Upload Runbook (Default)

Use the `browser` subagent so the user keeps full control inside their logged-in YouTube Studio and Instagram / Meta Business Suite sessions — zero API keys required.

### Pre-Upload Staging
1. Confirm `validate-export.sh` and `check-publish-pack.mjs` pass with `0` `FAIL` items.
2. Copy the exact MP4 and thumbnail/cover files into `<Artifact Directory Path>/browser_sandbox/uploads/` using clean single-segment filenames (no subdirectories), e.g.:
   - `short-9x16.mp4`
   - `long-16x9.mp4`
   - `thumb-longform-16x9.png`
   - `cover-reel-9x16.png`
3. Pass every exact title, description/caption, hashtag list, visibility setting, and staged bare filename verbatim to the `browser` subagent.

### YouTube Studio (`https://studio.youtube.com`)
1. Open **Create → Upload videos** and attach the staged MP4.
2. Wait for processing preview; fill **Title**, **Description** (including Chapters for Long-Form and `#Shorts` for Shorts), and **Tags** (under *Show more*).
3. For **Long-Form**, upload the staged `1280×720` thumbnail (`< 2 MB`). For **Shorts**, note the recommended cover frame timestamp (web Studio picks an in-video frame).
4. Set **Audience** to *No, it's not made for kids*.
5. Under **Visibility**, select **Unlisted** (default safe setting) or leave as **Draft**.
6. **STOP before clicking Publish / Save Public.** Take a screenshot and ask the user to review and confirm.

### Instagram / Meta Business Suite (`https://www.instagram.com` or `https://business.facebook.com`)
1. Start a new **Post / Reel** and attach the staged `9:16` MP4.
2. Confirm `9:16` crop ratio (**Original / 9:16**) so top/bottom text isn't cropped.
3. Upload the staged `1080×1920` cover image and verify the **Profile Grid `1:1` preview** keeps headline & faces clean.
4. Paste the **Caption** (hook line first + blank line + body + hashtags).
5. **STOP before clicking Share** (or save as **Draft** in Meta Business Suite). Report completion with a screenshot for final user sign-off.

### Handling Login Prompts
- If YouTube or Instagram asks to sign in or complete 2FA, have the subagent pause immediately. Ask the user to log in inside the visible browser pane, then send a follow-up message to the **same** browser subagent conversation ID to continue.

---

## 4. Optional Automation Hooks (Future Upgrade)

Because `publish-pack.json` captures all metadata and asset paths in one schema, you can later plug in automated publishing without changing your workflow:

1. **YouTube Data API v3 (`videos.insert` + `thumbnails.set`)**:
   - Requires a Google Cloud project, OAuth 2.0 client (`youtube.upload` scope), and a small Node/Python uploader reading `publish-pack.json`.
   - Default API `privacyStatus` to `"unlisted"` until you're confident in automated runs.
2. **Instagram Graph API (Reels Publishing)**:
   - Requires an Instagram Professional (Creator/Business) account linked to a Facebook Page, a Meta App (`instagram_content_publish`), and a **publicly reachable HTTPS URL** for the MP4 (e.g., S3/R2/Drive direct host) to create the media container and publish it.
3. **Zapier / No-Code Workflow**:
   - The Marketplace offers a Zapier plugin that can watch a folder (e.g., Google Drive) + `publish-pack.json` fields and trigger YouTube/Instagram publishing flows.
