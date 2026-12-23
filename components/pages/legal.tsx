import Link from "next/link";
import { Fragment } from "react";
import { fill, locales, type Lang } from "@/lib/i18n/langs";
import { legalDict } from "@/lib/i18n/legal";
import { href, type PageKey } from "@/lib/i18n/routes";
import { limits, site } from "@/lib/site";

/** **bold** and [links](address). An address without a scheme is a page of this site. */
function Inline({ text, lang }: { text: string; lang: Lang }) {
  return text.split(/(\*\*.+?\*\*|\[.+?\]\(.+?\))/).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const [, label, to] = part.match(/^\[(.+)\]\((.+)\)$/) ?? [];
    if (!to) return <Fragment key={i}>{part}</Fragment>;
    if (to.startsWith("mailto:")) return <a key={i} href={to}>{label}</a>;
    if (to.startsWith("https:")) return <a key={i} href={to} target="_blank" rel="noopener noreferrer">{label}</a>;
    return <Link key={i} href={href(lang, to as PageKey)}>{label}</Link>;
  });
}

function Body({ text, lang }: { text: string; lang: Lang }) {
  const blocks: { kind: "h2" | "h3" | "p" | "ul"; lines: string[] }[] = [];
  for (const line of text.split("\n").map((l) => l.trim()).filter(Boolean)) {
    const [kind, words] = line.startsWith("## ") ? ["h2" as const, line.slice(3)] : line.startsWith("### ") ? ["h3" as const, line.slice(4)] : line.startsWith("- ") ? ["ul" as const, line.slice(2)] : ["p" as const, line];
    const last = blocks.at(-1);
    if (kind === "ul" && last?.kind === "ul") last.lines.push(words);
    else blocks.push({ kind, lines: [words] });
  }
  return blocks.map(({ kind: Tag, lines }, i) => (
    <Tag key={i}>{Tag === "ul" ? lines.map((line, k) => <li key={k}><Inline text={line} lang={lang} /></li>) : <Inline text={lines[0]} lang={lang} />}</Tag>
  ));
}

export default function Legal({ lang, page }: { lang: Lang; page: "privacy" | "terms" }) {
  const all = legalDict(lang);
  const t = all[page];
  const date = new Date(`${site.updated}T12:00:00Z`).toLocaleDateString(locales[lang], { dateStyle: "long", timeZone: "UTC" });
  return (
    <article className="section">
      <header className="wrap text-center">
        <h1 className="title-xl mx-auto">{t.title}</h1>
        <p className="tagline mx-auto mt-5 max-w-[24em] text-soft">{t.tagline}</p>
      </header>
      <div className="mx-auto mt-14 w-full max-w-[760px] px-5">
        <table className="facts text-lg"><tbody>{t.points.map(({ name, value }) => <tr key={name}><th scope="row">{name}</th><td>{value}</td></tr>)}</tbody></table>
        <div className="legal mt-14">
          <p>{fill(all.updated, { date })}</p>
          {all.note && <p>{all.note} <a href={href("en", page)} hrefLang="en">English</a></p>}
          <Body lang={lang} text={fill(t.body, { ...limits, email: site.email })} />
        </div>
      </div>
    </article>
  );
}
