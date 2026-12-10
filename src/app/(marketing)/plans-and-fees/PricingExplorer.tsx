"use client";

import { useEffect, useState } from "react";
import { Calculator, Compass, Layers, Receipt, UserPlus } from "lucide-react";
import { ComparisonTable } from "./ComparisonTable";
import { ProPlanCard } from "@/components/launch/ProPlanCard";
import { FeeCalculator } from "@/components/launch/FeeCalculator";
import { FloatingDock, type DockItem } from "@/components/ui/floating-dock";
import { ScriptAccent } from "@/components/ScriptAccent";
import { formatPrice, plans, rates, signupUrl } from "@/data/launch";
import s from "./pricing.module.css";

const creatorPlan = plans.find(plan => plan.creatorCut !== undefined)!;
const clubStarter = plans.find(plan => plan.slug === "club-starter")!;
const clubGrowth = plans.find(plan => plan.slug === "club-growth")!;
const agentPlan = plans.find(plan => plan.slug === "agent-premium")!;

type AudienceTab = "creators" | "clubs" | "pros";

const audienceTabs: readonly {
  id: AudienceTab;
  eyebrow: string;
  label: string;
  priceRange: string;
}[] = [
  { id: "creators", eyebrow: "01", label: "Athletes & Creators", priceRange: `Free → ${formatPrice(creatorPlan.price)}` },
  { id: "clubs", eyebrow: "02", label: "Clubs", priceRange: `${formatPrice(clubStarter.price)} → ${formatPrice(clubGrowth.price)}` },
  { id: "pros", eyebrow: "03", label: "Agents & Scouts", priceRange: formatPrice(agentPlan.price) },
];

