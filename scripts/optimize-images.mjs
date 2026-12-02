// Converts every .png in public/images (and public/logo.png) to an optimised
// .webp next to it, then moves the original PNG to _original-images/.
// Usage: npm run images   — afterwards change the reference in code from .png to .webp.
import { promises as fs } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const BACKUP = "_original-images";
const dirs = ["public/images", "public"];

await fs.mkdir(BACKUP, { recursive: true });
let count = 0;
for (const dir of dirs) {
  for (const f of await fs.readdir(dir)) {
    if (!f.toLowerCase().endsWith(".png")) continue;
    const src = path.join(dir, f);
    const out = src.replace(/\.png$/i, ".webp");
    const meta = await sharp(src).metadata();
    let img = sharp(src);
    if (meta.width > 2200) img = img.resize({ width: 2200 });
    await img.webp({ quality: 88, alphaQuality: 95, effort: 6, smartSubsample: true }).toFile(out);
    const [a, b] = await Promise.all([fs.stat(src), fs.stat(out)]);
    console.log(`${f}: ${Math.round(a.size / 1024)} KB -> ${Math.round(b.size / 1024)} KB  (${path.basename(out)})`);
    await fs.rename(src, path.join(BACKUP, f));
    count++;
  }
}
console.log(count ? `Done: ${count} image(s) converted.` : "No PNG files found.");
