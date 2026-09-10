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
import { Contact } from "@/components/sections/Contact";
import { SITE } from "@/content/site";

const STATEMENT =
  "I build systems where data has to move fast and still be correct — aircraft telemetry that outruns the browser, and anemia screenings from remote clinics that have to reach the right person and nobody else.";

export default function Home() {
  return (
    <main id="main-content">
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

      <Contact
        email={SITE.email}
        github={SITE.github}
        linkedin={SITE.linkedin}
        noticePeriod={SITE.noticePeriod}
      />
    </main>
  );
}
