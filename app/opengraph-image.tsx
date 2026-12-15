import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";


export default function Image() {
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
          backgroundColor: "#FAF9F5",
        }}
      >
        {/* Same mark as components/layout/LogoMark.tsx and app/icon.svg */}
        <svg width="72" height="72" viewBox="0 0 20 20">
          <path d="M2 2h8a8 8 0 0 1 8 8v8H2z" fill="#14140F" />
        </svg>
        <div
          style={{
            display: "flex",
            marginTop: "36px",
            fontSize: 108,
            fontWeight: 500,
            letterSpacing: "-0.03em",
            color: "#14140F",
          }}
        >
          {siteConfig.name}
        </div>
        <div style={{ display: "flex", marginTop: "20px", fontSize: 34, color: "#14140F99" }}>
          {siteConfig.tagline}
        </div>
        <div style={{ display: "flex", marginTop: "48px", fontSize: 26, color: "#14140F66" }}>
          Convert anything. Upload nothing.
        </div>
      </div>
    ),
    { ...size }
  );
}
