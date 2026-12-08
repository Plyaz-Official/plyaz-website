import type { Metadata } from "next";
import { ClosingFrame } from "@/components/FinalFrame";
import { fees, formatPrice, plans, rates, roleList, urls } from "@/data/launch";
import { ComparisonTable } from "./ComparisonTable";
import s from "./pricing.module.css";

export const metadata: Metadata = {
  title: "Plans & fees",
  description: "Compare five PLYAZ plans, message prices in PLY, campaign fees and cash-out terms.",
  alternates: { canonical: "/plans-and-fees" },
};

const creatorPlan = plans.find(plan => plan.creatorCut !== undefined)!;
const clubStarter = plans.find(plan => plan.slug === "club-starter")!;
const clubGrowth = plans.find(plan => plan.slug === "club-growth")!;
const agentPlan = plans.find(plan => plan.slug === "agent-premium")!;
const scoutPlan = plans.find(plan => plan.slug === "scout-premium")!;
const agentRole = roleList.find(role => role.slug === "agent")!;
const scoutRole = roleList.find(role => role.slug === "scout")!;
const feeDescriptions: Record<(typeof fees)[number]["slug"], string> = {
  "fan-messages": "PLY is the in-app unit fans use for messages and other interactions. The message price depends on who receives it.",
  wallet: "A top-up adds PLY to your wallet. Fees and applicable VAT are shown separately.",
  earnings: "The platform cut applies to creator earnings. Cash-out has its own fee and minimum.",
  referrals: "Agents, scouts and ambassadors can earn from eligible referrals.",
};

export default function PricingPage() {
  return <>
    <header className={`wrap ${s.hero}`}>
      <div className={s.heroGrid}>
        <div><span className={s.eyebrow}>PLYAZ / THE COST</span><h1 data-route-reveal="">Plans <em>&amp; fees.</em></h1></div>
        <div className={s.heroAside}>
          <p>Compare what’s included in a plan and see what it costs to message, fund a campaign or withdraw earnings.</p>
          <div className="actions">
            <a className="button hot" href="#plans">Compare plans</a>
            <a className={s.textLink} href="#fees">See transaction fees ↓</a>
          </div>
        </div>
      </div>
      <nav className={s.priceIndex} aria-label="Plans at a glance" data-route-reveal="group">
        <a href="#creator-plans"><span>01 / CREATORS</span><strong>Free <i>→</i> {formatPrice(creatorPlan.price)}</strong></a>
        <a href="#club-plans"><span>02 / CLUBS</span><strong>{formatPrice(clubStarter.price)} <i>→</i> {formatPrice(clubGrowth.price)}</strong></a>
        <a href="#professional-plans"><span>03 / AGENTS &amp; SCOUTS</span><strong>{formatPrice(agentPlan.price)}</strong></a>
      </nav>
    </header>

    <div className={`wrap ${s.content}`}>
      <section id="plans" aria-labelledby="plans-title">
        <div className={s.sectionHead}>
          <div><span className={s.eyebrow}>01 / THE OPTIONS</span><h2 id="plans-title" data-route-reveal="">Compare plans</h2></div>
          <nav aria-label="Plans by audience">
            <a href="#creator-plans">Creators</a><a href="#club-plans">Clubs</a><a href="#professional-plans">Agents &amp; scouts</a>
          </nav>
        </div>
        <div id="creator-plans" className={s.planGroup}>
          <div className={s.groupIntro}><span className={s.eyebrow}>01 / CREATORS</span><h3>Creators</h3><p>Compare the platform cut on the free plan with Creator Premium.</p>
          </div>
          <ComparisonTable label="Creator" columns={[
            {name: "Free plan", price: "Free"},
            {id: `plan-${creatorPlan.slug}`, name: creatorPlan.name, price: formatPrice(creatorPlan.price), note: `${creatorPlan.trialDays}-day trial`},
          ]} rows={[
            {label: "Platform cut on creator earnings", values: [`${rates.freeCreatorCut}%`, `${creatorPlan.creatorCut}%`]},
            {label: "Monthly message credits", values: ["—", String(creatorPlan.credits)]},
          ]} />
        </div>
        <div id="club-plans" className={s.planGroup}>
          <div className={s.groupIntro}><span className={s.eyebrow}>02 / CLUBS</span><h3>Clubs</h3><p>Compare campaign limits, fees and message credits.</p><a className={s.textLink} href="/partners#club-options">See how clubs use PLYAZ ↗</a></div>
          <ComparisonTable label="Club" columns={[
            {id: `plan-${clubStarter.slug}`, name: clubStarter.name, price: formatPrice(clubStarter.price)},
            {id: `plan-${clubGrowth.slug}`, name: clubGrowth.name, price: formatPrice(clubGrowth.price)},
          ]} rows={[
            {label: "Campaign cap", values: [`€${clubStarter.campaign!.cap.toLocaleString("en-GB")}`, `€${clubGrowth.campaign!.cap.toLocaleString("en-GB")}`]},
            {label: "Campaign fee", values: [`${clubStarter.campaign!.fee}%`, `${clubGrowth.campaign!.fee}%`]},
            {label: "Monthly message credits", values: ["None included", String(clubGrowth.credits)]},
          ]} />
        </div>
        <div id="professional-plans" className={s.planGroup}>
          <div className={s.groupIntro}><span className={s.eyebrow}>03 / THE PROFESSIONALS</span><h3>Agents &amp; scouts</h3><p>Choose the plan that matches your role.</p></div>
          <ComparisonTable label="Agent and scout" columns={[
            {id: `plan-${agentPlan.slug}`, name: agentPlan.name, price: formatPrice(agentPlan.price)},
            {id: `plan-${scoutPlan.slug}`, name: scoutPlan.name, price: formatPrice(scoutPlan.price)},
          ]} rows={[
            {label: "Monthly message credits", values: [String(agentPlan.credits), String(scoutPlan.credits)]},
            {label: "What you can do", values: [agentRole.action, scoutRole.action]},
          ]} />
        </div>
      </section>

      <section id="fees" aria-labelledby="fees-title">
        <div className={s.sectionHead}><div><span className={s.eyebrow}>02 / THE TRANSACTIONS</span><h2 id="fees-title" data-route-reveal="">Transaction fees</h2></div></div>
        <div className={s.ratePanel} data-route-reveal="frame">
          <div className={s.ratePanelTop}><span>FAN MESSAGES</span><span>IN-APP COSTS / PLY</span></div>
          <dl className={s.messageRates}>
            <div><dt>To an athlete or club</dt><dd>{rates.athleteMessagePLY} <span>PLY</span></dd></div>
            <div><dt>To an agent, scout or ambassador</dt><dd>{rates.professionalMessagePLY} <span>PLY</span></dd></div>
          </dl>
        </div>
        {fees.map(group => <section id={`fee-${group.slug}`} className={s.feeGroup} key={group.slug}>
          <div>
            <h3 data-route-reveal="">{group.title}</h3>
            <p>{feeDescriptions[group.slug]}</p>
            {group.slug === "earnings" && <a className={s.textLink} href="/how-it-works#faq-receipts">Receipts and payment help ↗</a>}
          </div>
          <dl className={s.feeRows}>{group.rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </section>)}
      </section>
    </div>
    <ClosingFrame title="Start with" accent="your role." description="Create an account to get started, or ask us about a plan or fee." primary={{label: "Create an account", href: urls.signup}}
      secondary={{label: "Ask about plans and fees", href: urls.supportEmail}} />
  </>;
}
