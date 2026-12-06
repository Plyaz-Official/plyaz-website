"use client";

import {useEffect, useRef} from "react";
import {usePathname, useRouter} from "next/navigation";

const destinations: Record<string, string> = {
  "/": "PLYAZ",
  "/how-it-works": "How PLYAZ works",
  "/partners": "Clubs & partners",
};

export function PageCurtain() {
  const router = useRouter();
  const path = usePathname();
  const curtain = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLSpanElement>(null);
  const onRoute = useRef<(path: string) => void>(() => {});
  const pending = useRef<{path: string; timer: number} | null>(null);

  useEffect(() => {
    const overlay = curtain.current;
    if (!overlay) return;
    const layers = Array.from(overlay.querySelectorAll<HTMLElement>("i"));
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
      overlay!.removeAttribute("data-ready");
      leaving = false;
    }

    function click(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey || reduce.matches || !(event.target instanceof Element)) return;
      const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.target || anchor.hasAttribute("download")) return;
      const destination = new URL(anchor.href);
      if (destination.origin !== location.origin || destination.search || destination.hash ||
        destination.pathname === location.pathname || !destinations[destination.pathname]) return;
      if (!layers[0]?.animate) return;
      event.preventDefault();
      if (leaving || pending.current) return;
      leaving = true;
      if (title.current) title.current.textContent = destinations[destination.pathname];
      overlay!.hidden = false;
      animations = layers.map((layer, index) => layer.animate(
        [{transform: "translateY(101%)"}, {transform: "translateY(0)"}],
        {duration: 190, delay: index * 20, easing: "cubic-bezier(.7,0,.2,1)", fill: "both"},
      ));
      closeTimer = window.setTimeout(() => {
        overlay!.setAttribute("data-ready", "");
        pending.current = {path: destination.pathname, timer: window.setTimeout(reset, 540)};
        router.push(destination.pathname);
      }, 230);
    }

    function reveal(path: string) {
      if (pending.current?.path !== path) return;
      clearTimeout(pending.current.timer);
      overlay!.removeAttribute("data-ready");
      animations.forEach(animation => animation.cancel());
      animations = layers.map((layer, index) => layer.animate(
        [{transform: "translateY(0)"}, {transform: "translateY(-101%)"}],
        {duration: 270, delay: index * 24, easing: "cubic-bezier(.75,0,.2,1)", fill: "both"},
      ));
      const heading = document.querySelector<HTMLElement>("main h1");
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({preventScroll: true});
      }
      pending.current.timer = window.setTimeout(reset, 318);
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
    <i/><i/><i/><span ref={title}/>
  </div>;
}
