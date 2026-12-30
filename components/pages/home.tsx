import { CameraScan } from "@/components/site/camera-scan";
import { FaqList } from "@/components/site/faq";
import { HeroLayers } from "@/components/site/hero-layers";
import { LandMap } from "@/components/site/land-map";
import { PinnedShelf } from "@/components/site/pinned-shelf";
import { Compare } from "@/components/site/pricing";
import { Report } from "@/components/site/report";
import { Section } from "@/components/site/section";
import { SidePlan } from "@/components/site/side-plan";
import { StoreButtons } from "@/components/site/store-buttons";
import { WalkMap } from "@/components/site/walk-map";
import { cards } from "@/lib/cards";
import { dict } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n/langs";
import { href } from "@/lib/i18n/routes";
import { limits, site } from "@/lib/site";
import { appStoreUrl, playUrl } from "@/lib/stores";

export default function Home({ lang }: { lang: Lang }) {
  const t = dict(lang).home;
  const app = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "SurfacePro",
    description: t.meta.description,
    url: `${site.url}${href(lang, "home")}`,
    image: `${site.url}/android-chrome-512x512.png`,
    screenshot: [`${site.url}/app/ar-living-room.webp`, `${site.url}/app/pin-field.webp`, `${site.url}/app/library.webp`],
    applicationCategory: "UtilitiesApplication",
    operatingSystem: `iOS ${limits.minIos}, Android ${limits.minAndroid}`,
    isAccessibleForFree: true,
    installUrl: appStoreUrl(lang),
    sameAs: [appStoreUrl("en"), playUrl("en")],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(app) }} />

      <section className="hero-home bg-white pt-16 text-center sm:pt-20">
        <h1 className="title-hero">{t.h1}</h1>
        <div className="wrap">
          <p className="tagline mx-auto mt-4 text-soft sm:mt-6">{t.tagline}</p>
          <StoreButtons lang={lang} place="hero" className="mt-8 sm:mt-9" />
        </div>
        <HeroLayers alt={t.heroAlt} />
      </section>

      <Section tone="mist" {...t.rooms}><CameraScan scene="alcove" /></Section>
      <Section {...t.land}><LandMap /></Section>
      <Section tone="mist" {...t.walk}><WalkMap /></Section>
      <Section tone="black" {...t.drawing}><SidePlan /></Section>
      <PinnedShelf {...t.surfaces} cards={cards(lang)} />
      <Section tone="black" {...t.report}><Report /></Section>
      <Section id="pro" tone="mist" {...t.pro}><Compare lang={lang} /></Section>
      <FaqList lang={lang} items={t.faq} />
    </>
  );
}
