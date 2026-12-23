import type { Lang } from "./langs";

/**
 * The question about the language, for visitors whose country speaks another language than the page. `go` is shown in
 * the language that is offered, `keep` and `close` in the language of the page, so one of the two is always readable.
 */
export const suggestion: Record<Lang, { go: string; keep: string; close: string }> = {
  en: { go: "Switch to English", keep: "Keep English", close: "Close" },
  es: { go: "Cambiar a español", keep: "Seguir en español", close: "Cerrar" },
  it: { go: "Passa all’italiano", keep: "Resta in italiano", close: "Chiudi" },
  de: { go: "Auf Deutsch lesen", keep: "Deutsch behalten", close: "Schließen" },
  fr: { go: "Passer en français", keep: "Rester en français", close: "Fermer" },
  pt: { go: "Português europeu", keep: "Manter português", close: "Fechar" },
  "pt-br": { go: "Português do Brasil", keep: "Manter português", close: "Fechar" },
  pl: { go: "Przejdź na polski", keep: "Zostaw polski", close: "Zamknij" },
  ro: { go: "Treci la română", keep: "Rămâi în română", close: "Închide" },
};

const countries: Record<Lang, string> = {
  en: "US GB IE AU NZ ZA IN SG NG KE GH JM TT",
  es: "ES MX AR CO CL PE VE EC GT CU BO DO HN PY SV NI CR PA UY PR GQ",
  it: "IT SM VA",
  de: "DE AT LI",
  fr: "FR MC SN CI ML BF NE TG BJ GA CG CD GN CM MG RE GP MQ GF NC PF YT PM WF BL MF HT",
  pt: "PT AO MZ CV GW ST TL",
  "pt-br": "BR",
  pl: "PL",
  ro: "RO MD",
};

/** Countries with several of our languages. The browser's language decides; without a match nothing is asked. */
const several: Record<string, Lang[]> = { CH: ["de", "fr", "it"], BE: ["fr", "de"], LU: ["fr", "de"], CA: ["en", "fr"] };

/** Used only when the country cannot be looked up, as on the dev server. */
const zones: Record<string, string> = {
  "Europe/Warsaw": "PL", "Europe/Bucharest": "RO", "Europe/Chisinau": "MD", "Europe/Berlin": "DE", "Europe/Vienna": "AT", "Europe/Rome": "IT",
  "Europe/Paris": "FR", "Europe/Madrid": "ES", "Atlantic/Canary": "ES", "Europe/Lisbon": "PT", "America/Sao_Paulo": "BR", "America/Mexico_City": "MX",
};

/** The language to offer to a visitor from this country, if we have it. */
export function langOfCountry(country: string | undefined): Lang | undefined {
  const from = country ?? zones[Intl.DateTimeFormat().resolvedOptions().timeZone];
  if (!from) return undefined;
  if (several[from]) return navigator.languages.map((l) => several[from].find((have) => l.toLowerCase().startsWith(have))).find(Boolean);
  return (Object.keys(countries) as Lang[]).find((lang) => countries[lang].split(" ").includes(from));
}
