"use client";

import Link from "next/link";
import { useEffect } from "react";
import { askAgain, reply, start, track, useAsking } from "@/lib/analytics";
import { useUi } from "@/lib/i18n/client";

/** Starts the statistics, counts the clicks on everything with a data-event, and asks about cookies until there is an answer. */
export function Consent({ privacy }: { privacy: string }) {
  const t = useUi().consent;
  const asking = useAsking();

  useEffect(() => {
    start();
    const click = (e: MouseEvent) => {
      const { event, place } = (e.target as Element).closest<HTMLElement>("[data-event]")?.dataset ?? {};
      if (event) track(event, { category: "store", label: place });
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);

  if (!asking) return null;
  return (
    <section className="consent" aria-label={t.name} data-nosnippet>
      <p><b>{t.name}</b> <span>{t.text}</span> <Link href={privacy} className="link">{t.more}</Link></p>
      <div>
        <button type="button" className="btn-tool btn-quiet" onClick={() => reply("refused")}>{t.refuse}</button>
        <button type="button" className="btn-tool" onClick={() => reply("accepted")}>{t.accept}</button>
      </div>
    </section>
  );
}

/** In the footer: shows the question again. */
export function CookieSettings() {
  return <button type="button" onClick={askAgain}>{useUi().consent.settings}</button>;
}
