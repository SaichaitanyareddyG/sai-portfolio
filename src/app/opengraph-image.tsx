import { ImageResponse } from "next/og";
import { SITE } from "@/content/site";

export const alt = `${SITE.name} — ${SITE.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#08090b",
          color: "#f1efec",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 8, height: 8, borderRadius: 4, background: "#6c8cff" }} />
          <div style={{ fontSize: 21, letterSpacing: 4, color: "#8b8f97" }}>
            {SITE.location.toUpperCase()}
          </div>
        </div>

        {/* Two rows, not a line break — satori lays out flex children and does
            not break lines inside a single one. */}
        <div style={{ display: "flex", flexDirection: "column", letterSpacing: -3 }}>
          <div style={{ display: "flex", fontSize: 92, lineHeight: 1.02 }}>Sai Chaitanya</div>
          <div style={{ display: "flex", fontSize: 92, lineHeight: 1.02 }}>Reddy Ganugapenta</div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid rgba(241,239,236,0.14)",
            paddingTop: 28,
          }}
        >
          <div style={{ display: "flex", fontSize: 26, color: "#8b8f97", maxWidth: 700 }}>
            Full-stack engineer — real-time systems and the data underneath them
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#6c8cff" }}>
            {SITE.github.replace("https://github.com/", "@")}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
