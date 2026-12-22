#!/usr/bin/env node
/**
 * Scaffolds a new video topic across:
 *   - topics/<slug>/          (scripts, workflow, guides, exported thumbnails)
 *   - public/<slug>/          (raw/clean footage, references, thumbnail assets, manifest)
 *   - out/<slug>/             (final rendered MP4 exports)
 *   - src/topics/<slug>/      (Remotion compositions, subtitles, topic components)
 *
 * Usage:
 *   npm run new-topic -- <slug> "<Optional Title>"
 * Example:
 *   npm run new-topic -- mexican-street-food "La Comida Callejera de México"
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const rawSlug = process.argv[2];
const titleArg = process.argv.slice(3).join(" ").trim();

if (!rawSlug || rawSlug === "--help" || rawSlug === "-h") {
  console.log('Usage: npm run new-topic -- <topic-slug> "<Topic Title>"');
  console.log(
    'Example: npm run new-topic -- mexican-food "La Comida Mexicana"',
  );
  process.exit(rawSlug ? 0 : 1);
}

const slug = rawSlug
  .toLowerCase()
  .replace(/[^a-z0-9-]+/g, "-")
  .replace(/^-+|-+$/g, "");

if (!slug) {
  console.error("Error: Topic slug must contain letters or numbers.");
  process.exit(1);
}

const pascalName = slug
  .split("-")
  .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
  .join("");

const title =
  titleArg ||
  slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

const topicDocsDir = path.join(rootDir, "topics", slug);
const topicPublicDir = path.join(rootDir, "public", slug);
const topicOutDir = path.join(rootDir, "out", slug);
const topicSrcDir = path.join(rootDir, "src", "topics", slug);

if (fs.existsSync(topicSrcDir) || fs.existsSync(topicDocsDir)) {
  console.error(`Error: Topic "${slug}" already exists.`);
  process.exit(1);
}

const dirs = [
  path.join(topicDocsDir, "thumbnails"),
  path.join(topicPublicDir, "references"),
  path.join(topicPublicDir, "thumbnails"),
  topicOutDir,
  path.join(topicSrcDir, "components"),
  path.join(topicSrcDir, "data"),
];

for (const dir of dirs) {
  fs.mkdirSync(dir, { recursive: true });
}

const templateDir = path.join(rootDir, "topics", "_template");
const renderTemplate = (filename) =>
  fs
    .readFileSync(path.join(templateDir, filename), "utf8")
    .replaceAll("<topic-slug>", slug)
    .replaceAll("<Topic Title>", title);

fs.writeFileSync(
  path.join(topicDocsDir, "README.md"),
  renderTemplate("README.md"),
);
fs.writeFileSync(
  path.join(topicDocsDir, "workflow.md"),
  renderTemplate("workflow.md"),
);
fs.writeFileSync(
  path.join(topicPublicDir, "manifest.json"),
  renderTemplate("manifest.json"),
);

fs.writeFileSync(
  path.join(topicSrcDir, "data", "subtitles.ts"),
  `export type BilingualCaption = {
  readonly startMs: number;
  readonly endMs: number;
  readonly speaker: "Jorge" | "Khajan";
  readonly es: string;
  readonly en: string;
};

export const ${pascalName.toUpperCase()}_CAPTIONS: readonly BilingualCaption[] = [
  // Add timestamped Spanish + English captions here
];
`,
);

fs.writeFileSync(
  path.join(topicSrcDir, "compositions.tsx"),
  `import React from "react";
import { AbsoluteFill, Composition, Folder } from "remotion";
import { BODY_FONT, HEADING_FONT } from "../../shared/fonts";

const ${pascalName}Placeholder: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0D121A",
        color: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
        padding: 80,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: HEADING_FONT,
          fontSize: 64,
          fontWeight: 800,
          marginBottom: 20,
        }}
      >
        ${title}
      </div>
      <div
        style={{
          fontFamily: BODY_FONT,
          fontSize: 30,
          color: "#F6D794",
        }}
      >
        Drop source video into public/${slug}/ and start building in src/topics/${slug}/
      </div>
    </AbsoluteFill>
  );
};

export const ${pascalName}Compositions: React.FC = () => {
  return (
    <Folder name="${pascalName}">
      <Composition
        id="${pascalName}-LongForm-16x9"
        component={${pascalName}Placeholder}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
    </Folder>
  );
};
`,
);

console.log(`Created new video topic "${title}" (${slug}):`);
console.log(`  - topics/${slug}/          (workflow.md, README.md, thumbnails/)`);
console.log(`  - public/${slug}/          (manifest.json, references/, thumbnails/)`);
console.log(`  - out/${slug}/             (final rendered videos)`);
console.log(`  - src/topics/${slug}/      (compositions.tsx, data/subtitles.ts, components/)`);
console.log("");
console.log("Next step: register the topic in src/Root.tsx:");
console.log(
  `  import { ${pascalName}Compositions } from "./topics/${slug}/compositions";`,
);
console.log(`  <${pascalName}Compositions />`);
