import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = "Custom websites and web applications";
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
          padding: "72px",
          color: "#0a1124",
          background:
            "radial-gradient(700px 520px at 92% 30%, rgba(31,92,255,0.22), transparent 70%), linear-gradient(180deg, #f3f7ff 0%, #ffffff 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-end", gap: 8, fontSize: 52, fontWeight: 800, letterSpacing: -2 }}>
          <div>{siteConfig.name}</div>
          <div style={{ width: 16, height: 16, borderRadius: 999, background: "#1f5cff", marginBottom: 10 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 860 }}>
          <div style={{ fontSize: 92, lineHeight: 1.02, letterSpacing: -4, fontWeight: 800 }}>Digital products for</div>
          <div style={{ fontSize: 92, lineHeight: 1.02, letterSpacing: -4, fontWeight: 800, color: "#1f5cff" }}>
            ambitious businesses.
          </div>
        </div>
        <div style={{ fontSize: 28, color: "#566079" }}>Independent web development studio</div>
      </div>
    ),
    size,
  );
}
