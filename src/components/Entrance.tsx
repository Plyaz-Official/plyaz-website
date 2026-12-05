"use client";
import { useEffect } from "react";

export function Entrance() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    import("gsap").then(({ gsap }) => {
      if (disposed || window.scrollY > 100) return;
      const context = gsap.context(() => {
        gsap.from(".hero-headline", { y: 12, duration: .48, ease: "power2.out" });
        gsap.from(".hero-figure", { x: 18, duration: .65, ease: "power2.out" });
      });
      cleanup = () => context.revert();
    }).catch(() => {});
    return () => { disposed = true; cleanup?.(); };
  }, []);
  return null;
}
