import { Units } from "./units";

/** "Black part | gray part". */
function Duo({ text }: { text: string }) {
  const [lead, rest] = text.split(" | ");
  return <>{lead}{rest && <> <span className="tagline-rest">{rest}</span></>}</>;
}

/** A tagline in two tones. A bar in the text marks where black turns to gray. */
export function Tagline({ text, metric, className = "" }: { text: string; metric?: string; className?: string }) {
  return <p className={`tagline ${className}`}>{metric ? <Units us={<Duo text={text} />} metric={<Duo text={metric} />} /> : <Duo text={text} />}</p>;
}
