"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const lenis = new Lenis({
      duration: 0.9,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    // Sync with WordDrum's custom page:scrollto navigation event
    const onScrollTo = (event: Event) => {
      const custom = event as CustomEvent<{ top?: number }>;
      if (typeof custom.detail?.top === "number") {
        event.preventDefault();
        lenis.scrollTo(custom.detail.top, { duration: 0.75 });
      }
    };
    window.addEventListener("page:scrollto", onScrollTo);

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    }
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.removeEventListener("page:scrollto", onScrollTo);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return null;
}
