"use client";

import { useState } from "react";
import { ScriptAccent } from "@/components/ScriptAccent";
import { formatPrice, plans, rates, topUpPreviewPLY } from "@/data/launch";
import s from "./launch.module.css";

export function Costs() {
  const club = plans.find(p => p.slug === "club-starter")!;
  const creator = plans.find(p => p.slug === "creator-premium")!;
  const [flipped, setFlipped] = useState<number | null>(null);

  const tiles = [
    {
      label: club.name,
      value: formatPrice(club.price),
      context: `Raise up to €${club.campaign!.cap.toLocaleString("en-GB")} per campaign (${club.campaign!.fee}% fee when milestones fund).`,
      meterLabel: `Club Growth pays off above €${rates.clubGrowthBreakEvenEUR.toLocaleString("en-GB")}/mo`,
      meterPct: 72,
      href: "/plans-and-fees#plan-" + club.slug,
      action: "Compare club plans",
    },
    {
      label: creator.name,
      value: formatPrice(creator.price),
      context: `Keep 97% of creator earnings (${creator.creatorCut}% cut vs ${rates.freeCreatorCut}% free) + ${creator.credits} monthly message credits.`,
      meterLabel: `${creator.trialDays}-day trial · pays for itself above €${rates.creatorBreakEvenEUR}/mo`,
      meterPct: 86,
      href: "/plans-and-fees#plan-" + creator.slug,
      action: "See creator break-even",
    },
    {
      label: "Fan message to an athlete",
      value: `${rates.athleteMessagePLY} PLY`,
      context: `1 PLY = €${rates.plyEUR.toFixed(2)}. Reach an athlete or club for 1 PLY, or an agent/scout for ${rates.professionalMessagePLY} PLY.`,
      meterLabel: `€10 top-up → ${topUpPreviewPLY(10)} PLY after the ${rates.topUp}% card fee`,
      meterPct: 97,
      href: "/plans-and-fees#fee-fan-messages",
      action: "See all message rates",
    },
  ];

  return (
    <section className={s.costs} aria-labelledby="home-costs-title">
      <div className="wrap">
        <div className={s.costsHead}>
          <div>
            <h2 id="home-costs-title" className={s.heading} data-route-reveal="">
              What it <ScriptAccent>costs.</ScriptAccent>
            </h2>
            <p className={s.costsSub}>Hover or tap a tile to preview the numbers behind each rate.</p>
          </div>
          <p className={s.plyBadge}>
            <span>PLY</span>
            <span>
              <strong>1 PLY = €{rates.plyEUR.toFixed(2)}</strong> · €10 top-up → {topUpPreviewPLY(10)} PLY after {rates.topUp}% fee
            </span>
          </p>
        </div>

        <div className={s.costGrid} data-route-reveal="group">
          {tiles.map((tile, index) => {
            const isFlipped = flipped === index;
            return (
              <div
                key={tile.href}
                className={s.costTile}
                data-flipped={isFlipped ? "true" : undefined}
                onPointerMove={event => {
                  const rect = event.currentTarget.getBoundingClientRect();
                  const x = (event.clientX - rect.left) / rect.width - 0.5;
                  const y = (event.clientY - rect.top) / rect.height - 0.5;
                  event.currentTarget.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
                  event.currentTarget.style.setProperty("--ry", `${(x * 7).toFixed(2)}deg`);
                }}
                onPointerLeave={event => {
                  event.currentTarget.style.setProperty("--rx", "0deg");
                  event.currentTarget.style.setProperty("--ry", "0deg");
                }}
                onClick={event => {
                  if ((event.target as Element).closest("a")) return;
                  setFlipped(prev => (prev === index ? null : index));
                }}
              >
                <div className={s.costTileInner}>
                  <div className={s.costFaceFront}>
                    <div className={s.costFrontTop}>
                      <span>{tile.label}</span>
                      <button
                        type="button"
                        className={s.flipHint}
                        aria-expanded={isFlipped}
                        aria-label={`Show context for ${tile.label}`}
                        onClick={event => {
                          event.stopPropagation();
                          setFlipped(prev => (prev === index ? null : index));
                        }}
                      >
                        Details ↻
                      </button>
                    </div>
                    <strong>{tile.value}</strong>
                    <div className={s.costMeter} aria-hidden="true">
                      <span style={{ width: `${tile.meterPct}%` }} />
                    </div>
                    <span className={s.costFrontFoot}>{tile.meterLabel}</span>
                  </div>

                  <div className={s.costFaceBack}>
                    <span className={s.costBackLabel}>{tile.label} / {tile.value}</span>
                    <p>{tile.context}</p>
                    <div className={s.costMeter} aria-hidden="true">
                      <span style={{ width: `${tile.meterPct}%` }} />
                    </div>
                    <a className={s.costLink} href={tile.href}>
                      {tile.action} <i aria-hidden="true">↗</i>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
