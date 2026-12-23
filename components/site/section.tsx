import { Tagline } from "./tagline";
import { Units } from "./units";

/** Large title, large tagline, one large visual. Nothing else: no body text in sections. A bar splits the tagline: "black | gray". */
export function Section({ id, title, metricTitle, tagline, metric, tone = "white", cut, children }: {
  id?: string;
  title: string;
  /** The title and tagline for visitors who use meters, when they name a unit. */
  metricTitle?: string;
  tagline: string;
  metric?: string;
  tone?: "white" | "mist" | "black";
  /** The visual runs off the lower edge of the section. */
  cut?: boolean;
  children?: React.ReactNode;
}) {
  const tones = { white: "bg-white", mist: "bg-mist", black: "dark bg-black text-[#f5f5f7]" };
  return (
    <section id={id} className={`section overflow-hidden ${cut ? "section-cut" : ""} ${tones[tone]}`}>
      <div className="wrap text-center">
        <h2 className="title mx-auto max-w-[17em]">{metricTitle ? <Units us={title} metric={metricTitle} /> : title}</h2>
        <Tagline text={tagline} metric={metric} className="mx-auto mt-4 max-w-[24em]" />
      </div>
      <div className="mt-10 sm:mt-12">{children}</div>
    </section>
  );
}

type ImageProps = { src: string; alt: string; width: number; height: number; position?: string; eager?: boolean };

export function Stage({ src, alt, width, height, position, eager }: ImageProps) {
  return (
    <div className="wrap">
      <div className="stage fit">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} width={width} height={height} loading={eager ? "eager" : "lazy"} decoding="async" style={{ objectPosition: position }} />
      </div>
    </div>
  );
}

export function Panel({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-[720px] px-5">{children}</div>;
}
