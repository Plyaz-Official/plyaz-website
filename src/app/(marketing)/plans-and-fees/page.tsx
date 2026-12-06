import type { Metadata } from "next";
import { ClosingFrame } from "@/components/FinalFrame";
import { fees, formatPrice, planBenefits, plans, rates, urls } from "@/data/launch";
import s from "./pricing.module.css";

export const metadata: Metadata = {
  title: "Plans & fees",
  description: "Compare five PLYAZ plans, message prices in PLY, campaign fees and cash-out terms.",
  alternates: { canonical: "/plans-and-fees" },
};

const creatorPlan = plans.find(plan => plan.creatorCut !== undefined)!;
const clubPlans = plans.flatMap(plan => plan.campaign ? [{...plan, campaign: plan.campaign}] : []);
const professionalPlans = plans.filter(plan => !plan.campaign && plan.creatorCut === undefined);
const feeDescriptions: Record<(typeof fees)[number]["slug"], string> = {
  "fan-messages": "PLY is the in-app unit fans use for messages and other interactions. The message price depends on who receives it.",
  wallet: "A top-up adds PLY to your wallet. Fees and applicable VAT are shown separately.",
  earnings: "The platform cut applies to creator earnings. Cash-out has its own fee and minimum.",
  referrals: "Agents, scouts and ambassadors can earn from eligible referrals.",
};

function PlanCard({plan}: {plan: (typeof plans)[number]}) {
  return <article id={`plan-${plan.slug}`} className={s.planCard}>
    <h3>{plan.name}</h3>
    <strong>{formatPrice(plan.price)}</strong>
    {plan.trialDays && <p className={s.trial}>{plan.trialDays}-day trial</p>}
    <ul>{planBenefits(plan).map(benefit => <li key={benefit}>{benefit}</li>)}</ul>
  </article>;
}

export default function PricingPage() {
  return <>
    <header className={`wrap ${s.hero}`}>
      <h1 data-route-reveal="">Plans <em>&amp; fees.</em></h1>
      <p>Compare what’s included in a plan and see what it costs to message, fund a campaign or withdraw earnings.</p>
      <div className="actions">
        <a className="button hot" href="#plans">Compare plans</a>
        <a className={s.textLink} href="#fees">See transaction fees ↓</a>
      </div>
      <ul className={s.priceIndex} aria-label="Plans at a glance">
        {plans.map(plan => <li key={plan.slug}><a href={`#plan-${plan.slug}`}>
          <span>{plan.name}</span><strong>{formatPrice(plan.price)}</strong>
          {plan.trialDays && <small>{plan.trialDays}-day trial</small>}
        </a></li>)}
      </ul>
    </header>

    <div className={`wrap ${s.content}`}>
      <section id="plans" aria-labelledby="plans-title">
        <div className={s.sectionHead}>
          <h2 id="plans-title" data-route-reveal="">Compare plans</h2>
          <nav aria-label="Plans by audience">
            <a href="#creator-plans">Creators</a><a href="#club-plans">Clubs</a><a href="#professional-plans">Agents &amp; scouts</a>
          </nav>
        </div>
        <div id="creator-plans" className={s.planGroup}>
          <div><h3>Creators</h3><p>Compare the platform cut on the free plan with Creator Premium.</p>
            <dl className={s.quickFacts}><div><dt>Free plan</dt><dd>{rates.freeCreatorCut}%</dd></div><div><dt>Creator Premium</dt><dd>{creatorPlan.creatorCut}%</dd></div></dl>
          </div>
          <PlanCard plan={creatorPlan} />
        </div>
        <div id="club-plans" className={s.planGroup}>
          <div><h3>Clubs</h3><p>Compare campaign limits, fees and message credits.</p><a className={s.textLink} href="/partners#club-options">See how clubs use PLYAZ ↗</a></div>
          <div className={s.clubCards}>{clubPlans.map(plan => <article id={`plan-${plan.slug}`} className={s.planCard} key={plan.slug}>
            <h3>{plan.name}</h3><strong>{formatPrice(plan.price)}</strong>
            <dl className={s.planFacts}>
              <div><dt>Campaign cap</dt><dd>€{plan.campaign.cap.toLocaleString("en-GB")}</dd></div>
              <div><dt>Campaign fee</dt><dd>{plan.campaign.fee}%</dd></div>
              <div><dt>Monthly message credits</dt><dd>{plan.credits ?? "None included"}</dd></div>
            </dl>
          </article>)}</div>
        </div>
        <div id="professional-plans" className={s.planGroup}>
          <div><h3>Agents &amp; scouts</h3><p>Choose the plan that matches your role.</p></div>
          <div className={s.clubCards}>{professionalPlans.map(plan => <PlanCard key={plan.slug} plan={plan} />)}</div>
        </div>
      </section>

      <section id="fees" aria-labelledby="fees-title">
        <div className={s.sectionHead}><h2 id="fees-title" data-route-reveal="">Transaction fees</h2></div>
        <dl className={s.messageRates}>
          <div><dt>Fan message to an athlete or club</dt><dd>{rates.athleteMessagePLY} PLY</dd></div>
          <div><dt>Fan message to an agent, scout or ambassador</dt><dd>{rates.professionalMessagePLY} PLY</dd></div>
        </dl>
        {fees.map(group => <section id={`fee-${group.slug}`} className={s.feeGroup} key={group.slug}>
          <div>
            <h3>{group.title}</h3>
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
