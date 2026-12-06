"use client";
// Adapted for Racha: token colours, an onSelect callback, translatable labels.

import * as React from "react";
import { Arrow } from "./scene-arrow";

const cn = (...values: (string | undefined)[]) => values.filter(Boolean).join(" ");

/* Self-contained styles: themed through the studio tokens, with fallbacks so it also works bare. */
const CSS = `.cf-frame:focus-visible{outline:3px solid currentColor;outline-offset:-3px}
.cf-nav{position:absolute;top:50%;z-index:200;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--color-bg,#fff);color:var(--color-text,#101315);box-shadow:0 6px 20px rgb(0 0 0/.25);transform:translateY(-50%);transition:transform .25s cubic-bezier(.16,1,.3,1)}
.cf-nav:hover{transform:translateY(-50%) scale(1.08)}`;

const useIsoLayoutEffect = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

export interface CoverflowSlide {
  content?: React.ReactNode;
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  meta?: { label: string; value: string }[];
}

export interface CoverflowCarouselProps {
  slides: CoverflowSlide[];
  /** Degrees the first neighbour tilts. */
  rotate?: number;
  /** How far the first neighbour recedes, as a fraction of card width. */
  depth?: number;
  /** Viewer distance as a multiple of card width; smaller is a wider lens. */
  perspective?: number;
  /** Exponent on distance. Below 1 the rake eases off as cards travel out. */
  falloff?: number;
  /** Opacity lost per step from the centre. */
  fade?: number;
  /** Any CSS length. Everything else is derived from it, so the rake scales. */
  cardWidth?: string;
  /** Space between cards, as a fraction of card width. */
  gap?: number;
  loop?: boolean;
  initialIndex?: number;
  showCaption?: boolean;
  showPagination?: boolean;
  navigationLabels?: readonly string[];
  showNavigation?: boolean;
  /** Names the carousel for assistive tech. */
  label?: string;
  prevLabel?: string;
  nextLabel?: string;
  goToLabel?: (index: number) => string;
  /** Fires whenever the centred card changes. */
  onSelect?: (index: number) => void;
  className?: string;
  cardClassName?: string;
}