export function PricingExplorer() {
  const [tab, setTab] = useState<AudienceTab>("creators");

  useEffect(() => {
    const sync = () => {
      const h = location.hash;
      if (h.includes("club")) setTab("clubs");
      else if (h.includes("professional") || h.includes("agent") || h.includes("scout")) setTab("pros");
      else if (h.includes("creator")) setTab("creators");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  function selectTab(next: AudienceTab) {
    setTab(next);
  }

  return (
    <>
      <section id="plans" aria-labelledby="plans-title">
        <span id="creator-plans" className="sr-only" />
        <span id="club-plans" className="sr-only" />
        <span id="professional-plans" className="sr-only" />

        <div className={s.roleSwitcherBar} role="tablist" aria-label="Choose your role to compare plans">
          {audienceTabs.map(item => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              className={s.roleSwitchBtn}
              onClick={() => selectTab(item.id)}
            >
              <span className={s.roleSwitchMeta}>
                <em>{item.eyebrow}</em>
                <strong>{item.label}</strong>
              </span>
              <span className={s.roleSwitchPrice}>{item.priceRange}</span>
            </button>
          ))}
        </div>

        <div key={tab} className={s.planPanel} role="tabpanel">
          {tab === "creators" && (
            <div className={s.planGroupCompact}>
              <div className={s.groupIntro}>
                <span className={s.eyebrow}>01 / ATHLETES &amp; CREATORS</span>
                <h2 id="plans-title">Creators</h2>
                <p>
                  Start free (7% cut), then upgrade to Creator Premium (€29/mo, 3% cut) once monthly earnings pass €{rates.creatorBreakEvenEUR}.
                </p>
                <a className={s.textLink} href={signupUrl("athlete")}>
                  Start free as an athlete ↗
                </a>
              </div>
              <ComparisonTable
                label="Creator"
                columns={[
                  {
                    name: "Free plan",
                    price: "Free",
                    cta: { label: "Start free", href: signupUrl("athlete") },
                  },
                  {
                    id: `plan-${creatorPlan.slug}`,
                    name: creatorPlan.name,
                    price: formatPrice(creatorPlan.price),
                    badge: `BEST ABOVE €${rates.creatorBreakEvenEUR}/MO`,
                    recommended: true,
                    note: `${creatorPlan.trialDays}-day trial · Pays off above €${rates.creatorBreakEvenEUR}/mo`,
                    cta: { label: "Start 7-day trial", href: signupUrl("athlete") },
                  },
                ]}
                rows={[
                  { label: "Platform cut on earnings", values: [`${rates.freeCreatorCut}%`, `${creatorPlan.creatorCut}%`] },
                  { label: "Monthly message credits", values: ["—", String(creatorPlan.credits)] },
                  { label: "Best when monthly earnings are", values: [`Up to €${rates.creatorBreakEvenEUR}`, `Above €${rates.creatorBreakEvenEUR}/month`] },
                ]}
              />
            </div>
          )}

          {tab === "clubs" && (
            <div className={s.planGroupCompact}>
              <div className={s.groupIntro}>
                <span className={s.eyebrow}>02 / CLUBS</span>
                <h2 id="plans-title">Clubs</h2>
                <p>
                  Club Starter is free. Upgrade to Club Growth (€59/mo) once campaigns exceed €{rates.clubGrowthBreakEvenEUR.toLocaleString("en-GB")}/month.
                </p>
                <a className={s.textLink} href="/partners#club-options">
                  See how clubs use PLYAZ ↗
                </a>
              </div>
              <ComparisonTable
                label="Club"
                columns={[
                  {
                    id: `plan-${clubStarter.slug}`,
                    name: clubStarter.name,
                    price: formatPrice(clubStarter.price),
                    cta: { label: "Start Club Starter", href: signupUrl("club") },
                  },
                  {
                    id: `plan-${clubGrowth.slug}`,
                    name: clubGrowth.name,
                    price: formatPrice(clubGrowth.price),
                    badge: `BEST ABOVE €${rates.clubGrowthBreakEvenEUR.toLocaleString("en-GB")}/MO`,
                    recommended: true,
                    note: `Pays off above €${rates.clubGrowthBreakEvenEUR.toLocaleString("en-GB")}/mo`,
                    cta: { label: "Start Club Growth", href: signupUrl("club") },
                  },
                ]}
                rows={[
                  {
                    label: "Campaign cap",
                    values: [
                      `€${clubStarter.campaign!.cap.toLocaleString("en-GB")}`,
                      `€${clubGrowth.campaign!.cap.toLocaleString("en-GB")}`,
                    ],
                  },
                  { label: "Campaign fee", values: [`${clubStarter.campaign!.fee}%`, `${clubGrowth.campaign!.fee}%`] },
                  { label: "Monthly message credits", values: ["None included", String(clubGrowth.credits)] },
                ]}
              />
            </div>
          )}

          {tab === "pros" && (
            <div className={s.planGroupCompact}>
              <div className={s.groupIntro}>
                <span className={s.eyebrow}>03 / PROS</span>
                <h2 id="plans-title">Agent &amp; Scout</h2>
                <p>
                  One €99/month Pro subscription with 24 monthly message credits—toggle between Agent and Scout workflows.
                </p>
              </div>
              <ProPlanCard />
            </div>
          )}
        </div>
      </section>

      <section id="calculator" className={s.obsidianBand} aria-labelledby="calculator-title">
        <div className={s.sectionHead}>
          <div>
            <span className={s.eyebrow}>02 / LIVE ESTIMATE</span>
            <h2 id="calculator-title" data-route-reveal="">
              Fee &amp; payout <ScriptAccent>calculator.</ScriptAccent>
            </h2>
          </div>
          <p className={s.calculatorIntro}>
            Slide or tap a preset to see exact net payouts and break-even thresholds across every fee layer.
          </p>
        </div>
        <FeeCalculator />
      </section>
    </>
  );
}

export function PricingDock() {
  const items: DockItem[] = [
    { title: "Compare Plans", icon: <Layers className="h-full w-full" />, href: "#plans" },
    { title: "Calculator", icon: <Calculator className="h-full w-full" />, href: "#calculator" },
    { title: "Every Fee", icon: <Receipt className="h-full w-full" />, href: "#fees" },
    { title: "How It Works", icon: <Compass className="h-full w-full" />, href: "/how-it-works" },
    { title: "Join PLYAZ", icon: <UserPlus className="h-full w-full" />, href: signupUrl(), accent: true },
  ];

  return <FloatingDock items={items} />;
}
