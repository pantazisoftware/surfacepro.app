import { locales, type Lang } from "./i18n/langs";

/** English visitors get the US listing; for everyone else the App Store picks the store of their country. */
export const appStoreUrl = (lang: Lang) => `https://apps.apple.com/${lang === "en" ? "us/" : ""}app/surfacepro-area-calculator/id6761861093`;
export const playUrl = (lang: Lang) => `https://play.google.com/store/apps/details?id=com.pantazisoftware.surfacepro${lang === "en" ? "" : `&hl=${lang.startsWith("pt") ? locales[lang] : lang}`}`;