export function CoverflowCarousel({
  slides,
  rotate = 44,
  depth = 0.6,
  perspective = 3,
  falloff = 0.56,
  fade = 0.1,
  cardWidth = "clamp(148px, 22vw, 260px)",
  gap = 0.05,
  loop = true,
  initialIndex = 0,
  showCaption = false,
  showPagination = false,
  navigationLabels,
  showNavigation = false,
  label = "Cover carousel",
  prevLabel = "Previous slide",
  nextLabel = "Next slide",
  goToLabel = (i) => `Go to slide ${i + 1}`,
  onSelect,
  className,
  cardClassName,
}: CoverflowCarouselProps) {
  const count = slides.length;

  const frameRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  /** Fractional card index at the centre. The single source of truth. */
  const posRef = React.useRef(initialIndex);
  /** Where the current settle is headed, so a keypress mid-flight is not swallowed. */
  const targetRef = React.useRef(initialIndex);
  const widthRef = React.useRef(0);
  const rafRef = React.useRef<number | null>(null);
  const dragRef = React.useRef<{ id: number; x: number; pos: number; v: number; t: number; moved: boolean } | null>(null);

  const [selected, setSelected] = React.useState(initialIndex);
  const onSelectRef = React.useRef(onSelect);
  onSelectRef.current = onSelect;
  React.useEffect(() => {
    onSelectRef.current?.(selected);
  }, [selected]);

  const indexAt = React.useCallback((pos: number) => ((Math.round(pos) % count) + count) % count, [count]);

  // Paint straight to the DOM: sixty state updates a second would re-render every card.
  const paint = React.useCallback(() => {
    const width = widthRef.current;
    if (!width) return;
    const pitch = width * (1 + gap);
    const pos = posRef.current;

    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      // Fold the distance the shorter way round the ring: the whole looping mechanism, no cloned nodes.
      let offset = index - pos;
      if (loop) {
        offset = ((offset % count) + count) % count;
        if (offset > count / 2) offset -= count;
      }
      const distance = Math.abs(offset);
      const ramp = Math.pow(distance, falloff);
      // Capped short of edge-on so a far card never turns its back.
      const tilt = Math.min(rotate * ramp, 82) * Math.sign(offset);
      card.style.transform =
        `translateX(calc(-50% + ${offset * pitch}px)) ` + `translateZ(${-depth * width * ramp}px) rotateY(${-tilt}deg)`;
      // A card teleports across the ring at half a turn out, so it has to be gone by then.
      const edge = loop ? Math.min(1, Math.max(0, count / 2 - distance)) : 1;
      card.style.opacity = String(Math.max(0, 1 - fade * distance) * edge);
      card.style.zIndex = String(100 - Math.round(distance));
    });
  }, [count, depth, fade, falloff, gap, loop, rotate]);

  const settle = React.useCallback(
    (target: number) => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      targetRef.current = target;
      setSelected(indexAt(target));
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        posRef.current = target;
        paint();
        rafRef.current = null;
        return;
      }
      const step = () => {
        const remaining = target - posRef.current;
        if (Math.abs(remaining) < 0.0004) {
          posRef.current = target;
          paint();
          rafRef.current = null;
          return;
        }
        // Exponential ease-out, not a spring.
        posRef.current += remaining * 0.16;
        paint();
        rafRef.current = requestAnimationFrame(step);
      };
      rafRef.current = requestAnimationFrame(step);
    },
    [indexAt, paint],
  );

  const clamp = React.useCallback((pos: number) => (loop ? pos : Math.max(0, Math.min(count - 1, pos))), [count, loop]);

  const goTo = React.useCallback(
    (index: number) => {
      const target = loop ? index + Math.round((targetRef.current - index) / count) * count : index;
      settle(clamp(target));
    },
    [clamp, count, loop, settle],
  );

  const nudge = React.useCallback((by: number) => settle(clamp(Math.round(targetRef.current) + by)), [clamp, settle]);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    targetRef.current = posRef.current;
    dragRef.current = { id: event.pointerId, x: event.clientX, pos: posRef.current, v: 0, t: performance.now(), moved: false };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    const pitch = widthRef.current * (1 + gap);
    if (!pitch) return;
    if (!drag.moved && Math.abs(event.clientX - drag.x) > 4) {
      drag.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (!drag.moved) return;
    const now = performance.now();
    const previous = posRef.current;
    posRef.current = clamp(drag.pos - (event.clientX - drag.x) / pitch);
    drag.v = ((posRef.current - previous) / Math.max(now - drag.t, 1)) * 1000;
    drag.t = now;
    const index = indexAt(posRef.current);
    if (index !== selected) setSelected(index);
    paint();
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    dragRef.current = null;
    if (!drag.moved) {
      // A tap on a side card brings it to the centre.
      const card = (event.target as Element).closest<HTMLElement>("[data-cf-index]");
      if (card) goTo(Number(card.dataset.cfIndex));
      else settle(clamp(Math.round(posRef.current)));
      return;
    }
    // Let a flick carry, but never more than two cards.
    const carried = Math.max(-2, Math.min(2, drag.v * 0.18));
    settle(clamp(Math.round(posRef.current + carried)));
  };

  // Card width drives pitch, depth and perspective, so it is the only thing worth measuring.
  useIsoLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const measure = () => {
      const card = cardRefs.current[0];
      if (!card) return;
      widthRef.current = card.offsetWidth;
      paint();
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [paint]);

  React.useEffect(
    () => () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    },
    [],
  );

  const active = slides[selected];

  return (
    <div
      className={cn("w-full", className)}
      style={{ ["--cf-card" as string]: cardWidth }}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="relative">
        <div
          ref={frameRef}
          tabIndex={0}
          data-cursor-drag=""
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              nudge(-1);
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              nudge(1);
            }
          }}
          // Vertical padding keeps the drop shadows clear of the overflow clip.
          className="cf-frame cursor-grab overflow-hidden py-10 outline-none active:cursor-grabbing"
          style={{ perspective: `calc(var(--cf-card) * ${perspective})`, touchAction: "pan-y" }}
        >
          <div className="relative select-none" style={{ height: "var(--cf-card)", transformStyle: "preserve-3d" }}>
            {slides.map((slide, index) => (
              <div
                key={index}
                data-cf-index={index}
                ref={(node) => {
                  cardRefs.current[index] = node;
                }}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} / ${count}`}
                aria-hidden={index !== selected}
                className={cn(
                  "absolute left-1/2 top-0 aspect-square overflow-hidden bg-bg-3 shadow-xl will-change-transform",
                  cardClassName,
                )}
                style={{ width: "var(--cf-card)" }}
              >
                {slide.content ?? <img src={slide.src} alt={slide.alt} draggable={false} className="h-full w-full select-none object-cover" />}
              </div>
            ))}
          </div>
        </div>

        {showNavigation && (
          <>
            <button type="button" aria-label={prevLabel} disabled={!loop && selected === 0} onClick={() => nudge(-1)} className="cf-nav left-3">
              <Arrow direction="left" size={18} />
            </button>
            <button type="button" aria-label={nextLabel} disabled={!loop && selected === count - 1} onClick={() => nudge(1)} className="cf-nav right-3">
              <Arrow size={18} />
            </button>
          </>
        )}
      </div>

      {showCaption && active?.title && (
        <div key={selected} className="mt-2 flex flex-col items-center px-6 duration-300 animate-in fade-in" aria-live="polite">
          <p className="text-[15px] font-semibold tracking-tight">{active.title}</p>
          {active.subtitle && <p className="mt-1 text-[13px] opacity-70">{active.subtitle}</p>}
          {active.meta && active.meta.length > 0 && (
            <dl className="mt-10 w-full max-w-[230px] text-[12px]">
              {active.meta.map((row) => (
                <div key={row.label} className="flex justify-between py-[5px]">
                  <dt className="opacity-70">{row.label}</dt>
                  <dd className="font-medium">{row.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      )}

      {showPagination && (
        <div className={navigationLabels ? "example-select" : "mt-6 flex items-center justify-center gap-2"} aria-label="Product views">
          {slides.map((_, index) => (
            <button key={index} type="button" aria-label={navigationLabels?.[index] ?? goToLabel(index)}
              aria-pressed={index === selected} onClick={() => goTo(index)}
              className={navigationLabels ? undefined : cn("cf-dot", index === selected ? "opacity-100" : "opacity-30")}>
              {navigationLabels?.[index]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
