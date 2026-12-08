import type { Metadata } from "next";
import { ClosingFrame } from "@/components/FinalFrame";
import { GuideIndex } from "@/components/launch/GuideIndex";
import { GuideScenes } from "@/components/scenes/GuideScenes";
import { DisclosureAnchor } from "@/components/launch/DisclosureAnchor";
import { GuideHeroStory } from "@/components/launch/GuideHeroStory";
import { GuideRoles } from "@/components/launch/GuideRoles";
import { JourneyTrack } from "@/components/launch/JourneyTrack";
import { ScriptAccent } from "@/components/ScriptAccent";
import {
  availability,
  faq,
  features,
  formatPrice,
  planBenefits,
  plans,
  rates,
  signupUrl,
  topUpPreviewPLY,
  urls,
} from "@/data/launch";
import s from "./guide.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/how-it-works" },
  title: "How PLYAZ works",
  description: "Explore six football roles, compare plans and see what it costs to message, fund a campaign or withdraw earnings on PLYAZ.",
};

const sections = ["Journey", "Features", "Roles", "Plans", "Fees", "FAQ"].map(label => ({
  id: label.toLowerCase(),
  label,
}));

const planGroups = [
  {
    title: "Creators",
    description: `Start free (${rates.freeCreatorCut}% cut), then add Creator Premium when you earn above €${rates.creatorBreakEvenEUR}/month.`,
    slugs: ["creator-premium"],
  },
  {
    title: "Clubs",
    description: `Starter is free up to €15,000; Growth pays for itself once your club raises €${rates.clubGrowthBreakEvenEUR.toLocaleString("en-GB")} in a month.`,
    slugs: ["club-starter", "club-growth"],
  },
  {
    title: "Pros",
    description: "One €99/month Pro tier (24 monthly credits) tailored to either Agents or Scouts.",
    slugs: ["agent-premium", "scout-premium"],
  },
];

const faqGroups = [
  { title: "PLY & payments", slugs: ["ply", "refunds", "staff", "receipts"] },
  { title: "Safety & accounts", slugs: ["under-18", "sign-in", "privacy"] },
];

