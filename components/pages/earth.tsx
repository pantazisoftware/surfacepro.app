import { EarthExport } from "@/components/site/earth-export";
import { Facts } from "@/components/site/facts";
import { FaqList } from "@/components/site/faq";
import { Hero, More } from "@/components/site/page-parts";
import { Panel, Section } from "@/components/site/section";
import { StoreButtons } from "@/components/site/store-buttons";
import { WalkMap } from "@/components/site/walk-map";
import { dict } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n/langs";

export default function Earth({ lang }: { lang: Lang }) {
  const { earth: t, geo } = dict(lang);
  return (
    <>
      <Hero lang={lang} page="earth" {...t} stores={false}><EarthExport t={geo} /></Hero>
      <Section tone="mist" {...t.open}><Panel><Facts head={[t.openHead.where, t.openHead.how]} rows={t.openHow.map(({ where, how }) => [where, how])} /></Panel></Section>
      <Section {...t.make}>
        <WalkMap />
        <StoreButtons lang={lang} className="mt-9" />
      </Section>
      <FaqList lang={lang} items={t.faq} />
      <More lang={lang} />
    </>
  );
}
