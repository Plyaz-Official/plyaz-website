"use client";

import { useLayoutEffect, useRef } from "react";

const seenKey = "plyaz-next-game-opening";

export function HeroOpening() {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const overlay = ref.current;
    const stage = overlay?.closest(".hero");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const replay = new URLSearchParams(location.search).get("intro") === "1";
    if (!overlay || !stage || reduced.matches || location.hash || scrollY > 4 ||
        document.visibilityState !== "visible" || navigator.userActivation?.hasBeenActive) return;
    if (!replay && (performance.now() > 850 ||
        (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)?.type === "back_forward")) return;
    try {
      if (!replay && sessionStorage.getItem(seenKey)) return;
      sessionStorage.setItem(seenKey, "1");
    } catch {
      if (!replay) return;
    }

    const events = new AbortController();
    let timeout = 0;
    const dismiss = () => {
      window.clearTimeout(timeout);
      events.abort();
      overlay.hidden = true;
      stage.classList.remove("hero-opening-active");
    };
    const options = { signal: events.signal, passive: true };
    for (const name of ["pointerdown", "keydown", "wheel", "touchstart", "scroll", "pagehide"]) {
      window.addEventListener(name, dismiss, options);
    }
    document.addEventListener("visibilitychange", dismiss, options);
    reduced.addEventListener("change", dismiss, options);

    overlay.hidden = false;
    stage.classList.add("hero-opening-active");
    timeout = window.setTimeout(dismiss, 780);
    return dismiss;
  }, []);

  return (
    <div className="hero-opening" aria-hidden="true" hidden ref={ref}>
      <img src="/brand/plyaz-icon-mark-light.png" width={121} height={121} alt="" />
    </div>
  );
}
