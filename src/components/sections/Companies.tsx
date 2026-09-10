import Image from "next/image";
import type { Company } from "@/content/companies";
import { Reveal } from "@/components/motion/Reveal";

function Mark({ company }: { company: Company }) {
  if (company.logo) {
    return (
      <Image
        src={company.logo}
        alt={company.name}
        width={140}
        height={32}
        // Logos are hand-sized SVG/PNG in /public; the optimizer refuses SVG
        // without dangerouslyAllowSVG and buys nothing at this size anyway.
        unoptimized
        className="h-7 w-auto opacity-70 transition-opacity duration-300 group-hover:opacity-100 sm:h-8"
      />
    );
  }

  return (
    <span className="text-[clamp(1.15rem,3vw,1.75rem)] tracking-tight text-chalk/70 transition-colors duration-300 group-hover:text-chalk">
      {company.wordmark}
    </span>
  );
}

export function Companies({ companies }: { companies: Company[] }) {
  return (
    <section className="border-y border-[var(--hairline)]">
      <div className="mx-auto w-full max-w-[110rem] px-5 py-14 sm:px-8 sm:py-16 lg:px-14">
        <Reveal>
          <p className="eyebrow">Where I&rsquo;ve worked</p>

          <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-y-10 lg:grid-cols-4">
            {companies.map((company) => {
              const inner = (
                <>
                  <Mark company={company} />
                  <span className="mt-2 block text-xs leading-snug text-ash">{company.role}</span>
                  <span className="mt-0.5 block font-mono text-[0.6875rem] text-ash/70">
                    {company.years}
                  </span>
                </>
              );

              return (
                <li key={company.name} className="group">
                  {company.url ? (
                    <a
                      href={company.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
