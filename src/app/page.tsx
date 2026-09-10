import { journey } from "@/content/journey";
import { skills } from "@/content/skills";
import { projects } from "@/content/projects";
import { places } from "@/content/places";
import { caseStudies } from "@/content/case-studies";
import { HomeClient } from "@/components/HomeClient";

const EMAIL = "sai29chaitu@gmail.com";
const NOTICE_PERIOD = "60 days";
const GITHUB = "https://github.com/SaichaitanyareddyG";
const LINKEDIN = "https://linkedin.com/in/saichaitanyareddyg";
/** First paid engineering role (Wiley mthree, Jan 2022) — drives uptime/experience. */
const EXP_START = "2022-01-01";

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
      github={GITHUB}
      linkedin={LINKEDIN}
      expStart={EXP_START}
    />
  );
}
