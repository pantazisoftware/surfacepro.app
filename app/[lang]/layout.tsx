import type { Metadata, Viewport } from "next";
import { Shell } from "@/components/site/shell";
import { langs, type Lang } from "@/lib/i18n/langs";
import { layoutMeta } from "@/lib/i18n/meta";

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

/** Every language except English, which lives at the root. */
export const generateStaticParams = () => langs.filter((lang) => lang !== "en").map((lang) => ({ lang }));
export const dynamicParams = false;
export const viewport: Viewport = { themeColor: "#ffffff" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return layoutMeta((await params).lang as Lang);
}

export default async function Layout({ children, params }: Props) {
  return <Shell lang={(await params).lang as Lang}>{children}</Shell>;
}
