import { CameraScan } from "@/components/site/camera-scan";
import { FaqList } from "@/components/site/faq";
import { LandMap } from "@/components/site/land-map";
import { Hero, More } from "@/components/site/page-parts";
import { Section, Stage } from "@/components/site/section";
import { SidePlan } from "@/components/site/side-plan";
import { dict } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n/langs";

export default function Ar({ lang }: { lang: Lang }) {
  const t = dict(lang).ar;
  return (
    <>
      <Hero lang={lang} page="ar" {...t}><CameraScan scene="terrace" eager /></Hero>
      <Section tone="black" {...t.lidar}>
        <Stage src="/app/lidar-room.webp" width={2000} height={1000} position="30% 50%" alt={t.lidarAlt} />
      </Section>
      <Section {...t.drawing}><SidePlan /></Section>
      <Section tone="mist" {...t.big}><LandMap /></Section>
      <FaqList lang={lang} items={t.faq} />
      <More lang={lang} current="ar" />
    </>
  );
}
