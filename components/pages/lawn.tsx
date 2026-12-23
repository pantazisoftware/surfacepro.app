import { LawnCalculator } from "@/components/site/calculators";
import { FaqList } from "@/components/site/faq";
import { LawnHero } from "@/components/site/lawn-hero";
import { LawnMap } from "@/components/site/lawn-map";
import { Hero, More } from "@/components/site/page-parts";
import { Panel, Section } from "@/components/site/section";
import { dict } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n/langs";

export default function Lawn({ lang }: { lang: Lang }) {
  const t = dict(lang).lawn;
  return (
    <>
      <Hero lang={lang} page="lawn" {...t} photo={<LawnHero />} />
      <Section tone="mist" {...t.patches}><LawnMap /></Section>
      <Section {...t.bags}><Panel><LawnCalculator /></Panel></Section>
      <FaqList lang={lang} items={t.faq} />
      <More lang={lang} current="lawn" />
    </>
  );
}
