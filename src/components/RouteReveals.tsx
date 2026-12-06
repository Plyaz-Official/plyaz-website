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
          const kind = target.getAttribute("data-route-reveal");
          const nodes = kind === "group" ? Array.from(target.children) : [target];
          nodes.forEach((node, index) => {
            const frame = kind === "frame";
            const keyframes = frame
              ? [{ opacity: .84, transform: "translateY(26px)" }, { opacity: 1, transform: "translateY(0)" }]
              : [{ opacity: .84, transform: "translateY(18px)" }, { opacity: 1, transform: "translateY(0)" }];
            const animation = node.animate(keyframes, {
              duration: frame ? 720 : 560,
              delay: Math.min(index, 4) * 56,
              easing: "cubic-bezier(.22,1,.36,1)",
            });
            running.add(animation);
            const finish = () => running.delete(animation);
            animation.finished.then(finish, finish);
          });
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
