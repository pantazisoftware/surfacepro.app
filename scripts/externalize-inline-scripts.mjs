/**
 * Runs after `next build`.
 *
 * 1. Puts our own English "page not found" (app/(en)/missing) in place of the plain 404.html of Next.js, which cannot have one
 * when every language has its own root layout.
 *
 * 2. The site is served with `script-src 'self'`
 * (public/_headers), which blocks the inline scripts Next.js puts in every
 * exported page, so React never starts. This moves each run of inline scripts
 * into a file of its own, in the same position, so order is unchanged.
 * JSON-LD blocks are data, not code, and stay inline.
 */
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const out = path.resolve("out");
const dir = path.join(out, "_next/static/inline");
await mkdir(dir, { recursive: true });

await rename(path.join(out, "missing.html"), path.join(out, "404.html"));
await Promise.all(["missing", "missing.txt"].map((left) => rm(path.join(out, left), { recursive: true, force: true })));

const pages = (await readdir(out, { recursive: true })).filter((f) => f.endsWith(".html"));
const inline = /(?:<script(?![^>]*\s(?:src|type)=)[^>]*>[\s\S]*?<\/script>)+/g;
let moved = 0;

await Promise.all(pages.map(async (page) => {
  const file = path.join(out, page);
  const html = await readFile(file, "utf8");
  const writes = [];
  const next = html.replace(inline, (run) => {
    const code = [...run.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join(";\n");
    const name = `${createHash("sha256").update(code).digest("hex").slice(0, 16)}.js`;
    writes.push(writeFile(path.join(dir, name), code));
    moved++;
    return `<script src="/_next/static/inline/${name}"></script>`;
  });
  await Promise.all(writes);
  await writeFile(file, next);
}));

console.log(`Moved ${moved} inline script blocks from ${pages.length} pages into /_next/static/inline`);
