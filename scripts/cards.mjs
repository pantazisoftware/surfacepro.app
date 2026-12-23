/**
 * Photographs the finished land map, lawn garden, room and roof for the cards, in every language and both unit
 * systems, at the size they have inside a card: public/app/cards/<language>/<land|lawn|room|roof>-<ft|m>.webp.
 * Needs the dev server on port 3000 and Playwright with Chrome: PLAYWRIGHT=/path/to/node_modules node scripts/cards.mjs [languages]
 * Run it again after a change to those visuals or to the words "hectares", "perimeter", "lawns" and "faces".
 */
import { mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import sharp from "sharp";

const { chromium } = createRequire(path.join(process.env.PLAYWRIGHT ?? path.resolve("node_modules"), "x.js"))("playwright-core");
// PAGES=roof draws only that card.
const all = ["en", "es", "it", "de", "fr", "pt", "pt-br", "pl", "ro"];
const langs = process.argv.length > 2 ? process.argv.slice(2) : all;
const hide = "nextjs-portal,.site-header,.scroll-pill{display:none!important}";
const fixed = (width, height) => `width:${width}px!important;height:${height}px!important;min-height:0!important;max-height:none!important;aspect-ratio:auto!important;border-radius:0!important`;

/** The pill of the page heroes is too wide for a card: its first and last value go on a label in the picture. */
const label = (at) => {
  const dd = [...document.querySelectorAll(".aerial-pill dd")].map((e) => e.textContent);
  const name = document.querySelector(".aerial-pill > div:last-child dt").textContent;
  const label = document.createElement("p");
  label.className = "mark-area";
  label.style.cssText = at;
  const value = document.createElement("b");
  value.textContent = dd[0];
  // French puts a space before a colon.
  label.append(value, `${name}${document.documentElement.lang.startsWith("fr") ? "\u00a0" : ""}: ${dd[3]}`);
  document.querySelector(".aerial-view").append(label);
};

const shots = {
  land: { css: `.stage.land{${fixed(400, 426)}}`, of: ".land", quality: 82 },
  lawn: {
    css: `.hero-photo>.wrap,.aerial-pill{display:none!important}.hero-photo{width:400px!important;height:426px!important;min-height:0!important}.aerial::before{display:none}.aerial-view{--m:1470px!important;left:calc(200px - 1470px * .394)!important;bottom:calc(-1470px * .0985)!important;width:1470px!important}.aerial-view img{height:66.265%!important}.aerial-dot{width:13px!important;border-width:2px!important}.aerial polyline{stroke-width:3px!important}.aerial .aerial-edge{stroke-width:6px!important}.aerial .mark-area{z-index:5;font-size:13.5px}`,
    of: ".hero-photo",
    quality: 78,
    change: label,
    at: "left:33.2%;top:75%",
  },
  roof: {
    css: `.hero-photo>.wrap,.aerial-pill{display:none!important}.hero-photo{width:400px!important;height:426px!important;min-height:0!important}.aerial::before{display:none}.aerial-view{--m:1010px!important;left:calc(200px - 1010px * .553)!important;bottom:calc(213px - 1010px * .2356)!important;width:1010px!important}.aerial-view img{height:66.265%!important}.roof-hero .roof-side{stroke-width:7px!important}.roof-hero .roof-line{stroke-width:2px!important}.roof-hero .aerial-dot{width:8px!important}.roof-length{display:none}.aerial .mark-area{z-index:5;font-size:13.5px}`,
    of: ".hero-photo",
    quality: 78,
    change: label,
    at: "left:47%;top:80%",
  },
  rooms: {
    css: `.stage.room{${fixed(690, 429)}}`,
    of: ".room",
    quality: 84,
    crop: { left: 116, top: 6, width: 1196, height: 1275 },
    change: () => {
      const room = document.querySelector(".room");
      room.querySelector(".mark-area").style.marginLeft = "-44px";
      const [lengths, pins] = [room.querySelectorAll(".mark-length"), room.querySelectorAll(".mark-pin")];
      for (const i of [4, 5, 6]) lengths[i].style.display = "none";
      for (const i of [5, 6, 7]) pins[i].style.display = "none";
    },
  },
};

const browser = await chromium.launch({ channel: "chrome", headless: true });
const jobs = langs.flatMap((lang) => Object.keys(shots).filter((page) => !process.env.PAGES || process.env.PAGES.split(",").includes(page)).flatMap((page) => ["ft", "m"].map((unit) => ({ lang, page, unit }))));
const home = {};
let bytes = 0;

async function worker() {
  const tab = await (await browser.newContext({ viewport: { width: 1000, height: 900 }, deviceScaleFactor: 3, reducedMotion: "reduce" })).newPage();
  for (let job; (job = jobs.shift());) {
    const { lang, page, unit } = job;
    // The menu of each language knows the addresses of its pages: land, lawn, rooms and roof come first.
    home[lang] ??= (async () => {
      const probe = await browser.newPage();
      await probe.goto(`http://localhost:3000/${lang === "en" ? "" : lang}`, { waitUntil: "domcontentloaded" });
      const links = await probe.$$eval(".site-nav a", (a) => a.map((e) => e.getAttribute("href")));
      await probe.close();
      return { land: links[0], lawn: links[1], rooms: links[2], roof: links[3] };
    })();
    const { css, of, quality, crop, change, at } = shots[page];
    await tab.goto(`http://localhost:3000${(await home[lang])[page]}?units=${unit === "m" ? "metric" : "imperial"}`, { waitUntil: "load" });
    await tab.waitForTimeout(300);
    await tab.addStyleTag({ content: hide + css });
    if (change) await tab.evaluate(change, at);
    await tab.waitForTimeout(900);
    const box = await tab.$(of);
    await box.scrollIntoViewIfNeeded();
    await tab.waitForTimeout(300);
    const dir = path.resolve(`public/app/cards/${lang}`);
    await mkdir(dir, { recursive: true });
    let picture = sharp(await box.screenshot());
    if (crop) picture = picture.extract(crop);
    bytes += (await picture.webp({ quality, smartSubsample: true }).toFile(`${dir}/${page === "rooms" ? "room" : page}-${unit}.webp`)).size;
  }
}

await Promise.all([worker(), worker(), worker(), worker()]);
await browser.close();
console.log(`${langs.length} languages, ${Math.round(bytes / 1024)} KB`);
