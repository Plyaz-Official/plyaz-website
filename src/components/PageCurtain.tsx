"use client";

import { BrandLockup } from "./BrandLockup";
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

const destinations = new Set(["/", "/how-it-works", "/partners", "/plans-and-fees", "/insights"]);

const routeLabels: Record<string, string> = {
  "/": "00 / KICK-OFF",
  "/how-it-works": "01 / HOW IT WORKS",
  "/partners": "02 / CLUBS & PARTNERS",
  "/plans-and-fees": "03 / PLANS & FEES",
  "/insights": "04 / INSIGHTS",
};

export function PageCurtain() {
  const router = useRouter();
  const path = usePathname();
  const curtain = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const onRoute = useRef<(path: string) => void>(() => {});
  const pending = useRef<{ path: string; timer: number } | null>(null);

  useEffect(() => {
    const overlay = curtain.current;
    const wordmark = mark.current;
    if (!overlay || !wordmark) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let closeTimer = 0;
    let leaving = false;
    let animations: Animation[] = [];

    function reset() {
      clearTimeout(closeTimer);
      if (pending.current) clearTimeout(pending.current.timer);
      pending.current = null;
      animations.forEach(animation => animation.cancel());
      animations = [];
      overlay!.hidden = true;
      leaving = false;
    }

    function click(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        reduce.matches ||
        !(event.target instanceof Element)
      ) {
        return;
      }
      const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.target || anchor.hasAttribute("download")) return;
      const destination = new URL(anchor.href);
      if (
        destination.origin !== location.origin ||
        destination.search ||
        destination.pathname === location.pathname ||
        !destinations.has(destination.pathname)
      ) {
        return;
      }
      if (!overlay!.animate) return;
      event.preventDefault();
      if (leaving || pending.current) return;
      leaving = true;
      if (labelRef.current) {
        labelRef.current.textContent = routeLabels[destination.pathname] ?? "PLYAZ";
      }
      overlay!.hidden = false;
      const ease = "cubic-bezier(.22, 1, .36, 1)";
      animations = [
        overlay!.animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }], {
          duration: 235,
          fill: "both",
          easing: ease,
        }),
        wordmark!.animate(
          [
            { transform: "translateX(-22px)", opacity: 0 },
            { transform: "translateX(0)", opacity: 1 },
          ],
          { duration: 220, fill: "both", easing: ease },
        ),
      ];
      const targetHref = destination.pathname + destination.hash;
      closeTimer = window.setTimeout(() => {
        pending.current = { path: destination.pathname, timer: window.setTimeout(reset, 520) };
        router.push(targetHref);
      }, 240);
    }

    function reveal(nextPath: string) {
      if (pending.current?.path !== nextPath) return;
      clearTimeout(pending.current.timer);
      animations.forEach(animation => animation.cancel());
      animations = [
        overlay!.animate([{ clipPath: "inset(0)" }, { clipPath: "inset(0 0 0 100%)" }], {
          duration: 350,
          fill: "both",
          easing: "cubic-bezier(.76, 0, .24, 1)",
        }),
        wordmark!.animate(
          [
            { transform: "translateX(0)", opacity: 1 },
            { transform: "translateX(32px)", opacity: 0 },
          ],
          { duration: 335, fill: "both", easing: "cubic-bezier(.6, 0, .22, 1)" },
        ),
      ];
      const heading = document.querySelector<HTMLElement>("main h1");
      if (heading && !location.hash) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
      pending.current.timer = window.setTimeout(reset, 360);
    }

    document.addEventListener("click", click);
    onRoute.current = reveal;
    window.addEventListener("popstate", reset);
    reduce.addEventListener("change", reset);
    return () => {
      reset();
      document.removeEventListener("click", click);
      onRoute.current = () => {};
      window.removeEventListener("popstate", reset);
      reduce.removeEventListener("change", reset);
    };
  }, [router]);

  useEffect(() => {
    onRoute.current(path);
  }, [path]);

  return (
    <div className="page-curtain" ref={curtain} hidden aria-hidden="true">
      <div className="curtain-edge" />
      <div className="curtain-mark" ref={mark}>
        <BrandLockup light />
        <span className="curtain-route-label" ref={labelRef} />
      </div>
    </div>
  );
}
