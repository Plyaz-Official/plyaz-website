"use client";

import { useEffect, useState } from "react";
import { useScene } from "./use-scene";
import "./scenes.css";

const loadStrips = () => import("../ui/parallax-strip-slider").then(module => module.ParallaxStripSlider);
const scenes = [
  {
    title: "Post a vacancy", src: "/media/role-club.webp", alt: "A coach with a player on the touchline",
    label: "Example vacancy", detail: "Left-back needed", copy: "Publish the position so players can find it.",
  },
  {
    title: "Contact a player", src: "/media/role-player.webp", alt: "Football boots ready for a match",
    label: "Example message", detail: "Can you train with us on Thursday?", copy: "Find a player, watch their footage and send an invitation to training.",
  },
  {
    title: "Fund an away game", src: "/media/step-backed.webp", alt: "A football team huddling before a match",
    label: "Example campaign", detail: "Away travel", copy: "Set a travel milestone. When it is met, the payout goes to the club wallet.",
  },
];

function SceneDetails({scene}: {scene: (typeof scenes)[number]}) {
  return <div className="club-caption">
    <span>{scene.label}</span>
    <h3>{scene.detail}</h3>
    <p>{scene.copy}</p>
  </div>;
}

export function ClubScenes() {
  const {host, scene: Strips} = useScene(loadStrips);
  const [index, setIndex] = useState(0);
  const [interactive, setInteractive] = useState(false);
  useEffect(() => setInteractive(true), []);
  const scene = scenes[index];

  return (
    <div ref={host} className="club-scenes">
      <div className="example-select club-choices" aria-label="Club jobs">
        {scenes.map((slide, i) => (
          <button key={slide.title} type="button" aria-controls="club-example"
            aria-pressed={i === index} disabled={!interactive} onClick={() => setIndex(i)}>
            {slide.title}
          </button>
        ))}
      </div>
      <div className="club-demo" id="club-example">
        <div className="club-scene-media" data-route-reveal="frame">
          {Strips ? <Strips slides={scenes} selected={index} /> :
            <div className="club-frame"><img className="scene-photo" src={scene.src} loading="lazy" alt={scene.alt} /></div>}
        </div>
        <div key={index} className="club-scene-copy" aria-live="polite"><SceneDetails scene={scene} /></div>
      </div>
      <noscript>
        <style>{".club-choices{display:none!important}"}</style>
        <div className="club-static-scenes">
          {scenes.slice(1).map(slide => <details key={slide.title}>
            <summary>{slide.title}</summary>
            <SceneDetails scene={slide} />
          </details>)}
        </div>
      </noscript>
      <a className="club-action" href="/how-it-works#role-club">Read the club guide ↗</a>
    </div>
  );
}
