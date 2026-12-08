"use client";

import { useEffect, useState } from "react";

const phases = [
  { until: 0.16, label: "KICK-OFF" },
  { until: 0.58, label: "SIX ROLES" },
  { until: 0.74, label: "NEXT MOVE" },
  { until: 0.88, label: "THE COST" },
  { until: 1.01, label: "FULL TIME" },
] as const;

export function MatchClock() {
  const [ratio, setRatio] = useState(0);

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
  const phase = phases.find(item => ratio <= item.until)?.label ?? "FULL TIME";

  return (
    <aside className="match-clock" aria-hidden="true">
      <div className="match-clock-rail">
        <span style={{ transform: `scaleY(${Math.max(0.06, ratio)})` }} />
      </div>
      <div className="match-clock-meta">
        <b>{minute}′</b>
        <span>{phase}</span>
      </div>
    </aside>
  );
}
