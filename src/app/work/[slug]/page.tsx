import { notFound } from "next/navigation";
import Link from "next/link";
import { caseStudies } from "@/content/case-studies";
import { StackChip } from "@/components/StackChip";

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
    <article id="main-content" className="mx-auto max-w-2xl px-4 pt-20 pb-24 sm:px-6">
      <Link href="/#work" className="font-mono text-sm text-slate hover:text-instrument">
        ← cd ~/work
      </Link>

      <header className="mt-8 mb-10 border-b border-slate/25 pb-8">
        <p className="font-mono text-sm">
          <span className="text-phosphor">$</span>{" "}
          <span className="text-slate">cat</span> {slug}.md
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">{metadata.title}</h1>
        <p className="mt-2 font-mono text-sm text-slate">
          {metadata.org} · {metadata.dates}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {metadata.stack.map((tag) => (
            <StackChip key={tag} label={tag} />
          ))}
        </ul>
      </header>

      <div className="font-prose prose prose-neutral max-w-none dark:prose-invert prose-headings:font-semibold prose-headings:font-mono prose-headings:tracking-tight prose-a:text-instrument prose-code:font-mono">
        <CaseStudy />
      </div>
    </article>
  );
}
