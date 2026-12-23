let found: Promise<string | undefined> | undefined;

/**
 * The visitor's country ("PL"), looked up once per page load. Cloudflare answers /cdn-cgi/trace on every site it serves, with
 * the country it found for the visitor's IP address. Nothing is sent to anyone else or stored.
 * Add ?country=PL to an address to see the site as from there. The dev server has no such lookup, so it finds nothing.
 */
export const visitorCountry = () => (found ??= look());

async function look() {
  const asked = new URLSearchParams(window.location.search).get("country");
  if (asked) return asked.toUpperCase();
  if (process.env.NODE_ENV === "development") return undefined;
  try {
    const answer = await fetch("/cdn-cgi/trace");
    return answer.ok ? (await answer.text()).match(/^loc=([A-Z]{2})$/m)?.[1] : undefined;
  } catch {
    return undefined;
  }
}
