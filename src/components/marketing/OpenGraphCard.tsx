import { ImageResponse } from "next/og";

export function OpenGraphCard({ eyebrow, title, accent }: { eyebrow: string; title: string; accent: string }) {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: "58px 68px", background: "#000000", color: "#ffffff", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
        <span style={{ fontSize: 34, fontWeight: 800, letterSpacing: -2 }}>PLYAZ.</span>
        <span style={{ fontSize: 16, fontWeight: 700, letterSpacing: 3, color: "#FFA132" }}>{eyebrow}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 88, fontWeight: 800, lineHeight: 0.98, letterSpacing: -5 }}>
        <span>{title}</span>
        <span style={{ color: "#FFA132" }}>{accent}</span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #555555", paddingTop: 25, fontSize: 18 }}>
        <span>THE JOURNEY IS STILL IN PLAY.</span><span>PLYAZ.NET ↗</span>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
