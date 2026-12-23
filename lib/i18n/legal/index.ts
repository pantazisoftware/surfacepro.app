import type { Lang } from "../langs";
import { legalDe } from "./de";
import { legalEn, type LegalDict } from "./en";
import { legalEs } from "./es";
import { legalFr } from "./fr";
import { legalIt } from "./it";
import { legalPl } from "./pl";
import { legalPt } from "./pt";
import { legalPtBr } from "./pt-br";
import { legalRo } from "./ro";

const dicts: Record<Lang, LegalDict> = { en: legalEn, es: legalEs, it: legalIt, de: legalDe, fr: legalFr, pt: legalPt, "pt-br": legalPtBr, pl: legalPl, ro: legalRo };

export const legalDict = (lang: Lang) => dicts[lang];
