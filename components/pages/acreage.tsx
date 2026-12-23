import { AcreageCalculator } from "@/components/site/calculators";
import { LandSize } from "@/components/site/diagrams";
import { Facts } from "@/components/site/facts";
import { FaqList } from "@/components/site/faq";
import { LandMap } from "@/components/site/land-map";
import { Hero, More } from "@/components/site/page-parts";
import { Panel, Section } from "@/components/site/section";
import { StoreButtons } from "@/components/site/store-buttons";
import { dict } from "@/lib/i18n";
import { locales, type Lang } from "@/lib/i18n/langs";

type Unit = "ft2" | "yd2" | "m2" | "ha" | "ac" | "km2" | "mi2";
/** The English page is about the acre, all others about the hectare. */
const acre: [Unit, number][] = [["ft2", 43560], ["yd2", 4840], ["m2", 4046.86], ["ha", 0.4047], ["mi2", 0.0015625]];
const hectare: [Unit, number][] = [["m2", 10000], ["km2", 0.01], ["ac", 2.4711], ["yd2", 11959.9], ["ft2", 107639.1]];

export default function Acreage({ lang }: { lang: Lang }) {
  const t = dict(lang).acreage;
  const { units } = dict(lang).ui.calc;
  const rows = (lang === "en" ? acre : hectare).map(([unit, value]): [string, string] => [units[unit], value.toLocaleString(locales[lang], { maximumFractionDigits: 7 })]);
  return (
    <>
      <Hero lang={lang} page="acreage" {...t} stores={false}><Panel><AcreageCalculator /></Panel></Hero>
      <Section tone="mist" {...t.map}>
        <LandMap />
        <StoreButtons lang={lang} className="mt-9" />
      </Section>
      <Section {...t.size}><LandSize /></Section>
      <Section tone="mist" {...t.equals}><Panel><Facts head={[t.equalsHead.unit, t.equalsHead.per]} rows={rows} /></Panel></Section>
      <FaqList lang={lang} items={t.faq} />
      <More lang={lang} />
    </>
  );
}
