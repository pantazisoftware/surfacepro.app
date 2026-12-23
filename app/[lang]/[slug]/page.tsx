import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageBody } from "@/components/pages";
import { Missing } from "@/components/pages/missing";
import { dict } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n/langs";
import { pageMeta } from "@/lib/i18n/meta";
import { href, pageBySlug, pageKeys } from "@/lib/i18n/routes";

type Props = { params: Promise<{ lang: string; slug: string }> };

/** Cloudflare answers a wrong address under /es/ with /es/404.html, so every language has its own. */
const MISSING = "404";

export const dynamicParams = false;
export const generateStaticParams = ({ params: { lang } }: { params: { lang: string } }) => [
  ...pageKeys.filter((page) => page !== "home").map((page) => ({ slug: href(lang as Lang, page).split("/")[2] })),
  { slug: MISSING },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const page = pageBySlug(lang as Lang, slug);
  return page ? pageMeta(lang as Lang, page) : { title: dict(lang as Lang).missing.title, robots: { index: false } };
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params;
  if (slug === MISSING) return <Missing lang={lang as Lang} />;
  const page = pageBySlug(lang as Lang, slug);
  if (!page) notFound();
  return <PageBody lang={lang as Lang} page={page} />;
}
