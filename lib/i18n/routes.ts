import { langs, type Lang } from "./langs";

export const pageKeys = ["home", "land", "lawn", "rooms", "roof", "ar", "footage", "acreage", "viewer", "converter", "earth", "privacy", "terms"] as const;
export type PageKey = (typeof pageKeys)[number];
type Slugs = Record<Exclude<PageKey, "home">, string>;

/** Addresses in the words people search for in each language (search volumes looked up on 2026-12-23). Changing one breaks links to it. */
const slugs: Record<Lang, Slugs> = {
  en: { land: "land-measurement-app", lawn: "lawn-measuring-app", rooms: "square-footage-app", roof: "roof-measuring-app", ar: "ar-measure-app", footage: "square-footage-calculator", acreage: "acreage-calculator", viewer: "kml-viewer", converter: "kml-converter", earth: "google-earth-export", privacy: "privacy", terms: "terms" },
  es: { land: "app-para-medir-terrenos", lawn: "medir-cesped", rooms: "medir-metros-cuadrados", roof: "medir-tejado", ar: "app-para-medir-con-la-camara", footage: "calculadora-metros-cuadrados", acreage: "calculadora-hectareas", viewer: "visor-kml", converter: "convertir-kml", earth: "exportar-a-google-earth", privacy: "privacidad", terms: "terminos" },
  it: { land: "app-per-misurare-terreni", lawn: "misurare-prato", rooms: "misurare-metri-quadri", roof: "misurare-tetto", ar: "app-per-misurare-con-fotocamera", footage: "calcolo-metri-quadri", acreage: "calcolo-ettari", viewer: "visualizzatore-kml", converter: "convertire-kml", earth: "esportare-in-google-earth", privacy: "privacy", terms: "termini" },
  de: { land: "grundstueck-vermessen-app", lawn: "rasenflaeche-berechnen", rooms: "raum-ausmessen-app", roof: "dachflaeche-berechnen", ar: "app-zum-messen-mit-kamera", footage: "quadratmeter-berechnen", acreage: "hektar-berechnen", viewer: "kml-datei-oeffnen", converter: "kml-konverter", earth: "google-earth-export", privacy: "datenschutz", terms: "nutzungsbedingungen" },
  fr: { land: "mesurer-un-terrain", lawn: "mesurer-une-pelouse", rooms: "mesurer-une-piece", roof: "calcul-surface-toiture", ar: "application-mesure-camera", footage: "calcul-m2", acreage: "calcul-hectare", viewer: "ouvrir-fichier-kml", converter: "convertir-kml", earth: "export-google-earth", privacy: "confidentialite", terms: "conditions" },
  pt: { land: "app-para-medir-terreno", lawn: "medir-jardim", rooms: "medir-metros-quadrados", roof: "medir-telhado", ar: "app-para-medir-com-camera", footage: "calculadora-metros-quadrados", acreage: "calculadora-hectares", viewer: "abrir-ficheiro-kml", converter: "converter-kml", earth: "exportar-para-google-earth", privacy: "privacidade", terms: "termos" },
  "pt-br": { land: "aplicativo-para-medir-terreno", lawn: "medir-gramado", rooms: "aplicativo-para-medir-ambientes", roof: "calcular-telhado", ar: "trena-no-celular", footage: "calcular-metros-quadrados", acreage: "calculadora-de-hectares", viewer: "abrir-arquivo-kml", converter: "converter-kml", earth: "exportar-para-google-earth", privacy: "privacidade", terms: "termos" },
  pl: { land: "pomiar-dzialki", lawn: "pomiar-trawnika", rooms: "aplikacja-do-mierzenia-pomieszczen", roof: "obliczanie-powierzchni-dachu", ar: "miarka-w-telefonie", footage: "kalkulator-m2", acreage: "kalkulator-hektarow", viewer: "otworz-plik-kml", converter: "konwerter-kml", earth: "eksport-do-google-earth", privacy: "prywatnosc", terms: "regulamin" },
  ro: { land: "aplicatie-masurat-teren", lawn: "masurare-gazon", rooms: "masurare-camere", roof: "calcul-suprafata-acoperis", ar: "aplicatie-de-masurat-cu-camera", footage: "calculator-metri-patrati", acreage: "calculator-hectare", viewer: "vizualizare-kml", converter: "convertor-kml", earth: "export-google-earth", privacy: "confidentialitate", terms: "termeni" },
};

/** The address of a page: English at the root, every other language under its code. */
export function href(lang: Lang, page: PageKey) {
  const slug = page === "home" ? "" : `/${slugs[lang][page]}`;
  return lang === "en" ? slug || "/" : `/${lang}${slug}`;
}

export const pageBySlug = (lang: Lang, slug: string) => pageKeys.find((page) => page !== "home" && slugs[lang][page] === slug);

/** The page an address belongs to. Unknown addresses count as the homepage of their language. */
export function pageByPath(path: string): { lang: Lang; page: PageKey } {
  const parts = path.split("/").filter(Boolean);
  const lang = langs.find((l) => l !== "en" && l === parts[0]) ?? "en";
  const slug = parts[lang === "en" ? 0 : 1];
  return { lang, page: (slug && pageBySlug(lang, slug)) || "home" };
}
