import { ImageResponse } from "next/og";

export const alt = "Craftly Studio — Web Development & Local SEO in Vapi, Gujarat";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          backgroundColor: "#110f0e",
          backgroundImage:
            "radial-gradient(circle at 25px 25px, #292524 2%, transparent 0%), radial-gradient(circle at 75px 75px, #292524 2%, transparent 0%)",
          backgroundSize: "100px 100px",
          color: "#fdfbf7",
          padding: "70px 80px",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #ff6a3d, #d9481a)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              fontSize: "24px",
              fontWeight: 800,
            }}
          >
            C
          </div>
          <span style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.5px", color: "#fdfbf7" }}>
            Craftly Studio
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "920px" }}>
          <div
            style={{
              fontSize: "18px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "2px",
              color: "#ff6a3d",
            }}
          >
            Vapi, Gujarat • Web &amp; Local SEO
          </div>
          <h1
            style={{
              fontSize: "56px",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-1.5px",
              margin: 0,
              color: "#fdfbf7",
            }}
          >
            Not another template website.
          </h1>
          <p
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#e7e0d6",
              margin: 0,
            }}
          >
            Fast websites, local SEO, and AI automation built for real business enquiries.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid #292524",
            paddingTop: "24px",
          }}
        >
          <span style={{ fontSize: "18px", color: "#a8a29e" }}>
            craftly-studio.vercel.app
          </span>
          <div style={{ display: "flex", gap: "24px", fontSize: "16px", color: "#ff6a3d", fontWeight: 600 }}>
            <span>Custom Websites</span>
            <span>•</span>
            <span>Local SEO</span>
            <span>•</span>
            <span>AI Automation</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
