// GitHub Pages has no image optimizer. Emit smaller display copies for the Next image loader.
// Links to full-resolution plans, original media and tour textures remain unchanged.
import fs from "node:fs/promises";
import { createHash } from "node:crypto";
import sharp from "sharp";

const directory = ".pages-stash/optimized";
await fs.mkdir(directory, { recursive: true });
const manifest = {};
for (const file of (await fs.readdir("public/media", { recursive: true })).sort()) {
  if (!/^(home|20\d\d|hero|showcase)\/.*\.(jpe?g|png|webp)$/i.test(file)) continue;
  const src = "/media/" + file;
  const input = "public" + src;
  const { size } = await fs.stat(input);
  if (size < 100 * 1024) continue;
  const image = sharp(input);
  const { width, pages } = await image.metadata();
  if (!width || pages > 1) continue;
  const widths = [640, 1080].filter((w) => w < width * 0.9);
  if (!file.endsWith(".webp")) widths.push(width);
  for (const w of widths) {
    const bytes = await image.clone().rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 85 }).toBuffer();
    if (bytes.length >= size * 0.9) continue;
    const name = createHash("sha256").update(bytes).digest("hex").slice(0, 20) + ".webp";
    await fs.writeFile(directory + "/" + name, bytes);
    (manifest[src] ??= []).push([w === width ? 0 : w, "/optimized/" + name]);
  }
}
await fs.writeFile("src/lib/pages-images.json", JSON.stringify(manifest));
console.log("Responsive display copies for", Object.keys(manifest).length, "images");
