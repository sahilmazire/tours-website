// Generates flat placeholder SVGs from data/media.json so the site renders
// before real photography arrives. Real .jpg/.webp files replace these.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const { images } = JSON.parse(readFileSync("data/media.json", "utf8"));
for (const { key, label, tone, file } of images) {
  const out = `public/media/images/${file}`;
  if (existsSync(out)) continue;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" role="img" aria-label="${label}"><rect width="1600" height="1000" fill="${tone}"/><path d="M0 760 L360 460 L620 660 L980 330 L1600 800 V1000 H0Z" fill="#000" opacity=".18"/><text x="64" y="940" font-family="sans-serif" font-size="40" fill="#fff" opacity=".7">${label} (placeholder)</text></svg>`;
  writeFileSync(out, svg);
}
