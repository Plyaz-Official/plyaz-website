"use client";

import { ArcGallery, type ArcItem } from "@/components/ui/arc-gallery";
import { ScriptAccent } from "@/components/ScriptAccent";

const items: ArcItem[] = [
  {
    image: "/media/role-player.webp",
    title: "ATHLETE",
    caption: "Share match footage so scouts and clubs see your movement.",
    href: "/how-it-works#role-athlete",
  },
  {
    image: "/media/role-club.webp",
    title: "CLUB",
    caption: "Post squad vacancies and fund away travel or kit milestones.",
    href: "/how-it-works#role-club",
  },
  {
    image: "/media/step-in-play.webp",
    title: "SCOUT",
    caption: "Verify players on the touchline and send direct trial invites.",
    href: "/how-it-works#role-scout",
  },
  {
    image: "/media/step-backed.webp",
    title: "FAN",
    caption: "Back a player or club milestone directly through PLY.",
    href: "/how-it-works#role-fan",
  },
  {
    image: "/media/after-release.webp",
    title: "AGENT",
    caption: "Pitch released scholars and free agents directly to clubs.",
    href: "/how-it-works#role-agent",
  },
];

export function PartnerArcShowcase() {
  return (
    <section
      aria-labelledby="arc-gallery-title"
      style={{
        position: "relative",
        background: "#050505",
        color: "#ffffff",
        boxShadow: "0 0 0 100vmax #050505",
        clipPath: "inset(0 -100vmax)",
        paddingBlock: "clamp(4rem, 7vw, 6rem)",
      }}
    >
      <div className="wrap" style={{ marginBottom: "1.5rem" }}>
        <span className="eyebrow" style={{ color: "#FFA132", marginBottom: "0.75rem" }}>
          THE PYRAMID / DRAG TO EXPLORE
        </span>
        <h2
          id="arc-gallery-title"
          style={{
            margin: 0,
            fontSize: "clamp(2.4rem, 5vw, 4.5rem)",
            fontWeight: 700,
            lineHeight: 0.98,
            letterSpacing: "var(--tracking-display)",
          }}
        >
          Every role <ScriptAccent>in play.</ScriptAccent>
        </h2>
      </div>
      <ArcGallery
        items={items}
        accent="#FFA132"
        ink="rgba(255,255,255,0.78)"
        titleWeight={700}
        captionWeight={500}
        cursor={
          <div
            style={{
              width: 78,
              height: 78,
              borderRadius: "9999px",
              background: "linear-gradient(135deg, #FFA132 0%, #FF4D00 100%)",
              color: "#000000",
              display: "grid",
              placeItems: "center",
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.1em",
              boxShadow: "0 14px 30px rgba(0,0,0,0.45)",
            }}
          >
            VIEW ↗
          </div>
        }
      >
        <div className="wrap relative z-[2] pt-6 pointer-events-none">
          <p style={{ margin: 0, fontFamily: "var(--font-mono)", fontSize: "var(--type-xs)", letterSpacing: "0.08em", color: "rgba(255,255,255,0.68)" }}>
            SCROLL OR DRAG TO BROWSE · CLICK ANY ROLE TO OPEN GUIDE
          </p>
        </div>
      </ArcGallery>
    </section>
  );
}
