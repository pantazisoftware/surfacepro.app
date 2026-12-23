import { Facts } from "@/components/site/facts";
import { FaqList } from "@/components/site/faq";
import { KmlViewer } from "@/components/site/kml-viewer";
import { Hero, More } from "@/components/site/page-parts";
import { Panel, Section } from "@/components/site/section";
import { StoreButtons } from "@/components/site/store-buttons";
import { WalkMap } from "@/components/site/walk-map";
import { dict } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n/langs";
import { href } from "@/lib/i18n/routes";

export default function Viewer({ lang }: { lang: Lang }) {
  const { viewer: t, geo } = dict(lang);
  const use = t.opensUse;
  return (
    <>
      <Hero lang={lang} page="viewer" {...t} stores={false}><KmlViewer t={geo} convert={href(lang, "converter")} /></Hero>
      <Section tone="mist" {...t.make}>
        <WalkMap />
        <StoreButtons lang={lang} className="mt-9" />
      </Section>
      <Section {...t.opens}><Panel><Facts head={[t.opensHead.format, t.opensHead.use]} rows={[["KML", use.kml], ["KMZ", use.kmz], ["GPX", use.gpx], ["GeoJSON", use.geojson], ["Shapefile", use.shp], ["CSV", use.csv]]} /></Panel></Section>
      <FaqList lang={lang} items={t.faq} />
      <More lang={lang} />
    </>
  );
}
