"use client";

import { useSyncExternalStore } from "react";
import { visitorCountry } from "@/lib/country";
import { useLang } from "@/lib/i18n/client";

export type Units = "imperial" | "metric";

/** Countries where homes and land are usually measured in feet and acres. Everyone else sees metric. */
const imperial = new Set(["US", "PR", "GU", "VI", "AS", "MP", "GB", "CA", "LR", "MM"]);

/** The same countries by time zone, used only when the country cannot be looked up. */
const imperialZone = /^(US\/|Canada\/|America\/(New_York|Detroit|Chicago|Menominee|Denver|Boise|Phoenix|Los_Angeles|Anchorage|Juneau|Sitka|Nome|Adak|Yakutat|Metlakatla|Puerto_Rico|Toronto|Montreal|Vancouver|Edmonton|Winnipeg|Regina|Halifax|Moncton|St_Johns|Whitehorse|Indiana\/|Kentucky\/|North_Dakota\/)|Pacific\/(Honolulu|Guam|Pago_Pago|Saipan)|Europe\/London|Africa\/Monrovia|Asia\/(Yangon|Rangoon))/;

let units: Units | undefined;
let started = false;
const listeners = new Set<() => void>();

function set(next: Units) {
  if (next === units) return;
  units = next;
  listeners.forEach((l) => l());
}

/** Add ?units=metric or ?units=imperial to an address to preview either one. */
function start() {
  started = true;
  const asked = new URLSearchParams(window.location.search).get("units");
  if (asked === "metric" || asked === "imperial") return set(asked);
  set(imperialZone.test(Intl.DateTimeFormat().resolvedOptions().timeZone) ? "imperial" : "metric");
  visitorCountry().then((country) => {
    if (country) set(imperial.has(country) ? "imperial" : "metric");
  });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!started) start();
  return () => {
    listeners.delete(listener);
  };
}

/**
 * English pages are built with feet and acres, all others with meters and hectares. Visitors from a country that uses the
 * other system switch as soon as the page loads.
 */
export function useMetric() {
  const built = useLang() === "en" ? "imperial" : "metric";
  return useSyncExternalStore(subscribe, () => units ?? built, () => built) === "metric";
}

/** How the app itself writes numbers. Everything else on the site uses useNum(), which follows the page's language. */
export const num = (v: number, digits = 0) => v.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
export const M_PER_FT = 0.3048;
export const M2_PER_FT2 = 0.09290304;
export const M2_PER_ACRE = 4046.8564224;
