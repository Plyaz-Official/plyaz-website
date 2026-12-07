"use client";

import { useEffect, useRef, useState } from "react";

/* Self-contained styles: themed through the studio tokens, with fallbacks so it also works bare. */
const CSS = `.word-drum{background:var(--color-text,#101315);color:var(--color-bg,#f5f3eb)}
.drum-shade{background:radial-gradient(55% 26% at 100% 52%,rgb(0 0 0/.55),transparent),linear-gradient(90deg,rgb(0 0 0/.5),rgb(0 0 0/.1) 70%),linear-gradient(0deg,rgb(0 0 0/.45),transparent 35%)}
.drum-window,.drum-titles{font:900 clamp(2.8rem,8vw,7.6rem)/1 var(--font-heading,system-ui);letter-spacing:-.035em;text-transform:uppercase}
.drum-window{border-color:color-mix(in srgb,currentColor 30%,transparent)}
.drum-titles button{color:inherit;text-transform:uppercase}
.drum-in{animation:drum-in .9s cubic-bezier(.22,1,.36,1) .08s both}
@keyframes drum-in{from{transform:translateY(calc(var(--dir,1)*135%))}to{transform:none}}
@media (prefers-reduced-motion:reduce){.drum-in{animation:none}}
.psl-btn{display:grid;place-items:center;width:44px;height:44px;border:1px solid color-mix(in srgb,currentColor 45%,transparent);border-radius:50%;transition:background .2s}
.psl-btn:hover{background:color-mix(in srgb,currentColor 15%,transparent)}`;

export type DrumItem = {
  src: string;
  alt: string;
  title: string;
  caption?: string;
};

type Props = {
  items: DrumItem[];
  /** How far apart the titles sit round the drum, in degrees. */
  spacing?: number;
  /**
   * "scroll": the page scroll turns the drum. The section sits in a taller run and sticks while the run passes,
   * so the drum never holds the wheel and the page always scrolls on past the last title (the landing uses this).
   * "free": the original behaviour, an endless drum turned by the wheel, a drag or a swipe while it fills the screen.
   */
  mode?: "scroll" | "free";
  /** Scroll per title in scroll mode, in svh. */
  stepSvh?: number;
  className?: string;
  label?: string;
  onChange?: (index: number) => void;
  detail?: import("react").ReactNode;
  requestedChapter?: {index: number} | null;
  controls?: import("react").ReactNode;
  hint?: string;
  touchHint?: string;
  prevLabel?: string;
  nextLabel?: string;
  showLabel?: (title: string) => string;
  countLabel?: (n: number, total: number, title: string) => string;
};

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const mod = (v: number, m: number) => ((v % m) + m) % m;

/** Ask the page's smooth scroller to move; fall back to native smooth scroll if nobody answers. */
function scrollPageTo(top: number) {
  const e = new CustomEvent("page:scrollto", { detail: { top }, cancelable: true });
  window.dispatchEvent(e);
  if (!e.defaultPrevented) window.scrollTo({ top, behavior: "smooth" });
}

/**
 * One screen where a drum of titles turns. The titles sit round a cylinder lying on its side: the one at the front
 * is sharp and bright between two hairlines, the rest tip away, dim and blur. Behind it the photos follow the drum:
 * the current one shrinks into the middle of the screen, uncovering the next one underneath; going back, the photo
 * grows out of the middle on top.
 */
