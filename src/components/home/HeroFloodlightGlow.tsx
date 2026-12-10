"use client";

import { useEffect, useRef } from "react";

export function HeroFloodlightGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const stage = el?.closest<HTMLElement>(".hero-stage");
    if (!el || !stage) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let tx = 76;
    let ty = 34;
    let cx = 76;
    let cy = 34;
    let tpx = 0;
    let tpy = 0;
    let cpx = 0;
    let cpy = 0;
    let raf = 0;

    function tick() {
      raf = 0;
      const dx = tx - cx;
      const dy = ty - cy;
      const dpx = tpx - cpx;
      const dpy = tpy - cpy;

      cx += dx * 0.09;
      cy += dy * 0.09;
      cpx += dpx * 0.09;
      cpy += dpy * 0.09;

      el!.style.setProperty("--fx", `${cx.toFixed(1)}%`);
      el!.style.setProperty("--fy", `${cy.toFixed(1)}%`);
      stage!.style.setProperty("--px", cpx.toFixed(3));
      stage!.style.setProperty("--py", cpy.toFixed(3));

      if (
        Math.abs(dx) > 0.08 ||
        Math.abs(dy) > 0.08 ||
        Math.abs(dpx) > 0.004 ||
        Math.abs(dpy) > 0.004
      ) {
        raf = window.requestAnimationFrame(tick);
      }
    }

    function wake() {
      if (!raf) raf = window.requestAnimationFrame(tick);
    }

    function onMove(event: PointerEvent) {
      const rect = stage!.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width;
      const ny = (event.clientY - rect.top) / rect.height;
      tx = Math.min(96, Math.max(8, nx * 100));
      ty = Math.min(86, Math.max(8, ny * 100));
      tpx = Math.max(-1, Math.min(1, (nx - 0.5) * 2));
      tpy = Math.max(-1, Math.min(1, (ny - 0.5) * 2));
      wake();
    }

    function onLeave() {
      tx = 76;
      ty = 34;
      tpx = 0;
      tpy = 0;
      wake();
    }

    stage.addEventListener("pointermove", onMove, { passive: true });
    stage.addEventListener("pointerleave", onLeave);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <div className="hero-beams" aria-hidden="true" />
      <div ref={ref} className="hero-floodlight-beam" aria-hidden="true" />
    </>
  );
}
