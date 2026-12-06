"use client";

import {BrandLockup} from "./BrandLockup";
import {useEffect, useRef} from "react";
import {usePathname, useRouter} from "next/navigation";

const destinations = new Set(["/", "/how-it-works", "/partners", "/plans-and-fees"]);

export function PageCurtain() {
  const router = useRouter();
  const path = usePathname();
  const curtain = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const onRoute = useRef<(path: string) => void>(() => {});
  const pending = useRef<{path: string; timer: number} | null>(null);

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
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey || reduce.matches || !(event.target instanceof Element)) return;
      const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.target || anchor.hasAttribute("download")) return;
      const destination = new URL(anchor.href);
      if (destination.origin !== location.origin || destination.search || destination.hash ||
        destination.pathname === location.pathname || !destinations.has(destination.pathname)) return;
      if (!overlay!.animate) return;
      event.preventDefault();
      if (leaving || pending.current) return;
      leaving = true;
      overlay!.hidden = false;
      const ease = "cubic-bezier(.22,1,.36,1)";
      animations = [
        overlay!.animate([{clipPath: "inset(0 100% 0 0)"}, {clipPath: "inset(0)"}], {duration: 240, fill: "both", easing: ease}),
        wordmark!.animate([{transform: "translateX(-24px)", opacity: 0}, {transform: "translateX(0)", opacity: 1}], {duration: 225, fill: "both", easing: ease}),
      ];
      closeTimer = window.setTimeout(() => {
        pending.current = {path: destination.pathname, timer: window.setTimeout(reset, 540)};
        router.push(destination.pathname);
      }, 245);
    }

    function reveal(path: string) {
      if (pending.current?.path !== path) return;
      clearTimeout(pending.current.timer);
      animations.forEach(animation => animation.cancel());
      animations = [
        overlay!.animate([{clipPath: "inset(0)"}, {clipPath: "inset(0 0 0 100%)"}], {duration: 365, fill: "both", easing: "cubic-bezier(.76,0,.24,1)"}),
        wordmark!.animate([{transform: "translateX(0)", opacity: 1}, {transform: "translateX(35px)", opacity: 0}], {duration: 350, fill: "both", easing: "cubic-bezier(.6,0,.22,1)"}),
      ];
      const heading = document.querySelector<HTMLElement>("main h1");
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({preventScroll: true});
      }
      pending.current.timer = window.setTimeout(reset, 370);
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

  return <div className="page-curtain" ref={curtain} hidden aria-hidden="true">
    <div className="curtain-mark" ref={mark}><BrandLockup light /></div>
  </div>;
}
