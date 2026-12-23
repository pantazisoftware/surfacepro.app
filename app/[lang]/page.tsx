import { PageBody } from "@/components/pages";
import type { Lang } from "@/lib/i18n/langs";
import { pageMeta } from "@/lib/i18n/meta";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMeta((await params).lang as Lang, "home");
}

export default async function Page({ params }: Props) {
  return <PageBody lang={(await params).lang as Lang} page="home" />;
}
