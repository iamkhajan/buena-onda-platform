# Topic: Hindi Spanish Series (`hindi-spanish-1`)

## Folder Map
- **Production docs & scripts:** `topics/hindi-spanish-1/` (`workflow.md`, `recording-guide.html`, `edl.json`, exported `thumbnails/`)
- **Media & references for Remotion:** `public/hindi-spanish-1/` (source `.mp4`, `references/`, `thumbnails/`, `manifest.json`)
- **Remotion compositions & subtitles:** `src/topics/hindi-spanish-1/`
- **Final rendered exports:** `out/hindi-spanish-1/`

## Production Checklist
1. [ ] Outline script & key talking points in `workflow.md`
2. [ ] Generate recording guide (`recording-guide.html` from `brand/guides/recording-guide-template.html`)
3. [ ] Place raw/cleaned recording in `public/hindi-spanish-1/`
4. [ ] Build timestamped bilingual subtitles in `src/topics/hindi-spanish-1/data/subtitles.ts`
5. [ ] Build long-form (`16:9`), Shorts (`9:16`), and thumbnails in `src/topics/hindi-spanish-1/`
6. [ ] Register `<TopicCompositions />` in `src/Root.tsx`
7. [ ] Run `npm run lint` and preview in Remotion Studio (`npm run dev`)
8. [ ] Render finals into `out/hindi-spanish-1/`
