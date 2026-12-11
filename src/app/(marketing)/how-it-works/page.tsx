import type { Metadata } from "next";
import { ClosingFrame } from "@/components/FinalFrame";
import { DisclosureAnchor } from "@/components/launch/DisclosureAnchor";
import { GuideRoleDeck } from "@/components/launch/GuideRoleDeck";
import { ScriptAccent } from "@/components/ScriptAccent";
import { faq, plans, rates, signupUrl, urls } from "@/data/launch";
import s from "./guide.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/how-it-works" },
  title: "How PLYAZ works",
  description:
    "Four connected steps, six football roles, and transparent milestone funding on PLYAZ.",
};

const flowReel = [
  {
    num: "01",
    badge: "ROLE SETUP",
    title: "Pick your role",
    text: "Sign up free in two minutes and land on a workspace built for your role.",
    image: "/media/flow-boots.jpg",
    alt: "Footballer lacing up leather boots on a changing room bench",
  },
  {
    num: "02",
    badge: "VERIFIED CLIP",
    title: "Share match footage",
    text: "Post clips from real games so scouts and managers see your movement.",
    image: "/media/flow-footage.jpg",
    alt: "Footballer in match action",
  },
  {
    num: "03",
    badge: "TRIAL INVITE",
    title: "Open direct talks",
    text: "Attach clips and availability directly to recruiting clubs—no buried DMs.",
    image: "/media/hero-tunnel.webp",
    alt: "Floodlit stadium tunnel opening onto a pitch",
  },
  {
    num: "04",
    badge: "WALLET FUNDED",
    title: "Fund clear milestones",
    text: "Supporters back trials, kit, or away travel in PLY straight to your wallet.",
    image: "/media/hero-ambient-poster.jpg",
    alt: "Floodlit football pitch at night with amber stadium lights",
  },
] as const;

const coreFaqSlugs = ["ply", "refunds", "under-18", "staff", "receipts"] as const;
const clubGrowth = plans.find(p => p.slug === "club-growth")!;
const clubGrowthPrice = clubGrowth.price.kind === "monthly" ? clubGrowth.price.euros : 59;

export default function GuidePage() {
  const coreFaqs = faq.filter(item =>
    (coreFaqSlugs as readonly string[]).includes(item.slug),
  );

  return (
    <>
      <header className={s.intro}>
        <div className={`wrap ${s.introSpread}`}>
          <div>
            <span className={s.eyebrow}>PLYAZ / THE PLATFORM</span>
            <h1 data-route-reveal="">
              How PLYAZ <ScriptAccent>works.</ScriptAccent>
            </h1>
          </div>
          <div className={s.introActions} data-route-reveal="group">
            <p>
              Post match footage, get seen by clubs and scouts, and fund your season in clear milestones.
            </p>
            <div className={s.introCtaRow}>
              <a className="button hot" href={signupUrl()}>
                Join PLYAZ
              </a>
              <a className={`${s.exampleLink} ${s.diagonalLink}`} href="/plans-and-fees">
                Compare plans &amp; fees <span aria-hidden="true">↗</span>
              </a>
            </div>
            <dl className={s.quickStats}>
              <div>
                <dt>Roles</dt>
                <dd className="scoreboard-num">06</dd>
              </div>
              <div>
                <dt>To start</dt>
                <dd className="scoreboard-num">€0</dd>
              </div>
              <div>
                <dt>Fan unit</dt>
                <dd className="scoreboard-num">€{rates.plyEUR.toFixed(2)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </header>

      <div className={`wrap ${s.guide}`}>
        <DisclosureAnchor />

        <section id="journey" className={s.flowSection}>
          <div className={s.flowHeader}>
            <div>
              <span className={s.eyebrow} style={{ color: "var(--color-flame-2)", marginBottom: "0.85rem" }}>
                01 / THE FLOW
              </span>
              <h2 data-route-reveal="">
                Four steps <ScriptAccent>into the game.</ScriptAccent>
              </h2>
            </div>
            <p className={s.flowIntro}>
              From your first match clip to a funded away trip or trial invite—four connected moments, zero bloat.
            </p>
          </div>

          <div className={s.flowReel} data-route-reveal="group">
            {flowReel.map(step => (
              <article key={step.num} className={s.flowCard}>
                <img src={step.image} alt={step.alt} loading="lazy" />
                <div className={s.flowCardScrim} aria-hidden="true" />
                <div className={s.flowCardTop}>
                  <span className={s.flowCardNum}>{step.num}</span>
                  <span className={s.flowCardPill}>{step.badge}</span>
                </div>
                <div className={s.flowCardBody}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="roles" className={`${s.rolesBand} ${s.obsidianBand}`}>
          <div className={s.rolesBandHead}>
            <div>
              <span className={s.eyebrow}>02 / SIX ROLES · DRAG OR CLICK</span>
              <h2 data-route-reveal="">
                Pick your <ScriptAccent>position.</ScriptAccent>
              </h2>
            </div>
            <p className={s.rolesBandCopy}>
              Swipe or click any card to inspect what each role can do, how money moves, and where to start.
            </p>
          </div>
          <div className={s.rolesDeckWrap}>
            <GuideRoleDeck />
          </div>
        </section>

        <section id="faq">
          <div className={s.sectionLead}>
            <span className={s.eyebrow}>03 / STRAIGHT ANSWERS</span>
            <h2 data-route-reveal="">
              Common <ScriptAccent>questions.</ScriptAccent>
            </h2>
            <p>PLY, refunds, under-18 safeguarding, and payout protection.</p>
            <div className={s.plansBridge}>
              <span className={s.eyebrow}>PLANS &amp; PAYOUTS</span>
              <strong>Free → €{clubGrowthPrice}/mo</strong>
              <p>Athletes &amp; Club Starter are free. Estimate exact net payouts with the live calculator.</p>
              <a className={`${s.exampleLink} ${s.diagonalLink}`} href="/plans-and-fees#calculator">
                Open fee calculator <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div>
            <div className={s.faqGroup}>
              {coreFaqs.map(item => (
                <details id={`faq-${item.slug}`} key={item.slug}>
                  <summary>{item.title}</summary>
                  <div className={s.body}>
                    <p>{item.text}</p>
                  </div>
                </details>
              ))}
            </div>
            <p className={s.help}>
              Still have a question? <a href={urls.supportEmail}>Contact PLYAZ support ↗</a>
            </p>
          </div>
        </section>
      </div>

      <ClosingFrame
        title="Find your place"
        accent="in football."
        description="Choose your role on PLYAZ and land directly on your tailored setup."
        primary={{ label: "Join PLYAZ", href: signupUrl() }}
        secondary={{ label: "Compare plans & fees", href: "/plans-and-fees" }}
      />
    </>
  );
}
