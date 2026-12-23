import { Facts } from "@/components/site/facts";
import { FaqList } from "@/components/site/faq";
import { KmlConverter } from "@/components/site/kml-converter";
import { LandMap } from "@/components/site/land-map";
import { Hero, More } from "@/components/site/page-parts";
import { Panel, Section } from "@/components/site/section";
import { StoreButtons } from "@/components/site/store-buttons";
import { dict } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n/langs";
import { formats } from "@/lib/geo/write";

export default function Converter({ lang }: { lang: Lang }) {
  const { converter: t, geo } = dict(lang);
  return (
    <>
      <Hero lang={lang} page="converter" {...t} stores={false}><Panel><KmlConverter t={geo} /></Panel></Hero>
      <Section tone="mist" {...t.make}>
        <LandMap />
        <StoreButtons lang={lang} className="mt-9" />
      </Section>
      <Section {...t.which}><Panel><Facts head={[t.whichHead.format, t.whichHead.use]} rows={formats.map(({ id, label }) => [label, t.whichUse[id]])} /></Panel></Section>
      <FaqList lang={lang} items={t.faq} />
      <More lang={lang} />
    </>
  );
}
