"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { PhotoStrips } from "./photo-strips";

export type ParallaxSlide = { src: string; title: string; alt: string };

export function ParallaxStripSlider({slides, selected}: {slides: ParallaxSlide[]; selected: number}) {
  const [settled, setSettled] = useState(selected);
  const frame = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (selected === settled || !frame.current) return;
    const strips = Array.from(frame.current.querySelectorAll<HTMLElement>(".photo-strip"));
    const reverse = selected < settled;
    const timeline = gsap.timeline({onComplete: () => setSettled(selected)});
    timeline.fromTo(reverse ? strips.reverse() : strips,
      {clipPath: reverse ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)"},
      {clipPath: "inset(0)", duration: .34, ease: "power3.out", stagger: .025});
    timeline.fromTo(strips.map(strip => strip.firstElementChild), {scale: 1.06},
      {scale: 1, duration: .42, ease: "power3.out"}, 0);
    return () => {timeline.kill();};
  }, [selected, settled]);

  return <div className="club-frame" ref={frame}>
    <img className="scene-photo" loading="lazy" src={slides[settled].src} alt={slides[selected].alt} />
    {selected !== settled && <PhotoStrips renderPhoto={() => <img alt="" src={slides[selected].src} />} />}
  </div>;
}
