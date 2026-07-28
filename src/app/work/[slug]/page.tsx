import { notFound } from "next/navigation";
import Link from "next/link";
import { caseStudies } from "@/content/case-studies";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

type CaseStudyModule = {
  default: React.ComponentType;
  metadata: {
    title: string;
    org: string;
    dates: string;
    stack: string[];
  };
};

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const summary = caseStudies.find((c) => c.slug === slug);
  if (!summary) notFound();

  const { default: CaseStudy, metadata } = (await import(
    `@/content/case-studies/${slug}.mdx`
  )) as CaseStudyModule;

  return (
    <article className="mx-auto max-w-2xl px-6 py-16">
      <Link href="/#work" className="font-mono text-sm text-slate hover:text-instrument">
        ← Back
      </Link>

      <header className="mt-8 mb-10 border-b border-slate/20 pb-8">
        <h1 className="text-3xl font-semibold tracking-tight">{metadata.title}</h1>
        <p className="mt-2 font-mono text-sm text-slate">
          {metadata.org} · {metadata.dates}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {metadata.stack.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-slate/30 px-2.5 py-0.5 font-mono text-xs text-slate"
            >
              {tag}
            </li>
          ))}
        </ul>
      </header>

      <div className="prose prose-neutral max-w-none dark:prose-invert prose-headings:font-semibold prose-a:text-instrument">
        <CaseStudy />
      </div>
    </article>
  );
}
