"use client";

import { createContext, useCallback, useContext } from "react";
import type { Dict } from "./en";
import { locales, type Lang } from "./langs";

const Context = createContext<{ lang: Lang; ui: Dict["ui"] } | null>(null);

/** Gives the texts of the page's language to everything that runs in the browser. Set once, in the layout. */
export function LangProvider({ lang, ui, children }: { lang: Lang; ui: Dict["ui"]; children: React.ReactNode }) {
  return <Context value={{ lang, ui }}>{children}</Context>;
}

function useContextOrThrow() {
  const value = useContext(Context);
  if (!value) throw new Error("LangProvider is missing");
  return value;
}

export const useLang = () => useContextOrThrow().lang;
/** Short texts used inside visuals and calculators. */
export const useUi = () => useContextOrThrow().ui;
/** Writes a number the way the page's language does: 1,056.5 or 1.056,5. */
export function useNum() {
  const locale = locales[useLang()];
  return useCallback((v: number, digits = 0) => v.toLocaleString(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }), [locale]);
}