export function WordDrum({
  items,
  spacing = 20,
  mode = "scroll",
  stepSvh = 55,
  className = "",
  label = "Titles. Use the arrow keys to turn the drum.",
  detail, onChange, controls, requestedChapter = null,
  hint = "",
  touchHint = "",
}: Props) {
  const run = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLElement>(null);
  const drum = useRef<HTMLDivElement>(null);
  const layerEls = useRef<(HTMLImageElement | null)[]>([]);
  const list = useRef(items);
  list.current = items;
  const settings = useRef({ spacing, mode });
  settings.current = { spacing, mode };
  const [active, setActive] = useState(0);
  useEffect(() => { onChange?.(active); }, [active, onChange]);

  const nav = useRef<{ step: (d: number) => void; to: (i: number) => void }>({ step: () => {}, to: () => {} });
  const n = items.length;
  const selection = useRef<(index: number | null) => void>(() => {});
  const scrolled = mode === "scroll";

  useEffect(() => {
    const el = host.current!;
    const box = drum.current!;
    const wrap = run.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bounded = settings.current.mode === "scroll";
    let pos = 0;
    let target = 0;
    let shown = 0;
    let moving = 0;
    let raf = 0;
    let fs = 16;
    let then = performance.now();
    let onScreen = false;
    let running = false;
    let held = false;
    const wake = () => {
      if (running || !onScreen) return;
      running = true;
      then = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const measure = () => {
      fs = parseFloat(getComputedStyle(box).fontSize) || 16;
      topInset = parseFloat(getComputedStyle(el).top) || 0;
      draw();
    };
    let idle = 0;
    const settle = () => {
      const base = Math.floor(target);
      const f = target - base;
      target = moving > 0 ? (f > 0.12 ? base + 1 : base) : moving < 0 ? (f < 0.88 ? base : base + 1) : Math.round(target);
      wake();
    };
    const settleSoon = (ms = 180) => {
      clearTimeout(idle);
      idle = window.setTimeout(settle, ms);
    };
    const nudge = (by: number) => {
      if (n < 2 || !by) return;
      moving = Math.sign(by);
      target += by;
      if (reduced) target = Math.round(target + (by > 0 ? 0.49 : -0.49));
      wake();
    };

    // Scroll mode: where in the run each title sits, and what the scroll asks for now.
    const runSpan = () => (wrap ? Math.max(1, wrap.offsetHeight - el.offsetHeight) : 1);
    let topInset = 0;
    const runTop = () => (wrap ? wrap.getBoundingClientRect().top + window.scrollY - topInset : 0);
    const fromScroll = () => {
      if (!wrap) return;
      const p = clamp((topInset - wrap.getBoundingClientRect().top) / runSpan(), 0, 1);
      const want = p * (n - 1);
      moving = Math.sign(want - target) || moving;
      target = want;
      clearTimeout(idle);
      wake();
    };
    const goTo = (i: number) => scrollPageTo(runTop() + (clamp(i, 0, n - 1) / Math.max(1, n - 1)) * runSpan() + 2);

    selection.current = (index) => {
      if (!bounded || index === null) return;
      const chapter = clamp(index, 0, n - 1);
      moving = Math.sign(chapter - pos);
      window.scrollTo({top: runTop() + chapter / Math.max(1, n - 1) * runSpan(), behavior: "instant"});
      // A button makes an explicit selection. Keep its caption and action stable
      // while the photograph animates, even when jumping several chapters.
      pos = target = chapter;
      draw();
    };

    nav.current = bounded
      ? { step: (d) => goTo(Math.round(target) + d), to: (i) => goTo(i) }
      : {
          step: (d) => {
            moving = d;
            target = Math.round(target) + d;
            wake();
          },
          to: (i) => {
            let d = mod(i - mod(Math.round(target), n), n);
            if (d > n / 2) d -= n;
            moving = Math.sign(d);
            target = Math.round(target) + d;
            wake();
          },
        };

    const draw = () => {
      const step = settings.current.spacing;
      const radius = (fs * 1.18) / ((step * Math.PI) / 180);
      [...box.children].forEach((node, i) => {
        const t = node as HTMLElement;
        let k = bounded ? i - pos : mod(i - pos, n);
        if (!bounded && k > n / 2) k -= n;
        const a = k * step;
        const off = Math.abs(a);
        if (off > 95) {
          t.style.visibility = "hidden";
          return;
        }
        t.style.visibility = "";
        t.style.transform = `translateY(-50%) translateZ(${(-radius).toFixed(1)}px) rotateX(${(-a).toFixed(2)}deg) translateZ(${radius.toFixed(1)}px)`;
        t.style.opacity = (Math.cos((Math.min(off, 90) * Math.PI) / 180) ** 1.6 * (off < step / 2 ? 1 : 0.6)).toFixed(3);
        t.style.filter = off < 1 ? "" : `blur(${Math.min(6, off * 0.1).toFixed(2)}px)`;
      });
      const at = Math.round(pos);
      while (crossed < at) photo(++crossed, 1);
      while (crossed > at) photo(--crossed, -1);
      const now = mod(crossed, n);
      if (now !== shown) {

        shown = now;
        setActive(now);
      }
    };

    // Photos on a pool of layers, so any number can be moving at once.
    const D = 640;
    const SHRINK = "cubic-bezier(0.5, 0, 0.3, 1)";
    const SHADOW = "0 24px 50px -24px rgb(0 0 0 / 0.35)";
    const MAX_LEAVE = 3;
    const MAX_GROW = 2;
    type Layer = { img: HTMLImageElement; role: "free" | "base" | "leave" | "grow" | "full"; item: number; anim: Animation | null; t: number };
    const layers: Layer[] = layerEls.current.filter(Boolean).map((img) => ({ img: img!, role: "free", item: -1, anim: null, t: 0 }));
    let seq = 0;
    let crossed = 0;
    // The effect can mount again while the DOM images stay in place (Strict Mode,
    // route restoration, or a media-query change). Restore the base frame after
    // the previous effect's cleanup hid every layer.
    layers.forEach(({ img }, i) => {
      img.style.visibility = i === 0 ? "visible" : "hidden";
      img.style.zIndex = i === 0 ? "1" : "";
      img.style.boxShadow = "";
      img.style.transform = "";
    });
    if (layers[0]) Object.assign(layers[0], { role: "base", item: 0, t: 0 });
    // Fetch the rest once the drum is near, not with the page.
    let fetched = false;
    const prefetch = () => {
      if (fetched) return;
      fetched = true;
      list.current.forEach((it) => {
        const im = new Image();
        im.src = it.src;
        im.decode().catch(() => {});
      });
    };
    const release = (L: Layer) => {
      L.anim?.cancel();
      L.anim = null;
      L.role = "free";
      L.img.style.visibility = "hidden";
      L.img.style.boxShadow = "";
      L.img.style.transform = "";
    };
    const take = (item: number) => {
      let L = layers.find((l) => l.role === "free");
      if (!L) L = layers.filter((l) => l.role === "leave").sort((x, y) => x.t - y.t)[0] ?? layers[0];
      L.anim?.cancel();
      L.anim = null;
      L.item = item;
      const src = list.current[item].src;
      if (L.img.dataset.src !== src) {
        L.img.src = src;
        L.img.dataset.src = src;
      }
      L.img.style.visibility = "";
      L.img.style.transform = "";
      L.t = ++seq;
      return L;
    };
    const scaleOf = (L: Layer) => {
      const m = getComputedStyle(L.img).transform;
      return m && m !== "none" ? new DOMMatrixReadOnly(m).a : 1;
    };
    const shrink = (L: Layer) => {
      const from = scaleOf(L);
      L.anim?.cancel();
      L.role = "leave";
      L.t = ++seq;
      L.img.style.zIndex = String(600 - (seq % 500));
      L.img.style.boxShadow = SHADOW;
      const a = L.img.animate({ transform: [`scale(${from.toFixed(4)})`, "scale(0)"] }, { duration: D * Math.max(0.35, from), easing: SHRINK, fill: "both" });
      L.anim = a;
      a.onfinish = () => {
        if (L.anim === a) release(L);
      };
      const leaving = layers.filter((l) => l.role === "leave").sort((x, y) => x.t - y.t);
      for (let k = 0; k < leaving.length - MAX_LEAVE; k++) release(leaving[k]);
    };
    const settleBase = () => {
      if (layers.some((l) => l.role === "grow")) return;
      const done = layers.filter((l) => l.role === "full" || l.role === "base").sort((x, y) => y.t - x.t);
      const top = done[0];
      if (!top) return;
      done.slice(1).forEach(release);
      top.role = "base";
      top.img.style.zIndex = "1";
      top.img.style.boxShadow = "";
    };
    const photo = (toAt: number, d: number) => {
      const to = mod(toAt, n);
      if (reduced) {
        layers.filter((l) => l.role !== "free").forEach(release);
        const B = take(to);
        B.role = "base";
        B.img.style.zIndex = "1";
        return;
      }
      if (d > 0) {
        layers
          .filter((l) => l.role === "grow" || l.role === "full" || l.role === "base")
          .sort((x, y) => (y.role === "base" ? -1 : x.role === "base" ? 1 : y.t - x.t))
          .forEach(shrink);
        const B = take(to);
        B.role = "base";
        B.img.style.zIndex = "1";
        B.img.style.boxShadow = "";
        const grow = B.img.animate({ transform: ["scale(1.1)", "scale(1)"] }, { duration: D, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" });
        B.anim = grow;
        grow.onfinish = () => {
          if (B.anim !== grow) return;
          grow.cancel();
          B.anim = null;
        };
      } else {
        const G = take(to);
        G.role = "grow";
        G.img.style.zIndex = String(900 + (seq % 90));
        G.img.style.boxShadow = SHADOW;
        const a = G.img.animate({ transform: ["scale(0)", "scale(1)"] }, { duration: D, easing: SHRINK, fill: "both" });
        G.anim = a;
        a.onfinish = () => {
          if (G.anim !== a) return;
          a.cancel();
          G.anim = null;
          G.role = "full";
          G.img.style.boxShadow = "";
          settleBase();
        };
        const growing = layers.filter((l) => l.role === "grow").sort((x, y) => x.t - y.t);
        if (growing.length > MAX_GROW) {
          const oldest = growing[0];
          oldest.anim?.cancel();
          oldest.anim = null;
          oldest.role = "full";
          oldest.img.style.transform = "";
          oldest.img.style.boxShadow = "";
          layers.filter((l) => (l.role === "base" || l.role === "full") && l.t < oldest.t).forEach(release);
        }
      }
    };

    function tick() {
      const now = performance.now();
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      pos += (target - pos) * (reduced ? 1 : 1 - Math.exp(-dt * (held ? 24 : 10)));
      const done = Math.abs(target - pos) < 0.0005 && (bounded || Number.isInteger(target));
      if (done) pos = target;
      draw();
      if (done || !onScreen) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(tick);
    }

    // Free mode only: drag, wheel. Scroll mode leaves both to the page.
    let hand: { x: number; y: number; from: number; id: number; last: number; t: number; v: number } | null = null;
    const PX = 230;
    const along = (e: PointerEvent) => {
      const dx = e.clientX - hand!.x;
      const dy = e.clientY - hand!.y;
      return Math.abs(dx) > Math.abs(dy) ? -dx : -dy;
    };
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || (e.target as Element).closest("button")) return;
      clearTimeout(idle);
      hand = { x: e.clientX, y: e.clientY, from: target, id: e.pointerId, last: 0, t: performance.now(), v: 0 };
    };
    const onMove = (e: PointerEvent) => {
      if (!hand || e.pointerId !== hand.id) return;
      const d = along(e);
      if (!held && Math.abs(d) < 6) return;
      if (!held) {
        held = true;
        try {
          el.setPointerCapture(e.pointerId);
        } catch {
          /* already released */
        }
      }
      const now = performance.now();
      hand.v = (d - hand.last) / Math.max(1, now - hand.t);
      hand.last = d;
      hand.t = now;
      moving = Math.sign(hand.v) || moving;
      target = hand.from + d / PX;
      if (reduced) target = Math.round(target);
      wake();
    };
    const onUp = (e: PointerEvent) => {
      const h = hand;
      hand = null;
      if (!h || e.pointerId !== h.id) return;
      const wasHeld = held;
      held = false;
      if (!wasHeld) return;
      target += clamp((h.v * 200) / PX, -3, 3);
      settle();
    };
    const onWheel = (e: WheelEvent) => {
      const delta = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode === 1 ? 16 : 1);
      const b = el.getBoundingClientRect();
      const fills = Math.abs(b.top) < 4 && b.bottom >= window.innerHeight - 4;
      if (!fills || !delta || n < 2) return;
      e.preventDefault();
      e.stopPropagation();
      nudge(delta / 450);
      settleSoon(reduced ? 60 : 180);
    };
    const onKey = (e: KeyboardEvent) => {
      const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
      if (!d || e.target !== el) return;
      e.preventDefault();
      nav.current.step(d);
    };

    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen) prefetch();
      wake();
    }, { rootMargin: "60% 0px" });
    io.observe(el);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    el.addEventListener("keydown", onKey);
    if (bounded) {
      window.addEventListener("scroll", fromScroll, { passive: true });
      fromScroll();
    } else {
      el.addEventListener("pointerdown", onDown);
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerup", onUp);
      el.addEventListener("pointercancel", onUp);
      el.addEventListener("wheel", onWheel, { passive: false });
    }
    return () => {
      cancelAnimationFrame(raf);
      layers.forEach(release);
      clearTimeout(idle);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", fromScroll);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("wheel", onWheel);
    };
  }, [n]);
  useEffect(() => selection.current(requestedChapter?.index ?? null), [requestedChapter, n]);

  const item = items[active];
  const stage = (
    <section
      ref={host}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label={label}
      className={`word-drum group/slider relative h-svh select-none overflow-hidden focus-visible:outline-none ${scrolled ? "sticky top-0" : "cursor-grab touch-none active:cursor-grabbing"} ${scrolled ? "" : className}`}
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="drum-photo-field absolute inset-0 isolate z-0 overflow-hidden [contain:strict]">
        {Array.from({ length: 7 }, (_, i) => (
          // eslint-disable-next-line @next/next/no-img-element -- layered by hand
          <img
            key={i}
            ref={(el) => {
              layerEls.current[i] = el;
            }}
            src={i === 0 ? items[0]?.src : undefined}
            data-src={i === 0 ? items[0]?.src : undefined}
            alt=""
            aria-hidden="true"
            draggable={false}
            loading={i === 0 ? "lazy" : undefined}
            className="absolute inset-0 size-full origin-center object-cover"
            style={{ visibility: i === 0 ? undefined : "hidden", zIndex: 1 }}
          />
        ))}
        <span role="img" aria-label={item.alt} className="sr-only" />
      </div>
      <div aria-hidden="true" className="drum-shade absolute inset-0 z-[100]" />
      <div aria-hidden="true" className="drum-window pointer-events-none absolute inset-x-[5vw] top-1/2 z-[101] h-[1.3em] -translate-y-1/2 border-y" />
      <div className="absolute inset-0 z-[102] [perspective:1100px]">
        <div ref={drum} className="drum-titles absolute left-[5vw] top-1/2 leading-none [transform-style:preserve-3d]">
          {items.map((it, i) => (
            <button
              key={i}
              type="button"
              tabIndex={-1}
              onClick={() => nav.current.to(i)}
              aria-hidden="true"
              data-active={i === active ? "" : undefined}
              className="absolute left-0 top-0 origin-center cursor-pointer whitespace-nowrap [backface-visibility:hidden] focus-visible:outline-none"
              style={{ transform: "translateY(-50%)" }}
            >
              {it.title}
            </button>
          ))}
        </div>
      </div>

      <p className="pointer-events-none absolute right-[5vw] top-[max(4vh,1.25rem)] z-[103] text-[13px] font-medium opacity-75">
        <span className="[@media(pointer:coarse)]:hidden">{hint}</span>
        <span className="hidden [@media(pointer:coarse)]:inline">{touchHint}</span>
      </p>

      <div className="story-overlay">
        <div className="story-detail" aria-live="polite">{detail ?? item.caption}</div>
        <div className="chapter-controls">
          {controls ?? items.map((chapter, i) => <button type="button" key={chapter.title}
            aria-current={i === active ? "step" : undefined}
            onClick={() => nav.current.to(i)}>{chapter.title}</button>)}
        </div>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-[4px] z-[1000] rounded-[2px] opacity-0 ring-2 ring-current group-focus-visible/slider:opacity-100" />
    </section>
  );

  if (!scrolled) return stage;
  return (
    <div ref={run} className={`word-drum-run relative ${className}`} style={{ height: `calc(var(--drum-height, 100svh) + ${(n - 1) * stepSvh}svh)` }}>
      {stage}
    </div>
  );
}

export default WordDrum;
