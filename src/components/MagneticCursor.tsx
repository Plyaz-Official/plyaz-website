"use client";

import { useEffect, useRef, useState } from "react";

export function MagneticCursor() {
  const pillRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;

    let targetX = -200;
    let targetY = -200;
    let currentX = -200;
    let currentY = -200;
    let visible = false;
    let rafId = 0;

    function tick() {
      rafId = 0;
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      currentX += dx * 0.24;
      currentY += dy * 0.24;
      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${visible ? 1 : 0.72})`;
        pillRef.current.style.opacity = visible ? "1" : "0";
      }
      if (visible && (Math.abs(dx) > 0.4 || Math.abs(dy) > 0.4)) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function wake() {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    }

    function onMove(event: PointerEvent) {
      targetX = event.clientX;
      targetY = event.clientY;
      const hit = (event.target as Element | null)?.closest<HTMLElement>("[data-cursor]");
      const next = hit?.getAttribute("data-cursor") ?? null;
      const wasVisible = visible;
      visible = Boolean(next);
      if (visible && !wasVisible) {
        currentX = targetX;
        currentY = targetY;
      }
      setLabel(prev => (prev === next ? prev : next));
      if (visible || wasVisible) wake();
    }

    function onLeave() {
      if (!visible) return;
      visible = false;
      setLabel(null);
      wake();
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={pillRef} className="magnetic-cursor" aria-hidden="true">
      {label}
    </div>
  );
}
