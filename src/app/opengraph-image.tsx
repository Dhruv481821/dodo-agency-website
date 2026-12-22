import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — Custom websites and web applications`;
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
          color: "#390c34",
          background:
            "radial-gradient(700px 520px at 92% 30%, rgba(223,164,255,0.45), transparent 70%), linear-gradient(180deg, #fbe7d7 0%, #ffffff 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 16,
              background: "#390c34",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="44" height="44" viewBox="0 0 64 64" fill="none">
              <path d="M12 36L19 32L17 40L10 42Z" fill="#da3709" />
              <path d="M18 44C18 30 28 24 38 28C43 30 46 35 44 41C42 46 35 49 24 49H18V44Z" fill="#ffffff" />
              <circle cx="35" cy="21" r="8.5" fill="#ffffff" />
              <path d="M41.5 16.5L53 19.5C54.2 21.5 52.5 24.5 48.5 24.2L41.5 22.5Z" fill="#da3709" />
              <circle cx="37.5" cy="19.5" r="2" fill="#390c34" />
            </svg>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 8, fontSize: 52, fontWeight: 800, letterSpacing: -2 }}>
            <div>{siteConfig.name}</div>
            <div style={{ width: 16, height: 16, borderRadius: 999, background: "#da3709", marginBottom: 10 }} />
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 860 }}>
          <div style={{ fontSize: 88, lineHeight: 1.02, letterSpacing: -4, fontWeight: 800 }}>Websites that feel</div>
          <div style={{ fontSize: 88, lineHeight: 1.02, letterSpacing: -4, fontWeight: 800, color: "#da3709" }}>
            like your brand.
          </div>
        </div>
        <div style={{ fontSize: 28, color: "#566079" }}>Independent web &amp; product development studio</div>
      </div>
    ),
    size,
  );
}
