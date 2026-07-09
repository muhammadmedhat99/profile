import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          background: "linear-gradient(135deg, #0B0F14 0%, #151B23 60%, #0F2624 100%)",
          color: "#F5F7FA",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "28px",
            color: "#94A3B8",
          }}
        >
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "9999px",
              background: "#2EE6D6",
            }}
          />
          {site.availability}
        </div>
        <div
          style={{
            marginTop: "28px",
            fontSize: "88px",
            fontWeight: 700,
            letterSpacing: "-0.03em",
          }}
        >
          {site.name}
        </div>
        <div style={{ marginTop: "16px", fontSize: "42px", color: "#7AA2F7" }}>
          {site.role}
        </div>
        <div style={{ marginTop: "48px", fontSize: "26px", color: "#2EE6D6" }}>
          React · Next.js · React Native · TypeScript · Performance · Design
          Systems
        </div>
      </div>
    ),
    { ...size },
  );
}
