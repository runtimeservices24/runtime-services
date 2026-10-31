import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Image metadata
export const alt = "Runtime Services — We Build Digital Excellence for Modern Businesses";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

// Share preview card shown on WhatsApp, LinkedIn, Facebook, X, etc.
export default async function Image() {
  const logoData = await readFile(
    join(process.cwd(), "public/assets/images/runtime_services_logo.png"),
    "base64"
  );
  const logoSrc = `data:image/png;base64,${logoData}`;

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
          background:
            "radial-gradient(circle at 15% 20%, rgba(99, 102, 241, 0.35) 0%, transparent 45%), radial-gradient(circle at 90% 85%, rgba(6, 182, 212, 0.25) 0%, transparent 45%), #02020a",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        {/* Logo & Brand Name */}
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <div
            style={{
              width: "96px",
              height: "96px",
              borderRadius: "9999px",
              background: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "3px solid #2ebd59",
              overflow: "hidden",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={64} height={64} alt="" style={{ objectFit: "contain" }} />
          </div>
          <div style={{ display: "flex", fontSize: "44px", fontWeight: 700 }}>
            <span>Runtime</span>
            <span style={{ color: "#2ebd59", marginLeft: "12px" }}>Services</span>
          </div>
        </div>

        {/* Headline */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            marginTop: "56px",
            fontSize: "68px",
            fontWeight: 800,
            lineHeight: 1.15,
            maxWidth: "1000px",
          }}
        >
          <span>We Build&nbsp;</span>
          <span style={{ color: "#a855f7" }}>Digital Excellence&nbsp;</span>
          <span>for Modern Businesses.</span>
        </div>

        {/* Tagline & URL */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "48px",
            fontSize: "28px",
            color: "#94a3b8",
          }}
        >
          <span>Web · Mobile · UI/UX · Custom Software</span>
          <span style={{ color: "#6366f1" }}>runtimeservices.online</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
