"use client";

import {useEffect, useRef, useState} from "react";
import {usePathname, useRouter} from "next/navigation";
import {urls} from "@/data/launch";

export function Masthead({links}: {links: string[][]}) {
  const path = usePathname();
  const router = useRouter();
  const menu = useRef<HTMLDetailsElement>(null);
  const nav = useRef<HTMLElement>(null);
  const [fragment, setFragment] = useState("");

  useEffect(() => {
    function sync() { setFragment(location.hash); }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [path]);

  const current = links.some(([, href]) => href === path + fragment) ? path + fragment : path;
  useEffect(() => {
    const row = nav.current;
    if (!row) return;
    function position() {
      const active = row!.querySelector<HTMLElement>("[aria-current]");
      row!.style.setProperty("--current-left", `${active?.offsetLeft ?? 0}px`);
      row!.style.setProperty("--current-width", `${active?.offsetWidth ?? 0}px`);
    }
    position();
    const observer = new ResizeObserver(position);
    observer.observe(row);
    return () => observer.disconnect();
  }, [current]);

  useEffect(() => {
    const details = menu.current;
    if (!details) return;
    const summary = details.querySelector<HTMLElement>("summary")!;
    const media = matchMedia("(max-width: 1023px)");

    function toggle() {
      document.documentElement.classList.toggle("menu-open", details!.open && media.matches);
      if (details!.open) details!.querySelector<HTMLAnchorElement>("nav a")?.focus();
    }
    function keyboard(event: KeyboardEvent) {
      if (!details!.open) return;
      if (event.key === "Escape") {
        details!.open = false;
        summary.focus();
      }
      if (event.key === "Tab") {
        const controls = [summary, ...Array.from(details!.querySelectorAll<HTMLElement>("nav a"))];
        const next = (controls.indexOf(document.activeElement as HTMLElement) + (event.shiftKey ? -1 : 1) + controls.length) % controls.length;
        event.preventDefault();
        controls[next].focus();
      }
    }
    const resize = () => { if (!media.matches) details.open = false; };
    details.addEventListener("toggle", toggle);
    document.addEventListener("keydown", keyboard);
    media.addEventListener("change", resize);
    return () => {
      details.removeEventListener("toggle", toggle);
      document.removeEventListener("keydown", keyboard);
      media.removeEventListener("change", resize);
      document.documentElement.classList.remove("menu-open");
    };
  }, []);

  const items = links.map(([name, href]) => <a href={href} key={href}
    aria-current={current === href ? "page" : undefined}
    onPointerEnter={() => {if (!href.includes("#") && href !== "/insights") router.prefetch(href);}}
    >{name}</a>);

  return <header className="mast"><div className="wrap mast-inner">
    <a className="logo" href="/" aria-label="PLYAZ home" aria-current={path === "/" ? "page" : undefined}>PLYAZ<span>.</span></a>
    <nav ref={nav} className="desktop-nav" aria-label="Primary">{items}</nav>
    <div className="mast-actions">
      <a className="button nav-join" href={urls.signup}>Join PLYAZ</a>
      <details className="mobile-nav" ref={menu}>
        <summary aria-label="Navigation menu"><i/><i/></summary>
        <nav aria-label="Mobile" onClick={event => {
          if (event.target instanceof Element && event.target.closest("a") && menu.current) menu.current.open = false;
        }}>{items}<a href={urls.campaigns}>Back a player</a></nav>
      </details>
    </div>
  </div></header>;
}
