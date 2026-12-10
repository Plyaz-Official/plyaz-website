"use client";

import { ArcGallery, type ArcItem } from "@/components/ui/arc-gallery";
import { ScriptAccent } from "@/components/ScriptAccent";

const items: ArcItem[] = [
  {
    image: "/media/role-club.webp",
    title: "SQUAD VACANCIES",
    caption: "Publish position-specific trial slots with training times and direct footage review.",
    href: "#club-options",
  },
  {
    image: "/media/step-backed.webp",
    title: "AWAY TRAVEL FUND",
    caption: "Break coach travel, kit or pitch hire into transparent supporter milestones.",
    href: "#club-plans",
  },
  {
    image: "/media/after-release.webp",
    title: "ACADEMY AFTERCARE",
    caption: "Give released scholars a verified clip archive and warm introductions to Step 3–6 clubs.",
    href: "#partnerships",
  },
  {
    image: "/media/step-in-play.webp",
    title: "TRIAL INVITATIONS",
    caption: "Move from watching a 60-second match clip to confirming Thursday night training.",
    href: "#club-options",
  },
  {
    image: "/media/role-player.webp",
    title: "UNIVERSITY PATHWAYS",
    caption: "Connect education programmes and community trusts with recruiting managers.",
    href: "#partnerships",
  },
];

export function PartnerArcShowcase() {
  return (
    <section
      aria-labelledby="arc-gallery-title"
      style={{
        position: "relative",
        background: "var(--surface-obsidian)",
        color: "#ffffff",
        boxShadow: "0 0 0 100vmax var(--surface-obsidian)",
        clipPath: "inset(0 -100vmax)",
        paddingBlock: "clamp(4rem, 7vw, 6rem)",
      }}
    >
      <div className="wrap" style={{ marginBottom: "1.5rem" }}>
        <span className="eyebrow" style={{ color: "#FFA132", marginBottom: "0.75rem" }}>
          CLUB &amp; PARTNER USE CASES / DRAG TO EXPLORE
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
          Built for how clubs <ScriptAccent>actually run.</ScriptAccent>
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
            SCROLL OR DRAG TO BROWSE · CLICK ANY USE CASE TO JUMP TO DETAILS
          </p>
        </div>
      </ArcGallery>
    </section>
  );
}
