import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

const root = process.cwd();
const barlowBold = fs.readFileSync(path.join(root, "public/fonts/BarlowCondensed-ExtraBold.ttf"));
const playfairItalic = fs.readFileSync(path.join(root, "public/fonts/PlayfairDisplay-BoldItalic.ttf"));
const lockupBase64 = `data:image/png;base64,${fs.readFileSync(path.join(root, "public/brand/plyaz-lockup-light.png")).toString("base64")}`;

export function OpenGraphCard({
  eyebrow,
  title,
  accent,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  subtitle?: string;
}) {
  return new ImageResponse(
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "54px 68px",
        backgroundColor: "#050505",
        backgroundImage:
          "radial-gradient(circle at 86% 32%, rgba(255, 161, 50, 0.34) 0%, rgba(255, 77, 0, 0.14) 32%, rgba(5, 5, 5, 0) 64%)",
        color: "#ffffff",
        fontFamily: "BarlowCondensed, sans-serif",
      }}
    >
      {/* Top flame accent hairline */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 5,
          backgroundImage: "linear-gradient(90deg, #FFA132 0%, #FF4D00 100%)",
        }}
      />

      {/* Architectural grid lines */}
      <div style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "space-between", padding: "0 120px" }}>
        <div style={{ width: 1, height: "100%", background: "rgba(255,255,255,0.06)" }} />
        <div style={{ width: 1, height: "100%", background: "rgba(255,255,255,0.06)" }} />
        <div style={{ width: 1, height: "100%", background: "rgba(255,255,255,0.06)" }} />
      </div>

      {/* Top broadcast bar */}
      <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
        <img src={lockupBase64} width={176} height={39} alt="" style={{ display: "block" }} />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 18px",
            borderRadius: 999,
            border: "1px solid rgba(255, 161, 50, 0.45)",
            background: "rgba(255, 161, 50, 0.1)",
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: 3,
            color: "#FFA132",
          }}
        >
          <span>00′ / {eyebrow}</span>
        </div>
      </div>

      {/* Hero display + contrasting Playfair italic */}
      <div style={{ position: "relative", display: "flex", flexDirection: "column", marginTop: 6 }}>
        <span
          style={{
            fontSize: 112,
            fontWeight: 800,
            lineHeight: 0.88,
            letterSpacing: -2,
            textTransform: "uppercase",
            color: "#ffffff",
          }}
        >
          {title}
        </span>
        <span
          style={{
            fontFamily: "PlayfairDisplay",
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: 118,
            lineHeight: 0.96,
            letterSpacing: -3,
            marginTop: -12,
            color: "#FF6A1A",
          }}
        >
          {accent.toLowerCase()}
        </span>
        {subtitle && (
          <span
            style={{
              marginTop: 18,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 0.5,
              color: "rgba(255, 255, 255, 0.74)",
              maxWidth: 820,
            }}
          >
            {subtitle}
          </span>
        )}
      </div>

      {/* Footer bar */}
      <div
        style={{
          position: "relative",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(255,255,255,0.18)",
          paddingTop: 22,
          fontSize: 17,
          letterSpacing: 2.5,
        }}
      >
        <span style={{ color: "rgba(255,255,255,0.78)" }}>PLAYERS · SCOUTS · CLUBS · FANS</span>
        <span style={{ color: "#FFA132", fontWeight: 800 }}>PLYAZ.NET ↗</span>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "BarlowCondensed", data: barlowBold, weight: 800, style: "normal" },
        { name: "PlayfairDisplay", data: playfairItalic, weight: 700, style: "italic" },
      ],
    },
  );
}
