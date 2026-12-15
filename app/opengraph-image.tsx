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
        {/* Same bracket mark as components/layout/Logo.tsx and app/icon.svg */}
        <svg width="72" height="72" viewBox="0 0 24 24" fill="none">
          <path d="M8 4H4v16h4M16 4h4v16h-4" stroke="#14140F" strokeWidth="2.2" />
          <rect x="9" y="9" width="6" height="6" rx="1" fill="#0E7A5F" />
        </svg>
        <div
          style={{
            display: "flex",
            marginTop: "36px",
            fontSize: 84,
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
          Convert your files. Upload nothing
        </div>
      </div>
    ),
    { ...size }
  );
}
