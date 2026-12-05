"use client";

import { useEffect } from "react";

export function DisclosureAnchor() {
  useEffect(() => {
    function reveal() {
      const target = document.getElementById(location.hash.slice(1));
      if (target instanceof HTMLDetailsElement) {
        target.open = true;
        target.scrollIntoView({ block: "start" });
      }
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    function click(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest("a")?.hash === location.hash) reveal();
    }
    document.addEventListener("click", click);
    return () => { window.removeEventListener("hashchange", reveal); document.removeEventListener("click", click); };
  }, []);
  return null;
}
