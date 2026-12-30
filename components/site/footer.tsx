import Link from "next/link";
import { surfaces, tools } from "@/lib/cards";
import { dict, facts } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n/langs";
import { href } from "@/lib/i18n/routes";
import { site } from "@/lib/site";
import { CookieSettings } from "./consent";
import { Logo } from "./header";
import { LanguageSwitcher } from "./languages";
import { StoreButtons } from "./store-buttons";
import { Tagline } from "./tagline";

export function Footer({ lang }: { lang: Lang }) {
  const t = dict(lang);
  const year = new Date().getFullYear();
  const links = (pages: readonly (keyof typeof t.nav)[]) => pages.map((page) => ({ href: href(lang, page), label: t.nav[page] }));
  return (
    <>
      <section id="download" className="section cta border-t border-line bg-white text-center">
        <div className="wrap">
          <h2 className="title">{t.cta.title}</h2>
          <Tagline text={t.cta.tagline} className="mt-4" />
          <StoreButtons lang={lang} place="footer" className="mt-9" />
        </div>
        <div className="cta-view" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/app/cta-3200.webp" srcSet="/app/cta-1600.webp 1600w, /app/cta-3200.webp 3200w" sizes="(max-width: 999px) 1100px, (max-width: 1440px) 1840px, 2040px" alt="" width={3200} height={1800} loading="lazy" decoding="async" />
        </div>
      </section>
      <footer className="site-footer dark text-fine">
        <div className="wrap site-footer-top">
          <Logo lang={lang} />
          <LanguageSwitcher lang={lang} label={t.site.language} />
        </div>
        <div className="wrap site-footer-lists">
          <List title={t.footer.measure} links={links(surfaces)} />
          <List title={t.footer.tools} links={links(tools)} />
          <List title={t.footer.legal} links={links(["privacy", "terms"])}><li><CookieSettings /></li></List>
          <div>
            <p>{t.footer.contact}</p>
            <ul>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a href={site.x} target="_blank" rel="noopener noreferrer">{t.footer.developer}</a></li>
            </ul>
            <a href="https://webscore.now/trust/surfacepro.app" target="_blank" rel="noopener noreferrer" className="mt-5 inline-block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://webscore.now/api/badge/cmnqk5mxq001is8l8ckjbbgqg?theme=dark&style=checkmark" alt={t.footer.badge} width={160} height={38} loading="lazy" />
            </a>
          </div>
        </div>
        <div className="wrap site-footer-end"><p>© {year} SurfacePro. {facts(t.footer.requires)} {t.footer.marks}</p></div>
      </footer>
    </>
  );
}

function List({ title, links, children }: { title: string; links: { href: string; label: string }[]; children?: React.ReactNode }) {
  return (
    <div>
      <p>{title}</p>
      <ul>{links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}{children}</ul>
    </div>
  );
}