export default function GuidePage() {
  return (
    <>
      <header className={s.intro}>
        <div className={`wrap ${s.introSpread}`}>
          <div>
            <span className={s.eyebrow}>PLYAZ / THE PLATFORM</span>
            <h1 data-route-reveal="">
              How PLYAZ <ScriptAccent>works.</ScriptAccent>
            </h1>
            <div className={s.plyCallout}>
              <span className={s.plyPill}>PLY</span>
              <p>
                <strong>1 PLY = €{rates.plyEUR.toFixed(2)}</strong> — the in-app unit fans use for messages and tips.{" "}
                <span>€10 top-up → {topUpPreviewPLY(10)} PLY after the {rates.topUp}% card fee.</span>
              </p>
            </div>
          </div>
          <div className={s.introActions} data-route-reveal="group">
            <p>Follow a player, find a club or fund the next game.</p>
            <GuideHeroStory />
            <div className={s.introLinks}>
              <a className={`${s.exampleLink} ${s.downLink}`} href="#roles">
                Find your role <span aria-hidden="true">↓</span>
              </a>
              <a className={`${s.exampleLink} ${s.diagonalLink}`} href="/plans-and-fees">
                Compare plans and fees <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      <GuideIndex sections={sections} className={s.sectionNav} />

      <div className={`wrap ${s.guide}`}>
        <DisclosureAnchor />

        <section id="journey" className={s.journey}>
          <div className={s.sectionLead}>
            <span className={s.eyebrow}>01 / THE JOURNEY</span>
            <h2 data-route-reveal="">
              Four steps <ScriptAccent>into the game.</ScriptAccent>
            </h2>
          </div>
          <p className={s.journeyIntro}>
            From opening an account to funding a real milestone, the whole flow connects in four steps.
          </p>
          <JourneyTrack className={s.journeyTrack}>
            {features.map((feature, index) => (
              <article key={feature.title} className={s.journeyStep}>
                <span className={s.itemNumber}>0{index + 1}</span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </JourneyTrack>
        </section>

        <section id="features" className={s.features}>
          <div className={s.sectionLead}>
            <span className={s.eyebrow}>02 / IN ACTION</span>
            <h2 data-route-reveal="">
              Platform <ScriptAccent>features.</ScriptAccent>
            </h2>
          </div>
          <div className={s.sectionCopy} data-route-reveal="group">
            <h3 id="product-example" tabIndex={-1}>
              An introduction, then an away coach funded.
            </h3>
            <p>
              Beyond individual trials, agents introduce players directly to clubs and squads fund matchday travel in clear milestones.
            </p>
          </div>
          <div className={s.productStage} data-route-reveal="frame">
            <div className={s.stageTop}>
              <span>AGENT → CLUB → SQUAD WALLET</span>
              <span>PLYAZ / IN ACTION</span>
            </div>
            <ol className={s.storyIndex} aria-label="Three product moments">
              <li>
                <span>01</span>
                <strong>Feed</strong>
              </li>
              <li>
                <span>02</span>
                <strong>Messages</strong>
              </li>
              <li>
                <span>03</span>
                <strong>Wallet</strong>
              </li>
            </ol>
            <GuideScenes />
          </div>
        </section>

        <section id="roles">
          <div className={s.sectionLead}>
            <span className={s.eyebrow}>03 / THE PEOPLE</span>
            <h2 data-route-reveal="">
              Six <ScriptAccent>roles.</ScriptAccent>
            </h2>
            <p>Choose the part you play in football.</p>
          </div>
          <GuideRoles />
        </section>

        <section id="plans">
          <div className={s.sectionLead}>
            <span className={s.eyebrow}>04 / THE OPTIONS</span>
            <h2 data-route-reveal="">
              Launch <ScriptAccent>plans.</ScriptAccent>
            </h2>
            <p>Grouped by Creators, Clubs and Pros — compare every tier on one table.</p>
            <a className={`${s.exampleLink} ${s.diagonalLink}`} href="/plans-and-fees#plans">
              See the full comparison <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className={s.planGroups}>
            {planGroups.map(group => (
              <div className={s.planGroup} key={group.title}>
                <div>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                </div>
                <div>
                  {plans
                    .filter(plan => group.slugs.includes(plan.slug))
                    .map(plan => (
                      <details id={`plan-${plan.slug}`} key={plan.slug}>
                        <summary>
                          <span>
                            {plan.name}
                            {plan.trialDays && <small>{plan.trialDays}-day trial</small>}
                          </span>
                          <span className={s.price}>{formatPrice(plan.price)}</span>
                        </summary>
                        <div className={s.body}>
                          {planBenefits(plan).map(benefit => (
                            <p key={benefit}>{benefit}</p>
                          ))}
                        </div>
                      </details>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="fees">
          <div className={s.sectionLead}>
            <span className={s.eyebrow}>05 / THE COST</span>
            <h2 data-route-reveal="">
              Clear <ScriptAccent>fees.</ScriptAccent>
            </h2>
            <p>Three headline numbers to know before you start.</p>
            <a className={`${s.exampleLink} ${s.diagonalLink}`} href="/plans-and-fees#fees">
              Open the fee calculator &amp; full table <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div>
            <dl className={s.ratePreview}>
              <div id="fee-fan-messages">
                <dt>Fan message to an athlete or club</dt>
                <dd>{rates.athleteMessagePLY} PLY</dd>
                <small>€{rates.plyEUR.toFixed(2)} equivalent</small>
              </div>
              <div id="fee-wallet">
                <dt>Card top-up fee</dt>
                <dd>{rates.topUp}%</dd>
                <small>€10 → {topUpPreviewPLY(10)} PLY</small>
              </div>
              <div id="fee-earnings">
                <dt>Cash-out threshold</dt>
                <dd>€{rates.minimumCashOutEUR}</dd>
                <small>{rates.cashOutPercent}% withdrawal fee</small>
              </div>
            </dl>
            <div className={s.feeProgressCard}>
              <div>
                <span>RECURRING MILESTONE PAYOUTS</span>
                <b>€60 of €60 funded → released to wallet</b>
              </div>
              <div className={s.orangeBar} aria-hidden="true">
                <span style={{ width: "100%" }} />
              </div>
            </div>
            <p className={s.feeNote}>
              Full attachment rates, VAT rules, referral commissions and a live payout calculator are on{" "}
              <a href="/plans-and-fees#fees">Plans &amp; fees</a>.
            </p>
          </div>
        </section>

        <section id="faq">
          <div className={s.sectionLead}>
            <span className={s.eyebrow}>06 / THE DETAILS</span>
            <h2 data-route-reveal="">
              Common <ScriptAccent>questions.</ScriptAccent>
            </h2>
            <p>Straight answers on PLY, refunds, under-18 safety and payouts.</p>
          </div>
          <div>
            {faqGroups.map(group => (
              <div className={s.faqGroup} key={group.title}>
                <h3>{group.title}</h3>
                {faq
                  .filter(item => group.slugs.includes(item.slug))
                  .map(item => (
                    <details id={`faq-${item.slug}`} key={item.slug}>
                      <summary>{item.title}</summary>
                      <div className={s.body}>
                        <p>{item.text}</p>
                      </div>
                    </details>
                  ))}
              </div>
            ))}
            <div className={s.faqGroup}>
              <h3>Launch availability</h3>
              <details id="launch-availability">
                <summary>What is switched off at launch?</summary>
                <div className={s.body}>
                  {availability.map(item => (
                    <p key={item.name}>
                      {item.name}{" "}
                      {item.status === "switched-off"
                        ? "are built and switched off at launch."
                        : "are unavailable at launch."}
                    </p>
                  ))}
                </div>
              </details>
            </div>
            <p className={s.help}>
              <a href={urls.supportEmail}>Contact PLYAZ support</a>
            </p>
          </div>
        </section>
      </div>

      <ClosingFrame
        title="Find your place"
        accent="in football."
        description="Choose your role on PLYAZ and land directly on your setup."
        primary={{ label: "Join PLYAZ", href: signupUrl() }}
        secondary={{ label: "Compare plans & fees", href: "/plans-and-fees" }}
      />
    </>
  );
}
