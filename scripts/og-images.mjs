// Generates the link-preview (Open Graph) images, 1200x630:
//  - public/og/avanz.png: the Avanz symbol on navy, used by every page without its own image;
//  - <cover>.og.jpg next to each `capa:` in lib/content, with the symbol in a corner.
// JPG/PNG on purpose: WhatsApp does not reliably show WebP previews.
// Run with `npm run og` after adding or changing a cover.
import { readFileSync, readdirSync, mkdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const W = 1200;
const H = 630;
const NAVY = "#0F172A";

// The Avanz symbol (white A, orange arrow), chosen by Igor for link previews.
// Source: his vector file, background removed (scripts/assets/simbolo.svg).
function symbol(width) {
  return sharp(path.join(root, "scripts/assets/simbolo.svg"), { density: 300 })
    .resize({ width })
    .png()
    .toBuffer();
}

async function defaultImage() {
  const logo = await symbol(420);
  const { height } = await sharp(logo).metadata();
  mkdirSync(path.join(root, "public/og"), { recursive: true });
  await sharp({ create: { width: W, height: H, channels: 4, background: NAVY } })
    .composite([{ input: logo, left: Math.round((W - 420) / 2), top: Math.round((H - height) / 2) }])
    .png()
    .toFile(path.join(root, "public/og/avanz.png"));
  console.log("public/og/avanz.png");
}

async function coverImages() {
  const dir = path.join(root, "lib/content");
  const capas = new Set();
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".ts"))) {
    for (const m of readFileSync(path.join(dir, f), "utf8").matchAll(/capa:\s*"([^"]+)"/g)) {
      capas.add(m[1]);
    }
  }
  const logo = await symbol(130);
  const { height: logoH } = await sharp(logo).metadata();
  // Dark band at the bottom so the logo reads on any photo.
  const shade = Buffer.from(
    `<svg width="${W}" height="${H}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">` +
      `<stop offset="0.55" stop-color="${NAVY}" stop-opacity="0"/>` +
      `<stop offset="1" stop-color="${NAVY}" stop-opacity="0.85"/></linearGradient></defs>` +
      `<rect width="${W}" height="${H}" fill="url(#g)"/></svg>`,
  );
  for (const capa of capas) {
    const out = path.join(root, "public", capa.replace(/\.\w+$/, ".og.jpg"));
    await sharp(path.join(root, "public", capa))
      .resize(W, H, { fit: "cover" })
      .composite([
        { input: shade, left: 0, top: 0 },
        { input: logo, left: 48, top: H - logoH - 40 },
      ])
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(out);
    console.log(path.relative(root, out));
  }
}

await defaultImage();
await coverImages();
