"use client";

import { useEffect, useRef, useState } from "react";
import { ScriptAccent } from "./ScriptAccent";

export function VarNotFound() {
  const hostRef = useRef<HTMLElement>(null);
  const [lineY, setLineY] = useState(54);
  const [marginCm, setMarginCm] = useState("14.2");

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function onMove(event: PointerEvent) {
      const rect = host!.getBoundingClientRect();
      const pct = Math.min(88, Math.max(12, ((event.clientY - rect.top) / rect.height) * 100));
      setLineY(pct);
      const cm = Math.abs((pct - 50) * 0.72 + 4.8).toFixed(1);
      setMarginCm(cm);
    }

    host.addEventListener("pointermove", onMove, { passive: true });
    return () => host.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section ref={hostRef} className="missing var-missing">
      <img src="/media/closing-floodlights.webp" alt="" />

      {/* Interactive VAR offside line */}
      <div
        className="var-line"
        style={{ top: `${lineY.toFixed(2)}%` }}
        aria-hidden="true"
      >
        <span className="var-line-tag">
          VAR CHECK · +{marginCm}CM BEYOND LAST DEFENDER
        </span>
      </div>

      <span className="var-ghost-code" aria-hidden="true">
        404
      </span>

      <main className="wrap var-content">
        <div className="var-status">
          <i aria-hidden="true" />
          <span>404 / FLAG UP · DECISION: NO ROUTE</span>
        </div>
        <h1>
          Offside. <ScriptAccent>Out of play.</ScriptAccent>
        </h1>
        <p className="var-copy">
          This URL has stepped past the last defender or moved into the main PLYAZ app. Reset from kick-off or pick a route below.
        </p>
        <div className="actions">
          <a className="button hot" href="/">
            Back to kick-off ↗
          </a>
          <a className="button club-plan-outline" href="/how-it-works">
            How PLYAZ works
          </a>
          <a className="button club-plan-outline" href="/partners">
            Clubs &amp; partners
          </a>
        </div>
      </main>
    </section>
  );
}
