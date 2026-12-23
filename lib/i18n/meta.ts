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

export const layoutMeta = (lang: Lang): Metadata => ({
  metadataBase: new URL(site.url),
  title: { default: dict(lang).site.title, template: "%s | SurfacePro" },
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  itunes: { appId: site.appStoreId },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
});
