"use client";

import { useLayoutEffect, useRef } from "react";

const seenKey = "plyaz-hero-mark-v2";

export function HeroEntrance() {
  const entrance = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const layer = entrance.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const shortLandscape = matchMedia("(orientation: landscape) and (max-height: 500px)");
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (
      !layer || reduced.matches || shortLandscape.matches || location.hash || scrollY > 4 ||
      document.visibilityState !== "visible" || navigation?.type !== "navigate" ||
      performance.now() > 500 || navigator.userActivation?.hasBeenActive
    ) return;

    try {
      if (sessionStorage.getItem(seenKey)) return;
      sessionStorage.setItem(seenKey, "1");
    } catch {
      return;
    }

    const listeners = new AbortController();
    const desktop = matchMedia("(min-width: 960px)").matches;
    const dismiss = () => {
      clearTimeout(timeout);
      listeners.abort();
      layer.hidden = true;
    };
    const timeout = window.setTimeout(dismiss, desktop ? 450 : 240);
    const options = { passive: true, signal: listeners.signal };
    window.addEventListener("pointerdown", dismiss, options);
    window.addEventListener("keydown", dismiss, options);
    window.addEventListener("scroll", dismiss, options);
    window.addEventListener("pagehide", dismiss, options);
    document.addEventListener("visibilitychange", dismiss, options);
    reduced.addEventListener("change", dismiss, options);
    shortLandscape.addEventListener("change", dismiss, options);
    layer.hidden = false;
    return dismiss;
  }, []);

  return (
    <div className="hero-entrance" ref={entrance} hidden aria-hidden="true">
      <img src="/brand/plyaz-icon-mark-light.png" width={48} height={48} alt="" />
    </div>
  );
}
