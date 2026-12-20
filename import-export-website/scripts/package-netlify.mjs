import { readFile, writeFile, mkdir, rm, copyFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import path from "node:path";

const staging = ".cache/netlify-deploy";
const output = "Jahnavi-Enterprises-Netlify.zip";
await rm(staging, { recursive: true, force: true });
await mkdir(staging, { recursive: true });
let html = await readFile("dist/index.html", "utf8");

const localPhotos = [...new Set(html.match(/\/images\/[\w.-]+\.(?:jpe?g|png|webp|svg)/g) ?? [])];
for (const reference of localPhotos) {
  const file = await readFile(path.join("dist", reference.slice(1)));
  const extension = path.extname(reference).toLowerCase();
  const mime = extension === ".svg" ? "image/svg+xml" : extension === ".png" ? "image/png" : extension === ".webp" ? "image/webp" : "image/jpeg";
  html = html.split(reference).join(`data:${mime};base64,${file.toString("base64")}`);
}

const hostedPhotos = [...new Set(html.match(/https:\/\/(?:images\.pexels\.com|upload\.wikimedia\.org)\/[^\s"'<>\\]+/g) ?? [])];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const fetchImage = async (url, attempt = 1) => {
  const response = await fetch(url, {
    headers: {
      "User-Agent": "JahnaviEnterprises/1.0 (https://jahnavienterprises.com; jahnavienterprises11@gmail.com)",
      Accept: "image/*,*/*;q=0.8",
    },
    signal: AbortSignal.timeout(60000),
  });
  const type = response.headers.get("content-type")?.split(";")[0];
  const retryable = response.status === 429 || response.status >= 500;
  if (retryable && attempt < 5) {
    const wait = 2000 * 2 ** (attempt - 1);
    console.log(`  HTTP ${response.status} for ${url.split("/").pop()} — retrying in ${wait / 1000}s (${attempt}/4)`);
    await sleep(wait);
    return fetchImage(url, attempt + 1);
  }
  if (!response.ok || !type?.startsWith("image/")) {
    throw new Error(`Could not bundle product photo: HTTP ${response.status} ${url}`);
  }
  return { file: Buffer.from(await response.arrayBuffer()), type };
};

for (const [index, url] of hostedPhotos.entries()) {
  if (index > 0) await sleep(400); // polite pacing for CDN hosts
  const { file, type } = await fetchImage(url);
  html = html.split(url).join(`data:${type};base64,${file.toString("base64")}`);
}

if (/\/images\/[\w.-]+\.(?:jpe?g|png|webp)/.test(html)) throw new Error("Unbundled local image found");
await writeFile(path.join(staging, "index.html"), html);
await writeFile(path.join(staging, "_headers"), "/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n");
await writeFile(path.join(staging, "DEPLOY.txt"), "JAHNAVI ENTERPRISES - NETLIFY DEPLOYMENT\n\nExtract this ZIP and drag the extracted folder (containing index.html) into Netlify's manual deployment area. No build command is needed for this prebuilt package.\n\nWebsite images, CSS and JavaScript are included in index.html. Fonts use Google Fonts; the enquiry form uses FormSubmit and requires the recipient's activation.\n");
await rm(output, { force: true });
execFileSync("zip", ["-q", "-j", path.resolve(output), path.join(staging, "index.html"), path.join(staging, "_headers"), path.join(staging, "DEPLOY.txt")]);
await mkdir("public/downloads", { recursive: true });
await copyFile(output, `public/downloads/${output}`);
console.log(`Updated ${output}: ${Math.round(html.length / 1024)} KB HTML; ${localPhotos.length} local and ${hostedPhotos.length} hosted photos bundled, plus the embedded catalogue photos.`);