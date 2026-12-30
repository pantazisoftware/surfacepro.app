import { cards } from "@/lib/cards";
import { dict } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n/langs";
import { href, type PageKey } from "@/lib/i18n/routes";
import { site } from "@/lib/site";
import { Section } from "./section";
import { Shelf } from "./shelf";
import { StoreButtons } from "./store-buttons";
import { Units } from "./units";

type HeroProps = {
  lang: Lang;
  page: PageKey;
  /** The page's name in search results. */
  name: string;
  h1: string;
  tagline: string;
  metric?: string;
  children?: React.ReactNode;
  stores?: boolean;
  /** Fills the hero from edge to edge behind the words, in place of a visual below them. */
  photo?: React.ReactNode;
};

export function Hero({ lang, page, name, h1, tagline, metric, children, stores = true, photo }: HeroProps) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "SurfacePro", item: `${site.url}${href(lang, "home")}` },
      { "@type": "ListItem", position: 2, name, item: `${site.url}${href(lang, page)}` },
    ],
  };
  const words = (
    <div className="wrap">
      <h1 className={`title-xl mx-auto ${photo ? "lg:max-w-none" : ""}`}>{h1}</h1>
      <p className={`tagline mx-auto mt-4 max-w-[24em] sm:mt-5 ${photo ? "text-white/75" : "text-soft"}`}><Units us={tagline} metric={metric} /></p>
      {stores && <StoreButtons lang={lang} place="hero" className={photo ? "mt-6 sm:mt-8" : "mt-8 sm:mt-9"} />}
    </div>
  );
  if (photo) return (
    <section className="hero-photo dark text-center">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      {words}
      {photo}
    </section>
  );
  return (
    <section className="bg-white pb-[clamp(4.25rem,7vw,6.5rem)] pt-14 text-center sm:pt-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      {words}
      <div className="mt-12">{children}</div>
    </section>
  );
}

export function More({ lang, current }: { lang: Lang; current?: PageKey }) {
  return (
    <Section tone="mist" {...dict(lang).more}>
      <Shelf cards={cards(lang).filter((c) => !current || c.href !== href(lang, current))} />
    </Section>
  );
}
