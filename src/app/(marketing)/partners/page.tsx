import { ClubScenes } from "@/components/scenes/ClubScenes";
import { ClosingFrame } from "@/components/FinalFrame";
import { PartnershipForm } from "@/components/launch/PartnershipForm";
import { PartnerArcShowcase } from "@/components/scenes/PartnerArcShowcase";
import { formatPrice, plans, rates, signupUrl } from "@/data/launch";
import { ScriptAccent } from "@/components/ScriptAccent";

export const metadata = {
  alternates: { canonical: "/partners" },
  title: "Clubs & partners",
  description: "Support players after academy release, post squad vacancies with clear training details, and fund club milestones on PLYAZ.",
};

const partners = [
  ["rise-logo", "RISE"],
  ["arden-logo", "Arden University Enterprise Incubator"],
  ["gs-loggo", "Grant Sports"],
];

export default function Partners() {
  const clubSignup = signupUrl("club");

  return (
    <>
      <section className="club-hero" aria-labelledby="club-hero-title">
        <div className="club-hero-stage">
          <picture>
            <source media="(max-width: 699px) and (orientation: portrait)" srcSet="/media/hero-tunnel-mobile.webp" />
            <img
              className="club-hero-photo"
              src="/media/hero-tunnel.webp"
              width={1672}
              height={941}
              alt="Floodlit stadium tunnel opening onto a football pitch"
              fetchPriority="high"
            />
          </picture>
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
                Publish position vacancies, invite players straight from their match footage and fund away travel in milestones.
              </p>
              <div className="actions">
                <a className="button hot" href={clubSignup}>
                  Start with Club Starter
                </a>
                <a className="club-hero-link" href="#club-plans">
                  Compare club plans <span aria-hidden="true">↓</span>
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
          <span className="partner-proof-label">BACKED BY THE FOOTBALL COMMUNITY</span>
          <div className="partner-proof-marquee">
            <div className="partner-proof-track">
              {[false, true].map(copy => (
                <div className="partner-proof-set" key={String(copy)} aria-hidden={copy || undefined}>
                  {partners.map(([file, name]) => (
                    <img key={file} src={`/media/${file}.webp`} alt={copy ? "" : name} width={160} height={54} loading="lazy" decoding="async" />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap after-release-spread" aria-labelledby="after-release-title">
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
          <span className="eyebrow">AFTER ACADEMY RELEASE</span>
          <h2 id="after-release-title">
            Released at 18. <ScriptAccent>Not finished.</ScriptAccent>
          </h2>
          <p>
            Every season, thousands of scholars leave academy pathways with years of football ahead of them. Most lose visibility overnight — not ability.
          </p>
          <p>
            PLYAZ gives recruiting clubs, education providers and player-care teams one place to watch verified clips, open training invitations and back a player’s next move.
          </p>
          <a className="text-link" href="#partnerships">
            Work with PLYAZ on player aftercare ↓
          </a>
        </div>
      </section>

      <section className="wrap club-showcase" aria-labelledby="club-options">
        <div className="club-showcase-head">
          <div>
            <span className="eyebrow">MON → THU → SAT</span>
            <h2 id="club-options" data-route-reveal="">
              A week <ScriptAccent>at the club.</ScriptAccent>
            </h2>
          </div>
          <p className="club-showcase-intro" data-route-reveal="">
            Click any glowing position on Monday’s tactics board, then step through Thursday’s invite and Saturday’s away travel fund.
          </p>
        </div>
        <ClubScenes />
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem 1.75rem", alignItems: "center", marginTop: "1.75rem" }}>
          <a className="button hot" href={signupUrl("club")}>
            Post a vacancy on PLYAZ <span aria-hidden="true">↗</span>
          </a>
          <a className="text-link" href="#partnerships">
            Multi-team or academy setup? Enquire below ↓
          </a>
        </div>
      </section>

      <PartnerArcShowcase />

      <section className="wrap club-plans" id="club-plans">
        <h2 data-route-reveal="">
          Club <ScriptAccent>plans.</ScriptAccent>
        </h2>
        <div>
          {plans
            .flatMap(plan => (plan.campaign ? [{ ...plan, campaign: plan.campaign }] : []))
            .map(plan => (
              <article key={plan.slug}>
                <h3>{plan.name}</h3>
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
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem 1.25rem", alignItems: "center", marginTop: "0.5rem" }}>
                  <a className="text-link" href={signupUrl("club")}>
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
            <div className="sample-meter" aria-hidden="true">
              <span style={{ width: "78%" }} />
            </div>
          </div>
          <a className="button secondary club-compare-btn" href="/plans-and-fees#club-plans">
            Compare with Club Growth ↗
          </a>
        </div>
      </section>

      <section className="wrap partnership" id="partnerships">
        <div className="partner-still" data-route-reveal="frame">
          <img src="/media/step-in-play.webp" alt="Two football teams playing on a local pitch" width={1200} height={900} loading="lazy" decoding="async" />
        </div>
        <div>
          <span className="eyebrow">ACADEMIES / EDUCATION / PLAYER CARE</span>
          <h2 data-route-reveal="">
            Work with <ScriptAccent>PLYAZ.</ScriptAccent>
          </h2>
          <p>
            Supporting players after release, running a university programme or leading a community trust? Share three quick details and our team will reply directly.
          </p>
          <PartnershipForm />
        </div>
      </section>

      <ClosingFrame
        title="Bring your club"
        accent="on board."
        description="Open a free Club Starter profile in minutes, or talk to us about an after-release partnership."
        primary={{ label: "Start with Club Starter", href: clubSignup }}
        secondary={{ label: "Talk to partnerships", href: "#partnerships" }}
      />
    </>
  );
}
