"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import gsap from "gsap";

function useGSAP(
  callback: () => void | (() => void),
  options?: {
    dependencies?: unknown[];
    scope?: { current: Element | null } | Element | null;
  },
) {
  const deps = options?.dependencies ?? [];
  const scope = options?.scope;
  const ctxRef = useRef<gsap.Context | null>(null);
  const cleanupRef = useRef<(() => void) | undefined>(undefined);

  useLayoutEffect(() => {
    const el =
      scope && typeof scope === "object" && "current" in scope
        ? scope.current
        : (scope as Element | null);
    ctxRef.current = gsap.context(() => {}, el ?? undefined);
    return () => {
      ctxRef.current?.revert();
      ctxRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    if (!ctxRef.current) return;
    cleanupRef.current?.();
    const ret = ctxRef.current.add(callback);
    cleanupRef.current = typeof ret === "function" ? ret : undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

const STRIP_COUNT = 10;
const REVEAL_DURATION = 0.5;
const STRIP_STAGGER = 0.036;
const ZOOM_DURATION = 0.85;
const ZOOM_FROM = 1.18;
const PROGRESS_DURATION = 0.75;

export type StripSlide = {
  src: string;
  title: string;
  alt?: string;
  chapter?: string;
};

export type ParallaxStripSliderProps = {
  slides: readonly StripSlide[];
  selected?: number;
  onSelect?: (index: number) => void;
  className?: string;
  stripCount?: number;
  revealDuration?: number;
  stripStagger?: number;
  zoomFrom?: number;
  zoomDuration?: number;
  showProgressBar?: boolean;
  showCounter?: boolean;
  showControls?: boolean;
  minimalOverlay?: boolean;
  accentColor?: string;
  backgroundColor?: string;
};

type TransitionDirection = "next" | "prev";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false)
  );
}

export function ParallaxStripSlider({
  slides,
  selected,
  onSelect,
  className = "",
  stripCount = STRIP_COUNT,
  revealDuration = REVEAL_DURATION,
  stripStagger = STRIP_STAGGER,
  zoomFrom = ZOOM_FROM,
  zoomDuration = ZOOM_DURATION,
  showProgressBar = true,
  showCounter = true,
  showControls = true,
  minimalOverlay = false,
  accentColor = "#ffa132",
  backgroundColor = "#050505",
}: ParallaxStripSliderProps) {
  const [current, setCurrent] = useState(selected ?? 0);
  const [incoming, setIncoming] = useState<number | null>(null);
  const [caption, setCaption] = useState(selected ?? 0);
  const [direction, setDirection] = useState<TransitionDirection>("next");
  const [isCoarsePointer, setIsCoarsePointer] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const stripsRef = useRef<HTMLDivElement[]>([]);
  const zoomRef = useRef<HTMLDivElement[]>([]);
  const isAnimating = useRef(false);

  const cursorRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const isInside = useRef(false);
  const mouse = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });

  const total = slides.length;

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const update = () => setIsCoarsePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const triggerSlide = useCallback(
    (next: number, transitionDirection: TransitionDirection) => {
      if (next === current || total < 2) return;
      isAnimating.current = true;
      setDirection(transitionDirection);
      setIncoming(next);
    },
    [current, total],
  );

  // Sync controlled `selected` prop (e.g. Mon / Thu / Sat buttons)
  useEffect(() => {
    if (selected === undefined || selected === current || selected === incoming) return;
    triggerSlide(selected, selected > current ? "next" : "prev");
  }, [selected, current, incoming, triggerSlide]);

  const onNext = useCallback(() => {
    const next = (current + 1) % total;
    if (onSelect) onSelect(next);
    else triggerSlide(next, "next");
  }, [current, total, onSelect, triggerSlide]);

  const onPrev = useCallback(() => {
    const prev = (current - 1 + total) % total;
    if (onSelect) onSelect(prev);
    else triggerSlide(prev, "prev");
  }, [current, total, onSelect, triggerSlide]);

  useGSAP(
    () => {
      if (incoming === null) return;

      const strips = stripsRef.current.slice(0, stripCount).filter(Boolean);
      const zooms = zoomRef.current.slice(0, stripCount).filter(Boolean);
      if (!strips.length) return;
      const isPrevious = direction === "prev";
      const orderedStrips = isPrevious ? [...strips].reverse() : strips;

      if (prefersReducedMotion()) {
        setCaption(incoming);
        setCurrent(incoming);
        setIncoming(null);
        isAnimating.current = false;
        return;
      }

      const settle = () => {
        setCaption(incoming);
        setCurrent(incoming);
        setIncoming(null);
        isAnimating.current = false;
      };

      const tl = gsap.timeline({ onComplete: settle });

      tl.fromTo(
        orderedStrips,
        { clipPath: isPrevious ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" },
        {
          clipPath: isPrevious ? "inset(0 0 0 0%)" : "inset(0 0% 0 0)",
          duration: revealDuration,
          ease: "power3.out",
          stagger: stripStagger,
        },
        0,
      );

      tl.fromTo(
        zooms,
        { scale: zoomFrom },
        { scale: 1, duration: zoomDuration, ease: "power3.out" },
        0,
      );

      if (progressRef.current) {
        tl.to(
          progressRef.current,
          { scaleX: (incoming + 1) / total, duration: PROGRESS_DURATION, ease: "power3.inOut" },
          0,
        );
      }

      tl.add(() => setCaption(incoming), 0.32);
    },
    {
      dependencies: [incoming, direction, stripCount, revealDuration, stripStagger, zoomFrom, zoomDuration],
      scope: rootRef,
    },
  );

  // Flipping circular directional cursor
  useEffect(() => {
    if (!showControls || isCoarsePointer || prefersReducedMotion()) return;
    const cursor = cursorRef.current;
    const l1 = line1Ref.current;
    const l2 = line2Ref.current;
    if (!cursor || !l1 || !l2) return;

    gsap.set(cursor, { xPercent: -50, yPercent: -50, opacity: 0, scale: 0.6 });
    gsap.set(l1, { transformOrigin: "100% 50%", xPercent: -50, yPercent: -50, y: -1.5, rotation: 45, x: 4 });
    gsap.set(l2, { transformOrigin: "100% 50%", xPercent: -50, yPercent: -50, y: 1.5, rotation: -45, x: 4 });

    let currentSide: "left" | "right" = "right";
    let rafId: number | null = null;

    const handleMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      mouse.current.x = x;
      mouse.current.y = y;

      const rect = rootRef.current?.getBoundingClientRect();
      const isOut = !rect || x <= rect.left || y <= rect.top || x >= rect.right || y >= rect.bottom;

      if (isOut) {
        if (isInside.current) {
          isInside.current = false;
          gsap.to(cursor, { opacity: 0, scale: 0.6, duration: 0.2, ease: "power3.inOut" });
        }
        return;
      }

      if (!isInside.current) {
        pos.current.x = x;
        pos.current.y = y;
        gsap.set(cursor, { x, y });
        gsap.to(cursor, { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out" });
        isInside.current = true;
      }

      const nextSide = x < rect.left + rect.width / 2 ? "left" : "right";
      if (nextSide !== currentSide) {
        currentSide = nextSide;
        gsap.to(l1, { rotation: nextSide === "left" ? 135 : 45, x: nextSide === "left" ? -6 : 4, duration: 0.3, ease: "power3.inOut" });
        gsap.to(l2, { rotation: nextSide === "left" ? -135 : -45, x: nextSide === "left" ? -6 : 4, duration: 0.3, ease: "power3.inOut" });
      }
    };

    const render = () => {
      pos.current.x += (mouse.current.x - pos.current.x) * 0.16;
      pos.current.y += (mouse.current.y - pos.current.y) * 0.16;
      gsap.set(cursor, { x: pos.current.x, y: pos.current.y });
      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", handleMove);
    render();
    return () => {
      window.removeEventListener("mousemove", handleMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [showControls, isCoarsePointer]);

  const activeSlide = slides[caption] ?? slides[0];

  const renderStrips = (slide: StripSlide) => {
    const width = 100 / stripCount;
    return Array.from({ length: stripCount }, (_, i) => (
      <div
        key={i}
        ref={el => {
          if (el) stripsRef.current[i] = el;
        }}
        className="absolute inset-y-0 overflow-hidden"
        style={{
          left: `${i * width}%`,
          width: `${width}%`,
          marginLeft: i === 0 ? 0 : "-0.5px",
          paddingLeft: i === 0 ? 0 : "0.5px",
        }}
      >
        <div
          className="absolute inset-y-0"
          style={{ left: `-${i * 100}%`, width: `${stripCount * 100}%` }}
        >
          <div
            ref={el => {
              if (el) zoomRef.current[i] = el;
            }}
            className="relative h-full w-full will-change-transform"
          >
            <img
              src={slide.src}
              alt=""
              draggable={false}
              className="absolute inset-0 h-full w-full select-none object-cover"
              style={{ filter: "contrast(1.04) saturate(0.94)" }}
            />
          </div>
        </div>
      </div>
    ));
  };

  return (
    <div
      ref={rootRef}
      style={{ backgroundColor }}
      className={`parallax-strip-slider relative aspect-[16/10] w-full overflow-hidden ${className}`}
    >
      <div className="absolute inset-0">
        <img
          src={slides[current].src}
          alt={slides[current].alt ?? slides[current].title}
          draggable={false}
          className="absolute inset-0 h-full w-full select-none object-cover"
          style={{ filter: "contrast(1.04) saturate(0.94)" }}
        />
      </div>

      {incoming !== null && (
        <div className="absolute inset-0">{renderStrips(slides[incoming])}</div>
      )}

      <div
        className="pointer-events-none absolute inset-0 z-[5]"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.42) 0%, transparent 32%, rgba(0,0,0,0.72) 100%)",
        }}
      />

      {showControls && total > 1 && (
        <div
          className="absolute inset-0 z-20"
          style={{ cursor: isCoarsePointer ? "pointer" : "none" }}
          onClick={e => {
            if (isAnimating.current) return;
            const rect = e.currentTarget.getBoundingClientRect();
            if (e.clientX < rect.left + rect.width / 2) onPrev();
            else onNext();
          }}
        />
      )}

      {showProgressBar && (
        <div
          className="pointer-events-none absolute inset-x-5 top-5 z-10 h-[2px]"
          style={{ backgroundColor: "rgba(255,255,255,0.22)" }}
        >
          <div
            ref={progressRef}
            className="h-full w-full origin-left"
            style={{
              transform: `scaleX(${(caption + 1) / total})`,
              background: "var(--gradient-mkt)",
            }}
          />
        </div>
      )}

      <div className="pointer-events-none absolute inset-x-5 bottom-4 z-10 flex items-end justify-between gap-4">
        {!minimalOverlay ? (
          <div>
            {activeSlide.chapter && (
              <span
                className="block font-mono text-[10px] font-bold tracking-[0.14em] uppercase"
                style={{ color: accentColor }}
              >
                {activeSlide.chapter}
              </span>
            )}
            <span className="mt-0.5 block font-display text-2xl font-extrabold tracking-tight text-white uppercase sm:text-3xl">
              {activeSlide.title}
            </span>
          </div>
        ) : (
          <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-white/75 uppercase">
            CLICK LEFT / RIGHT TO STEP
          </span>
        )}

        {showCounter && (
          <span className="font-mono text-xs font-semibold tracking-widest text-white/80">
            {String(caption + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        )}
      </div>

      {showControls && total > 1 && !isCoarsePointer && (
        <div ref={cursorRef} className="pointer-events-none fixed left-0 top-0 z-[100]">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-full shadow-xl"
            style={{ background: "var(--gradient-mkt)" }}
          >
            <div className="relative h-5 w-5">
              <span ref={line1Ref} className="absolute left-1/2 top-1/2 h-[2px] w-3 bg-black" />
              <span ref={line2Ref} className="absolute left-1/2 top-1/2 h-[2px] w-3 bg-black" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ParallaxStripSlider;
