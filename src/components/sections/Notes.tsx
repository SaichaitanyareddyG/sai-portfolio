import Link from "next/link";
import { notes } from "@/content/notes";
import { Reveal } from "@/components/motion/Reveal";

/** Hidden until something is published — an empty "Notes" heading reads worse
 *  than no notes section at all. */
export function Notes() {
  if (notes.length === 0) return null;

  const latest = [...notes].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <section
      id="notes"
      className="mx-auto w-full max-w-[110rem] scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32 lg:px-14"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="eyebrow">Notes</h2>
        <Link href="/notes" className="link-wipe text-sm text-ash hover:text-chalk">
          All notes ↗
        </Link>
      </div>

      <ul className="mt-10 divide-y divide-[var(--hairline)] border-t border-[var(--hairline)]">
        {latest.map((note, i) => (
          <li key={note.slug}>
            <Reveal delay={i * 0.06}>
              <Link href={`/notes/${note.slug}`} className="group block py-7">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-xl tracking-tight transition-colors group-hover:text-accent">
                    {note.title}
                  </h3>
                  <time dateTime={note.date} className="font-mono text-xs text-ash">
                    {new Date(note.date).toLocaleDateString("en-GB", {
                      month: "short",
                      year: "numeric",
                    })}
                  </time>
                </div>
                <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-ash">
                  {note.summary}
                </p>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
