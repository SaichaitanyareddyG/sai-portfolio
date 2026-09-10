import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { notes } from "@/content/notes";

export const metadata: Metadata = {
  title: "Notes",
  description:
    "Short write-ups on real-time systems, data correctness and the things that break in production.",
  alternates: { canonical: "/notes" },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function NotesPage() {
  // Nothing published yet: a listing page with no listings is worse than none.
  if (notes.length === 0) notFound();

  const ordered = [...notes].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <main id="main-content" className="mx-auto w-full max-w-4xl px-5 pb-28 pt-28 sm:px-8">
      <Link href="/" className="text-sm text-ash link-wipe">
        ← Back
      </Link>

      <h1 className="display mt-10 text-[clamp(2rem,6vw,4rem)]">Notes</h1>
      <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ash">
        Write-ups on real-time systems, data correctness, and the things that only show up
        in production.
      </p>

      <ul className="mt-14 divide-y divide-[var(--hairline)] border-t border-[var(--hairline)]">
        {ordered.map((note) => (
          <li key={note.slug}>
            <Link href={`/notes/${note.slug}`} className="group block py-7">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h2 className="text-xl tracking-tight transition-colors group-hover:text-accent">
                  {note.title}
                </h2>
                <time dateTime={note.date} className="font-mono text-xs text-ash">
                  {formatDate(note.date)}
                </time>
              </div>
              <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-ash">
                {note.summary}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
