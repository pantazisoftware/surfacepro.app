import Link from "next/link";
import { dict } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n/langs";
import { href } from "@/lib/i18n/routes";

export function Missing({ lang }: { lang: Lang }) {
  const t = dict(lang).missing;
  return (
    <section className="section text-center">
      <div className="wrap">
        <h1 className="title-xl mx-auto">{t.title}</h1>
        <p className="tagline mx-auto mt-5 text-soft">{t.tagline}</p>
        <p className="mt-8 text-lg"><Link href={href(lang, "home")} className="link">{t.home}</Link></p>
      </div>
    </section>
  );
}
