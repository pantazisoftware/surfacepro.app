/**
 * Prepares the picture behind the closing call to action. Reads renders/cta-bg.webp (a transparent render) and writes
 * web-sized copies to public/app/cta-*.webp, with a lighter shadow that ends before the sides do.
 * Run `npm run cta` after replacing it.
 */
import { stat } from "node:fs/promises";
import sharp from "sharp";

const folder = (name) => new URL(`../${name}/`, import.meta.url).pathname.replaceAll("%20", " ");
const [pub, renders] = [folder("public"), folder("renders")];
const ease = (v) => { const t = Math.min(1, Math.max(0, v)); return t * t * (3 - 2 * t); };

const { data, info } = await sharp(`${renders}cta-bg.webp`).ensureAlpha().resize(3200).raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
  const i = (y * w + x) * 4 + 3;
  // The phones are the opaque part; everything softer is their shadow.
  const phone = ease((data[i] - 190) / 55);
  const shadow = 0.28 * ease(Math.min(x, w - 1 - x) / (w * 0.06));
  data[i] *= phone + (1 - phone) * shadow;
}
for (const size of [1600, 3200]) {
  const file = `${pub}app/cta-${size}.webp`;
  await sharp(data, { raw: { width: w, height: h, channels: 4 } }).resize(size).webp({ quality: 80, alphaQuality: 88, smartSubsample: true }).toFile(file);
  console.log(`cta-${size}.webp`, `${Math.round((await stat(file)).size / 1024)} KB`);
}
