import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = "Web development agency";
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
          justifyContent: "center",
          padding: "80px",
          color: "#fff",
          background:
            "radial-gradient(900px 500px at 10% 0%, rgba(124,58,237,0.55), transparent 60%), radial-gradient(800px 480px at 100% 10%, rgba(37,99,235,0.5), transparent 60%), #05050a",
        }}
      >
        <div style={{ fontSize: 40, color: "#c4b5fd", marginBottom: 24 }}>{siteConfig.name}</div>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, maxWidth: 940 }}>
          Custom websites & web applications
        </div>
        <div style={{ fontSize: 32, color: "#b4b4cf", marginTop: 28, maxWidth: 900 }}>{siteConfig.tagline}</div>
      </div>
    ),
    size,
  );
}
