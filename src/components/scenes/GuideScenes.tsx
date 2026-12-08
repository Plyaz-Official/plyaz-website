"use client";

import {useRef, useState} from "react";
import {perspectives, ProductSample, samples} from "./samples";
import {useScene} from "./use-scene";
import {Arrow} from "../ui/scene-arrow";
import "./scenes.css";

const loadFlow = () => import("../ui/coverflow-carousel").then(module => module.CoverflowCarousel);
const views = ["Feed", "Messages", "Wallet"] as const;
const descriptions = [
  "The player shares Saturday’s match clip. Anyone following can watch, comment or react.",
  "A scout watches the clip, then sends a training invite with the trial details attached.",
  "Fans cover the trip to the trial. When the milestone is met, the payout goes to the player’s wallet.",
];
const slides = samples.map((sample, index) => ({
  src: perspectives[index].src, alt: perspectives[index].alt, title: sample.name,
  content: <ProductSample index={index} full/>,
}));

export function GuideScenes() {
  const {host, scene: Carousel} = useScene(loadFlow, "(min-width: 768px) and (prefers-reduced-motion: no-preference)");
  const [index, setIndex] = useState(0);
  const [swipeIndex, setSwipeIndex] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  function selectSwipe(next: number) {
    const element = track.current;
    if (element) element.scrollTo({left: (element.children[next] as HTMLElement).offsetLeft, behavior: "instant"});
  }
  return <div className="guide-scenes" ref={host}>
    {Carousel ? <><Carousel slides={slides} loop={false} rotate={18} depth={0.2} gap={0.08} showNavigation showPagination navigationLabels={views}
      cardWidth="clamp(280px, 31vw, 360px)" label="Product examples" onSelect={setIndex}/>
      <p key={index} className="guide-scene-caption" aria-live="polite">{descriptions[index]}</p></> :
      <><div ref={track} className="guide-track" aria-label="Product examples" tabIndex={0}
        onScroll={() => { const node = track.current; if (node) setSwipeIndex(Array.from(node.children).reduce((best, child, i) => Math.abs((child as HTMLElement).offsetLeft - node.scrollLeft) < Math.abs((node.children[best] as HTMLElement).offsetLeft - node.scrollLeft) ? i : best, 0)); }}>
        {samples.map((sample, i) => <div key={sample.label} data-active={i === swipeIndex ? "" : undefined}><ProductSample index={i} full/><p>{descriptions[i]}</p></div>)}
      </div>
      <div className="example-select guide-mobile-select" aria-label="Product views">{views.map((view, i) => <button key={view} type="button" aria-pressed={i === swipeIndex} onClick={() => selectSwipe(i)}>{view}</button>)}</div>
      <div className="guide-track-controls">{[-1, 1].map(d => <button key={d} type="button"
        aria-label={d < 0 ? "Previous product example" : "Next product example"}
        disabled={swipeIndex + d < 0 || swipeIndex + d >= samples.length} onClick={() => selectSwipe(swipeIndex+d)}>
        <Arrow direction={d < 0 ? "left" : "right"}/>
      </button>)}</div><noscript><style>{".guide-track-controls,.guide-mobile-select{display:none!important}"}</style></noscript></>}
  </div>;
}
