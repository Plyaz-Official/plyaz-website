"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { BrandLockup } from "./BrandLockup";
import { roleList, signupUrl, urls, type RoleSlug } from "@/data/launch";

const validRoles = new Set<string>(roleList.map(r => r.slug));

export function Masthead({ links }: { links: string[][] }) {
  const path = usePathname();
  const router = useRouter();
  const menu = useRef<HTMLDetailsElement>(null);
  const [fragment, setFragment] = useState("");
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function sync() {
      setFragment(location.hash);
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [path]);

  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        setProgress(Math.min(1, Math.max(0, y / max)));
        const menuOpen = menu.current?.open ?? false;
        setScrolled(y > 40);
        let nextHidden = false;
        if (menuOpen || y < 120) {
          nextHidden = false;
        } else if (y > lastY + 8) {
          nextHidden = true;
        } else if (y < lastY - 8) {
          nextHidden = false;
        } else {
          nextHidden = document.documentElement.dataset.mastHidden === "true";
        }
        setHidden(nextHidden);
        document.documentElement.dataset.mastHidden = nextHidden ? "true" : "false";
        lastY = y;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      delete document.documentElement.dataset.mastHidden;
    };
  }, [path]);

  const hashRole = fragment.startsWith("#role-") ? fragment.slice(6) : "";
  const activeRole: RoleSlug | undefined = validRoles.has(hashRole)
    ? (hashRole as RoleSlug)
    : path === "/partners" || fragment === "#club-plans"
      ? "club"
      : fragment === "#creator-plans" || fragment === "#plan-creator-premium"
        ? "athlete"
        : fragment === "#plan-agent-premium"
          ? "agent"
          : fragment === "#plan-scout-premium"
            ? "scout"
            : undefined;

  const joinHref = signupUrl(activeRole);
  const joinLabel = activeRole === "club" ? "Join as a club" : "Join PLYAZ";

  const current = links.some(([, href]) => href === path + fragment) ? path + fragment : path;
  useEffect(() => {
    const details = menu.current;
    if (!details) return;
    const summary = details.querySelector<HTMLElement>("summary")!;
    const media = matchMedia("(max-width: 960px)");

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
        const next =
          (controls.indexOf(document.activeElement as HTMLElement) + (event.shiftKey ? -1 : 1) + controls.length) %
          controls.length;
        event.preventDefault();
        controls[next].focus();
      }
    }
    const resize = () => {
      if (!media.matches) details.open = false;
    };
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

  const items = links.map(([name, href]) => (
    <a
      href={href}
      key={href}
      aria-current={current === href ? "page" : undefined}
      onPointerEnter={() => {
        if (!href.includes("#")) router.prefetch(href);
      }}
    >
      {name}
    </a>
  ));

  return (
    <header className={`mast${hidden ? " mast-hidden" : ""}${scrolled ? " mast-scrolled" : ""}`}>
      <div className="wrap mast-inner">
        <nav className="desktop-nav mast-primary" aria-label="Primary">
          {items.slice(0, 3)}
        </nav>
        <a className="mast-logo" href="/" aria-label="PLYAZ home" aria-current={path === "/" ? "page" : undefined}>
          <BrandLockup />
        </a>
        <div className="mast-actions">
          <nav className="desktop-nav" aria-label="Editorial">
            {items.slice(3)}
          </nav>
          <a className="button nav-join" href={joinHref}>
            {joinLabel}
          </a>
        </div>
        <details className="mobile-nav" ref={menu}>
          <summary aria-label="Navigation menu">
            <i />
            <i />
          </summary>
          <nav
            aria-label="Mobile"
            onClick={event => {
              if (event.target instanceof Element && event.target.closest("a") && menu.current) menu.current.open = false;
            }}
          >
            <span className="mobile-nav-clock" aria-hidden="true">00′ → 90′</span>
            {links.map(([name, href], idx) => (
              <a
                href={href}
                key={href}
                aria-current={current === href ? "page" : undefined}
              >
                <span className="mobile-nav-num">{String(idx + 1).padStart(2, "0")}</span>
                <span>{name}</span>
              </a>
            ))}
            <a className="mobile-nav-cta" href={joinHref}>{joinLabel} ↗</a>
          </nav>
        </details>
      </div>
      {path !== "/" && (
        <div className="mast-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
      )}
    </header>
  );
}
