"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

export function JourneyTrack({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    function update() {
      raf = 0;
      if (!el) return;
      if (reduced.matches) {
        el.style.setProperty("--journey-fill", "1");
        return;
      }
      const rect = el.getBoundingClientRect();
      const view = window.innerHeight || 1;
      const start = view * 0.85;
      const end = view * 0.25;
      const raw = (start - rect.top) / Math.max(1, start - end);
      const clamped = Math.min(1, Math.max(0.08, raw));
      el.style.setProperty("--journey-fill", clamped.toFixed(3));
    }

    function schedule() {
      if (!raf) raf = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    reduced.addEventListener("change", update);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", update);
    };
  }, []);

  return (
    <div ref={ref} className={className} data-route-reveal="group">
      {children}
    </div>
  );
}
