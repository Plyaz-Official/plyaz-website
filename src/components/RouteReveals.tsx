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
      const phone = matchMedia("(max-width: 699px)").matches;
      observer = new IntersectionObserver(entries => {
        entries.forEach(({target, isIntersecting}) => {
          if (!isIntersecting) return;
          observer?.unobserve(target);
          const kind = target.getAttribute("data-route-reveal");
          const nodes = kind === "group" ? Array.from(target.children) : [target];
          nodes.forEach((node, index) => {
            const frame = kind === "frame";
            const heading = /^H[1-3]$/.test(node.tagName);
            const distance = phone ? 9 : frame ? 22 : 16;
            const keyframes = heading
              ? [{ opacity: .7, clipPath: "inset(0 0 100% 0)", transform: `translateY(${distance}px)` }, { opacity: 1, clipPath: "inset(0)", transform: "translateY(0)" }]
              : frame
                ? [{ opacity: .78, clipPath: "inset(0 0 12% 0)", transform: `translateY(${distance}px)` }, { opacity: 1, clipPath: "inset(0)", transform: "translateY(0)" }]
                : [{ opacity: .75, transform: `translateY(${distance}px)` }, { opacity: 1, transform: "translateY(0)" }];
            const animation = node.animate(keyframes, {
              duration: phone ? 420 : frame ? 720 : heading ? 640 : 480,
              delay: Math.min(index, 4) * (phone ? 30 : 55),
              easing: "cubic-bezier(.19,1,.22,1)",
            });
            running.add(animation);
            const finish = () => running.delete(animation);
            animation.finished.then(finish, finish);
          });
        });
      }, {threshold: .1, rootMargin: "0px 0px -7% 0px"});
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
