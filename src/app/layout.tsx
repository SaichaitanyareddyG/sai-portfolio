import type { Metadata } from "next";
import Script from "next/script";
import { Geist, JetBrains_Mono } from "next/font/google";
import { PrimaryNav } from "@/components/nav/PrimaryNav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const terminalMono = JetBrains_Mono({
  variable: "--font-terminal",
  subsets: ["latin"],
});

const TITLE = "Sai Chaitanya Reddy Ganugapenta — Full-stack engineer";
const DESCRIPTION =
  "Full-stack engineer building real-time systems and the data under them. Java/Spring Boot, React/TypeScript, PostgreSQL, AWS. Based in Bangalore.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // The theme-init script below sets data-theme on this element before
      // hydration (to avoid a flash of the wrong theme); React never rendered
      // that attribute itself, so it would otherwise warn about a mismatch.
      suppressHydrationWarning
      className={`${geistSans.variable} ${terminalMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Scroll-reveal animations ship as inline opacity:0 in the SSR markup.
            Without JS that content would never un-hide, so force it visible —
            a stylesheet !important is the one thing that outranks inline style. */}
        <noscript>
          <style>{`[data-reveal],[data-reveal] *{opacity:1!important;transform:none!important}`}</style>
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
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-2 focus-visible:top-2 focus-visible:z-100 focus-visible:rounded focus-visible:bg-phosphor focus-visible:px-4 focus-visible:py-2 focus-visible:font-mono focus-visible:text-sm focus-visible:text-paper"
        >
          Skip to content
        </a>
        <PrimaryNav />
        {children}
        <div className="crt-overlay" aria-hidden="true" />
      </body>
    </html>
  );
}
