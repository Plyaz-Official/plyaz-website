"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { urls } from "@/data/launch";

export function Masthead({ links }: { links: string[][] }) {
  const path = usePathname();
  const mast = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const header = mast.current,
      details = menu.current;
    if (!header || !details) return;
    function progress() {
      const length = document.documentElement.scrollHeight - innerHeight;
      header!.style.setProperty(
        "--page-progress",
        String(length > 0 ? Math.min(1, Math.max(0, scrollY / length)) : 0),
      );
      header!.toggleAttribute("data-scrolled", scrollY > 8);
    }
    function dismiss(event: KeyboardEvent) {
      if (event.key === "Escape" && details!.open) {
        details!.open = false;
        details!.querySelector("summary")?.focus();
      }
    }
    function outside(event: PointerEvent) {
      if (!header!.contains(event.target as Node)) details!.open = false;
    }
    progress();
    const observer = new ResizeObserver(progress);
    observer.observe(document.body);
    window.addEventListener("scroll", progress, { passive: true });
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", outside);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", progress);
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);
  const items = links.map(([name, href]) => (
    <a href={href} key={href} aria-current={path === href ? "page" : undefined}>
      {name}
    </a>
  ));
  return (
    <header className="mast" ref={mast}>
      <div className="wrap mast-inner">
        <a className="logo" href="/" aria-label="PLYAZ home">
          PLYAZ<span>.</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary">
          {items}
        </nav>
        <a className="nav-back" href={urls.campaigns}>
          Back a player
        </a>
        <a className="button nav-join" href={urls.signup}>
          Join PLYAZ
        </a>
        <details className="mobile-nav" ref={menu}>
          <summary aria-label="Navigation menu">
            <i />
            <i />
          </summary>
          <nav
            aria-label="Mobile"
            onClick={() => {
              if (menu.current) menu.current.open = false;
            }}
          >
            {items}
            <a href={urls.campaigns}>Back a player</a>
          </nav>
        </details>
      </div>
      <span className="mast-progress" aria-hidden="true" />
    </header>
  );
}
