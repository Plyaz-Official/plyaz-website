"use client";

import {useEffect, useRef, useState} from "react";
import {roleList, urls} from "@/data/launch";
import {perspectives, ProductSample} from "./samples";
import {useScene} from "./use-scene";
import "./scenes.css";

const loadDrum = () => import("../ui/word-drum").then(module => module.WordDrum);
const orderedRoles = ["athlete", "scout", "fan", "club", "agent", "ambassador"] as const;
const lineup = orderedRoles.map((slug, index) => {
  const role = roleList.find(role => role.slug === slug)!;
  const story = perspectives[index];
  return {
    ...role,
    title: role.name,
    src: story?.src ?? `/media/${role.image}.webp`,
    alt: story?.alt ?? "",
    caption: story?.caption,
    href: slug === "fan" ? urls.campaigns : slug === "club" ? "/partners" : `/how-it-works#role-${slug}`,
    cta: slug === "fan" ? "Browse campaigns" : slug === "club" ? "Explore clubs" : `Read the ${role.name.toLowerCase()} guide`,
  };
});

function RoleDetail({index}: {index: number}) {
  const role = lineup[index];
  return <div className="lineup-detail">
    <p>{role.caption ?? role.headline}</p>
    {role.caption && <ProductSample index={index}/>}
    <p>{role.action}</p>
    <a className="button hot" href={role.href}>{role.cta} <span aria-hidden="true">↗</span></a>
  </div>;
}

export function SaturdayStory() {
  const {host, scene: Drum} = useScene(loadDrum, "(min-width: 900px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)");
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const rail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function restore() {
      const next = lineup.findIndex(role => location.hash === `#role-${role.slug}`);
      setChoice(next < 0 ? null : next);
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
    const hash = `#role-${lineup[next].slug}`;
    if (location.hash !== hash) history.pushState(null, "", hash);
    setChoice(next);
    setIndex(next);
    const track = rail.current;
    const card = track?.children[next] as HTMLElement | undefined;
    if (track && card) track.scrollLeft = card.offsetLeft;
  };

  function resume() {
    history.replaceState(null, "", "#roles");
    setChoice(null);
  }

  const controls = <nav className="lineup-choices" aria-label="Choose your role">
    {lineup.map((role, i) => <a key={role.slug} href={`#role-${role.slug}`}
      aria-current={i === index ? "true" : undefined} onClick={event => choose(event, i)}>{role.name}</a>)}
    {Drum && choice !== null && <button type="button" onClick={resume}>Resume match story</button>}
  </nav>;

  return <section id="roles" ref={host} className="saturday-story" aria-labelledby="saturday-title">
    <header className="story-intro">
      <div><h2 id="saturday-title">Where do you fit <i>in football?</i></h2><p>Follow one Saturday match through the player, scout and fan, or choose your role.</p></div>
      <a href="#product-walkthrough">Skip story ↓</a>
    </header>
    {Drum ? <>{lineup.map(role => <span className="lineup-anchor" key={role.slug} id={`role-${role.slug}`} />)}<Drum items={lineup} mode="scroll" stepSvh={35} scrollItems={3} selectedIndex={choice} controls={controls}
      onChange={setIndex} label="Choose your role" detail={<RoleDetail index={index}/>} /></> :
      <>{controls}<div className="lineup-rail" ref={rail} tabIndex={0} aria-label="Football roles"
        onScroll={event => { const track = event.currentTarget; setIndex(Math.round(track.scrollLeft / Math.max(1, track.clientWidth))); }}>
        {lineup.map((role, i) => <article key={role.slug} id={`role-${role.slug}`}>
          <img loading="lazy" src={role.src} srcSet={role.src.replace(".webp", "-520.webp") + " 520w"} sizes="90vw" alt={role.alt}/>
          <h3>{role.title}</h3><RoleDetail index={i}/>
        </article>)}
      </div></>}
  </section>;
}
