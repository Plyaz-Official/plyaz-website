import type { Metadata } from "next";
import { ClosingFrame } from "@/components/FinalFrame";
import { fees, formatPrice, plans, rates, signupUrl, topUpPreviewPLY, urls } from "@/data/launch";
import { ComparisonTable } from "./ComparisonTable";
import { FeeCalculator } from "@/components/launch/FeeCalculator";
import { GuideIndex } from "@/components/launch/GuideIndex";
import { ProPlanCard } from "@/components/launch/ProPlanCard";
import { ScriptAccent } from "@/components/ScriptAccent";
import s from "./pricing.module.css";

export const metadata: Metadata = {
  title: "Plans & fees",
  description: "Compare PLYAZ plans, see what 1 PLY costs in euros, calculate creator or club payouts, and review transaction fees.",
  alternates: { canonical: "/plans-and-fees" },
};

const creatorPlan = plans.find(plan => plan.creatorCut !== undefined)!;
const clubStarter = plans.find(plan => plan.slug === "club-starter")!;
const clubGrowth = plans.find(plan => plan.slug === "club-growth")!;
const agentPlan = plans.find(plan => plan.slug === "agent-premium")!;

const stickyTabs = [
  { id: "creator-plans", label: "01 / Creators", detail: `Free → ${formatPrice(creatorPlan.price)}` },
  { id: "club-plans", label: "02 / Clubs", detail: `${formatPrice(clubStarter.price)} → ${formatPrice(clubGrowth.price)}` },
  { id: "professional-plans", label: "03 / Pros (Agent & Scout)", detail: formatPrice(agentPlan.price) },
];

const feeDescriptions: Record<(typeof fees)[number]["slug"], string> = {
  "fan-messages": `1 PLY = €${rates.plyEUR.toFixed(2)}. Message rates depend on the recipient and whether a file is attached.`,
  wallet: "Top-ups convert euros into PLY in your wallet. Card fees and applicable GB VAT are shown upfront.",
  earnings: "Platform cut and earn fee apply when creators earn. Bank cash-outs unlock from €25.",
  referrals: "Agents, scouts and ambassadors earn automatic commissions from invited plans and funded campaigns.",
};

