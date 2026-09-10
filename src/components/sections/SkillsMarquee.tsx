import type { SkillGroup } from "@/content/skills";
import { TECH_ICONS } from "@/lib/tech-icons";
import { primaryLayerId, layerHue } from "@/lib/layer-colors";

function Item({ label }: { label: string }) {
  const icon = TECH_ICONS[label];
  const hue = layerHue(primaryLayerId(label));

  return (
    <span className="mx-5 inline-flex shrink-0 items-center gap-2.5 text-[clamp(1.1rem,2.4vw,1.9rem)]">
      {icon && (
        <svg
          viewBox="0 0 24 24"
          width={20}
          height={20}
          fill={hue ?? "currentColor"}
          aria-hidden="true"
          className="shrink-0"
        >
          <path d={icon.path} />
        </svg>
      )}
      <span className="text-ash">{label}</span>
      <span aria-hidden="true" className="ml-5 text-ash/30">
        /
      </span>
    </span>
  );
}

function Row({
  items,
  duration,
  reverse,
}: {
  items: string[];
  duration: number;
  reverse?: boolean;
}) {
  return (
    <div className="marquee overflow-hidden py-1.5" aria-hidden="true">
      <div
        className="marquee-track"
        data-direction={reverse ? "reverse" : undefined}
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        {/* Duplicated once so the -50% loop lands seamlessly. */}
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {items.map((label) => (
              <Item key={`${copy}-${label}`} label={label} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkillsMarquee({ skills }: { skills: SkillGroup[] }) {
  // A few tools sit in more than one group (AWS Cognito is cloud *and* security);
  // the marquee should show each once.
  const all = [...new Set(skills.flatMap((group) => group.tags))];
  const third = Math.ceil(all.length / 3);
  const rows = [all.slice(0, third), all.slice(third, third * 2), all.slice(third * 2)];

  return (
    <section id="skills" className="scroll-mt-24 border-y border-[var(--hairline)] py-20 sm:py-28">
      <div className="mx-auto mb-10 flex w-full max-w-[110rem] items-baseline justify-between gap-6 px-5 sm:px-8 lg:px-14">
        <h2 className="eyebrow">Stack</h2>
        <p className="text-xs text-ash">{all.length} tools in rotation</p>
      </div>

      <Row items={rows[0]} duration={52} />
      <Row items={rows[1]} duration={64} reverse />
      <Row items={rows[2]} duration={58} />

      {/* The marquee is decorative motion; this is the copy that actually gets read. */}
      <ul className="sr-only">
        {skills.map((group) => (
          <li key={group.id}>
            {group.label}: {group.tags.join(", ")}
          </li>
        ))}
      </ul>
    </section>
  );
}
