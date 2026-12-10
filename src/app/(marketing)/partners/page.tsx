import { ClubScenes } from "@/components/scenes/ClubScenes";
import { ClosingFrame } from "@/components/FinalFrame";
import { PartnersDock } from "@/components/launch/PartnersDock";
import { formatPrice, plans, rates, signupUrl, urls } from "@/data/launch";
import { ScriptAccent } from "@/components/ScriptAccent";

export const metadata = {
  alternates: { canonical: "/partners" },
  title: "Clubs & partners",
  description:
    "Post squad vacancies, invite players from verified match clips, fund away travel in milestones, and support released academy players.",
};

const partners = [
  { file: "rise-logo", name: "RISE", role: "Player Aftercare" },
  { file: "arden-logo", name: "Arden University", role: "Enterprise Incubator" },
  { file: "gs-loggo", name: "Grant Sports", role: "Football Representation" },
] as const;

const partnerDeliverables = [
  { label: "01 / CLIP ARCHIVE", text: "Released scholars keep verified match clips visible after leaving academy walls." },
  { label: "02 / CLUB REACH", text: "Direct introductions to Step 3–6 managers and university programmes." },
  { label: "03 / ZERO ADMIN", text: "Player-care teams direct scholars to PLYAZ with no extra operational overhead." },
] as const;

