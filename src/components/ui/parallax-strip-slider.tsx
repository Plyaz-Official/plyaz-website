"use client";

// The Racha studio's four-strip adaptation of Hyperiux Vault's parallax wipe.
// Each incoming strip crops the same full frame and reveals from its leading edge.
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Arrow } from "./scene-arrow";

export type ParallaxSlide = { src: string; title: string; alt: string };
type Props = { slides: ParallaxSlide[]; onChange: (index: number) => void };

export function ParallaxStripSlider({slides, onChange}: Props) {
  const [current, setCurrent] = useState(0);
  const [incoming, setIncoming] = useState<{index: number; direction: number} | null>(null);
  const frame = useRef<HTMLDivElement>(null);
  const stripCount = 4;
  useLayoutEffect(() => {
    if (!incoming || !frame.current) return;
    const strips = Array.from(frame.current.querySelectorAll<HTMLElement>(".photo-strip"));
    const reverse = incoming.direction < 0;
    const timeline = gsap.timeline({onComplete: () => {
      setCurrent(incoming.index);
      setIncoming(null);
      onChange(incoming.index);
    }});
    timeline.fromTo(reverse ? strips.reverse() : strips,
      {clipPath: reverse ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)"},
      {clipPath: "inset(0 0% 0 0%)", duration: .5, ease: "power3.out", stagger: .04});
    timeline.fromTo(strips.map(strip => strip.firstElementChild),
      {scale: 1.12}, {scale: 1, duration: .7, ease: "power3.out"}, 0);
    return () => { timeline.kill(); };
  }, [incoming, onChange]);

  function step(direction: number) {
    if (!incoming) setIncoming({index: (current + direction + slides.length) % slides.length, direction});
  }
  return <div className="club-frame" ref={frame} aria-label="Club scenes" role="region"
    onKeyDown={event => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        step(event.key === "ArrowRight" ? 1 : -1);
      }
    }}>
    <img className="scene-photo" src={slides[current].src} alt={slides[current].alt}/>
    {incoming && Array.from({length: stripCount}, (_, i) => <div key={i} aria-hidden="true" className="photo-strip"
      style={{left: (i * 100 / stripCount) + "%", width: (100 / stripCount) + "%"}}>
      <img alt="" src={slides[incoming.index].src} style={{left: (-i * 100) + "%", width: (100 * stripCount) + "%"}}/>
    </div>)}
    <div className="club-controls">{[-1,1].map(direction => <button type="button" key={direction}
      aria-label={direction < 0 ? "Previous club scene" : "Next club scene"} onClick={() => step(direction)}>
      <Arrow direction={direction < 0 ? "left" : "right"}/>
    </button>)}</div>
  </div>;
}
