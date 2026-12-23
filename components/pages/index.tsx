import type { Lang } from "@/lib/i18n/langs";
import type { PageKey } from "@/lib/i18n/routes";

/** Loaded one by one, so a page does not bring the code of the others along. */
const pages = {
  home: () => import("./home"),
  land: () => import("./land"),
  lawn: () => import("./lawn"),
  rooms: () => import("./rooms"),
  roof: () => import("./roof"),
  ar: () => import("./ar"),
  footage: () => import("./footage"),
  acreage: () => import("./acreage"),
  viewer: () => import("./viewer"),
  converter: () => import("./converter"),
  earth: () => import("./earth"),
};

export async function PageBody({ lang, page }: { lang: Lang; page: PageKey }) {
  if (page === "privacy" || page === "terms") {
    const { default: Legal } = await import("./legal");
    return <Legal lang={lang} page={page} />;
  }
  const { default: Page } = await pages[page]();
  return <Page lang={lang} />;
}