export default function Partners() {
  const clubSignup = signupUrl("club");

  return (
    <>
      <section className="club-hero" aria-labelledby="club-hero-title">
        <div className="club-hero-stage">
          <img
            className="club-hero-photo"
            src="/media/partners-hero.jpg"
            width={1600}
            height={900}
            alt="Floodlit football stadium technical area and wet turf at night"
            fetchPriority="high"
          />
          <div className="club-hero-scrim" aria-hidden="true" />

          <div className="club-hero-topline" aria-hidden="true">
            <span>PLYAZ / CLUBS &amp; PARTNERS</span>
            <span>CLUB STARTER IS FREE</span>
          </div>

          <div className="club-hero-content">
            <div className="club-hero-copy">
              <h1 id="club-hero-title" data-route-reveal="">
                Run your club <ScriptAccent>on PLYAZ.</ScriptAccent>
              </h1>
              <p>
                Publish position vacancies, invite players straight from their match footage, and fund away travel in clear milestones.
              </p>
              <div className="actions">
                <a className="button hot" href={clubSignup}>
                  Start Club Starter (Free)
                </a>
                <a className="club-hero-link" href="#club-options">
                  See how clubs use it <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            <a href="#club-options" className="club-hero-ticket" aria-label="Preview interactive squad vacancy card">
              <div className="club-hero-ticket-head">
                <span>LIVE SQUAD VACANCY</span>
                <b>STEP 5</b>
              </div>
              <strong>Left-back needed · U21</strong>
              <span>Tue &amp; Thu 19:00 · North London · Interactive tactics board ↓</span>
            </a>
          </div>
        </div>
      </section>

      <section className="partner-proof" aria-label="PLYAZ partners">
        <div className="wrap partner-proof-inner">
          <span className="eyebrow partner-proof-label">BACKED BY THE FOOTBALL COMMUNITY</span>
          <div className="partner-bar-grid">
            {partners.map(({ file, name, role }) => (
              <div className="partner-bar-item" key={file}>
                <img src={`/media/${file}.webp`} alt={name} width={140} height={48} loading="lazy" decoding="async" />
                <div className="partner-bar-meta">
                  <strong>{name}</strong>
                  <span>{role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap club-showcase" aria-labelledby="club-options">
        <div className="club-showcase-head">
          <div>
            <span className="eyebrow">01 / MON → THU → SAT</span>
            <h2 id="club-options" data-route-reveal="">
              A week <ScriptAccent>at the club.</ScriptAccent>
            </h2>
          </div>
          <p className="club-showcase-intro" data-route-reveal="">
            Click left or right on the frame—or tap any position on Monday’s tactics board—to see recruitment and milestone funding in action.
          </p>
        </div>
        <ClubScenes />
      </section>

      <section className="club-plans-obsidian" id="club-plans">
        <div className="wrap club-plans">
          <span className="eyebrow" style={{ color: "var(--color-flame-1)", marginBottom: "0.75rem" }}>
            02 / CLUB PRICING
          </span>
          <h2 data-route-reveal="">
            Club <ScriptAccent>plans.</ScriptAccent>
          </h2>
          <div className="club-plans-grid">
            {plans
              .flatMap(plan => (plan.campaign ? [{ ...plan, campaign: plan.campaign }] : []))
              .map(plan => (
                <article key={plan.slug} className={plan.slug === "club-growth" ? "club-plan-growth" : undefined}>
                  <div className="club-plan-head">
                    <h3>{plan.name}</h3>
                    {plan.slug === "club-growth" && <span className="club-plan-pill">BEST ABOVE €2,360/MO</span>}
                  </div>
                  <strong className="scoreboard-num">{formatPrice(plan.price)}</strong>
                  <dl className="club-plan-facts">
                    <div>
                      <dt>Campaign cap</dt>
                      <dd>€{plan.campaign.cap.toLocaleString("en-GB")}</dd>
                    </div>
                    <div>
                      <dt>Campaign fee</dt>
                      <dd>{plan.campaign.fee}%</dd>
                    </div>
                    <div>
                      <dt>Monthly message credits</dt>
                      <dd>{plan.credits ?? "No included credits"}</dd>
                    </div>
                  </dl>
                  <div className="club-plans-actions">
                    <a className={`button ${plan.slug === "club-growth" ? "hot" : "club-plan-outline"}`} href={signupUrl("club")}>
                      Start {plan.name} ↗
                    </a>
                    <a className="text-link" href={`/plans-and-fees#plan-${plan.slug}`}>
                      Full fee breakdown
                    </a>
                  </div>
                </article>
              ))}
          </div>

          <div className="club-plan-nudge" data-route-reveal="">
            <div className="club-plan-nudge-copy">
              <span>UPGRADE BREAK-EVEN / €{rates.clubGrowthBreakEvenEUR.toLocaleString("en-GB")}/MONTH</span>
              <p>
                <strong>Club Growth (€59/month)</strong> cuts the campaign fee from 10% to 7.5% — paying for itself once your club raises{" "}
                <strong>€{rates.clubGrowthBreakEvenEUR.toLocaleString("en-GB")} in a month</strong>, with 16 monthly message credits included.
              </p>
              <div className="club-breakeven-scale" aria-label="Club Growth break-even at €2,360 per month">
                <div className="club-breakeven-track">
                  <span className="club-breakeven-fill" style={{ width: "50%" }} />
                  <i className="club-breakeven-pin" aria-hidden="true" />
                </div>
                <div className="club-breakeven-labels">
                  <span>€0 · Starter (Free)</span>
                  <b>€{rates.clubGrowthBreakEvenEUR.toLocaleString("en-GB")}/mo · Break-even</b>
                  <span>Growth (€59/mo) →</span>
                </div>
              </div>
            </div>
            <a className="button hot club-compare-btn" href="/plans-and-fees#calculator">
              Estimate net payout ↗
            </a>
          </div>
        </div>
      </section>

      <section className="wrap after-release-spread" id="after-release" aria-labelledby="after-release-title">
        <div className="after-release-portrait" data-route-reveal="frame">
          <img
            src="/media/after-release.webp"
            sizes="(max-width: 900px) 84vw, 38vw"
            width={1200}
            height={1458}
            alt="A player carrying footballs across a quiet evening pitch"
            loading="lazy"
          />
        </div>
        <div className="after-release-editorial" data-route-reveal="group">
          <span className="eyebrow">03 / ACADEMIES · EDUCATION · PLAYER CARE</span>
          <h2 id="after-release-title">
            Released at 18. <ScriptAccent>Not finished.</ScriptAccent>
          </h2>
          <p>
            Every season, thousands of scholars leave academy pathways and lose visibility overnight—not ability. PLYAZ keeps them in view for recruiting clubs and education partners.
          </p>
          <dl className="partner-deliverables">
            {partnerDeliverables.map(item => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <PartnersDock />

      <ClosingFrame
        title="Bring your club"
        accent="on board."
        description="Open a free Club Starter profile in minutes, or email our team directly about an after-release partnership."
        primary={{ label: "Start with Club Starter", href: clubSignup }}
        secondary={{ label: "Email partnerships", href: urls.partnerEmail }}
      />
    </>
  );
}
