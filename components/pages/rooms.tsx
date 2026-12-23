import { SquareFootageCalculator } from "@/components/site/calculators";
import { CameraScan } from "@/components/site/camera-scan";
import { FaqList } from "@/components/site/faq";
import { Hero, More } from "@/components/site/page-parts";
import { Panel, Section } from "@/components/site/section";
import { SidePlan } from "@/components/site/side-plan";
import { dict } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n/langs";

export default function Rooms({ lang }: { lang: Lang }) {
  const t = dict(lang).rooms;
  return (
    <>
      <Hero lang={lang} page="rooms" {...t}><CameraScan scene="alcove" eager /></Hero>
      <Section tone="black" {...t.drawing}><SidePlan /></Section>
      <Section {...t.house} cut>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="cut-phones"
          src="/app/house-2000.webp"
          srcSet="/app/house-1000.webp 1000w, /app/house-2000.webp 2000w"
          sizes="(min-width: 640px) 980px, 106vw"
          width={2000}
          height={1508}
          alt={t.houseAlt}
          loading="lazy"
          decoding="async"
        />
      </Section>
      <Section tone="mist" {...t.flooring}><Panel><SquareFootageCalculator /></Panel></Section>
      <FaqList lang={lang} items={t.faq} />
      <More lang={lang} current="rooms" />
    </>
  );
}
