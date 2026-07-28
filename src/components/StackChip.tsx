import { TECH_ICONS } from "@/lib/tech-icons";

export function StackChip({ label }: { label: string }) {
  const icon = TECH_ICONS[label];

  return (
    <li className="flex items-center gap-1.5 rounded-full border border-slate/30 px-2.5 py-0.5 font-mono text-xs text-slate">
      {icon && (
        <svg
          role="img"
          viewBox="0 0 24 24"
          width={16}
          height={16}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d={icon.path} />
        </svg>
      )}
      {label}
    </li>
  );
}
