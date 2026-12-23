import type { MetadataRoute } from "next";
import { langs } from "@/lib/i18n/langs";
import { alternates } from "@/lib/i18n/meta";
import { href, pageKeys, type PageKey } from "@/lib/i18n/routes";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const priority = (page: PageKey) => ({ home: 1, footage: 0.8, acreage: 0.8, viewer: 0.8, converter: 0.8, earth: 0.8, privacy: 0.2, terms: 0.2 })[page as string] ?? 0.9;

export default function sitemap(): MetadataRoute.Sitemap {
  return langs.flatMap((lang) => pageKeys.map((page) => ({
    url: `${site.url}${href(lang, page)}`,
    lastModified: site.updated,
    priority: priority(page),
    alternates: { languages: Object.fromEntries(Object.entries(alternates(page)).map(([code, path]) => [code, `${site.url}${path}`])) },
  })));
}
