import { ImageResponse } from "next/og";

export const alt = "Sai Chaitanya Reddy Ganugapenta — Full-stack engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const FONT_URL =
  "https://github.com/JetBrains/JetBrainsMono/raw/master/fonts/ttf/JetBrainsMono-Regular.ttf";

/**
 * Satori has no system monospace to fall back on, so the terminal identity
 * depends on shipping the face. A network hiccup at build time must not fail
 * the build, so fall back to the default face instead.
 */
async function loadMono(): Promise<ArrayBuffer | null> {
  try {
    const res = await fetch(FONT_URL);
    if (!res.ok) return null;
    return await res.arrayBuffer();
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const mono = await loadMono();
  const fontFamily = mono ? "JetBrains Mono" : "monospace";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#06090c",
          fontFamily,
          padding: 64,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", marginBottom: 44 }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#f2555a" }} />
          <div
            style={{ width: 14, height: 14, borderRadius: 7, background: "#f0a93a", marginLeft: 10 }}
          />
          <div
            style={{ width: 14, height: 14, borderRadius: 7, background: "#56e08a", marginLeft: 10 }}
          />
          <div style={{ marginLeft: 22, fontSize: 21, color: "#74858a" }}>
            sai@bangalore — ~/portfolio — zsh
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 25, marginBottom: 26 }}>
          <span style={{ color: "#56e08a" }}>sai@bangalore</span>
          <span style={{ color: "#74858a" }}>:</span>
          <span style={{ color: "#4fd1c5" }}>~</span>
          <span style={{ color: "#74858a" }}>$&nbsp;</span>
          <span style={{ color: "#d6e2dc" }}>whoami</span>
        </div>

        {/* Two rows, not a <br> — satori lays out flex children, it doesn't
            break lines inside one. */}
        <div style={{ display: "flex", flexDirection: "column", color: "#d6e2dc" }}>
          <div style={{ display: "flex", fontSize: 64, lineHeight: 1.15 }}>
            Sai Chaitanya Reddy
          </div>
          <div style={{ display: "flex", fontSize: 64, lineHeight: 1.15 }}>Ganugapenta</div>
        </div>

        <div style={{ display: "flex", fontSize: 26, color: "#74858a", marginTop: 26 }}>
          Full-stack engineer · real-time systems and the data under them
        </div>

        <div style={{ display: "flex", marginTop: "auto" }}>
          {["Java", "Spring Boot", "React", "TypeScript", "PostgreSQL", "AWS"].map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                border: "1px solid rgba(116,133,138,0.45)",
                color: "#8b9a9e",
                fontSize: 21,
                padding: "7px 15px",
                marginRight: 12,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: mono
        ? [{ name: "JetBrains Mono", data: mono, style: "normal", weight: 400 }]
        : undefined,
    },
  );
}
