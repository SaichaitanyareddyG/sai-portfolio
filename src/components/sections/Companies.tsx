import Image from "next/image";
import * as simpleIcons from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import type { Company } from "@/content/companies";
import { Reveal } from "@/components/motion/Reveal";

/** Perceived brightness (ITU-R BT.601) — below this a mark vanishes on black. */
function isDark(hex: string) {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return (r * 299 + g * 587 + b * 114) / 1000 < 110;
}

/** Full brand colour at one shared optical height, lifting slightly on hover. */
const MARK_CLASS =
  "h-8 w-auto transition-transform duration-500 group-hover:scale-105 sm:h-9";

function Mark({ company }: { company: Company }) {
  if (company.logo) {
    return (
      <Image
        src={company.logo}
        alt={company.name}
        width={160}
        height={40}
        // Hand-sized assets in /public: the optimizer refuses SVG without
        // dangerouslyAllowSVG and buys nothing at this scale.
        unoptimized
        className={`${MARK_CLASS} object-contain`}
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
          // Brand colour by default; dark marks (Boeing's navy is #1D439C)
          // would disappear on the near-black ground, and white-on-dark is
          // what those brands specify for dark backgrounds anyway.
          className={`${MARK_CLASS} ${isDark(icon.hex) ? "mark-adaptive" : ""}`}
          style={{ fill: `#${icon.hex}` }}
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
          <h2 className="eyebrow">Where I&rsquo;ve worked</h2>

          <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-9 sm:gap-y-10 lg:grid-cols-4">
            {companies.map((company) => {
              const inner = (
                <>
                  <span className="flex h-8 items-center sm:h-9">
                    <Mark company={company} />
                  </span>
                  {/* An abstract mark alone doesn't identify anyone — three
                      droplets or a pair of braces need the name beside them. */}
                  <span className="mt-3 block text-base leading-tight tracking-tight text-chalk">
                    {company.name}
                  </span>
                  <span className="mt-1 block text-xs leading-snug text-ash">{company.role}</span>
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
