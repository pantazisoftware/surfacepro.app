import { Inter } from "next/font/google";
import { dict } from "@/lib/i18n";
import { LangProvider } from "@/lib/i18n/client";
import { langTag, type Lang } from "@/lib/i18n/langs";
import { href } from "@/lib/i18n/routes";
import { Consent } from "./consent";
import { Footer } from "./footer";
import { Header } from "./header";
import { ScrollPill } from "./scroll-pill";
import { SmoothWheel } from "./smooth-wheel";
import "@/app/globals.css";

// The site is set in SF Pro Display where the visitor has it (Apple devices; Apple does not allow serving it as a web font)
// and in Inter variable everywhere else. Not preloaded, so Apple devices never download Inter. The browser fetches the
// latin-ext part only for pages that use its letters (Polish and Romanian).
const inter = Inter({ subsets: ["latin", "latin-ext"], axes: ["opsz"], display: "swap", preload: false, variable: "--font-inter" });
const pickFont = `if(/Mac|iPhone|iPad|iPod/.test(navigator.platform))document.documentElement.dataset.font="sf"`;

/** The whole document around a page, in one language. Used by both root layouts and the 404 page. */
export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const t = dict(lang);
  return (
    <html lang={langTag(lang)} className={`${inter.variable} antialiased`} data-scroll-behavior="smooth" suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: pickFont }} />
      </head>
      <body className="flex min-h-svh flex-col">
        <LangProvider lang={lang} ui={t.ui}>
          <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">{t.site.skip}</a>
          <Consent privacy={href(lang, "privacy")} />
          <Header lang={lang} />
          <div id="lang-bar" className="lang-bar" aria-live="polite" data-nosnippet />
          <main id="main-content" className="flex-1">{children}</main>
          <Footer lang={lang} />
          <SmoothWheel />
          <ScrollPill />
        </LangProvider>
      </body>
    </html>
  );
}
