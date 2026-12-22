# buena-onda-platform

Workspace for Buena Onda content creation, brand assets, class notes, and multi-topic Remotion video production.

## Folder Structure

```text
buena-onda-platform/
├── brand/                         # Shared channel branding & templates
│   ├── speakers/                  # High-res portraits (jorge.jpeg, khajan.jpeg)
│   └── guides/                    # Reusable recording & editing guide template
├── class-notes/                   # Spanish class visual study guides
└── buena-onda-videos/             # Remotion video studio (organized by topic)
    ├── topics/                    # Per-topic scripts, recording guides, EDLs, exported thumbnails
    │   ├── _template/             # Starter files copied by `npm run new-topic`
    │   ├── mexico-regions/
    │   └── gregorian-vs-indian-calendar/
    ├── public/                    # Media served to Remotion via staticFile()
    │   ├── brand/                 # Shared speaker portraits for Remotion compositions
    │   ├── mexico-regions/
    │   └── gregorian-vs-indian-calendar/
    ├── src/
    │   ├── Root.tsx               # Registers each topic's <Folder> + SharedElements
    │   ├── shared/                # Fonts & UI components shared across all topics
    │   └── topics/                # Self-contained Remotion code per topic
    │       ├── mexico-regions/
    │       └── gregorian-vs-indian-calendar/
    ├── out/                       # Final rendered MP4 exports, grouped by topic
    │   ├── mexico-regions/
    │   └── gregorian-vs-indian-calendar/
    └── scripts/
        └── new-topic.mjs          # One-command scaffolder for new video topics
```

## Starting a New Video Topic

```bash
cd buena-onda-videos
npm run new-topic -- <topic-slug> "<Topic Title>"
```

Example:

```bash
npm run new-topic -- mexican-food "La Comida Mexicana"
```

Then:
1. Plan the script in `buena-onda-videos/topics/<topic-slug>/workflow.md`.
2. Drop your raw/clean footage and reference images into `buena-onda-videos/public/<topic-slug>/`.
3. Build your compositions and bilingual subtitles in `buena-onda-videos/src/topics/<topic-slug>/`.
4. Register `<YourTopicCompositions />` in `buena-onda-videos/src/Root.tsx`.
5. Preview with `npm run dev` and render exports into `buena-onda-videos/out/<topic-slug>/`.
