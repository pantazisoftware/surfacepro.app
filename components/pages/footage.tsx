import { SquareFootageCalculator } from "@/components/site/calculators";
import { CameraScan } from "@/components/site/camera-scan";
import { Facts } from "@/components/site/facts";
import { FaqList } from "@/components/site/faq";
import { Hero, More } from "@/components/site/page-parts";
import { Panel, Section } from "@/components/site/section";
import { StoreButtons } from "@/components/site/store-buttons";
import { dict } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n/langs";

const size = (unit: string) => ([a, b]: number[]): [string, string] => [`${a} × ${b} ${unit}`, `${a * b} ${unit}²`];
const feet = [[10, 10], [10, 12], [12, 12], [12, 15], [15, 20], [20, 20]].map(size("ft"));
const meters = [[3, 3], [3, 4], [4, 4], [4, 5], [5, 6], [6, 6]].map(size("m"));

export default function Footage({ lang }: { lang: Lang }) {
  const t = dict(lang).footage;
  return (
    <>
      <Hero lang={lang} page="footage" {...t} stores={false}><Panel><SquareFootageCalculator /></Panel></Hero>
      <Section tone="black" {...t.camera}>
        <CameraScan scene="alcove" />
        <StoreButtons lang={lang} className="mt-9" />
      </Section>
      <Section {...t.sizes}><Panel><Facts head={[t.sizesHead.room, t.sizesHead.area]} rows={feet} metric={meters} /></Panel></Section>
      <FaqList lang={lang} items={t.faq} />
      <More lang={lang} />
    </>
  );
}
