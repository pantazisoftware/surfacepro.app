import { LandSize } from "@/components/site/diagrams";
import { FaqList } from "@/components/site/faq";
import { LandMap } from "@/components/site/land-map";
import { Hero, More } from "@/components/site/page-parts";
import { Report } from "@/components/site/report";
import { Section } from "@/components/site/section";
import { WalkMap } from "@/components/site/walk-map";
import { dict } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n/langs";

export default function Land({ lang }: { lang: Lang }) {
  const t = dict(lang).land;
  return (
    <>
      <Hero lang={lang} page="land" {...t}><LandMap eager /></Hero>
      <Section tone="mist" {...t.walk}><WalkMap /></Section>
      <Section {...t.size}><LandSize /></Section>
      <Section tone="black" {...t.report}><Report /></Section>
      <FaqList lang={lang} items={t.faq} />
      <More lang={lang} current="land" />
    </>
  );
}
