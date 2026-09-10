import { TECH_ICONS } from "@/lib/tech-icons";
import { primaryLayerId, layerHue } from "@/lib/layer-colors";

/** A stack tag, tinted by the layer it belongs to. */
export function Tag({ label }: { label: string }) {
  const icon = TECH_ICONS[label];
  const hue = layerHue(primaryLayerId(label));
  const color = hue ?? "var(--color-ash)";

  return (
    <li
      style={{ color, borderColor: `color-mix(in srgb, ${color} 30%, transparent)` }}
      className="flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[0.6875rem]"
    >
      {icon && (
        <svg viewBox="0 0 24 24" width={12} height={12} fill="currentColor" aria-hidden="true">
          <path d={icon.path} />
        </svg>
      )}
      {label}
    </li>
  );
}
