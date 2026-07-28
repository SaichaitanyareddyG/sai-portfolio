import { layers } from "@/content/layers";

// Categorical dataviz palette — same S/L band across all five hues, only the
// hue itself varies. Must match the --layer-* tokens in globals.css.
export const LAYER_HUES: Record<string, string> = {
  frontend: "var(--layer-frontend)",
  backend: "var(--layer-backend)",
  data: "var(--layer-data)",
  infra: "var(--layer-infra)",
  realtime: "var(--layer-realtime)",
};

// A tag can belong to more than one layer (spec-navigation.md); for a single
// chip's colour we use its first matching layer as the "primary" one.
export function primaryLayerId(tag: string): string | null {
  const layer = layers.find((l) => l.tags.includes(tag));
  return layer?.id ?? null;
}

export function layerHue(layerId: string | null): string | null {
  return layerId ? (LAYER_HUES[layerId] ?? null) : null;
}
