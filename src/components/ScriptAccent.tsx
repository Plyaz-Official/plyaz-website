import type { ReactNode } from "react";
import "./script-accent.css";

export function ScriptAccent({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <em className={className ? `script-accent ${className}` : "script-accent"}>
      <span className="script-accent-word">{children}</span>
      <svg viewBox="0 0 120 18" preserveAspectRatio="none" aria-hidden="true">
        <path d="M2 13 C22 3 34 15 54 9 S82 4 96 10 S110 13 118 4" pathLength={1} />
      </svg>
    </em>
  );
}
