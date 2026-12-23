import type { Metadata } from "next";
import { Missing } from "@/components/pages/missing";
import { dict } from "@/lib/i18n";

export const metadata: Metadata = { title: dict("en").missing.title, robots: { index: false } };

/** The English "page not found". The build turns it into /404.html (scripts/externalize-inline-scripts.mjs); the others are /es/404.html and so on. */
export default function Page() {
  return <Missing lang="en" />;
}
