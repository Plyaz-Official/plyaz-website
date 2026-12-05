"use client";

import {useState} from "react";
import {perspectives, ProductSample} from "./samples";
import {useScene} from "./use-scene";
import "./scenes.css";

const loadDrum = () => import("../ui/word-drum").then(module => module.WordDrum);

export function SaturdayStory() {
  const {host, scene: Drum} = useScene(loadDrum, "(min-width: 800px) and (min-height: 500px) and (prefers-reduced-motion: no-preference)");
  const [index, setIndex] = useState(0);
  return <section ref={host} className="saturday-story" aria-labelledby="saturday-title">
    <header className="story-intro">
      <div><p>Example story</p><h2 id="saturday-title">One Saturday,<br/><i>three perspectives.</i></h2></div>
      <a href="#roles">Skip story ↓</a>
    </header>
    {Drum ? <Drum items={perspectives} mode="scroll" stepSvh={40} onChange={setIndex} label="One Saturday, three perspectives"
      detail={<><p>{perspectives[index].caption}</p><ProductSample index={index}/></>}/> :
      <div className="still-scenes">{perspectives.map((scene, i) => <article key={scene.title}>
        <img loading="lazy" src={scene.src} alt={scene.alt}/>
        <div><h3>{scene.title}</h3><p>{scene.caption}</p><ProductSample index={i}/></div>
      </article>)}</div>}
  </section>;
}
