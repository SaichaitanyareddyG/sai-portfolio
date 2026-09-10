import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-[70vh] w-full max-w-[110rem] flex-col justify-center px-5 py-28 sm:px-8 lg:px-14"
    >
      <p className="eyebrow">Error 404</p>

      <h1 className="display mt-6 text-[clamp(2.4rem,9vw,7rem)]">
        This page
        <br />
        doesn&rsquo;t exist.
      </h1>

      <p className="mt-8 max-w-[46ch] text-base leading-relaxed text-ash">
        The link is wrong or the page has moved. Everything worth reading is one level up.
      </p>

      <nav className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm">
        <Link href="/" className="link-wipe">
          Home
        </Link>
        <Link href="/#work" className="link-wipe text-ash hover:text-chalk">
          Selected work
        </Link>
        <Link href="/resume" className="link-wipe text-ash hover:text-chalk">
          Résumé
        </Link>
        <Link href="/#contact" className="link-wipe text-ash hover:text-chalk">
          Contact
        </Link>
      </nav>
    </main>
  );
}
