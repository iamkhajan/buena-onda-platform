# Topic: Pueblos Mágicos en Navidad: México vs. Bharat (`pueblos-magicos-mexico`)

## Folder Map
- **Production docs & scripts:** `topics/pueblos-magicos-mexico/` (`workflow.md`, `recording-guide.html`, `edl.json`, exported `thumbnails/`)
- **Media & references for Remotion:** `public/pueblos-magicos-mexico/` (source `.mp4`, `references/`, `thumbnails/`, `manifest.json`)
- **Remotion compositions & subtitles:** `src/topics/pueblos-magicos-mexico/`
- **Final rendered exports:** `out/pueblos-magicos-mexico/`

## Production Checklist
1. [ ] Outline bilingual script, pre-recording check & Edit/Animation Plan in `workflow.md`
2. [ ] Plan or pre-generate text-free reference images in `public/pueblos-magicos-mexico/references/` and list them in `manifest.json`
3. [ ] Generate recording guide (`recording-guide.html` from `brand/guides/recording-guide-template.html`)
4. [ ] Record clean video and place raw/cleaned footage in `public/pueblos-magicos-mexico/`
5. [ ] Build timestamped bilingual subtitles in `src/topics/pueblos-magicos-mexico/data/subtitles.ts`
6. [ ] Build long-form (`16:9`) and Shorts/Reels (`9:16`) in `src/topics/pueblos-magicos-mexico/` and register `<TopicCompositions />` in `src/Root.tsx`
7. [ ] Run `npm run lint`, preview in Remotion Studio (`npm run dev`), render finals into `out/pueblos-magicos-mexico/`, and verify with `validate-export.sh`
8. [ ] Generate YouTube thumbnail (`1280×720`, `<2 MB`) and Instagram Reel cover (`1080×1920`, `1:1` center safe zone) in `topics/pueblos-magicos-mexico/thumbnails/`
9. [ ] Create & validate `topics/pueblos-magicos-mexico/publish-pack.json` and `publish-pack.md` via `check-publish-pack.mjs`
10. [ ] Upload to YouTube Studio (`Unlisted`/Draft) & Instagram/Meta Business Suite (Draft/review before Share)
