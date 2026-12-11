"use client";

import { useEffect, useState } from "react";
import { useScene } from "./use-scene";
import "./scenes.css";

const loadStrips = () => import("../ui/parallax-strip-slider").then(module => module.ParallaxStripSlider);

const vacancies = [
  {
    code: "LB",
    cx: 44,
    cy: 20,
    club: "NORTHSIDE FC · STEP 5",
    headline: "Left-back needed",
    age: "U18 – U21 pathway",
    training: "Tue & Thu · 19:00",
    location: "North London",
  },
  {
    code: "#8",
    cx: 74,
    cy: 34,
    club: "BOROUGH ATHLETIC · STEP 4",
    headline: "Box-to-box #8 needed",
    age: "First-team squad",
    training: "Tue & Thu · 19:30",
    location: "South Manchester",
  },
  {
    code: "#9",
    cx: 118,
    cy: 56,
    club: "MIDLANDS UNITED · STEP 5",
    headline: "Centre-forward #9 needed",
    age: "U21 development",
    training: "Mon & Wed · 18:45",
    location: "Birmingham",
  },
  {
    code: "GK",
    cx: 16,
    cy: 56,
    club: "EASTWAY ROVERS · STEP 4",
    headline: "First-team GK needed",
    age: "Senior squad (18+)",
    training: "Tue & Fri · 19:00",
    location: "East London",
  },
] as const;

const squadBackgroundDots = [
  { cx: 38, cy: 42 },
  { cx: 38, cy: 70 },
  { cx: 44, cy: 92 },
  { cx: 64, cy: 56 },
  { cx: 74, cy: 78 },
  { cx: 104, cy: 24 },
  { cx: 104, cy: 88 },
] as const;

const scenes = [
  {
    day: "Mon",
    title: "Post a vacancy",
    src: "/media/club-mon.jpg",
    alt: "Club preparation ahead of training",
    label: "Interactive squad vacancy",
    detail: "Left-back needed",
    copy: "Tap a glowing position on the tactics board to preview how clubs publish role, age band and training nights.",
    kind: "vacancy" as const,
  },
  {
    day: "Thu",
    title: "Contact a player",
    src: "/media/next-game-field.webp",
    alt: "Evening football pitch ready for training",
    label: "Direct training invite",
    detail: "Can you train with us on Thursday?",
    copy: "Review the player’s clips and send a direct session invite with pitch location and arrival notes attached.",
    kind: "message" as const,
  },
  {
    day: "Sat",
    title: "Fund an away game",
    src: "/media/step-backed.webp",
    alt: "A football team huddling before a match",
    label: "Matchday milestone",
    detail: "Away cup travel funded",
    copy: "Set a transparent milestone for the team coach. Once supporters clear €480 of €480, funds release to the club wallet.",
    kind: "campaign" as const,
  },
];

