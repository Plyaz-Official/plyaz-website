"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const EASE = "cubic-bezier(.19, 1, .22, 1)";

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
      if (preference.matches || !window.IntersectionObserver || !Element.prototype.animate) {
        document.querySelectorAll("main .script-accent").forEach(el => el.setAttribute("data-inked", ""));
        return;
      }
      const phone = matchMedia("(max-width: 699px)").matches;
      observer = new IntersectionObserver(
        entries => {
          entries.forEach(({ target, isIntersecting }) => {
            if (!isIntersecting) return;
            observer?.unobserve(target);

            if (target.classList.contains("script-accent")) {
              target.setAttribute("data-inked", "");
              return;
            }

            const kind = target.getAttribute("data-route-reveal");
            const nodes = kind === "group" ? Array.from(target.children) : [target];
            nodes.forEach((node, index) => {
              const frame = kind === "frame";
              const heading = /^H[1-3]$/.test(node.tagName);
              const distance = phone ? 7 : heading ? 13 : frame ? 14 : 10;
              const keyframes = [
                { opacity: 0.78, transform: `translateY(${distance}px)` },
                { opacity: 1, transform: "translateY(0)" },
              ];
              const animation = node.animate(keyframes, {
                duration: phone ? 380 : frame ? 580 : heading ? 500 : 440,
                delay: Math.min(index, 4) * (phone ? 35 : 48),
                easing: EASE,
              });
              running.add(animation);
              const finish = () => running.delete(animation);
              animation.finished.then(finish, finish);

              if (frame && !phone) {
                const img = node.querySelector<HTMLImageElement>("img");
                if (img) {
                  const imgAnim = img.animate(
                    [{ transform: "scale(1.07)" }, { transform: "scale(1)" }],
                    { duration: 760, easing: EASE },
                  );
                  running.add(imgAnim);
                  const finishImg = () => running.delete(imgAnim);
                  imgAnim.finished.then(finishImg, finishImg);
                }
              }

              node.querySelectorAll(".script-accent").forEach(accent => accent.setAttribute("data-inked", ""));
            });
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -5% 0px" },
      );

      document
        .querySelectorAll("main [data-route-reveal], main .script-accent")
        .forEach(element => observer?.observe(element));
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
