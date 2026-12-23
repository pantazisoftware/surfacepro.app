import { limits } from "@/lib/site";
import { de } from "./de";
import { en, type Dict } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { it } from "./it";
import type { Lang } from "./langs";
import { fill } from "./langs";
import { pl } from "./pl";
import { pt } from "./pt";
import { ptBr } from "./pt-br";
import { ro } from "./ro";

const dicts: Record<Lang, Dict> = { en, es, it, de, fr, pt, "pt-br": ptBr, pl, ro };

/** All texts of a language. For server components only; what runs in the browser gets `ui` from LangProvider. */
export const dict = (lang: Lang) => dicts[lang];

/** Puts the app's limits into a text: {freePoints}, {freeSaves}, {proPoints}, {ios}, {android}. */
export const facts = (text: string) => fill(text, { freePoints: limits.freePoints, freeSaves: limits.freeSaves, proPoints: limits.proPoints, ios: limits.minIos, android: limits.minAndroid });
