import { FaqList } from "@/components/site/faq";
import { Hero, More } from "@/components/site/page-parts";
import { Report } from "@/components/site/report";
import { RoofHero } from "@/components/site/roof-hero";
import { RoofPitch } from "@/components/site/roof-pitch";
import { Section } from "@/components/site/section";
import { dict } from "@/lib/i18n";
import { locales, type Lang } from "@/lib/i18n/langs";

export default function Roof({ lang }: { lang: Lang }) {
  const { roof: t, pitch } = dict(lang);
  return (
    <>
      <Hero lang={lang} page="roof" {...t} photo={<RoofHero alt={t.heroAlt} />} />
      <Section tone="mist" {...t.pitch}><RoofPitch t={pitch} locale={locales[lang]} /></Section>
      <Section tone="black" {...t.report}><Report of="roof" /></Section>
      <FaqList lang={lang} items={t.faq} />
      <More lang={lang} current="roof" />
    </>
  );
}
