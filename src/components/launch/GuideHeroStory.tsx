"use client";

import { useEffect, useRef, useState } from "react";
import { samples } from "@/components/scenes/samples";
import "./guide-hero-story.css";

const labels = ["Feed", "Messages", "Wallet"] as const;
const heroCards = samples.slice(0, 3);
const nodeCoords = [
  { cx: 24, cy: 72 },
  { cx: 199, cy: 43 },
  { cx: 378, cy: 45 },
] as const;

export function GuideHeroStory() {
  const host = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [{ moment, tick }, setFrame] = useState({ moment: 0, tick: 0 });
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer = 0;
    const update = () => {
      const next = visible && document.visibilityState === "visible" && !reduced.matches;
      setPlaying(next);
      if (reduced.matches) setFrame({ moment: 0, tick: 23 });
      window.clearInterval(timer);
      if (next) {
        timer = window.setInterval(
          () =>
            setFrame(frame =>
              frame.tick < 23
                ? { moment: frame.moment, tick: frame.tick + 1 }
                : { moment: (frame.moment + 1) % heroCards.length, tick: 0 },
            ),
          125,
        );
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        update();
      },
      { threshold: 0.15 },
    );
    if (host.current) observer.observe(host.current);
    reduced.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (playing && moment === 0) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [playing, moment]);

  const progress = Math.min(1, tick / 19);
  const funded = tick >= 18;

  return (
    <div ref={host} className="guide-hero-story" data-playing={playing}>
      <p className="sr-only">
        Three connected steps: Saturday’s 00:24 match clip in the feed, a scout’s trial invitation with Trial details.pdf attached, and €60 of €60 travel funding completed in the wallet.
      </p>
      <div className="guide-hero-story-top" aria-hidden="true">
        <span>CLIP → CONVERSATION → FUNDING</span>
        <span>0{moment + 1} / 03</span>
      </div>

      <svg className="guide-pass-line" viewBox="0 0 400 96" preserveAspectRatio="none" aria-hidden="true">
        <path d="M24 72 C95 16 132 84 199 43 S310 12 378 45" />
        {nodeCoords.map((pt, index) => (
          <circle
            key={index}
            cx={pt.cx}
            cy={pt.cy}
            r={index === moment ? 4.5 : 2.8}
            data-active={index === moment ? "true" : undefined}
          />
        ))}
      </svg>

      <div className="guide-hero-stack" aria-hidden="true">
        {heroCards.map((sample, index) => {
          const offset = (index - moment + heroCards.length) % heroCards.length;
          return (
            <div key={sample.name} className="guide-hero-card" data-offset={offset}>
              <div className="guide-hero-card-head">
                <span>0{index + 1} / {labels[index]}</span>
                <span>PLYAZ</span>
              </div>
              <strong>{sample.name}</strong>

              {index === 0 && (
                <>
                  <div className="guide-hero-clip">
                    <video
                      ref={videoRef}
                      src="/media/next-game-wide.mp4"
                      poster="/media/next-game-poster.webp"
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                    <span className="guide-clip-telemetry">1ST TOUCH · TURN</span>
                  </div>
                  <div className="guide-hero-card-foot">
                    <span>Match footage</span>
                    <b className="guide-hero-timecode">00:{String(Math.round(progress * 24)).padStart(2, "0")}</b>
                  </div>
                </>
              )}

              {index === 1 && (
                <>
                  <p className="guide-typed">
                    {sample.line.slice(0, Math.max(1, Math.round(progress * sample.line.length)))}
                    <i aria-hidden="true" />
                  </p>
                  <div className="guide-hero-attachment" data-visible={tick > 8}>
                    <span>PDF</span> Trial details.pdf
                  </div>
                </>
              )}

              {index === 2 && (
                <>
                  <p>{sample.line}</p>
                  <div className="guide-hero-meter">
                    <span style={{ width: `${Math.round(progress * 100)}%` }} />
                  </div>
                  <div className="guide-hero-card-foot">
                    <span className="guide-hero-funded" data-pop={funded ? "true" : undefined}>
                      {funded ? "✓ Milestone funded" : "Travel milestone"}
                    </span>
                    <b>€{Math.round(progress * 60)} of €60</b>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      <div className="guide-hero-story-bottom" aria-hidden="true">
        {labels.map((label, index) => (
          <button
            key={label}
            type="button"
            tabIndex={-1}
            data-active={index === moment}
            onClick={() => setFrame({ moment: index, tick: 19 })}
          >
            0{index + 1} {label}
          </button>
        ))}
      </div>
    </div>
  );
}
