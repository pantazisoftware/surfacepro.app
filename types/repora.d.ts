/** What https://repora.ro/beacon.js puts on the window. It is missing while the script loads, and when it is blocked. */
interface BeaconAnalytics {
  track: (name: string, options?: { category?: string; label?: string; value?: string }) => void;
  identify: (externalId: string) => void;
  getVisitorId: () => string | null;
  getSessionId: () => string | null;
  /** Keeps the visitor's ID on the device from now on, for a page that started with data-storage="memory". */
  persist: () => void;
}
declare global {
  interface Window { beacon?: BeaconAnalytics }
}
export {};
