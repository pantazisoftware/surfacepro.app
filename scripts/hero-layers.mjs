/**
 * Web-sized copies of the renders on the site. Run `npm run hero` after replacing one.
 * The hero phones (renders/hero_left.webp, hero_center.webp, hero_right.webp) share one canvas and are used exactly as they
 * are, shadows included: only the size is reduced, so the three keep their places and sizes to each other.
 * house_saved2.webp likewise: only its empty margin is cut and the size reduced.
 */
import sharp from "sharp";

const folder = (name) => new URL(`../${name}/`, import.meta.url).pathname.replaceAll("%20", " ");
const [pub, renders] = [folder("public"), folder("renders")];

await Promise.all(["left", "center", "right"].flatMap((name) => [720, 1440].map(async (width) => {
  const r = await sharp(`${renders}hero_${name}.webp`).resize({ width }).webp({ quality: 86, alphaQuality: 100, smartSubsample: true }).toFile(`${pub}app/hero-${name}-${width}.webp`);
  console.log(`hero-${name}-${width}.webp`, `${r.width} x ${r.height}`, `${Math.round(r.size / 1024)} KB`);
})));

{
  const file = `${renders}house_saved2.webp`;
  const { data, info } = await sharp(file).ensureAlpha().extractChannel(3).raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  // Everything that is not fully transparent stays, and the picture keeps its own centre.
  let side = w, top = h;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (data[y * w + x]) { side = Math.min(side, x, w - 1 - x); top = Math.min(top, y); }
  }
  const box = { left: side, top, width: w - side * 2, height: h - top };
  for (const size of [1000, 2000]) {
    const out = `${pub}app/house-${size}.webp`;
    const r = await sharp(file).extract(box).resize({ width: size }).webp({ quality: 88, alphaQuality: 100, smartSubsample: true }).toFile(out);
    console.log(`house-${size}.webp`, `${r.width} x ${r.height}`, `${Math.round(r.size / 1024)} KB`, `from ${box.width} x ${box.height} at ${box.left}, ${box.top}`);
  }
}