export default function PricingPage() {
  return (
    <>
      <header className={s.hero}>
        <div className="wrap">
          <div className={s.heroGrid}>
            <div>
              <span className={s.eyebrow}>PLYAZ / THE COST</span>
              <h1 data-route-reveal="">
                Plans <ScriptAccent>&amp; fees.</ScriptAccent>
              </h1>
            </div>
            <div className={s.heroAside}>
              <p>
                Compare plans by role, see exact euro equivalents for PLY, and calculate what lands in your wallet after every fee layer.
              </p>
              <div className="actions">
                <a className="button hot" href="#calculator">
                  Calculate your payout
                </a>
                <a className={s.textLink} href="#fees">
                  See transaction fees ↓
                </a>
              </div>
            </div>
          </div>

          <div className={s.plyNote} data-route-reveal="">
            <div className={s.plyNoteMain}>
              <span className={s.plyBadge}>PLY</span>
              <p>
                <strong>1 PLY = €{rates.plyEUR.toFixed(2)}</strong> — the in-app unit fans use for messages, reactions and tips. All subscriptions and campaign milestones below are priced in euros.
              </p>
            </div>
            <div className={s.plyTopUpPreview}>
              <div className={s.plyTopUpRow}>
                <span>TOP-UP PREVIEW</span>
                <b>€10 → {topUpPreviewPLY(10)} PLY after {rates.topUp}% fee</b>
              </div>
              <div className={s.orangeBar} aria-hidden="true">
                <span style={{ width: "97%" }} />
              </div>
            </div>
          </div>
        </div>
      </header>

      <GuideIndex sections={stickyTabs} className={s.stickyPriceTabs} label="Plans by audience" />

      <div className={`wrap ${s.content}`}>
        <section id="plans" aria-labelledby="plans-title">
          <div className={s.sectionHead}>
            <div>
              <span className={s.eyebrow}>01 / THE OPTIONS</span>
              <h2 id="plans-title" data-route-reveal="">
                Compare <ScriptAccent>plans.</ScriptAccent>
              </h2>
            </div>
          </div>

          <div id="creator-plans" className={s.planGroup}>
            <div className={s.groupIntro}>
              <span className={s.eyebrow}>01 / CREATORS</span>
              <h3>Creators</h3>
              <p>Start free as an athlete or creator, then upgrade when monthly earnings pass the break-even point.</p>
              <div className={s.breakEvenNote}>
                <span>BREAK-EVEN AT €{rates.creatorBreakEvenEUR}/MONTH</span>
                <p>
                  Creator Premium (€29/month) cuts the platform cut from {rates.freeCreatorCut}% to {creatorPlan.creatorCut}%, so it pays for itself once you earn above <strong>€{rates.creatorBreakEvenEUR}/month</strong>.
                </p>
                <div className={s.orangeBar} aria-hidden="true">
                  <span style={{ width: "82%" }} />
                </div>
              </div>
              <a className={s.textLink} href={signupUrl("athlete")}>
                Start as an athlete ↗
              </a>
            </div>
            <ComparisonTable
              label="Creator"
              columns={[
                { name: "Free plan", price: "Free" },
                {
                  id: `plan-${creatorPlan.slug}`,
                  name: creatorPlan.name,
                  price: formatPrice(creatorPlan.price),
                  note: `${creatorPlan.trialDays}-day trial · Pays off above €${rates.creatorBreakEvenEUR}/mo`,
                },
              ]}
              rows={[
                { label: "Platform cut on creator earnings", values: [`${rates.freeCreatorCut}%`, `${creatorPlan.creatorCut}%`] },
                { label: "Monthly message credits", values: ["—", String(creatorPlan.credits)] },
                { label: "Best when monthly earnings are", values: [`Up to €${rates.creatorBreakEvenEUR}`, `Above €${rates.creatorBreakEvenEUR}/month`] },
              ]}
            />
          </div>

          <div id="club-plans" className={s.planGroup}>
            <div className={s.groupIntro}>
              <span className={s.eyebrow}>02 / CLUBS</span>
              <h3>Clubs</h3>
              <p>Compare campaign limits, milestone fees and monthly outreach credits.</p>
              <div className={s.breakEvenNote}>
                <span>BREAK-EVEN AT €{rates.clubGrowthBreakEvenEUR.toLocaleString("en-GB")}/MONTH</span>
                <p>
                  Club Growth (€59/month) cuts the campaign fee from 10% to 7.5%, paying for itself once a club raises <strong>€{rates.clubGrowthBreakEvenEUR.toLocaleString("en-GB")} in a month</strong>.
                </p>
                <div className={s.orangeBar} aria-hidden="true">
                  <span style={{ width: "76%" }} />
                </div>
              </div>
              <a className={s.textLink} href="/partners#club-options">
                See how clubs use PLYAZ ↗
              </a>
            </div>
            <ComparisonTable
              label="Club"
              columns={[
                { id: `plan-${clubStarter.slug}`, name: clubStarter.name, price: formatPrice(clubStarter.price) },
                {
                  id: `plan-${clubGrowth.slug}`,
                  name: clubGrowth.name,
                  price: formatPrice(clubGrowth.price),
                  note: `Pays off above €${rates.clubGrowthBreakEvenEUR.toLocaleString("en-GB")}/mo`,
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

          <div id="professional-plans" className={s.planGroup}>
            <div className={s.groupIntro}>
              <span className={s.eyebrow}>03 / PROS</span>
              <h3>Pro: Agent &amp; Scout</h3>
              <p>
                One €99/month Pro subscription with 24 monthly message credits — toggle between Agent and Scout to see how each workflow uses it.
              </p>
            </div>
            <ProPlanCard />
          </div>
        </section>

        <section id="calculator" aria-labelledby="calculator-title">
          <div className={s.sectionHead}>
            <div>
              <span className={s.eyebrow}>02 / THE ESTIMATE</span>
              <h2 id="calculator-title" data-route-reveal="">
                Fee &amp; payout <ScriptAccent>calculator.</ScriptAccent>
              </h2>
            </div>
            <p className={s.calculatorIntro}>
              Switch between club campaigns and creator earnings to see exact net amounts across every fee layer.
            </p>
          </div>
          <FeeCalculator />
        </section>

        <section id="fees" aria-labelledby="fees-title">
          <div className={s.sectionHead}>
            <div>
              <span className={s.eyebrow}>03 / THE TRANSACTIONS</span>
              <h2 id="fees-title" data-route-reveal="">
                Transaction <ScriptAccent>fees.</ScriptAccent>
              </h2>
            </div>
          </div>
          {fees.map(group => (
            <section id={`fee-${group.slug}`} className={s.feeGroup} key={group.slug}>
              <div>
                <h3 data-route-reveal="">{group.title}</h3>
                <p>{feeDescriptions[group.slug]}</p>
                {group.slug === "earnings" && (
                  <a className={s.textLink} href="/how-it-works#faq-receipts">
                    Receipts and payout protection ↗
                  </a>
                )}
              </div>
              <dl className={s.feeRows}>
                {group.rows.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </section>
      </div>

      <ClosingFrame
        title="Start with"
        accent="your role."
        description="Create your PLYAZ account with your role preselected, or ask our team about a plan or fee."
        primary={{ label: "Create an account", href: signupUrl() }}
        secondary={{ label: "Ask about plans and fees", href: urls.supportEmail }}
      />
    </>
  );
}
