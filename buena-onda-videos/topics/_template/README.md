# Topic: <Topic Title> (`<topic-slug>`)

## Folder Map
- **Production docs & scripts:** `topics/<topic-slug>/` (`workflow.md`, `recording-guide.html`, `edl.json`, exported `thumbnails/`)
- **Media & references for Remotion:** `public/<topic-slug>/` (source `.mp4`, `references/`, `thumbnails/`, `manifest.json`)
- **Remotion compositions & subtitles:** `src/topics/<topic-slug>/`
- **Final rendered exports:** `out/<topic-slug>/`

## Production Checklist
1. [ ] Outline bilingual script, pre-recording check & Edit/Animation Plan in `workflow.md`
2. [ ] Plan or pre-generate text-free reference images in `public/<topic-slug>/references/` and list them in `manifest.json`
3. [ ] Generate recording guide (`recording-guide.html` from `brand/guides/recording-guide-template.html`)
4. [ ] Record clean video and place raw/cleaned footage in `public/<topic-slug>/`
5. [ ] Build timestamped bilingual subtitles in `src/topics/<topic-slug>/data/subtitles.ts`
6. [ ] Build long-form (`16:9`) and Shorts/Reels (`9:16`) in `src/topics/<topic-slug>/` and register `<TopicCompositions />` in `src/Root.tsx`
7. [ ] Run `npm run lint`, preview in Remotion Studio (`npm run dev`), render finals into `out/<topic-slug>/`, and verify with `validate-export.sh`
8. [ ] Generate YouTube thumbnail (`1280×720`, `<2 MB`) and Instagram Reel cover (`1080×1920`, `1:1` center safe zone) in `topics/<topic-slug>/thumbnails/`
9. [ ] Create & validate `topics/<topic-slug>/publish-pack.json` and `publish-pack.md` via `check-publish-pack.mjs`
10. [ ] Upload to YouTube Studio (`Unlisted`/Draft) & Instagram/Meta Business Suite (Draft/review before Share)
