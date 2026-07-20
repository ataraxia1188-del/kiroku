import sharp from "sharp";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const outDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "icons");
mkdirSync(outDir, { recursive: true });

const bg = "#18181b";
const amber = "#d97706";
const foam = "#fde68a";

// Simple beer mug glyph drawn in a 0-100 viewBox, kept within the
// center 60x54 area so it stays inside the maskable safe zone.
function svg(size) {
  return Buffer.from(`
    <svg width="${size}" height="${size}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" fill="${bg}"/>
      <rect x="28" y="32" width="42" height="42" rx="4" fill="${amber}"/>
      <rect x="26" y="24" width="46" height="12" rx="6" fill="${foam}"/>
      <circle cx="40" cy="50" r="3" fill="${foam}" opacity="0.6"/>
      <circle cx="52" cy="58" r="2.5" fill="${foam}" opacity="0.5"/>
      <path d="M70 40 a12 12 0 0 1 0 24" fill="none" stroke="${amber}" stroke-width="6" stroke-linecap="round"/>
    </svg>
  `);
}

const targets = [
  { file: "icon-192.png", size: 192 },
  { file: "icon-512.png", size: 512 },
  { file: "maskable-512.png", size: 512 },
  { file: "apple-touch-icon.png", size: 180 },
];

for (const t of targets) {
  await sharp(svg(t.size)).png().toFile(path.join(outDir, t.file));
  console.log("wrote", t.file);
}
