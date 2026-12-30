import type { Metadata } from "next";
import { site } from "@/lib/site";
import { dict } from ".";
import { langs, langTag, locales, type Lang } from "./langs";
import { legalDict } from "./legal";
import { href, type PageKey } from "./routes";

const og = (lang: Lang) => locales[lang].replace("-", "_");

/** The same page in every language, for search engines. */
export const alternates = (page: PageKey) => ({ ...Object.fromEntries(langs.map((lang) => [langTag(lang), href(lang, page)])), "x-default": href("en", page) });

export function pageMeta(lang: Lang, page: PageKey): Metadata {
  const t = dict(lang);
  const { title, description } = page === "privacy" || page === "terms" ? legalDict(lang)[page].meta : t[page].meta;
  const url = href(lang, page);
  // Made by `node scripts/og.mjs`. The legal pages use the one of the homepage.
  const own = page === "privacy" || page === "terms" ? "home" : page;
  const picture = { url: `/og/${lang}/${own}.jpg`, width: 1200, height: 630, alt: own === "home" ? t.site.ogAlt : `SurfacePro: ${t[own].h1}` };
  return {
    title: page === "home" ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: alternates(page) },
    openGraph: { type: "website", url, siteName: site.name, locale: og(lang), alternateLocale: langs.filter((l) => l !== lang).map(og), title, description, images: [picture] },
    twitter: { card: "summary_large_image", title, description, images: [picture.url] },
  };
}

const icon = (file: string) => `/${file}?v=${site.icons}`;
const png = (name: string, size: number) => ({ url: icon(`${name}.png`), sizes: `${size}x${size}`, type: "image/png" });

export const layoutMeta = (lang: Lang): Metadata => ({
  metadataBase: new URL(site.url),
  title: { default: dict(lang).site.title, template: "%s | SurfacePro" },
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  itunes: { appId: site.appStoreId },
  robots: { index: true, follow: true },
  // Google takes a square whose side is a multiple of 48 pixels.
  icons: {
    icon: [{ url: icon("favicon.ico"), sizes: "16x16 32x32 48x48", type: "image/x-icon" }, png("favicon-32x32", 32), png("favicon-48x48", 48), png("android-chrome-96x96", 96), png("android-chrome-192x192", 192)],
    apple: [png("apple-touch-icon", 180)],
  },
  manifest: "/site.webmanifest",
});
