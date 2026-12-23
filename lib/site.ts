/**
 * Facts about the apps, in one place. Checked on 2026-12-22 against the app
 * source (iOS 1.5, Android 1.4) and both store listings.
 */
export const site = {
  url: "https://surfacepro.app",
  name: "SurfacePro",
  email: "contact@surfacepro.app",
  x: "https://x.com/eduard_pantazi",
  appStoreId: "6761861093",
  updated: "2026-12-23",
} as const;

export const limits = {
  freePoints: 8,
  proPoints: 100,
  freeSaves: 3,
  trashDays: 30,
  minIos: "18.6",
  minAndroid: "14",
} as const;
