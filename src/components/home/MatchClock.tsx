"use client";

import { useEffect, useState } from "react";

const chapters = [
  { id: "hero-title", minute: "00′", label: "KICK-OFF", until: 0.16 },
  { id: "roles", minute: "25′", label: "SIX ROLES", until: 0.56 },
  { id: "product-walkthrough", minute: "55′", label: "NEXT MOVE", until: 0.74 },
  { id: "home-costs-title", minute: "75′", label: "THE COST", until: 0.88 },
  { id: "flood-title", minute: "90′", label: "FULL TIME", until: 1.01 },
] as const;

export function MatchClock() {
  const [ratio, setRatio] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    let raf = 0;
    function update() {
      raf = 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setRatio(Math.min(1, Math.max(0, window.scrollY / max)));
    }
    function onScroll() {
      if (!raf) raf = window.requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const minute = String(Math.round(ratio * 90)).padStart(2, "0");
  const activeIndex = Math.max(
    0,
    chapters.findIndex(item => ratio <= item.until),
  );
  const active = chapters[activeIndex] ?? chapters[chapters.length - 1];

  function jumpTo(id: string) {
    const target = document.getElementById(id);
    if (!target) return;
    if (id === "hero-title") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setExpanded(false);
  }

  return (
    <nav
      className={`match-clock${expanded ? " match-clock-open" : ""}`}
      aria-label="Match timeline chapters"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <div className="match-clock-chapters" role="list">
        {chapters.map((chapter, index) => (
          <button
            key={chapter.id}
            type="button"
            className="match-clock-step"
            aria-current={index === activeIndex ? "location" : undefined}
            onClick={() => jumpTo(chapter.id)}
          >
            <span className="match-clock-step-label">{chapter.label}</span>
            <span className="match-clock-step-min">{chapter.minute}</span>
          </button>
        ))}
      </div>

      <button
        type="button"
        className="match-clock-pill"
        aria-expanded={expanded}
        aria-label={`Current section ${active.label} at ${minute} minutes. Click to toggle chapter scrubber.`}
        onClick={() => setExpanded(prev => !prev)}
      >
        <div className="match-clock-meta">
          <b>{minute}′</b>
          <span>{active.label}</span>
        </div>
        <div className="match-clock-rail" aria-hidden="true">
          <span style={{ transform: `scaleY(${Math.max(0.06, ratio)})` }} />
        </div>
      </button>
    </nav>
  );
}
