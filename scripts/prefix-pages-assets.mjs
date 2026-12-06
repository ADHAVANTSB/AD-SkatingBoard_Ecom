// Raw asset URLs in CSS and three.js loaders bypass Next's basePath.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, extname } from "node:path";

const PREFIX = "/AD-SkatingBoard_Ecom";
const ROOTS = [
  "/images/",
  "/skateboard/",
  "/skateboard.gltf",
  "/hdr/",
  "/icon.svg",
  "/bg-texture.webp",
  "/concrete-normal.avif",
  "/image-texture.png",
  "/video-mask.png",
];
const TEXT = new Set([".html", ".js", ".css", ".json", ".txt", ".xml"]);

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (TEXT.has(extname(entry.name))) {
      let text = await readFile(path, "utf8");
      const before = text;
      for (const root of ROOTS) {
        for (const lead of ['"', "'", "("]) {
          text = text.replaceAll(`${lead}${root}`, `${lead}${PREFIX}${root}`);
        }
      }
      if (text !== before) await writeFile(path, text);
    }
  }
}

await walk("out");
console.log("Prefixed public asset URLs for GitHub Pages.");
