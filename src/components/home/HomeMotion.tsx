"use client";
import { useEffect } from "react";
export function HomeMotion() {
  useEffect(() => {
    let active = true;
    let cleanup: (() => void) | undefined;
    import("./animate")
      .then(({ animateHome }) => {
        if (active) cleanup = animateHome();
      })
      .catch(() => {});
    return () => {
      active = false;
      cleanup?.();
    };
  }, []);
  return null;
}
