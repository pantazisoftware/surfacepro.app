/**
 * Draws the pictures that are shown when somebody shares a link: public/og/<language>/<page>.jpg, 1200 × 630. Each has the
 * headline of its page, what the page shows, and the official badges of both stores in that language (scripts/badges,
 * from Apple and Google, unaltered). English gets feet, every other language meters.
 * Needs the dev server on port 3000 and Playwright with Chrome: PLAYWRIGHT=/path/to/node_modules node scripts/og.mjs [languages]
 * PAGES=roof,viewer draws only those. Run it after `scripts/cards.mjs`: land, lawn, rooms and roof use the pictures of the cards.
 */
import { mkdir, readFile, readdir } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import sharp from "sharp";

const { chromium } = createRequire(path.join(process.env.PLAYWRIGHT ?? path.resolve("node_modules"), "x.js"))("playwright-core");
const langs = process.argv.length > 2 ? process.argv.slice(2) : ["en", "es", "it", "de", "fr", "pt", "pt-br", "pl", "ro"];
const only = process.env.PAGES?.split(",");
const [W, H] = [560, 630];

// What fills the right side. `card` is a finished picture, `of` a part of the page: full size, or `wide` as a card on gray.
// `zoom` draws it on a smaller screen and enlarges it, so its labels stay readable in a link preview.
const whole = (w, h) => `left:0!important;top:0!important;width:${w}px!important;height:${h}px!important;min-height:0!important;max-height:none!important;margin:0!important;border-radius:0!important;aspect-ratio:auto!important`;
const field = `<kml><Placemark><name>SurfacePro</name><Polygon><outerBoundaryIs><LinearRing><coordinates>-93.38214,43.61852 -93.37954,43.61894 -93.37703,43.61825 -93.37641,43.61648 -93.37892,43.61531 -93.38068,43.61605 -93.38222,43.61562 -93.38155,43.61706 -93.38214,43.61852</coordinates></LinearRing></outerBoundaryIs></Polygon></Placemark></kml>`;
const pages = {
  home: {},
  land: { card: "land" },
  lawn: { card: "lawn" },
  rooms: { card: "room", at: "0% 100%" },
  roof: { card: "roof" },
  ar: { of: ".stage.room", zoom: 1.3, extra: 80 },
  footage: { of: "main form", wide: 460 },
  acreage: { of: "main form", wide: 460 },
  viewer: { of: ".geo-start", zoom: 1.1 },
  converter: { of: ".tool-box", wide: 460, file: { name: "SurfacePro.kml", mimeType: "application/vnd.google-earth.kml+xml", buffer: Buffer.from(field) } },
  earth: { of: ".geo-map", zoom: 1.35 },
};

const slugs = await readFile("lib/i18n/routes.ts", "utf8");
/** The address of a page, read from the list the site itself uses. */
const address = (lang, page) => {
  const line = slugs.split("\n").find((l) => l.trim().startsWith(`${lang.includes("-") ? `"${lang}"` : lang}: { land:`));
  const slug = page === "home" ? "" : line.match(new RegExp(`\\b${page}: "([^"]+)"`))[1];
  return `http://localhost:3000/${[lang === "en" ? "" : lang, slug].filter(Boolean).join("/")}?units=${lang === "en" ? "imperial" : "metric"}`;
};
const data = async (file, type) => `data:${type};base64,${await readFile(file, "base64")}`;

const browser = await chromium.launch({ channel: "chrome", headless: true });
const jobs = langs.flatMap((lang) => Object.keys(pages).filter((page) => !only || only.includes(page)).map((page) => ({ lang, page })));
let bytes = 0;

