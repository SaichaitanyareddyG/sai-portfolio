import Image from "next/image";
import * as simpleIcons from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import type { Company } from "@/content/companies";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Every mark renders monochrome at one optical height. That is what lets a
 * real brand SVG sit beside a typographic wordmark without the row looking
 * like a ransom note.
 */
function Mark({ company }: { company: Company }) {
  if (company.logo) {
    return (
      <Image
        src={company.logo}
        alt={company.name}
        width={140}
        height={30}
        // Hand-sized assets in /public: the optimizer refuses SVG without
        // dangerouslyAllowSVG and buys nothing at this scale.
        unoptimized
        className="h-6 w-auto opacity-75 transition-opacity duration-300 group-hover:opacity-100 sm:h-7"
      />
    );
  }

  if (company.icon) {
    const icon = (simpleIcons as unknown as Record<string, SimpleIcon>)[company.icon];
    if (icon) {
      return (
        <svg
          viewBox="0 0 24 24"
          role="img"
          aria-label={company.name}
          className="h-6 w-auto fill-chalk/75 transition-colors duration-300 group-hover:fill-chalk sm:h-7"
        >
          <path d={icon.path} />
        </svg>
      );
    }
  }

  return (
    <span className="block text-[clamp(1.1rem,2.6vw,1.6rem)] leading-none tracking-tight text-chalk/75 transition-colors duration-300 group-hover:text-chalk">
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

          <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-9 sm:gap-y-10 lg:grid-cols-4">
            {companies.map((company) => {
              const inner = (
                <>
                  <span className="flex h-7 items-center sm:h-8">
                    <Mark company={company} />
                  </span>
                  <span className="mt-3 block text-xs leading-snug text-ash">{company.role}</span>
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
