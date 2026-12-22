# Buena Onda Videos (Remotion Studio)

Multi-topic Remotion workspace for producing Buena Onda Spanish-learning YouTube long-form videos (`16:9`), YouTube Shorts (`9:16`), and thumbnails.

## Directory Layout

Every video topic uses the same `<slug>` across four mirrored folders:

| Folder | Purpose |
| :--- | :--- |
| `topics/<slug>/` | Pre-production & production docs (`workflow.md`, `recording-guide.html`, `edl.json`, `build_clean_video.py`, exported `thumbnails/`) |
| `public/<slug>/` | Media read by Remotion via `staticFile("<slug>/...")` (source `.mp4`, `references/`, `thumbnails/`, `manifest.json`) |
| `src/topics/<slug>/` | Topic-specific Remotion compositions (`compositions.tsx`), subtitle data (`data/`), and custom visuals (`components/`) |
| `out/<slug>/` | Final rendered `.mp4` exports |

Channel-wide reusable assets live in:
- `src/shared/` — fonts (`fonts.ts`) and shared UI overlays (`ChapterBadge`, `SpeakerLowerThird`, `CalloutCards`)
- `public/brand/` — shared speaker portraits (`jorge.jpeg`, `khajan.jpeg`)

## Common Commands

```bash
# Install dependencies
npm install

# Start Remotion Studio preview
npm run dev

# Typecheck & lint
npm run lint

# Scaffold a brand-new video topic
npm run new-topic -- <topic-slug> "<Topic Title>"

# Render a composition into its topic output folder
npx remotion render <CompositionId> out/<topic-slug>/<FileName>.mp4
```

## Current Topics

- **`mexico-regions`** — *Las 3 Regiones de México* (`src/topics/mexico-regions/`)
- **`gregorian-vs-indian-calendar`** — *Calendario Gregoriano vs. Calendario de Bharat* (`src/topics/gregorian-vs-indian-calendar/`)
