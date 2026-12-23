import Link from "next/link";
import { surfaces, tools } from "@/lib/cards";
import { dict } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n/langs";
import { href } from "@/lib/i18n/routes";
import { LanguageMenu } from "./languages";
import { MobileMenu } from "./mobile-menu";

export function Logo({ lang }: { lang: Lang }) {
  return (
    <Link href={href(lang, "home")} className="flex items-center gap-2 text-[1.05rem] font-semibold leading-none tracking-[calc(-0.012em+var(--sf-text))]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.webp" alt="" width={26} height={26} />
      SurfacePro
    </Link>
  );
}

export function Header({ lang }: { lang: Lang }) {
  const t = dict(lang);
  const link = (page: (typeof surfaces | typeof tools)[number]) => ({ href: href(lang, page), label: t.nav[page] });
  const pro = `${href(lang, "home")}#pro`;
  return (
    <header className="site-header sticky top-0 z-50 border-b backdrop-blur-xl backdrop-saturate-150">
      <div className="wrap flex h-[54px] items-center">
        <Logo lang={lang} />
        <nav aria-label={t.site.main} className="site-nav ml-auto hidden md:block">
          <ul className="text-fine">
            {surfaces.map(link).map((n) => <li key={n.href}><Link href={n.href} className="py-3">{n.label}</Link></li>)}
            <li><Link href={pro} className="py-3">Pro</Link></li>
          </ul>
        </nav>
        <Link href="#download" className="btn ml-auto md:ml-7">{t.site.download}</Link>
        <LanguageMenu lang={lang} label={t.site.language} />
        <MobileMenu label={t.site.menu} links={[...[...surfaces, ...tools].map(link), { href: pro, label: t.site.freePro }]} />
      </div>
    </header>
  );
}
