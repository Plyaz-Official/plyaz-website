"use client";

import { useRef, useState } from "react";
import { guideFeatureSamples, ProductSample } from "./samples";
import { useScene } from "./use-scene";
import { Arrow } from "../ui/scene-arrow";
import "./scenes.css";

const loadFlow = () => import("../ui/coverflow-carousel").then(module => module.CoverflowCarousel);
const views = ["Feed", "Messages", "Wallet"] as const;
const slides = guideFeatureSamples.map(sample => ({
  src: sample.src,
  alt: sample.alt,
  title: sample.name,
  content: <ProductSample card={sample} src={sample.src} full />,
}));

export function GuideScenes() {
  const { host, scene: Carousel } = useScene(loadFlow, "(min-width: 768px) and (prefers-reduced-motion: no-preference)");
  const [index, setIndex] = useState(0);
  const [swipeIndex, setSwipeIndex] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  function selectSwipe(next: number) {
    const element = track.current;
    if (element) element.scrollTo({ left: (element.children[next] as HTMLElement).offsetLeft, behavior: "instant" });
  }

  return (
    <div className="guide-scenes" ref={host}>
      {Carousel ? (
        <>
          <Carousel
            slides={slides}
            loop={false}
            rotate={18}
            depth={0.2}
            gap={0.08}
            showNavigation
            showPagination
            navigationLabels={views}
            cardWidth="clamp(280px, 31vw, 360px)"
            label="Product examples"
            onSelect={setIndex}
          />
          <p key={index} className="guide-scene-caption" aria-live="polite">
            {guideFeatureSamples[index].description}
          </p>
        </>
      ) : (
        <>
          <div
            ref={track}
            className="guide-track"
            aria-label="Product examples"
            tabIndex={0}
            onScroll={() => {
              const node = track.current;
              if (node) {
                setSwipeIndex(
                  Array.from(node.children).reduce(
                    (best, child, i) =>
                      Math.abs((child as HTMLElement).offsetLeft - node.scrollLeft) <
                      Math.abs((node.children[best] as HTMLElement).offsetLeft - node.scrollLeft)
                        ? i
                        : best,
                    0,
                  ),
                );
              }
            }}
          >
            {guideFeatureSamples.map((sample, i) => (
              <div key={sample.label} data-active={i === swipeIndex ? "" : undefined}>
                <ProductSample card={sample} src={sample.src} full />
                <p>{sample.description}</p>
              </div>
            ))}
          </div>
          <div className="example-select guide-mobile-select" aria-label="Product views">
            {views.map((view, i) => (
              <button key={view} type="button" aria-pressed={i === swipeIndex} onClick={() => selectSwipe(i)}>
                {view}
              </button>
            ))}
          </div>
          <div className="guide-track-controls">
            {[-1, 1].map(d => (
              <button
                key={d}
                type="button"
                aria-label={d < 0 ? "Previous product example" : "Next product example"}
                disabled={swipeIndex + d < 0 || swipeIndex + d >= guideFeatureSamples.length}
                onClick={() => selectSwipe(swipeIndex + d)}
              >
                <Arrow direction={d < 0 ? "left" : "right"} />
              </button>
            ))}
          </div>
          <noscript>
            <style>{".guide-track-controls,.guide-mobile-select{display:none!important}"}</style>
          </noscript>
        </>
      )}
    </div>
  );
}
