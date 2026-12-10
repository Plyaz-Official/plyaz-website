"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const useIsoLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

export interface CoverflowSlide {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  badge?: string;
  content?: React.ReactNode;
  meta?: { label: string; value: string }[];
  cta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export interface CoverflowCarouselProps {
  slides: CoverflowSlide[];
  rotate?: number;
  depth?: number;
  perspective?: number;
  falloff?: number;
  fade?: number;
  cardWidth?: string;
  gap?: number;
  loop?: boolean;
  showCaption?: boolean;
  showPagination?: boolean;
  showNavigation?: boolean;
  navigationLabels?: readonly string[];
  label?: string;
  className?: string;
  cardClassName?: string;
  selectedIndex?: number;
  onChange?: (index: number) => void;
  onSelect?: (index: number) => void;
}

export function CoverflowCarousel({
  slides,
  rotate = 42,
  depth = 0.58,
  perspective = 3.2,
  falloff = 0.56,
  fade = 0.14,
  cardWidth = "clamp(190px, 24vw, 310px)",
  gap = 0.06,
  loop = true,
  showCaption = true,
  showPagination = true,
  showNavigation = true,
  label = "Cover carousel",
  className,
  cardClassName,
  selectedIndex,
  onChange,
  onSelect,
}: CoverflowCarouselProps) {
  const count = slides.length;

  const frameRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const posRef = React.useRef(selectedIndex ?? 0);
  const targetRef = React.useRef(selectedIndex ?? 0);
  const widthRef = React.useRef(0);
  const rafRef = React.useRef<number | null>(null);
  const dragRef = React.useRef<{
    id: number;
    x: number;
    pos: number;
    v: number;
    t: number;
    moved: boolean;
  } | null>(null);

  const [selected, setSelected] = React.useState(selectedIndex ?? 0);

  const indexAt = React.useCallback(
    (pos: number) => ((Math.round(pos) % count) + count) % count,
    [count],
  );

  const paint = React.useCallback(() => {
    const width = widthRef.current;
    if (!width) return;
    const pitch = width * (1 + gap);
    const pos = posRef.current;

    cardRefs.current.forEach((card, index) => {
      if (!card) return;

      let offset = index - pos;
      if (loop) {
        offset = ((offset % count) + count) % count;
        if (offset > count / 2) offset -= count;
      }

      const distance = Math.abs(offset);
      const ramp = Math.pow(distance, falloff);
      const tilt = Math.min(rotate * ramp, 82) * Math.sign(offset);

      card.style.transform =
        `translateX(calc(-50% + ${offset * pitch}px)) ` +
        `translateZ(${-depth * width * ramp}px) rotateY(${-tilt}deg)`;

      const edge = loop ? Math.min(1, Math.max(0, count / 2 - distance)) : 1;
      card.style.opacity = String(Math.max(0, 1 - fade * distance) * edge);
      card.style.zIndex = String(100 - Math.round(distance));
    });
  }, [count, depth, fade, falloff, gap, loop, rotate]);

  const settle = React.useCallback(
    (target: number) => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      targetRef.current = target;
      const nextIdx = indexAt(target);
      setSelected(nextIdx);
      onChange?.(nextIdx);
      onSelect?.(nextIdx);

      const step = () => {
        const remaining = target - posRef.current;
        if (Math.abs(remaining) < 0.0004) {
          posRef.current = target;
          paint();
          rafRef.current = null;
          return;
        }
        posRef.current += remaining * 0.16;
        paint();
        rafRef.current = requestAnimationFrame(step);
      };
      rafRef.current = requestAnimationFrame(step);
    },
    [indexAt, onChange, onSelect, paint],
  );

  const clamp = React.useCallback(
    (pos: number) => (loop ? pos : Math.max(0, Math.min(count - 1, pos))),
    [count, loop],
  );

  const goTo = React.useCallback(
    (index: number) => {
      const target = loop
        ? index + Math.round((targetRef.current - index) / count) * count
        : index;
      settle(clamp(target));
    },
    [clamp, count, loop, settle],
  );

  const nudge = React.useCallback(
    (by: number) => settle(clamp(Math.round(targetRef.current) + by)),
    [clamp, settle],
  );

  React.useEffect(() => {
    if (selectedIndex === undefined || selectedIndex === selected) return;
    const target = loop
      ? selectedIndex + Math.round((targetRef.current - selectedIndex) / count) * count
      : selectedIndex;
    settle(clamp(target));
  }, [selectedIndex, selected, loop, count, clamp, settle]);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    event.currentTarget.setPointerCapture(event.pointerId);
    targetRef.current = posRef.current;
    dragRef.current = {
      id: event.pointerId,
      x: event.clientX,
      pos: posRef.current,
      v: 0,
      t: performance.now(),
      moved: false,
    };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;

    const pitch = widthRef.current * (1 + gap);
    if (!pitch) return;

    if (Math.abs(event.clientX - drag.x) > 5) drag.moved = true;

