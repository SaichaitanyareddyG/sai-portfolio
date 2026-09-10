import type { Metadata } from "next";
import { journey } from "@/content/journey";
import { skills } from "@/content/skills";
import { projects } from "@/content/projects";
import { caseStudies } from "@/content/case-studies";
import { Hero } from "@/components/sections/Hero";
import { Statement } from "@/components/sections/Statement";
import { Companies } from "@/components/sections/Companies";
import { companies } from "@/content/companies";
import { WorkRail } from "@/components/sections/WorkRail";
import { Timeline } from "@/components/sections/Timeline";
import { SkillsMarquee } from "@/components/sections/SkillsMarquee";
import { Projects } from "@/components/sections/Projects";
import { GithubRepos } from "@/components/sections/GithubRepos";
import { Notes } from "@/components/sections/Notes";
import { Contact } from "@/components/sections/Contact";
import { SITE } from "@/content/site";
import { PersonJsonLd } from "@/components/seo/JsonLd";

const STATEMENT =
  "I build systems where data has to move fast and still be correct — aircraft telemetry that outruns the browser, and anemia screenings from remote clinics that have to reach the right person and nobody else.";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main id="main-content">
      <PersonJsonLd />
      <div id="top" />

      <Hero
        name={["Sai Chaitanya", "Reddy Ganugapenta"]}
        role={SITE.role}
        location={SITE.location}
        availability={SITE.availability}
      />

      <Companies companies={companies} />

      <Statement id="about" text={STATEMENT} />

      <WorkRail caseStudies={caseStudies} />

      <Timeline journey={journey} />

      <SkillsMarquee skills={skills} />

      <Projects projects={projects} />

      <Notes />

      <GithubRepos />

      <Contact
        email={SITE.email}
        github={SITE.github}
        linkedin={SITE.linkedin}
        noticePeriod={SITE.noticePeriod}
      />
    </main>
  );
}
