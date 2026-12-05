"use client";

import { useEffect, useState } from "react";
import { roleList } from "@/data/launch";
import s from "./launch.module.css";

type RoleSlug = (typeof roleList)[number]["slug"];
function hashRole() {
  return roleList.find((role) => location.hash === "#role-" + role.slug)?.slug;
}

export function Roles() {
  const [active, setActive] = useState<RoleSlug>("athlete");
  const [previous, setPrevious] = useState<RoleSlug>("athlete");
  useEffect(() => {
    const sync = () => setActive(hashRole() ?? "athlete");
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  async function choose(
    event: React.MouseEvent<HTMLAnchorElement>,
    slug: RoleSlug,
  ) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    if (location.hash !== "#role-" + slug)
      history.pushState(null, "", "#role-" + slug);
    setPrevious(active);
    setActive(slug);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      const { animate } = await import("framer-motion");
      const panel = document.getElementById("role-" + slug);
      if (panel && hashRole() === slug) {
        const copy = panel.querySelector("h3")?.parentElement;
        if (copy)
          animate(
            copy,
            { rotateX: [-12, 0], y: [6, 0], opacity: [0.55, 1] },
            { duration: 0.32 },
          );
        panel
          .querySelectorAll<HTMLElement>("[data-role-strip]")
          .forEach((strip, index) => {
            animate(
              strip,
              {
                clipPath: [
                  `inset(0 ${100 - index * 25}% 0 ${index * 25}%)`,
                  `inset(0 ${75 - index * 25}% 0 ${index * 25}%)`,
                ],
              },
              { duration: 0.48, delay: index * 0.04 },
            );
          });
      }
    } catch {
      /* CSS and ordinary links also support the role selector. */
    }
  }

  return (
    <section id="roles" className={s.roles}>
      <div className="wrap">
        <h2 className={s.heading}>
          Your place in <em className="accent">football.</em>
        </h2>
        <nav className={s.roleNav} aria-label="Choose your football role">
          {roleList.map((role) => (
            <a
              key={role.slug}
              href={"#role-" + role.slug}
              aria-current={active === role.slug ? "true" : undefined}
              onClick={(event) => choose(event, role.slug)}
            >
              {role.name}
            </a>
          ))}
        </nav>
        <div className={s.panels}>
          {roleList.map((role) => (
            <article
              key={role.slug}
              id={"role-" + role.slug}
              className={s.panel}
              data-active={role.slug === active}
            >
              <div className={s.panelCopy}>
                <h3>{role.headline}</h3>
                <p>{role.action}</p>
                <p>{role.money}</p>
                <p>
                  <strong>Start here.</strong> {role.start}
                </p>
                <a
                  className={s.textLink}
                  href={"/how-it-works#role-" + role.slug}
                >
                  Read the {role.name.toLowerCase()} guide{" "}
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="role-stack">
                <img
                  alt=""
                  width="900"
                  height="660"
                  loading="lazy"
                  src={
                    "/media/" +
                    (role.slug === active
                      ? roleList.find((item) => item.slug === previous)!.image
                      : role.image) +
                    ".webp"
                  }
                />
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    data-role-strip
                    style={{
                      backgroundImage: `url(/media/${role.image}.webp)`,
                      clipPath: `inset(0 ${75 - i * 25}% 0 ${i * 25}%)`,
                    }}
                  />
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