    const now = performance.now();
    const previous = posRef.current;
    posRef.current = clamp(drag.pos - (event.clientX - drag.x) / pitch);
    drag.v = ((posRef.current - previous) / Math.max(now - drag.t, 1)) * 1000;
    drag.t = now;

    const index = indexAt(posRef.current);
    if (index !== selected) {
      setSelected(index);
      onChange?.(index);
    }
    paint();
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    dragRef.current = null;
    const carried = Math.max(-2, Math.min(2, drag.v * 0.18));
    settle(clamp(Math.round(posRef.current + carried)));
  };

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
      <div className="relative">
        <div
          ref={frameRef}
          tabIndex={0}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={event => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              nudge(-1);
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              nudge(1);
            }
          }}
          className="cursor-grab overflow-hidden py-8 outline-none active:cursor-grabbing"
          style={{
            perspective: `calc(var(--cf-card) * ${perspective})`,
            touchAction: "pan-y",
          }}
        >
          <div
            className="relative select-none"
            style={{
              height: "var(--cf-card)",
              transformStyle: "preserve-3d",
            }}
          >
            {slides.map((slide, index) => (
              <div
                key={slide.title ?? index}
                ref={node => {
                  cardRefs.current[index] = node;
                }}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${count}`}
                onClick={() => {
                  if (!dragRef.current?.moved && index !== selected) goTo(index);
                }}
                className={cn(
                  "absolute left-1/2 top-0 aspect-square overflow-hidden rounded-xl border border-white/15 bg-[#111] shadow-[0_26px_54px_rgba(0,0,0,0.65)] will-change-transform",
                  index === selected && "border-[#ffa132]/65",
                  cardClassName,
                )}
                style={{ width: "var(--cf-card)" }}
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  draggable={false}
                  className="h-full w-full select-none object-cover"
                  style={{ filter: "contrast(1.05) saturate(0.92)" }}
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.18) 55%, rgba(0,0,0,0.82) 100%)",
                  }}
                />
                {slide.badge && (
                  <span className="pointer-events-none absolute left-3.5 top-3.5 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-[#ffa132] uppercase backdrop-blur-sm">
                    {slide.badge}
                  </span>
                )}
                {slide.title && (
                  <span className="pointer-events-none absolute bottom-3.5 left-4 right-4 font-display text-2xl font-extrabold tracking-tight text-white uppercase">
                    {slide.title}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {showNavigation && (
          <>
            <button
              type="button"
              aria-label="Previous role"
              onClick={() => nudge(-1)}
              className="absolute left-2 top-1/2 z-[200] flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white backdrop-blur transition hover:border-[#ffa132] hover:text-[#ffa132]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next role"
              onClick={() => nudge(1)}
              className="absolute right-2 top-1/2 z-[200] flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white backdrop-blur transition hover:border-[#ffa132] hover:text-[#ffa132]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {showPagination && (
        <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.title ?? index}
              type="button"
              aria-label={`Select ${slide.title ?? `slide ${index + 1}`}`}
              aria-current={index === selected ? "true" : undefined}
              onClick={() => goTo(index)}
              className={cn(
                "rounded-full border px-3 py-1 font-mono text-[11px] font-semibold tracking-wider uppercase transition",
                index === selected
                  ? "border-[#ffa132] bg-[#ffa132] text-black"
                  : "border-white/18 bg-transparent text-white/70 hover:border-white/40 hover:text-white",
              )}
            >
              {slide.title ?? String(index + 1).padStart(2, "0")}
            </button>
          ))}
        </div>
      )}

      {showCaption && active?.title && (
        <div
          key={selected}
          className="mx-auto mt-7 max-w-2xl rounded-xl border border-white/12 bg-[#111111] p-6 text-left"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/12 pb-3.5">
            <h3 className="m-0 text-2xl font-bold tracking-tight text-white">
              {active.title}
            </h3>
            {active.subtitle && (
              <p className="m-0 text-sm text-white/75">{active.subtitle}</p>
            )}
          </div>

          {active.meta && active.meta.length > 0 && (
            <dl className="m-0 mt-4 grid gap-3">
              {active.meta.map(row => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1 border-b border-white/8 pb-3 last:border-b-0 last:pb-0 sm:grid-cols-[120px_1fr] sm:gap-4"
                >
                  <dt className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#ffa132] uppercase">
                    {row.label}
                  </dt>
                  <dd className="m-0 text-sm leading-relaxed text-white/86">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {(active.cta || active.secondaryCta) && (
            <div className="mt-5 flex flex-wrap items-center gap-4 pt-1">
              {active.cta && (
                <a className="button hot" href={active.cta.href}>
                  {active.cta.label} <span aria-hidden="true">↗</span>
                </a>
              )}
              {active.secondaryCta && (
                <a
                  className="text-sm font-semibold text-white/85 underline underline-offset-4 hover:text-[#ffa132]"
                  href={active.secondaryCta.href}
                >
                  {active.secondaryCta.label}
                </a>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
