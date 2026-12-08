"use client";

import { useEffect, useRef, useState } from "react";
import { roleList, signupUrl, urls } from "@/data/launch";
import { ScriptAccent } from "@/components/ScriptAccent";
import { perspectives, ProductSample } from "./samples";
import { useScene } from "./use-scene";
import "./scenes.css";

const loadDrum = () => import("../ui/word-drum").then(module => module.WordDrum);
const orderedRoles = ["athlete", "scout", "fan", "club", "agent", "ambassador"] as const;
const lineup = orderedRoles.map((slug, index) => {
  const role = roleList.find(item => item.slug === slug)!;
  const story = perspectives[index];
  return {
    ...role,
    title: role.name,
    src: story?.src ?? `/media/${role.image}.webp`,
    alt: story?.alt ?? "",
    caption: story?.caption ?? role.headline,
    href: slug === "fan" ? urls.campaigns : slug === "club" ? "/partners" : signupUrl(slug),
    guideHref: `/how-it-works#role-${slug}`,
    cta: slug === "fan" ? "Browse campaigns" : slug === "club" ? "Explore clubs" : `Join as ${slug === "athlete" || slug === "agent" || slug === "ambassador" ? `an ${role.name.toLowerCase()}` : `a ${role.name.toLowerCase()}`}`,
  };
});

function RoleDetail({ index }: { index: number }) {
  const role = lineup[index];
  return (
    <div className="lineup-detail" data-story="">
      <p className="lineup-caption">{role.caption}</p>
      <ProductSample index={index} />
      <p className="lineup-action">{role.action}</p>
      <div className="lineup-cta-row">
        <a className="button hot" href={role.href}>
          {role.cta} <span aria-hidden="true">↗</span>
        </a>
        <a className="lineup-guide-link" href={role.guideHref}>
          {role.name} guide
        </a>
      </div>
    </div>
  );
}

export function SaturdayStory() {
  const { host, scene: Drum } = useScene(loadDrum, "(min-height: 540px) and (prefers-reduced-motion: no-preference)");
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<{ index: number } | null>(null);
  const rail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function restore() {
      const next = lineup.findIndex(role => location.hash === `#role-${role.slug}`);
      setChoice(next < 0 ? null : { index: next });
      if (next >= 0) {
        setIndex(next);
        const track = rail.current;
        const card = track?.children[next] as HTMLElement | undefined;
        if (track && card) track.scrollLeft = card.offsetLeft;
      }
    }
    restore();
    window.addEventListener("hashchange", restore);
    return () => window.removeEventListener("hashchange", restore);
  }, []);

  const choose = (event: React.MouseEvent<HTMLAnchorElement>, next: number) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const picker = event.currentTarget.closest("details");
    if (picker) {
      picker.open = false;
      picker.querySelector("summary")?.focus({ preventScroll: true });
    }
    const hash = `#role-${lineup[next].slug}`;
    if (location.hash !== hash) history.pushState(null, "", hash);
    setChoice({ index: next });
    setIndex(next);
    const track = rail.current;
    const card = track?.children[next] as HTMLElement | undefined;
    if (track && card) track.scrollLeft = card.offsetLeft;
  };

  const roleLinks = lineup.map((role, i) => (
    <a
      key={role.slug}
      href={`#role-${role.slug}`}
      aria-current={i === index ? "true" : undefined}
      onClick={event => choose(event, i)}
    >
      {role.name}
    </a>
  ));
  const roleNav = (
    <nav className="lineup-choices" aria-label="Choose your role">
      {roleLinks}
    </nav>
  );
  const controls = (
    <>
      {roleNav}
      <details className="lineup-mobile-picker">
        <summary>
          Choose a role <span className="scoreboard-num" style={{ fontSize: "1.35em" }}>{index + 1} / {lineup.length}</span>
        </summary>
        {roleNav}
      </details>
    </>
  );

  return (
    <section id="roles" ref={host} className="saturday-story" aria-labelledby="saturday-title">
      <header className="story-intro">
        <div data-route-reveal="group">
          <h2 id="saturday-title">
            Where do you fit <ScriptAccent>in football?</ScriptAccent>
          </h2>
          <p>Scroll through all six roles — each with its own live example — or jump straight to yours.</p>
        </div>
      </header>
      {Drum ? (
        <>
          {lineup.map(role => (
            <span className="lineup-anchor" key={role.slug} id={`role-${role.slug}`} />
          ))}
          <Drum
            items={lineup}
            mode="scroll"
            stepSvh={30}
            requestedChapter={choice}
            controls={controls}
            onChange={setIndex}
            label="Choose your role"
            detail={<RoleDetail key={index} index={index} />}
          />
        </>
      ) : (
        <>
          {roleNav}
          <div
            className="lineup-rail"
            ref={rail}
            tabIndex={0}
            aria-label="Football roles"
            onScroll={event => {
              const track = event.currentTarget;
              setIndex(Math.round(track.scrollLeft / Math.max(1, track.clientWidth)));
            }}
          >
            {lineup.map((role, i) => (
              <article key={role.slug} id={`role-${role.slug}`}>
                <img
                  loading="lazy"
                  src={role.src}
                  srcSet={role.src.replace(".webp", "-520.webp") + " 520w"}
                  sizes="90vw"
                  alt={role.alt}
                />
                <h3>{role.title}</h3>
                <RoleDetail index={i} />
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
