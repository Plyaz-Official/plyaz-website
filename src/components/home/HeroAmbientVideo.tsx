"use client";

import { useEffect, useRef } from "react";

export function HeroAmbientVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(max-width: 699px), (prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "100px 0px" },
    );
    io.observe(video);
    return () => {
      io.disconnect();
      video.pause();
    };
  }, []);

  return (
    <video
      ref={ref}
      className="hero-ambient-video"
      loop
      muted
      playsInline
      preload="metadata"
      poster="/media/hero-ambient-poster.jpg"
    >
      <source src="/media/hero-ambient.mp4" type="video/mp4" />
    </video>
  );
}
