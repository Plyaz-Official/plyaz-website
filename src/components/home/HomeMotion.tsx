"use client";

import {useEffect} from "react";

export function HomeMotion() {
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const controller = new AbortController();
    let disposed = false;
    let started = false;
    let timer = 0;
    let cleanup: (() => void) | undefined;

    function load() {
      if (disposed || started || preference.matches) return;
      started = true;
      clearTimeout(timer);
      import("./animate").then(({animateHome}) => {
        if (!disposed) cleanup = animateHome();
      }).catch(() => {});
    }

    function schedule() {
      timer = window.setTimeout(load, 800);
    }

    const options = {passive: true, signal: controller.signal};
    window.addEventListener("wheel", load, options);
    window.addEventListener("touchstart", load, options);
    window.addEventListener("keydown", load, options);
    window.addEventListener("pointermove", load, {...options, once: true});
    preference.addEventListener("change", load, options);
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, {...options, once: true});

    return () => {
      disposed = true;
      controller.abort();
      clearTimeout(timer);
      cleanup?.();
    };
  }, []);
  return null;
}
