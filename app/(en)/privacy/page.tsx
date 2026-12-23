import { PageBody } from "@/components/pages";
import { pageMeta } from "@/lib/i18n/meta";

export const metadata = pageMeta("en", "privacy");

export default function Page() {
  return <PageBody lang="en" page="privacy" />;
}
