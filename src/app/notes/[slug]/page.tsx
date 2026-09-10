import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { notes } from "@/content/notes";
import { SITE_URL } from "@/lib/site-url";

export function generateStaticParams() {
  return notes.map((note) => ({ slug: note.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = notes.find((n) => n.slug === slug);
  if (!note) return {};

  return {
    title: note.title,
    description: note.summary,
    alternates: { canonical: `/notes/${slug}` },
    openGraph: {
      title: note.title,
      description: note.summary,
      type: "article",
      publishedTime: note.date,
      url: `/notes/${slug}`,
    },
  };
}

type NoteModule = { default: React.ComponentType };

export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = notes.find((n) => n.slug === slug);
  if (!note) notFound();

  const { default: Note } = (await import(`@/content/notes/${slug}.mdx`)) as NoteModule;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: note.title,
    description: note.summary,
    datePublished: note.date,
    url: `${SITE_URL}/notes/${slug}`,
    keywords: note.tags.join(", "),
    author: { "@id": `${SITE_URL}/#person` },
    publisher: { "@id": `${SITE_URL}/#person` },
  };

  return (
    <main id="main-content" className="mx-auto w-full max-w-3xl px-5 pb-28 pt-28 sm:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link href="/notes" className="text-sm text-ash link-wipe">
        ← All notes
      </Link>

      <header className="mt-10 border-b border-[var(--hairline)] pb-8">
        <h1 className="display text-[clamp(1.9rem,5vw,3.4rem)]">{note.title}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-ash">
          <time dateTime={note.date}>
            {new Date(note.date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>
          {note.tags.map((tag) => (
            <span key={tag} className="border border-[var(--hairline)] px-2 py-0.5">
              {tag}
            </span>
          ))}
        </div>
      </header>

      <div className="prose prose-invert mt-10 max-w-none prose-headings:font-medium prose-headings:tracking-tight prose-p:text-ash prose-li:text-ash prose-strong:text-chalk prose-a:text-accent prose-code:text-accent">
        <Note />
      </div>
    </main>
  );
}
