"use client";

import {useState} from "react";
import {useScene} from "./use-scene";
import "./scenes.css";

const loadStrips = () => import("../ui/parallax-strip-slider").then(module => module.ParallaxStripSlider);
const scenes = [
  {title: "Post a vacancy", src: "/media/role-club.webp", alt: "A football club on match day", copy: "A place opens up at left-back. Publish the vacancy so players can find it."},
  {title: "Contact a player", src: "/media/role-player.webp", alt: "A football player", copy: "Find a player in search, watch their footage and send an invitation to training."},
  {title: "Fund the team", src: "/media/step-backed.webp", alt: "Football on a local pitch", copy: "Set a milestone for the next away fixture. Once it’s met, the payout goes to the club wallet."},
];
export function ClubScenes() {
  const {host, scene: Strips} = useScene(loadStrips);
  const [index, setIndex] = useState(0);
  return <div ref={host} className="club-scenes">
    {Strips ? <><Strips slides={scenes} onChange={setIndex}/><div className="club-caption" aria-live="polite">
      <h3>{scenes[index].title}</h3><p>{scenes[index].copy}</p></div></> :
      <div className="club-fallback">{scenes.map(scene => <article key={scene.title}>
        <img alt={scene.alt} loading="lazy" src={scene.src}/><h3>{scene.title}</h3><p>{scene.copy}</p>
      </article>)}</div>}
    <a className="club-action" href="/how-it-works#role-club">Read the club guide ↗</a>
  </div>;
}
