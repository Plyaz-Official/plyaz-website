"use client";

import { useLayoutEffect, useRef } from "react";
import { BrandLockup } from "../BrandLockup";

const seenKey = "plyaz-poster-entrance-v1";

export function HeroEntrance() {
  const entrance = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const layer = entrance.current;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    if (!layer || preference.matches || location.hash || scrollY > 4 || document.visibilityState !== "visible") return;
    try {
      if (sessionStorage.getItem(seenKey)) return;
      sessionStorage.setItem(seenKey, "1");
    } catch {
      return;
    }
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (navigation?.type !== "navigate" || performance.now() > 500 || navigator.userActivation?.hasBeenActive) return;

    const listeners = new AbortController();
    const mobile = matchMedia("(max-width: 900px)").matches;
    const timeout = window.setTimeout(dismiss, mobile ? 315 : 650);

    function dismiss() {
      clearTimeout(timeout);
      listeners.abort();
      layer!.hidden = true;
    }

    const options = {passive: true, signal: listeners.signal};
    window.addEventListener("pointerdown", dismiss, options);
    window.addEventListener("keydown", dismiss, options);
    window.addEventListener("scroll", dismiss, options);
    window.addEventListener("pagehide", dismiss, options);
    document.addEventListener("visibilitychange", dismiss, options);
    preference.addEventListener("change", dismiss, options);
    layer.hidden = false;
    return dismiss;
  }, []);

  return (
    <div className="hero-entrance" ref={entrance} hidden aria-hidden="true">
      <div className="hero-entrance-slice">
        <div className="hero-entrance-mark"><BrandLockup light /></div>
        <i className="hero-entrance-rule" />
      </div>
    </div>
  );
}
