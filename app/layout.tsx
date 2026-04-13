import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const siteUrl = "https://surfacepro.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SurfacePro — Professional Surface Measurement for iOS",
    template: "%s — SurfacePro",
  },
  description:
    "Measure any surface area using your iPhone camera or GPS. AR and GPS modes with LiDAR support, export to PDF/KML/GPX. Free to try, one-time purchase for Pro.",
  keywords: [
    "surface measurement",
    "area calculator",
    "LiDAR measure",
    "GPS area",
    "AR measurement",
    "polygon area",
    "floor area",
    "land survey",
    "square footage",
    "perimeter calculator",
    "iOS measurement app",
    "iPhone LiDAR",
  ],
  authors: [{ name: "SurfacePro" }],
  creator: "SurfacePro",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "SurfacePro",
    title: "SurfacePro — Professional Surface Measurement for iOS",
    description:
      "Measure any surface area using your iPhone camera or GPS. AR and GPS modes with LiDAR support, export to PDF/KML/GPX.",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "SurfacePro — Measure any surface with your iPhone" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SurfacePro — Professional Surface Measurement for iOS",
    description:
      "Measure any surface area using your iPhone camera or GPS. AR and GPS modes with LiDAR support.",
    images: ["/opengraph-image.png"],
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/android-chrome-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      { url: "/apple-touch-icon-60x60.png", sizes: "60x60", type: "image/png" },
      { url: "/apple-touch-icon-76x76.png", sizes: "76x76", type: "image/png" },
      { url: "/apple-touch-icon-120x120.png", sizes: "120x120", type: "image/png" },
      { url: "/apple-touch-icon-152x152.png", sizes: "152x152", type: "image/png" },
      { url: "/apple-touch-icon-167x167.png", sizes: "167x167", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
  },
};

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-zinc-950" role="banner">
      <nav
        className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6"
        aria-label="Main navigation"
      >
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.webp" alt="SurfacePro logo" width={28} height={28} className="rounded-md" />
          SurfacePro
        </Link>
        <ul className="flex items-center gap-6 text-sm text-zinc-400">
          <li className="hidden sm:block">
            <Link href="/#features" className="transition-colors hover:text-white">
              Features
            </Link>
          </li>
          <li className="hidden sm:block">
            <Link href="/#screenshots" className="transition-colors hover:text-white">
              Screenshots
            </Link>
          </li>
          <li>
            <a
              href="https://apps.apple.com/us/app/surfacepro-area-measure/id6761861093"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-white px-4 text-xs font-semibold text-black transition-opacity hover:opacity-80"
            >
              <svg width="14" height="17" viewBox="0 0 814 1000" fill="currentColor" aria-hidden="true">
                <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57.8-155.5-127.4c-58.3-81.4-105.4-209.6-105.4-330.8 0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8.7 15.6 1.3 18.2 2.2.3 5.8.7 9.3.7 45.3 0 103.8-30.4 140.4-70.8z" />
              </svg>
              Download
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-400" role="contentinfo">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-4">
          <div className="sm:col-span-2">
            <div className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.webp" alt="SurfacePro logo" width={24} height={24} className="rounded-md" />
              <span className="font-semibold text-white">SurfacePro</span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed">
              Professional surface measurement for iOS. AR and GPS modes,
              PDF export, LiDAR support. No subscription.
            </p>
            <a href="https://webscore.now/trust/surfacepro.app" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://webscore.now/api/badge/cmnqk5mxq001is8l8ckjbbgqg?theme=dark&style=checkmark" alt="WebScore Trust Badge" width={200} height={48} />
            </a>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">Legal</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="transition-colors hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition-colors hover:text-white">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">Contact</p>
            <a
              href="https://x.com/eduard_pantazi"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              Contact Developer on X
            </a>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-zinc-800 pt-6 sm:flex-row">
          <p className="text-xs text-zinc-500">
            &copy; {new Date().getFullYear()} SurfacePro. All rights reserved.
          </p>
          <p className="text-xs text-zinc-500">
            Designed for iPhone &middot; Requires iOS 17.0+
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-white focus:px-4 focus:py-2 focus:text-black">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
