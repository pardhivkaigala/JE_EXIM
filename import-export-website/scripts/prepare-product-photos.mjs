import { mkdir, readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const sources = JSON.parse(await readFile("src/data/product-photo-sources.json", "utf8"));
await mkdir(".cache/product-photos", { recursive: true });
const photos = {};

for (const photo of sources) {
  const response = await fetch(photo.url, {
    headers: { "User-Agent": "JahnaviEnterprises/1.0 (product photography)" },
    signal: AbortSignal.timeout(60000),
  });
  if (!response.ok || !response.headers.get("content-type")?.startsWith("image/")) {
    throw new Error(`Could not download ${photo.key}: HTTP ${response.status}`);
  }

  const input = Buffer.from(await response.arrayBuffer());
  const image = await sharp(input).rotate().resize({ width: 1100, height: 1100, fit: "inside", withoutEnlargement: true }).webp({ quality: 86 }).toBuffer();
  const metadata = await sharp(image).metadata();
  if (!metadata.width || !metadata.height || metadata.width < 500 || metadata.height < 500) {
    throw new Error(`Insufficient resolution for ${photo.key}`);
  }

  await writeFile(`.cache/product-photos/${photo.key}.webp`, image);
  photos[photo.key] = `data:image/webp;base64,${image.toString("base64")}`;
  console.log(`${photo.key}: ${metadata.width}x${metadata.height}, ${Math.round(image.length / 1024)} KB`);
}

// Embed curated photos in the source so exported sites cannot lose loose image files.
await writeFile("src/data/product-photos.ts", `// Generated from product-photo-sources.json. Do not edit image data by hand.\nexport const productPhotos = ${JSON.stringify(photos, null, 2)} as const;\n`);

const width = 320;
const height = 270;
const tiles = [];
for (const [index, photo] of sources.entries()) {
  const left = (index % 4) * width;
  const top = Math.floor(index / 4) * height;
  const input = await sharp(`.cache/product-photos/${photo.key}.webp`).resize(width, 235, { fit: "cover" }).toBuffer();
  const label = Buffer.from(`<svg width="320" height="35"><rect width="320" height="35" fill="#f7f2e8"/><text x="12" y="23" font-size="17" font-family="sans-serif" fill="#0e2a1d">${photo.key}</text></svg>`);
  tiles.push({ input, left, top }, { input: label, left, top: top + 235 });
}
await sharp({ create: { width: width * 4, height: height * Math.ceil(sources.length / 4), channels: 3, background: "#f7f2e8" } }).composite(tiles).png().toFile(".cache/product-photo-review.png");