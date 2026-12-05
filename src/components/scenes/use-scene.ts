"use client";

import { useEffect, useRef, useState } from "react";

// Keep the server version until the effect is available and appropriate for this viewport.
export function useScene<T>(load: () => Promise<T>, media = "(prefers-reduced-motion: no-preference)") {
  const host = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState<T | null>(null);
  useEffect(() => {
    const node = host.current;
    if (!node || !window.IntersectionObserver) return;
    const query = window.matchMedia(media);
    let near = false;
    let disposed = false;
    function update() {
      if (!query.matches) { setScene(null); return; }
      if (near) void load().then(value => {
        if (!disposed && query.matches) setScene(() => value);
      }).catch(() => { /* Leave the server-rendered scenes in place. */ });
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { near = true; observer.disconnect(); update(); }
    }, {rootMargin: "450px 0px"});
    observer.observe(node);
    query.addEventListener("change", update);
    return () => { disposed = true; observer.disconnect(); query.removeEventListener("change", update); };
  }, [load, media]);
  return {host, scene};
}
