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

export const metadata: Metadata = {
  title: "Sai Chaitanya Reddy Ganugapenta — Full-stack engineer",
  description:
    "Full-stack engineer building real-time systems and the data under them. Java/Spring Boot, React/TypeScript, PostgreSQL.",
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
