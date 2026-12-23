import type { Viewport } from "next";
import { Shell } from "@/components/site/shell";
import { layoutMeta } from "@/lib/i18n/meta";

export const metadata = layoutMeta("en");
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="en">{children}</Shell>;
}
