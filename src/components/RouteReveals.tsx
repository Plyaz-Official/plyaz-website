"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function RouteReveals() {
  const path = usePathname();

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    const running = new Set<Animation>();

    function stop() {
      observer?.disconnect();
      running.forEach(animation => animation.cancel());
      running.clear();
    }

    function setup() {
      stop();
      if (preference.matches || !window.IntersectionObserver || !Element.prototype.animate) return;
      observer = new IntersectionObserver(entries => {
        entries.forEach(({target, isIntersecting}) => {
          if (!isIntersecting) return;
          observer?.unobserve(target);
          const frame = target.getAttribute("data-route-reveal") === "frame";
          const animation = target.animate(frame
            ? [{opacity: .84, transform: "translateY(10px)"}, {opacity: 1, transform: "translateY(0)"}]
            : [{transform: "translateY(14px)"}, {transform: "translateY(0)"}],
          {duration: frame ? 650 : 480, easing: "cubic-bezier(.22,1,.36,1)"});
          running.add(animation);
          animation.finished.then(() => running.delete(animation), () => running.delete(animation));
        });
      }, {threshold: .15});
      document.querySelectorAll("main [data-route-reveal]").forEach(element => observer?.observe(element));
    }

    setup();
    preference.addEventListener("change", setup);
    return () => {
      stop();
      preference.removeEventListener("change", setup);
    };
  }, [path]);

  return null;
}
