"use client";

import { useEffect, useRef, useState } from "react";
import { roleList, signupUrl, urls } from "@/data/launch";
import "./guide-roles.css";

const outcomes = {
  fan: "Follow a player and back their next step.",
  athlete: "Share your match footage and fund a trial.",
  club: "Find a player or raise funds for the team.",
  agent: "Represent a player roster and open doors at recruiting clubs.",
  scout: "Filter match clips by position and invite prospects to trial.",
  ambassador: "Bring your football community to PLYAZ and earn referral shares.",
} as const;

export function GuideRoles() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<Array<HTMLAnchorElement | null>>([]);

  useEffect(() => {
    const sync = () => {
      const next = roleList.findIndex(role => location.hash === `#role-${role.slug}`);
      if (next >= 0) setSelected(next);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  function choose(event: React.MouseEvent<HTMLAnchorElement>, index: number) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const hash = `#role-${roleList[index].slug}`;
    if (location.hash !== hash) history.pushState(null, "", hash);
    setSelected(index);
  }

  function key(event: React.KeyboardEvent<HTMLAnchorElement>, index: number) {
    const next =
      event.key === "ArrowRight"
        ? (index + 1) % roleList.length
        : event.key === "ArrowLeft"
          ? (index + roleList.length - 1) % roleList.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? roleList.length - 1
              : -1;
    if (next < 0) return;
    event.preventDefault();
    const hash = `#role-${roleList[next].slug}`;
    history.pushState(null, "", hash);
    setSelected(next);
    tabs.current[next]?.focus();
  }

  const role = roleList[selected];
  const signupHref = signupUrl(role.slug);
  const secondaryHref = role.slug === "fan" ? urls.campaigns : role.slug === "club" ? "/partners" : undefined;
  const articleWord = role.slug === "athlete" || role.slug === "agent" || role.slug === "ambassador" ? "an" : "a";

  return (
    <div className="guide-roles">
      <div className="guide-role-tabs" role="tablist" aria-label="Football roles">
        {roleList.map((item, index) => (
          <a
            key={item.slug}
            id={`role-${item.slug}`}
            href={`#role-${item.slug}`}
            role="tab"
            ref={node => {
              tabs.current[index] = node;
            }}
            aria-controls="guide-role-panel"
            aria-selected={selected === index}
            tabIndex={selected === index ? 0 : -1}
            onClick={event => choose(event, index)}
            onKeyDown={event => key(event, index)}
          >
            <span>0{index + 1}</span>
            {item.name}
          </a>
        ))}
      </div>
      <div
        id="guide-role-panel"
        className="guide-role-panel"
        role="tabpanel"
        aria-labelledby={`role-${role.slug}`}
        tabIndex={0}
        key={role.slug}
      >
        <div className="guide-role-photo">
          <img src={`/media/${role.image}.webp`} alt={`${role.name} on PLYAZ`} loading="lazy" />
        </div>
        <div className="guide-role-copy">
          <span className="guide-role-label">
            0{selected + 1} / {role.name}
          </span>
          <h3>{role.headline}</h3>
          <p className="guide-role-outcome">{outcomes[role.slug]}</p>
          <p className="guide-role-distinction">
            <strong>Role focus:</strong> {role.distinction}
          </p>
          <dl>
            <div>
              <dt>What you can do</dt>
              <dd>{role.action}</dd>
            </div>
            <div>
              <dt>Earnings &amp; spending</dt>
              <dd>{role.money}</dd>
            </div>
            <div>
              <dt>Where to start</dt>
              <dd>{role.start}</dd>
            </div>
          </dl>
          <div className="guide-role-actions">
            <a className="button hot" href={signupHref}>
              Join as {articleWord} {role.name.toLowerCase()}
            </a>
            {secondaryHref && (
              <a className="guide-role-action" href={secondaryHref}>
                {role.slug === "fan" ? "Browse live campaigns ↗" : "Explore club tools ↗"}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
