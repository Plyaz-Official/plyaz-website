import type { Metadata } from "next";
import { ClosingFrame } from "@/components/FinalFrame";
import { fees, rates, signupUrl, topUpPreviewPLY, urls } from "@/data/launch";
import { PricingDock, PricingExplorer } from "./PricingExplorer";
import { ScriptAccent } from "@/components/ScriptAccent";
import s from "./pricing.module.css";

export const metadata: Metadata = {
  title: "Plans & fees",
  description:
    "Compare PLYAZ plans by role, see exact euro equivalents for PLY, calculate net payouts, and review every transaction fee.",
  alternates: { canonical: "/plans-and-fees" },
};

const feeDescriptions: Record<(typeof fees)[number]["slug"], string> = {
  "fan-messages": `1 PLY = €${rates.plyEUR.toFixed(2)}. Rates depend on recipient and attachments.`,
  wallet: "Top-ups convert euros into PLY. Card fees and GB VAT shown upfront.",
  earnings: "Platform cut + earn fee apply on earnings. Bank cash-outs from €25.",
  referrals: "Automatic referral commissions on invited plans and funded campaigns.",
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
                Pick your role to see exact pricing in seconds—then calculate what lands in your wallet after every fee layer.
              </p>
              <div className="actions">
                <a className="button hot" href="#calculator">
                  Calculate your payout
                </a>
                <a className={s.textLink} href="#fees">
                  Every transaction fee ↓
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className={`wrap ${s.content}`}>
        <PricingExplorer />

        <section id="fees" aria-labelledby="fees-title">
          <div className={s.sectionHead}>
            <div>
              <span className={s.eyebrow}>03 / EVERY FEE IN PLAIN SIGHT</span>
              <h2 id="fees-title" data-route-reveal="">
                Transaction <ScriptAccent>fees.</ScriptAccent>
              </h2>
            </div>
          </div>

          <div className={s.plyNote} data-route-reveal="">
            <div className={s.plyNoteMain}>
              <span className={s.plyBadge}>PLY</span>
              <p>
                <strong>1 PLY = €{rates.plyEUR.toFixed(2)}</strong> — the in-app unit fans use for messages, reactions and tips. Subscriptions and campaign milestones are priced in euros.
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

          <div className={s.feeBento} data-route-reveal="group">
            {fees.map((group, idx) => (
              <article id={`fee-${group.slug}`} className={s.feeBentoCard} key={group.slug}>
                <div className={s.feeBentoHead}>
                  <span className={s.eyebrow}>0{idx + 1} / {group.title}</span>
                  <h3>{group.title}</h3>
                  <p>{feeDescriptions[group.slug]}</p>
                </div>
                <dl className={s.feeRows}>
                  {group.rows.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
                {group.slug === "earnings" && (
                  <a className={s.textLink} href="/how-it-works#faq-receipts">
                    Receipts &amp; payout protection ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
      </div>

      <PricingDock />

      <ClosingFrame
        title="Start with"
        accent="your role."
        description="Create your PLYAZ account with your role preselected, or ask our team about a plan or fee."
        primary={{ label: "Create an account", href: signupUrl() }}
        secondary={{ label: "Ask about plans & fees", href: urls.supportEmail }}
      />
    </>
  );
}
