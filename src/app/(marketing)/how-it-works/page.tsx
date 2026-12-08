import type { Metadata } from "next";
import { ClosingFrame } from "@/components/FinalFrame";
import { GuideIndex } from "@/components/launch/GuideIndex";
import { GuideScenes } from "@/components/scenes/GuideScenes";
import { DisclosureAnchor } from "@/components/launch/DisclosureAnchor";
import {
  availability, faq, features, fees, formatPrice, planBenefits, plans, rates, roleList, urls,
} from "@/data/launch";
import s from "./guide.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/how-it-works" },
  title: "How PLYAZ works",
  description: "Explore six football roles, compare plans and see what it costs to message, fund a campaign or withdraw earnings on PLYAZ.",
};

const sections = ["Features", "Roles", "Plans", "Fees", "FAQ"].map(label => ({id: label.toLowerCase(), label}));
const outcomes: Record<(typeof roleList)[number]["slug"], string> = {
  fan: "Follow a player and back their next step.",
  athlete: "Share your match footage and fund a trial.",
  club: "Find a player or raise funds for the team.",
  agent: "Reach clubs and represent your players.",
  scout: "Find players, watch footage and get in touch.",
  ambassador: "Bring your football community to PLYAZ.",
};
const faqGroups = [
  { title: "Account access", slugs: ["sign-in", "privacy"] },
  { title: "Payments", slugs: ["receipts", "refunds", "staff"] },
];

export default function GuidePage() {
  return <>
    <header className={s.intro}>
      <div className={`wrap ${s.introSpread}`}>
        <div>
          <span className={s.eyebrow}>PLYAZ / THE PLATFORM</span>
          <h1 data-route-reveal="">How PLYAZ <em>works.</em></h1>
        </div>
        <div className={s.introActions} data-route-reveal="group">
          <p>Follow a player, find a club or fund the next game.</p>
          <a className={s.exampleLink} href="#roles">Find your role ↓</a>
          <a className={s.exampleLink} href="/plans-and-fees">Compare plans and fees ↗</a>
        </div>
      </div>
    </header>
    <GuideIndex sections={sections} className={s.sectionNav} />
    <div className={`wrap ${s.guide}`}>
      <DisclosureAnchor />
      <section id="features" className={s.features}>
        <div className={s.sectionLead}><span className={s.eyebrow}>01 / THE JOURNEY</span><h2 data-route-reveal="">Features</h2></div>
        <div className={s.sectionCopy} data-route-reveal="group"><h3 id="product-example" tabIndex={-1}>From a clip to a conversation.</h3><p>See a match clip, a scout’s message and what happens when a campaign milestone is funded.</p></div>
        <div className={s.productStage} data-route-reveal="frame">
          <div className={s.stageTop}><span>ONE FOOTBALL JOURNEY</span><span>PLYAZ / IN ACTION</span></div>
          <ol className={s.storyIndex} aria-label="Three product moments">
            <li><span>01</span><strong>Feed</strong></li>
            <li><span>02</span><strong>Messages</strong></li>
            <li><span>03</span><strong>Wallet</strong></li>
          </ol>
          <GuideScenes />
        </div>
        <div className={s.featureIndex}>{features.map((feature, index) => (
          <article key={feature.title} className={s.featureItem} data-route-reveal=""><span className={s.itemNumber}>0{index + 1}</span><div><h3>{feature.title}</h3><p>{feature.text}</p></div></article>
        ))}</div>
      </section>
      <section id="roles">
        <div className={s.sectionLead}><span className={s.eyebrow}>02 / THE PEOPLE</span><h2 data-route-reveal="">Roles</h2><p>Choose the part you play in football.</p></div>
        <div>{roleList.map((role, index) => <details id={`role-${role.slug}`} key={role.slug}>
          <summary className={s.rosterRow}><span className={s.itemNumber}>0{index + 1}</span><span className={s.roleName}>{role.name}</span><small>{outcomes[role.slug]}</small></summary>
          <div className={s.body}>
            <dl className={s.roleInfo}>
              <div><dt>What you can do</dt><dd>{role.action}</dd></div>
              <div><dt>Earnings and spending</dt><dd>{role.money}</dd></div>
              <div><dt>Where to start</dt><dd>{role.start}</dd></div>
            </dl>
            <a href={role.slug === "fan" ? urls.campaigns : role.slug === "club" ? "/partners" : urls.signup}>
              {role.slug === "fan" ? "Browse campaigns" : role.slug === "club" ? "Explore club plans" : "Create your PLYAZ account"} ↗
            </a>
          </div>
        </details>)}</div>
      </section>
      <section id="plans">
        <div className={s.sectionLead}><span className={s.eyebrow}>03 / THE OPTIONS</span><h2 data-route-reveal="">Plans</h2><p>Monthly subscriptions and a free starting point for clubs.</p><a className={s.exampleLink} href="/plans-and-fees#plans">See the full comparison ↗</a></div>
        <div className={s.planRows}>{plans.map(plan => <details id={`plan-${plan.slug}`} key={plan.slug} className={plan.campaign ? s.clubPlan : undefined}>
          <summary><span>{plan.name}{plan.trialDays && <small>{plan.trialDays}-day trial</small>}</span><span className={s.price}>{formatPrice(plan.price)}</span></summary>
          <div className={s.body}>{planBenefits(plan).map(benefit => <p key={benefit}>{benefit}</p>)}</div>
        </details>)}</div>
      </section>
      <section id="fees">
        <div className={s.sectionLead}><span className={s.eyebrow}>04 / THE COST</span><h2 data-route-reveal="">Fees</h2><p>What fans spend, what creators receive and how referrals pay.</p><a className={s.exampleLink} href="/plans-and-fees#fees">See all transaction fees ↗</a></div>
        <div>
          <dl className={s.ratePreview}>
            <div><dt>Fan message to an athlete or club</dt><dd>{rates.athleteMessagePLY} PLY</dd></div>
            <div><dt>Fan message to an agent, scout or ambassador</dt><dd>{rates.professionalMessagePLY} PLY</dd></div>
          </dl>
          {fees.map(group => <details id={`fee-${group.slug}`} key={group.slug}>
            <summary>{group.title}</summary>
            <dl className={s.rates}>{group.rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          </details>)}
        </div>
      </section>
      <section id="faq">
        <div className={s.sectionLead}><span className={s.eyebrow}>05 / THE DETAILS</span><h2 data-route-reveal="">FAQ</h2><p>Account help and launch availability.</p></div>
        <div>
          {faqGroups.map(group => <div className={s.faqGroup} key={group.title}>
            <h3>{group.title}</h3>
            {faq.filter(item => group.slugs.includes(item.slug)).map(item => <details id={`faq-${item.slug}`} key={item.slug}>
              <summary>{item.title}</summary><div className={s.body}><p>{item.text}</p></div>
            </details>)}
          </div>)}
          <div className={s.faqGroup}>
            <h3>Launch availability</h3>
            <details id="launch-availability"><summary>What is unavailable at launch?</summary>
              <div className={s.body}>{availability.map(item => <p key={item.name}>{item.name} {item.status === "switched-off" ? "are built and switched off at launch." : "are unavailable at launch."}</p>)}</div>
            </details>
          </div>
          <p className={s.help}><a href={urls.supportEmail}>Contact PLYAZ support</a></p>
        </div>
      </section>
    </div>
    <ClosingFrame title="Find your place" accent="in football." description="Choose a role on PLYAZ and start with the part of the game you know." primary={{label: "Join PLYAZ", href: urls.signup}} secondary={{label: "Compare plans", href: "/plans-and-fees"}} />
  </>;
}
