import { dict, facts } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n/langs";

export type Faq = { q: string; a: string };

export function FaqList({ lang, items: texts }: { lang: Lang; items: Faq[] }) {
  const items = texts.map(({ q, a }) => ({ q: facts(q), a: facts(a) }));
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section className="section bg-white">
      <div className="mx-auto w-full max-w-[920px] px-5">
        <h2 className="title text-center">{dict(lang).faqTitle}</h2>
        <div className="faq mt-12">
          {items.map((f) => (
            <details key={f.q}>
              <summary>{f.q}<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3 6.500 6 6 6-6" /></svg></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
    </section>
  );
}
