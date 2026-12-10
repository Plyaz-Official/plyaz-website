"use client";

import { ScriptAccent } from "@/components/ScriptAccent";
import { formatPrice, plans, rates, topUpPreviewPLY } from "@/data/launch";
import s from "./launch.module.css";

export function Costs() {
  const club = plans.find(p => p.slug === "club-starter")!;
  const creator = plans.find(p => p.slug === "creator-premium")!;

  const tiles = [
    {
      index: "01 / CLUBS",
      label: club.name,
      value: formatPrice(club.price),
      context: `Raise up to €${club.campaign!.cap.toLocaleString("en-GB")} per campaign (${club.campaign!.fee}% fee only when milestones fund).`,
      meterLabel: `Club Growth pays off above €${rates.clubGrowthBreakEvenEUR.toLocaleString("en-GB")}/mo`,
      meterPct: 72,
      href: "/plans-and-fees#plan-" + club.slug,
      action: "Compare club plans",
    },
    {
      index: "02 / CREATORS",
      label: creator.name,
      value: formatPrice(creator.price),
      context: `Keep 97% of creator earnings (${creator.creatorCut}% cut vs ${rates.freeCreatorCut}% free) plus ${creator.credits} monthly message credits.`,
      meterLabel: `${creator.trialDays}-day trial · pays off above €${rates.creatorBreakEvenEUR}/mo`,
      meterPct: 86,
      href: "/plans-and-fees#plan-" + creator.slug,
      action: "See creator break-even",
    },
    {
      index: "03 / FANS",
      label: "Fan message to an athlete",
      value: `${rates.athleteMessagePLY} PLY`,
      context: `1 PLY = €${rates.plyEUR.toFixed(2)}. Reach an athlete or club for ${rates.athleteMessagePLY} PLY, or an agent/scout for ${rates.professionalMessagePLY} PLY.`,
      meterLabel: `€10 top-up → ${topUpPreviewPLY(10)} PLY after ${rates.topUp}% card fee`,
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
            <span className="eyebrow" style={{ color: "var(--color-flame-2)", marginBottom: "0.75rem" }}>
              TRANSPARENT RATES / ZERO HIDDEN TIERS
            </span>
            <h2 id="home-costs-title" className={s.heading} data-route-reveal="">
              What it <ScriptAccent>costs.</ScriptAccent>
            </h2>
            <p className={s.costsSub}>
              Start free as an athlete, fan or club. Upgrade only when your monthly volume clears break-even.
            </p>
          </div>
          <div className={s.costsActions}>
            <p className={s.plyBadge}>
              <span>PLY</span>
              <span>
                <strong>1 PLY = €{rates.plyEUR.toFixed(2)}</strong> · €10 → {topUpPreviewPLY(10)} PLY
              </span>
            </p>
            <a className="button secondary" href="/plans-and-fees#calculator">
              Open fee calculator ↗
            </a>
          </div>
        </div>

        <div className={s.costGrid} data-route-reveal="group">
          {tiles.map(tile => (
            <article key={tile.href} className={s.costCard} data-cursor="ESTIMATE">
              <div className={s.costCardTop}>
                <span className={s.costIndex}>{tile.index}</span>
                <span className={s.costName}>{tile.label}</span>
              </div>

              <strong className={s.costValue}>{tile.value}</strong>
              <p className={s.costContext}>{tile.context}</p>

              <div className={s.costFoot}>
                <div className={s.costMeter} aria-hidden="true">
                  <span style={{ width: `${tile.meterPct}%` }} />
                </div>
                <span className={s.costMeterLabel}>{tile.meterLabel}</span>
                <a className={s.costLink} href={tile.href}>
                  {tile.action} <i aria-hidden="true">↗</i>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
