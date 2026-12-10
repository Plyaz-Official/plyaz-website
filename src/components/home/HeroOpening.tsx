"use client";

import { useLayoutEffect, useRef } from "react";
import { BrandLockup } from "@/components/BrandLockup";

const seenKey = "plyaz-wordmark-opening-v2";

export function HeroOpening() {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const overlay = ref.current;
    const stage = overlay?.closest(".hero");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const replay = new URLSearchParams(location.search).get("intro") === "1";
    if (
      !overlay ||
      !stage ||
      reduced.matches ||
      location.hash ||
      scrollY > 4 ||
      document.visibilityState !== "visible"
    ) {
      return;
    }

    const revealHero = () => {
      if (scrollY <= 4 && !reduced.matches && document.visibilityState === "visible") {
        stage.classList.add("hero-reveal");
      }
    };

    if (
      !replay &&
      (performance.now() > 850 ||
        (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)?.type ===
          "back_forward")
    ) {
      revealHero();
      return;
    }

    try {
      if (!replay && sessionStorage.getItem(seenKey)) {
        revealHero();
        return;
      }
      sessionStorage.setItem(seenKey, "1");
    } catch {
      if (!replay) {
        revealHero();
        return;
      }
    }

    const events = new AbortController();
    let timeout = 0;
    const dismiss = () => {
      window.clearTimeout(timeout);
      events.abort();
      overlay.hidden = true;
      stage.classList.remove("hero-opening-active");
      revealHero();
    };
    const options = { signal: events.signal, passive: true };
    for (const name of ["pointerdown", "keydown", "wheel", "touchstart", "scroll", "pagehide"]) {
      window.addEventListener(name, dismiss, options);
    }
    document.addEventListener("visibilitychange", dismiss, options);
    reduced.addEventListener("change", dismiss, options);

    overlay.hidden = false;
    stage.classList.add("hero-opening-active");
    timeout = window.setTimeout(dismiss, 1350);
    return dismiss;
  }, []);

  return (
    <div className="hero-opening" aria-hidden="true" hidden ref={ref}>
      <div className="hero-opening-stage">
        <div className="hero-opening-wordmark">
          <div className="hero-opening-ghost">
            <BrandLockup light />
          </div>
          <div className="hero-opening-fill">
            <BrandLockup light />
          </div>
        </div>
        <div className="hero-opening-rule" />
        <div className="hero-opening-clock">
          <b>00′</b>
          <span>KICK-OFF · THE GAME CONTINUES</span>
        </div>
      </div>
    </div>
  );
}
