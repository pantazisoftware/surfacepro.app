/** English lives at the root of the site; every other language under its code. */
export const langs = ["en", "es", "it", "de", "fr", "pt", "pt-br", "pl", "ro"] as const;
export type Lang = (typeof langs)[number];

/** How numbers and dates are written. */
export const locales: Record<Lang, string> = { en: "en-US", es: "es-ES", it: "it-IT", de: "de-DE", fr: "fr-FR", pt: "pt-PT", "pt-br": "pt-BR", pl: "pl-PL", ro: "ro-RO" };

/** The code of a language as browsers and search engines write it. */
export const langTag = (lang: Lang) => (lang === "pt-br" ? "pt-BR" : lang);

/** What each language calls itself. */
export const langNames: Record<Lang, string> = { en: "English", es: "Español", it: "Italiano", de: "Deutsch", fr: "Français", pt: "Português", "pt-br": "Português (Brasil)", pl: "Polski", ro: "Română" };

/** Puts values into "{name}" places of a text. */
export const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (all, key) => `${values[key] ?? all}`);

/** Reads a typed number with a decimal comma or point. A mark that groups thousands in this language is seen as one: 2,110 or 2.110. */
export function readNumber(typed: string, locale: string) {
  const text = typed.replace(/[^\d.,]/g, "");
  const marks = text.match(/[.,]/g) ?? [];
  const last = marks[marks.length - 1];
  if (!last) return Number(text) || 0;
  const at = text.lastIndexOf(last);
  const group = new Intl.NumberFormat(locale).formatToParts(1234567).find((p) => p.type === "group")?.value;
  const grouped = marks.filter((m) => m === last).length > 1 || (marks.length === 1 && last === group && text.length - at === 4 && text[0] !== "0");
  const whole = (part: string) => part.replace(/[.,]/g, "");
  return Number(grouped ? whole(text) : `${whole(text.slice(0, at))}.${text.slice(at + 1)}`) || 0;
}
