import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { caseStudies } from "@/content/case-studies";
import { Tag } from "@/components/ui/Tag";
import { CaseStudyJsonLd } from "@/components/seo/JsonLd";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const summary = caseStudies.find((c) => c.slug === slug);
  if (!summary) return {};
  return {
    title: summary.title,
    description: summary.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      title: `${summary.title} — ${summary.org}`,
      description: summary.summary,
      type: "article",
      url: `/work/${slug}`,
    },
  };
}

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

  const { default: CaseStudy } = (await import(
    `@/content/case-studies/${slug}.mdx`
  )) as CaseStudyModule;

  return (
    <main id="main-content" className="mx-auto w-full max-w-4xl px-5 pb-28 pt-28 sm:px-8">
      <CaseStudyJsonLd
        title={summary.title}
        description={summary.summary}
        slug={summary.slug}
        org={summary.org}
      />
      <Link href="/#work" className="text-sm text-ash link-wipe">
        ← Back to work
      </Link>

      <header className="mt-10 border-b border-[var(--hairline)] pb-10">
        <p className="text-sm text-accent">{summary.org}</p>
        <h1 className="display mt-3 text-[clamp(2rem,6vw,4rem)]">{summary.title}</h1>
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ash">{summary.summary}</p>

        <div className="mt-8 flex flex-wrap items-baseline gap-x-10 gap-y-4">
          <div>
            <p className="eyebrow">Timeline</p>
            <p className="mt-1 text-sm">{summary.dates}</p>
          </div>
          <div>
            <p className="eyebrow">Impact</p>
            <p className="mt-1 text-sm">
              <span className="text-accent">{summary.metric}</span> {summary.metricLabel}
            </p>
          </div>
        </div>

        <ul className="mt-8 flex flex-wrap gap-2">
          {summary.stack.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </ul>
      </header>

      <div className="prose prose-invert mt-12 max-w-none prose-headings:font-medium prose-headings:tracking-tight prose-p:text-ash prose-li:text-ash prose-strong:text-chalk prose-a:text-accent">
        <CaseStudy />
      </div>
    </main>
  );
}
