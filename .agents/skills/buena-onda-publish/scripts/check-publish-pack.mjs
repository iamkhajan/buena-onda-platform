#!/usr/bin/env node
/**
 * Validate or scaffold a Buena Onda topic publish pack (`publish-pack.json`).
 * Supports single entries (`youtubeShort`, `instagramReel`) AND multi-clip arrays
 * (`youtubeShorts: [...]`, `instagramReels: [...]`), plus `youtubeLong`.
 *
 * Usage:
 *   Validate: node check-publish-pack.mjs <path-to-publish-pack.json>
 *   Scaffold: node check-publish-pack.mjs --init <slug> "<Topic Title>" [--force]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// .agents/skills/buena-onda-publish/scripts -> repo root is 4 levels up
const repoRoot = path.resolve(__dirname, "..", "..", "..", "..");
const studioRoot = path.join(repoRoot, "buena-onda-videos");

const MAX_YT_TITLE = 100;
const MAX_YT_DESC = 5000;
const MAX_IG_CAPTION = 2200;
const WARN_IG_HOOK = 125;
const WARN_YT_HASHTAGS = 5;
const WARN_IG_HASHTAGS = 10;
const MAX_YT_THUMB_BYTES = 2 * 1024 * 1024; // 2 MB

function usage() {
  console.log("Usage:");
  console.log("  node check-publish-pack.mjs <path-to-publish-pack.json>");
  console.log('  node check-publish-pack.mjs --init <slug> "<Topic Title>" [--force]');
}

function resolveAsset(filePath, packDir) {
  if (!filePath || typeof filePath !== "string") return null;
  if (path.isAbsolute(filePath)) {
    return fs.existsSync(filePath) ? filePath : null;
  }
  const candidates = [
    path.resolve(process.cwd(), filePath),
    path.resolve(packDir, filePath),
    path.resolve(repoRoot, filePath),
    path.resolve(studioRoot, filePath),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

function countHashtags(text, explicitList) {
  const fromList = Array.isArray(explicitList)
    ? explicitList.filter((t) => typeof t === "string" && t.trim().length > 0).length
    : 0;
  const fromText =
    typeof text === "string" ? (text.match(/#[\p{L}\p{N}_]+/gu) || []).length : 0;
  return Math.max(fromList, fromText);
}

function initPack(args) {
  const force = args.includes("--force");
  const filtered = args.filter((a) => a !== "--force");
  const rawSlug = filtered[0];
  const title = filtered.slice(1).join(" ").trim() || rawSlug;

  if (!rawSlug) {
    usage();
    process.exit(1);
  }

  const slug = rawSlug
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (!slug) {
    console.error("[FAIL] Topic slug must contain letters or numbers.");
    process.exit(1);
  }

  const topicDir = path.join(studioRoot, "topics", slug);
  const jsonPath = path.join(topicDir, "publish-pack.json");
  const mdPath = path.join(topicDir, "publish-pack.md");

  if (!force && (fs.existsSync(jsonPath) || fs.existsSync(mdPath))) {
    console.error(`[FAIL] publish-pack already exists in ${topicDir}. Pass --force to overwrite.`);
    process.exit(1);
  }

  fs.mkdirSync(path.join(topicDir, "thumbnails"), { recursive: true });

  const starterJson = {
    slug,
    topicTitle: title,
    language: "es",
    status: "draft",
    youtubeShort: {
      title: `${title} #Shorts`,
      description:
        "Hook in Spanish + English summary.\n\n¡Cuéntanos en los comentarios!\n\n#AprendeEspañol #SpanishLearning #BuenaOnda #Shorts",
      hashtags: ["#AprendeEspañol", "#SpanishLearning", "#BuenaOnda", "#Shorts"],
      tags: ["learn spanish", "spanish conversation", "buena onda"],
      videoPath: `buena-onda-videos/out/${slug}/${slug}-short-9x16.mp4`,
      thumbnailPath: "",
      visibility: "unlisted",
      madeForKids: false,
      pinnedComment: "¿Qué opinas? Escríbelo abajo 👇",
    },
    youtubeLong: {
      title: `${title} | Buena Onda`,
      description:
        "Resumen bilingüe del episodio.\n\nCapítulos:\n0:00 Gancho\n0:08 Intro\n0:18 Tema principal\n\n#AprendeEspañol #SpanishConversation #BuenaOnda",
      hashtags: ["#AprendeEspañol", "#SpanishConversation", "#BuenaOnda"],
      chapters: ["0:00 Gancho", "0:08 Intro", "0:18 Tema principal"],
      tags: ["aprende español", "spanish listening practice", "buena onda"],
      videoPath: `buena-onda-videos/out/${slug}/${slug}-longform-16x9.mp4`,
      thumbnailPath: `buena-onda-videos/topics/${slug}/thumbnails/thumb-longform-16x9.png`,
      visibility: "unlisted",
      madeForKids: false,
      pinnedComment: "¿Cuándo empezaste a aprender español?",
    },
    instagramReel: {
      caption: `${title}\n\nResumen breve del clip y pregunta para comentarios.\n\nGuarda este video para practicar español hoy.`,
      hashtags: [
        "#AprendeEspañol",
        "#EspañolReal",
        "#SpanishPractice",
        "#BuenaOnda",
        "#LearnSpanish",
      ],
      videoPath: `buena-onda-videos/out/${slug}/${slug}-short-9x16.mp4`,
      coverPath: `buena-onda-videos/topics/${slug}/thumbnails/cover-reel-9x16.png`,
      shareToFeed: true,
      visibility: "draft",
    },
  };

  const starterMd = `# Publish Pack · ${title} (\`${slug}\`)

**Status:** draft  
**JSON Payload:** \`publish-pack.json\` *(supports \`youtubeShort\` / \`instagramReel\` or arrays \`youtubeShorts\` / \`instagramReels\`)*

---

## YouTube Short (\`9:16\`)
- **Video:** \`buena-onda-videos/out/${slug}/${slug}-short-9x16.mp4\`
- **Title:** ${starterJson.youtubeShort.title}
- **Visibility:** \`unlisted\` · **Made for Kids:** \`false\`
- **Pinned Comment:** ${starterJson.youtubeShort.pinnedComment}
- **Description:**
\`\`\`text
${starterJson.youtubeShort.description}
\`\`\`

---

## YouTube Long-Form (\`16:9\`)
- **Video:** \`buena-onda-videos/out/${slug}/${slug}-longform-16x9.mp4\`
- **Thumbnail:** \`buena-onda-videos/topics/${slug}/thumbnails/thumb-longform-16x9.png\`
- **Title:** ${starterJson.youtubeLong.title}
- **Visibility:** \`unlisted\` · **Made for Kids:** \`false\`
- **Description (with Chapters):**
\`\`\`text
${starterJson.youtubeLong.description}
\`\`\`

---

## Instagram Reel (\`9:16\`)
- **Video:** \`buena-onda-videos/out/${slug}/${slug}-short-9x16.mp4\`
- **Cover (\`1080x1920\`, \`1:1\` center safe zone):** \`buena-onda-videos/topics/${slug}/thumbnails/cover-reel-9x16.png\`
- **Visibility:** \`draft\` · **Share to Feed:** \`true\`
- **Caption + Hashtags:**
\`\`\`text
${starterJson.instagramReel.caption}

${starterJson.instagramReel.hashtags.join(" ")}
\`\`\`
`;

  fs.writeFileSync(jsonPath, JSON.stringify(starterJson, null, 2) + "\n", "utf8");
  fs.writeFileSync(mdPath, starterMd, "utf8");
  console.log(`[PASS] Created ${jsonPath}`);
  console.log(`[PASS] Created ${mdPath}`);
}

function validatePack(inputPath) {
  const fullPath = path.resolve(process.cwd(), inputPath);
  if (!fs.existsSync(fullPath)) {
    console.error(`[FAIL] File not found: ${fullPath}`);
    process.exit(1);
  }

  let data;
  try {
    data = JSON.parse(fs.readFileSync(fullPath, "utf8"));
  } catch (err) {
    console.error(`[FAIL] Invalid JSON in ${fullPath}: ${err.message}`);
    process.exit(1);
  }

  const packDir = path.dirname(fullPath);
  let failCount = 0;
  let warnCount = 0;

  const pass = (msg) => console.log(`[PASS] ${msg}`);
  const warn = (msg) => {
    console.log(`[WARN] ${msg}`);
    warnCount += 1;
  };
  const fail = (msg) => {
    console.log(`[FAIL] ${msg}`);
    failCount += 1;
  };

  function validateYoutubeEntry(entry, label, isLong) {
    console.log(`\n-- ${label} --`);
    if (!entry || typeof entry !== "object") {
      fail(`${label} must be an object`);
      return;
    }

    if (!entry.title || typeof entry.title !== "string" || entry.title.trim().length === 0) {
      fail(`${label}.title is required`);
    } else if (entry.title.length > MAX_YT_TITLE) {
      fail(`${label}.title is ${entry.title.length} chars (max ${MAX_YT_TITLE})`);
    } else {
      pass(`${label}.title length: ${entry.title.length}/${MAX_YT_TITLE}`);
    }

    if (typeof entry.description !== "string" || entry.description.trim().length === 0) {
      fail(`${label}.description is required`);
    } else if (entry.description.length > MAX_YT_DESC) {
      fail(`${label}.description is ${entry.description.length} chars (max ${MAX_YT_DESC})`);
    } else {
      pass(`${label}.description length: ${entry.description.length}/${MAX_YT_DESC}`);
    }

    const ytTags = countHashtags(entry.description, entry.hashtags);
    if (ytTags > WARN_YT_HASHTAGS) {
      warn(`${label} has ${ytTags} hashtags (recommended <= ${WARN_YT_HASHTAGS})`);
    } else {
      pass(`${label} hashtag count: ${ytTags}`);
    }

    if (!entry.videoPath) {
      fail(`${label}.videoPath is required`);
    } else {
      const resolvedVideo = resolveAsset(entry.videoPath, packDir);
      if (!resolvedVideo) {
        fail(`${label}.videoPath does not exist: ${entry.videoPath}`);
      } else {
        pass(`${label}.videoPath found: ${resolvedVideo}`);
      }
    }

    if (entry.thumbnailPath) {
      const resolvedThumb = resolveAsset(entry.thumbnailPath, packDir);
      if (!resolvedThumb) {
        fail(`${label}.thumbnailPath does not exist: ${entry.thumbnailPath}`);
      } else {
        const sizeBytes = fs.statSync(resolvedThumb).size;
        const sizeMb = (sizeBytes / (1024 * 1024)).toFixed(2);
        if (sizeBytes >= MAX_YT_THUMB_BYTES) {
          fail(`${label}.thumbnailPath is ${sizeMb} MB (YouTube max is < 2 MB)`);
        } else {
          pass(`${label}.thumbnailPath found (${sizeMb} MB): ${resolvedThumb}`);
        }
      }
    } else if (isLong) {
      warn(`${label}.thumbnailPath is empty (custom 1280x720 thumbnail recommended)`);
    } else {
      pass(`${label}.thumbnailPath omitted (frame selected in Studio/mobile)`);
    }
  }

  function validateInstagramEntry(entry, label) {
    console.log(`\n-- ${label} --`);
    if (!entry || typeof entry !== "object") {
      fail(`${label} must be an object`);
      return;
    }

    if (typeof entry.caption !== "string" || entry.caption.trim().length === 0) {
      fail(`${label}.caption is required`);
    } else {
      const hashSuffix = Array.isArray(entry.hashtags) ? ` ${entry.hashtags.join(" ")}` : "";
      const fullLen = entry.caption.length + hashSuffix.length;
      if (fullLen > MAX_IG_CAPTION) {
        fail(`${label} caption (+ hashtags) is ${fullLen} chars (max ${MAX_IG_CAPTION})`);
      } else {
        pass(`${label} caption length: ${fullLen}/${MAX_IG_CAPTION}`);
      }

      const firstLine = entry.caption.split("\n")[0] || "";
      if (firstLine.length > WARN_IG_HOOK) {
        warn(
          `${label} first-line hook is ${firstLine.length} chars (keep <= ${WARN_IG_HOOK} before '...more')`,
        );
      } else {
        pass(`${label} first-line hook: ${firstLine.length}/${WARN_IG_HOOK}`);
      }
    }

    const igTags = countHashtags(entry.caption, entry.hashtags);
    if (igTags > WARN_IG_HASHTAGS) {
      warn(`${label} has ${igTags} hashtags (recommended <= ${WARN_IG_HASHTAGS})`);
    } else {
      pass(`${label} hashtag count: ${igTags}`);
    }

    if (!entry.videoPath) {
      fail(`${label}.videoPath is required`);
    } else {
      const resolvedVideo = resolveAsset(entry.videoPath, packDir);
      if (!resolvedVideo) {
        fail(`${label}.videoPath does not exist: ${entry.videoPath}`);
      } else {
        pass(`${label}.videoPath found: ${resolvedVideo}`);
      }
    }

    const cover = entry.coverPath || entry.thumbnailPath;
    if (!cover) {
      warn(`${label}.coverPath is empty (1080x1920 cover recommended for clean grid crop)`);
    } else {
      const resolvedCover = resolveAsset(cover, packDir);
      if (!resolvedCover) {
        fail(`${label}.coverPath does not exist: ${cover}`);
      } else {
        pass(`${label}.coverPath found: ${resolvedCover}`);
      }
    }
  }

  console.log(`=== Validating Publish Pack: ${fullPath} ===\n`);

  if (!data.slug || typeof data.slug !== "string") {
    fail("Missing required string field: slug");
  } else {
    pass(`slug: ${data.slug}`);
  }

  if (!data.topicTitle || typeof data.topicTitle !== "string") {
    fail("Missing required string field: topicTitle");
  } else {
    pass(`topicTitle: ${data.topicTitle}`);
  }

  const hasYtShort = data.youtubeShort && typeof data.youtubeShort === "object";
  const hasYtShorts = Array.isArray(data.youtubeShorts) && data.youtubeShorts.length > 0;
  const hasYtLong = data.youtubeLong && typeof data.youtubeLong === "object";
  const hasIgReel = data.instagramReel && typeof data.instagramReel === "object";
  const hasIgReels = Array.isArray(data.instagramReels) && data.instagramReels.length > 0;

  if (!hasYtShort && !hasYtShorts && !hasYtLong && !hasIgReel && !hasIgReels) {
    fail(
      "At least one platform entry is required (youtubeShort, youtubeShorts, youtubeLong, instagramReel, or instagramReels)",
    );
  }

  if (hasYtShort) {
    validateYoutubeEntry(data.youtubeShort, "youtubeShort", false);
  }
  if (Array.isArray(data.youtubeShorts)) {
    if (data.youtubeShorts.length === 0) {
      warn("youtubeShorts array is empty");
    }
    data.youtubeShorts.forEach((item, idx) => {
      const tag = item && item.id ? `youtubeShorts[${idx}:${item.id}]` : `youtubeShorts[${idx}]`;
      validateYoutubeEntry(item, tag, false);
    });
  }
  if (hasYtLong) {
    validateYoutubeEntry(data.youtubeLong, "youtubeLong", true);
  }
  if (hasIgReel) {
    validateInstagramEntry(data.instagramReel, "instagramReel");
  }
  if (Array.isArray(data.instagramReels)) {
    if (data.instagramReels.length === 0) {
      warn("instagramReels array is empty");
    }
    data.instagramReels.forEach((item, idx) => {
      const tag = item && item.id ? `instagramReels[${idx}:${item.id}]` : `instagramReels[${idx}]`;
      validateInstagramEntry(item, tag);
    });
  }

  console.log(`\nSummary: ${failCount} FAIL, ${warnCount} WARN`);
  process.exit(failCount > 0 ? 1 : 0);
}

const argv = process.argv.slice(2);
if (argv.length === 0 || argv[0] === "--help" || argv[0] === "-h") {
  usage();
  process.exit(argv.length === 0 ? 1 : 0);
}

if (argv[0] === "--init") {
  initPack(argv.slice(1));
} else {
  validatePack(argv[0]);
}
