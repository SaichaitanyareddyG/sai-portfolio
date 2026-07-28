import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { PrimaryNav } from "@/components/nav/PrimaryNav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-2 focus-visible:top-2 focus-visible:z-100 focus-visible:rounded focus-visible:bg-instrument focus-visible:px-4 focus-visible:py-2 focus-visible:font-mono focus-visible:text-sm focus-visible:text-paper"
        >
          Skip to content
        </a>
        <PrimaryNav />
        {children}
      </body>
    </html>
  );
}