async function worker() {
  const live = await (await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 3, reducedMotion: "reduce" })).newPage();
  const paper = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (let job; (job = jobs.shift());) {
    const { lang, page } = job;
    const { card, at = "50% 50%", of, wide, zoom = 1, extra = 0, file } = pages[page];
    const [w, h] = [W / zoom, H / zoom].map(Math.round);
    await live.setViewportSize({ width: w, height: h });
    await live.goto(address(lang, page), { waitUntil: "load" });
    const { title, line, fonts, styles } = await live.evaluate((home) => ({
      title: document.querySelector("h1").textContent,
      line: document.querySelector(home ? "#download .tagline" : "h1 + .tagline").innerText,
      fonts: document.documentElement.className,
      styles: [...document.querySelectorAll('link[rel="stylesheet"]')].map((e) => e.outerHTML).join(""),
    }), page === "home");

    let picture = page === "home"
      ? `<img src="/app/hero-center-1440.webp" style="position:absolute;left:650px;top:-14px;width:556px;max-width:none">`
      : "";
    if (card) picture = `<img src="/app/cards/${lang}/${card}-${lang === "en" ? "ft" : "m"}.webp" style="position:absolute;right:0;top:0;width:${W}px;height:${H}px;object-fit:cover;object-position:${at}">`;
    if (of) {
      if (file) await live.setInputFiles(`${of} input[type=file]`, file);
      await live.addStyleTag({ content: `nextjs-portal,.site-header,.scroll-pill,.geo-controls{display:none!important}html,body{background:#f5f5f7!important;overflow:hidden!important}body *{visibility:hidden}${of},${of} *{visibility:visible}
        ${of}{position:fixed!important;z-index:99;${wide ? `left:${(W - wide) / 2}px!important;top:50%!important;translate:0 -50%;width:${wide}px!important;margin:0!important` : whole(w + extra, h)}}` });
      await live.waitForTimeout(1500);
      picture = `<img src="data:image/png;base64,${(await live.screenshot()).toString("base64")}" style="position:absolute;right:0;top:0;width:${W}px;height:${H}px">`;
    }

    const [apple, google] = await Promise.all([data(`scripts/badges/apple-${lang}.svg`, "image/svg+xml"), data(`scripts/badges/google-${lang}.png`, "image/png")]);
    // A page of its own, so the site does not draw over it. No data-font: Inter everywhere, whatever computer draws the pictures.
    await paper.unrouteAll();
    await paper.route("**/share-picture", (route) => route.fulfill({
      contentType: "text/html; charset=utf-8",
      body: `<!doctype html><html lang="${lang}" class="${fonts}"><head>${styles}</head><body><div style="position:relative;width:1200px;height:630px;overflow:hidden;background:#fff">
        <div style="position:absolute;left:64px;top:0;width:${page === "home" ? 610 : 536}px;height:630px;display:flex;flex-direction:column;justify-content:center">
          <div style="display:flex;align-items:center;gap:14px;font-size:30px;font-weight:600;letter-spacing:-.02em"><img src="/logo.png" width="56" height="56">SurfacePro</div>
          <h1 style="font-size:80px;line-height:1.04;font-weight:600;letter-spacing:-.045em;margin-top:32px;text-wrap:balance"></h1>
          <p style="font-size:30px;line-height:1.25;font-weight:600;color:#6e6e73;letter-spacing:-.022em;margin-top:24px;text-wrap:balance"></p>
          <div style="display:flex;gap:18px;margin-top:38px"><img src="${apple}" style="height:66px;width:auto"><img src="${google}" style="height:66px;width:auto"></div>
        </div>
        ${picture}
      </div></body></html>`,
    }));
    await paper.goto("http://localhost:3000/share-picture", { waitUntil: "load" });
    const wrong = await paper.evaluate(async ({ title, line }) => {
      const [h1, p] = [document.querySelector("h1"), document.querySelector("p")];
      h1.textContent = title;
      p.textContent = line;
      await document.fonts.ready;
      // A long word gets a smaller headline, never a cut or a fourth line.
      for (let size = 80; size > 44 && (h1.scrollWidth > h1.clientWidth || h1.offsetHeight > size * 1.04 * 3 + 2); size -= 2) h1.style.fontSize = `${size - 2}px`;
      const box = h1.parentElement;
      const badges = box.lastElementChild;
      return [h1.scrollWidth > h1.clientWidth && "headline", p.offsetHeight > 80 && "tagline", badges.lastElementChild.getBoundingClientRect().right > box.getBoundingClientRect().right && "badges", box.firstElementChild.getBoundingClientRect().top < 36 && "height"].filter(Boolean).join(", ");
    }, { title, line });
    await paper.waitForTimeout(250);
    await mkdir(`public/og/${lang}`, { recursive: true });
    const { size } = await sharp(await paper.screenshot()).jpeg({ quality: 84, mozjpeg: true, chromaSubsampling: "4:4:4" }).toFile(`public/og/${lang}/${page}.jpg`);
    bytes += size;
    if (wrong) console.log(`${lang}/${page}: does not fit: ${wrong}`);
  }
}

await Promise.all([worker(), worker(), worker(), worker()]);
await browser.close();
console.log(`${langs.length} languages, ${(await Promise.all(langs.map((l) => readdir(`public/og/${l}`)))).flat().length} pictures, ${Math.round(bytes / 1024)} KB`);