function InteractiveVacancyCard({
  posIndex,
  onSelectPos,
}: {
  posIndex: number;
  onSelectPos: (next: number) => void;
}) {
  const active = vacancies[posIndex];
  return (
    <div className="vacancy-card">
      <div className="vacancy-card-head">
        <span>{active.club}</span>
        <div className="vacancy-pos-pills" role="group" aria-label="Select pitch position">
          {vacancies.map((item, idx) => (
            <button
              key={item.code}
              type="button"
              aria-pressed={idx === posIndex}
              onClick={() => onSelectPos(idx)}
            >
              {item.code}
            </button>
          ))}
        </div>
      </div>

      <div className="vacancy-card-grid">
        <svg
          className="vacancy-pitch"
          data-cursor="SELECT"
          viewBox="0 0 156 112"
          role="group"
          aria-label="Interactive tactics pitch — select a position"
        >
          <rect x="3" y="3" width="150" height="106" rx="2" className="pitch-border" />
          <line x1="78" y1="3" x2="78" y2="109" className="pitch-line" />
          <circle cx="78" cy="56" r="16" className="pitch-line" />
          <rect x="3" y="30" width="24" height="52" className="pitch-line" />
          <rect x="129" y="30" width="24" height="52" className="pitch-line" />

          {squadBackgroundDots.map((dot, idx) => (
            <circle key={idx} cx={dot.cx} cy={dot.cy} r="2.6" className="pitch-dot" />
          ))}

          {vacancies.map((pos, idx) => {
            const isSelected = idx === posIndex;
            return (
              <g
                key={pos.code}
                className="pitch-node"
                data-active={isSelected ? "true" : undefined}
                onClick={() => onSelectPos(idx)}
              >
                <circle cx={pos.cx} cy={pos.cy} r="13" className="pitch-hit" />
                {isSelected && <circle cx={pos.cx} cy={pos.cy} r="11" className="pitch-lb-halo" />}
                <circle
                  cx={pos.cx}
                  cy={pos.cy}
                  r={isSelected ? 5.4 : 4}
                  className={isSelected ? "pitch-lb-dot" : "pitch-selectable-dot"}
                />
                <text
                  x={pos.cx + (pos.cx > 112 ? -18 : 9)}
                  y={pos.cy + 3.5}
                  className={isSelected ? "pitch-lb-label" : "pitch-selectable-label"}
                >
                  {pos.code}
                </text>
              </g>
            );
          })}
        </svg>

        <dl className="vacancy-specs" key={active.code}>
          <div>
            <dt>Age group</dt>
            <dd>{active.age}</dd>
          </div>
          <div>
            <dt>Training</dt>
            <dd>{active.training}</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{active.location}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

function SceneDetails({
  scene,
  posIndex,
  onSelectPos,
}: {
  scene: (typeof scenes)[number];
  posIndex: number;
  onSelectPos: (next: number) => void;
}) {
  const heading = scene.kind === "vacancy" ? vacancies[posIndex].headline : scene.detail;
  return (
    <div className="club-caption">
      <span className="club-caption-day">
        {scene.day} / {scene.label}
      </span>
      <h3>{heading}</h3>
      <p>{scene.copy}</p>

      {scene.kind === "vacancy" && (
        <InteractiveVacancyCard posIndex={posIndex} onSelectPos={onSelectPos} />
      )}

      {scene.kind === "message" && (
        <div className="vacancy-card">
          <div className="vacancy-card-head">
            <span>DIRECT INVITE / ATTACHED</span>
            <b>THU 19:00</b>
          </div>
          <p className="club-card-quote">“Watched your Tuesday clip. Join first-team training Thursday on Pitch 2.”</p>
          <div className="club-card-file">
            <span>PDF</span> Thursday_Session_Details.pdf
          </div>
        </div>
      )}

      {scene.kind === "campaign" && (
        <div className="vacancy-card">
          <div className="vacancy-card-head">
            <span>AWAY CUP COACH / MILESTONE 01</span>
            <b>€480 of €480</b>
          </div>
          <div className="sample-meter" aria-hidden="true">
            <span style={{ width: "100%" }} />
          </div>
          <div className="club-card-funded">
            <span>✓ Milestone funded</span>
            <span>Credited to club wallet</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function ClubScenes() {
  const { host, scene: Strips } = useScene(loadStrips);
  const [index, setIndex] = useState(0);
  const [posIndex, setPosIndex] = useState(0);
  const [interactive, setInteractive] = useState(false);
  useEffect(() => setInteractive(true), []);
  const scene = scenes[index];
  const progressPct = ((index + 1) / scenes.length) * 100;

  return (
    <div ref={host} className="club-scenes">
      <div className="club-timeline" aria-label="A week at the club timeline">
        <div className="club-timeline-rail" aria-hidden="true">
          <span style={{ width: `${progressPct}%` }} />
        </div>
        <div className="example-select club-choices" role="tablist" aria-label="Club week days">
          {scenes.map((slide, i) => (
            <button
              key={slide.title}
              type="button"
              role="tab"
              aria-controls="club-example"
              aria-selected={i === index}
              aria-pressed={i === index}
              disabled={!interactive}
              onClick={() => setIndex(i)}
            >
              <span className="club-choice-day">
                <i>{slide.day}</i>
                {i < scenes.length - 1 && <em aria-hidden="true">→</em>}
              </span>
              <strong>{slide.title}</strong>
            </button>
          ))}
        </div>
      </div>

      <div className="club-demo" id="club-example">
        <div className="club-scene-media" data-route-reveal="frame">
          {Strips ? (
            <Strips
              slides={scenes.map(item => ({
                src: item.src,
                alt: item.alt,
                title: item.title,
                chapter: `${item.day} / ${item.label}`,
              }))}
              selected={index}
              onSelect={setIndex}
              minimalOverlay
            />
          ) : (
            <div className="club-frame">
              <img className="scene-photo" src={scene.src} loading="lazy" alt={scene.alt} />
            </div>
          )}
        </div>
        <div key={index} className="club-scene-copy" aria-live="polite">
          <SceneDetails scene={scene} posIndex={posIndex} onSelectPos={setPosIndex} />
        </div>
      </div>

      <noscript>
        <style>{".club-timeline{display:none!important}"}</style>
        <div className="club-static-scenes">
          {scenes.slice(1).map(slide => (
            <details key={slide.title}>
              <summary>
                {slide.day} / {slide.title}
              </summary>
              <SceneDetails scene={slide} posIndex={0} onSelectPos={() => {}} />
            </details>
          ))}
        </div>
      </noscript>
      <a className="club-action" href="/how-it-works#role-club">
        Read the club guide ↗
      </a>
    </div>
  );
}
