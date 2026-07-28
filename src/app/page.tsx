import { journey } from "@/content/journey";
import { skills } from "@/content/skills";
import { projects } from "@/content/projects";
import { places } from "@/content/places";
import { caseStudies } from "@/content/case-studies";
import { HomeClient } from "@/components/HomeClient";

const EMAIL = "sai29chaitu@gmail.com";
const NOTICE_PERIOD = "60 days";

export default function Home() {
  return (
    <HomeClient
      journey={journey}
      skills={skills}
      projects={projects}
      places={places}
      caseStudies={caseStudies}
      email={EMAIL}
      noticePeriod={NOTICE_PERIOD}
    />
  );
}
