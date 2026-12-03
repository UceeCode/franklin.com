import { ImageResponse } from "next/og";

export const alt = "Franklin Nkwocha, Software and AI Engineer in Lagos, Nigeria";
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
          padding: "72px 80px",
          background: "#0b1f33",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: "#dce8f5" }}>Franklin Nkwocha</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
            Software and AI Engineer
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 32, color: "#9fb6cf", lineHeight: 1.35, maxWidth: 940 }}>
            Backend and cloud systems on GCP and Azure. Tool-calling agents, RAG and model failover in production.
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 26, color: "#9fb6cf" }}>
          <div style={{ display: "flex", width: 14, height: 14, borderRadius: 7, background: "#dce8f5", marginRight: 16 }} />
          Lagos, Nigeria
        </div>
      </div>
    ),
    size,
  );
}
