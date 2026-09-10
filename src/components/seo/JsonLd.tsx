import { SITE } from "@/content/site";
import { skills } from "@/content/skills";
import { companies } from "@/content/companies";
import { education } from "@/content/resume";
import { SITE_URL } from "@/lib/site-url";

/**
 * Person + WebSite schema. This is what lets a search engine understand that
 * the page is a named human with a role, an employer and a skill set, rather
 * than an unlabelled bag of text.
 */
export function PersonJsonLd() {
  const [current] = companies;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: SITE.name,
        jobTitle: SITE.title,
        description: SITE.role,
        url: SITE_URL,
        email: `mailto:${SITE.email}`,
        image: `${SITE_URL}/opengraph-image`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bangalore",
          addressCountry: "IN",
        },
        sameAs: [SITE.github, SITE.linkedin],
        knowsAbout: [...new Set(skills.flatMap((group) => group.tags))],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: education.school,
        },
        worksFor: current
          ? { "@type": "Organization", name: current.name, url: current.url }
          : undefined,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE.name,
        description: SITE.role,
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Serialised data, not markup — the only way to emit a JSON-LD block.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function CaseStudyJsonLd({
  title,
  description,
  slug,
  org,
}: {
  title: string;
  description: string;
  slug: string;
  org: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `${SITE_URL}/work/${slug}`,
    author: { "@id": `${SITE_URL}/#person` },
    publisher: { "@id": `${SITE_URL}/#person` },
    about: { "@type": "Organization", name: org },
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
