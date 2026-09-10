import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Geist, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { SITE } from "@/content/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const monoFace = JetBrains_Mono({
  variable: "--font-mono-face",
  subsets: ["latin"],
});

const TITLE = `${SITE.name} — ${SITE.title}`;

// Without this, absolute OG/Twitter image URLs resolve against localhost in
// production. Vercel supplies VERCEL_URL; set NEXT_PUBLIC_SITE_URL for a
// custom domain.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: TITLE,
    // Sub-pages set only their own name; this keeps the identity attached.
    template: `%s — ${SITE.name}`,
  },
  description: SITE.role,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.github }],
  creator: SITE.name,
  keywords: [
    "full-stack engineer",
    "Java",
    "Spring Boot",
    "React",
    "TypeScript",
    "PostgreSQL",
    "AWS",
    "real-time systems",
    "Bangalore",
    SITE.name,
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: SITE.role,
    type: "profile",
    locale: "en_IN",
    siteName: SITE.name,
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: SITE.role,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  // Matches --color-void so mobile browser chrome doesn't clash with the page.
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08090b" },
    { media: "(prefers-color-scheme: light)", color: "#f4f2ee" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // The theme script below sets data-theme before hydration to avoid a
      // flash; React never rendered that attribute, so it would warn otherwise.
      suppressHydrationWarning
      className={`${geistSans.variable} ${monoFace.variable}`}
    >
      <body className="grain antialiased">
        {/* Scroll reveals ship as inline opacity:0 in the SSR markup. Without JS
            that content would never un-hide — and a stylesheet !important is
            the one thing that outranks an inline style. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>

        <Script id="theme-init" strategy="beforeInteractive">
          {`try {
            if (localStorage.getItem('theme') === 'light') {
              document.documentElement.dataset.theme = 'light';
            }
          } catch (e) {}`}
        </Script>

        <a
          href="#main-content"
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-3 focus-visible:top-3 focus-visible:z-100 focus-visible:bg-accent focus-visible:px-4 focus-visible:py-2 focus-visible:text-sm focus-visible:text-void"
        >
          Skip to content
        </a>

        <SmoothScroll />
        <Nav name={SITE.shortName} />
        {children}
        <Footer name={SITE.name} />

        {/* Cookieless and sampled — no consent banner required. Both no-op
            outside Vercel, so local dev and other hosts are unaffected. */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
