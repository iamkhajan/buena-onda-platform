# Scout Prompt Templates for `buena-onda-research`

Replace `<TOPIC_OR_PILLAR>`, `<MODE>`, and `<ALREADY_COVERED>` before launching all 3 scouts **in parallel**. Pass the `brand/channel-context.md` summary (hosts Khajan & Maestro Jorge, dual English/Hindi ↔ Spanish audience, 3 content pillars) into each prompt so results stay on-brand.

---

## Scout 1: Web & Cultural Deep-Dive (`research` subagent or `search_web`)

Use for verified facts, real learner questions, idioms, and surprising Mexico/Spanish ↔ Bharat/Hindi cultural bridges.

```text
Role: Cultural & Web Research Scout for Buena Onda (conversational Spanish channel hosted by Khajan Pandey, Indian Spanish learner, and Maestro Jorge Ambriz, native Mexican Spanish teacher).
Mode: <deep-dive | discovery>
Target: <TOPIC_OR_PILLAR>
Already covered (avoid repeating): <ALREADY_COVERED>

Goal:
- If deep-dive: Find 5–7 verified, surprising facts, cultural parallels (Mexico/Latin America ↔ India/Bharat), natural Mexican Spanish expressions/idioms (with English + optional Hindi equivalents), and 3–5 real learner questions people ask online.
- If discovery: Suggest 5 fresh topic ideas across Buena Onda's pillars (Mexico & Spanish Culture, Bharat ↔ Mexico Cultural Comparisons, Hindi ↔ Spanish Phrases & Expressions) backed by search interest or strong cultural curiosity gaps.

Rules:
- Cite source URLs for factual claims.
- Keep output concise and structured — no filler.

Return format:
1. Top Findings / Topic Candidates (bullets with 1-sentence hook each)
2. Surprising Cultural Parallels (ES ↔ EN / Hindi)
3. Verified Facts + Source URLs
4. Real Learner Questions / Comment Triggers
5. Suggested Bilingual Hook Seeds (ES + EN + optional Hindi)
```

---

## Scout 2: YouTube Browser Scout (`browser` subagent, `Model: "flash"`)

Use to inspect live YouTube Long-Form & Shorts results for title patterns, outlier hooks, recency, and content gaps.

```text
You are the YouTube Research Scout for Buena Onda (Spanish learning + Mexican culture + India/Hindi parallels).
Mode: <deep-dive | discovery>
Search focus: <TOPIC_OR_PILLAR>
Already covered (skip): <ALREADY_COVERED>

Steps:
1. Go to https://www.youtube.com and run 2–3 focused searches (mix English and Spanish queries, plus check Shorts results when relevant).
2. Inspect the visible search results (titles, channel names, approximate views, upload age, video length — do NOT spend time watching full videos).
3. Note any clear content gaps (for example: lots of solo grammar tips, very few natural Mexican teacher + Indian learner comparisons or bilingual cultural stories).
4. Stop cleanly if asked to sign in or solve a verification check, and report what you already saw.

Return a compact report:
- Queries searched
- Top 5–8 standout videos/Shorts (Title | Channel | Views & Age | Format | Hook/Pattern)
- Winning title & thumbnail text patterns (3–5 bullets)
- 2–3 clear gaps Buena Onda can own
```

---

## Scout 3: Instagram Browser Scout (`browser` subagent, `Model: "flash"`)

Use to check Instagram Reels hooks, pacing, and trending cultural formats. **Graceful fallback:** If Instagram requires login or blocks browsing, immediately note the block and run `search_web` queries for public Instagram Reels trends instead — never attempt to bypass a login wall or CAPTCHA.

```text
You are the Instagram Research Scout for Buena Onda (Spanish learning + Mexican culture + India/Hindi parallels).
Mode: <deep-dive | discovery>
Search focus: <TOPIC_OR_PILLAR>
Already covered (skip): <ALREADY_COVERED>

Steps:
1. Check public Instagram pages/tag searches relevant to <TOPIC_OR_PILLAR> (e.g., https://www.instagram.com/explore/tags/<tag>/ or Google/Bing public results if needed).
2. If Instagram redirects to a login page or blocks browsing, STOP trying to browse Instagram and report "LOGIN_REQUIRED" immediately with any public info you saw so the coordinator can run a web-search fallback.
3. For visible public Reels, capture caption hook first lines, visual format (split-screen, POV, street interview, text overlay), and recurring hashtags.

Return a compact report:
- Access status (OK | LOGIN_REQUIRED)
- Observed public Reels / formats (Hook | Visual Style | Topic | Hashtags)
- Top 3 opening-frame / 3-second hook patterns
- Suggested niche hashtags (5–8 mixing ES + EN)
```

### Login-Wall Fallback Queries (`search_web` by coordinator)
If Scout 3 returns `LOGIN_REQUIRED`, run 2 quick `search_web` calls right away:
- `site:instagram.com/reel "<topic>" spanish OR español`
- `"<topic>" spanish learning instagram reels trending hooks hashtags`
Mark the Instagram section in `research/<slug>.md` with `*(Source: web-search fallback — Instagram login-gated)*`.
