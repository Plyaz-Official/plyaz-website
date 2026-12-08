import { ClubScenes } from "@/components/scenes/ClubScenes";
import { ClosingFrame } from "@/components/FinalFrame";
import { formatPrice, plans, urls } from "@/data/launch";

export const metadata = {
  alternates: { canonical: "/partners" },
  title: "Clubs & partners",
  description: "Post a football vacancy, contact players and fund your club on PLYAZ.",
};

const partners = [
  ["rise-logo", "RISE"],
  ["arden-logo", "Arden University Enterprise Incubator"],
  ["gs-loggo", "Grant Sports"],
];

export default function Partners() {
  return <>
    <section className="wrap club-opening">
      <div>
        <h1 data-route-reveal="">Run your club <em>on PLYAZ.</em></h1>
        <p>Post a vacancy, speak to players and raise funds for your team. Club Starter is free.</p>
        <div className="actions">
          <a className="button hot" href={urls.signup}>Join as a club</a>
          <a className="text-link" href="#club-plans">Compare club plans</a>
        </div>
      </div>
      <div className="club-opening-frame" data-route-reveal="frame">
        <img src="/media/after-release.webp" sizes="(max-width: 900px) 84vw, 44vw" width={1200} height={1467}
          alt="A person carrying footballs across a quiet pitch" fetchPriority="high" />
      </div>
    </section>
    <section className="wrap club-showcase" aria-labelledby="club-options">
      <h2 id="club-options" data-route-reveal="">A week at the club.</h2>
      <p className="club-showcase-intro" data-route-reveal="">An example journey: post a vacancy, contact a player and fund the next away game.</p>
      <ClubScenes />
    </section>
    <section className="wrap club-plans" id="club-plans">
      <h2 data-route-reveal="">Club plans</h2>
      <div>{plans.flatMap(plan => plan.campaign ? [{...plan, campaign: plan.campaign}] : []).map(plan => <article key={plan.slug}>
        <h3>{plan.name}</h3>
        <strong>{formatPrice(plan.price)}</strong>
        <dl className="club-plan-facts">
          <div><dt>Campaign cap</dt><dd>€{plan.campaign.cap.toLocaleString("en-GB")}</dd></div>
          <div><dt>Campaign fee</dt><dd>{plan.campaign.fee}%</dd></div>
          <div><dt>Monthly message credits</dt><dd>{plan.credits ?? "No included credits"}</dd></div>
        </dl>
        <a className="text-link" href={`/plans-and-fees#plan-${plan.slug}`}>See {plan.name} details</a>
      </article>)}</div>
      <a className="button hot club-start" href={urls.signup}>Start with Club Starter</a>
    </section>
    <section className="wrap partnership" id="partnerships">
      <div className="partner-still" data-route-reveal="frame"><img src="/media/step-in-play.webp" alt="Two football teams playing on a local pitch" loading="lazy" /></div>
      <div>
        <h2 data-route-reveal="">Work with <em>PLYAZ.</em></h2>
        <p>For academies, education providers and community organisations supporting players after release. Tell us who you work with and how you’d like to get involved.</p>
        <a className="text-link" href={urls.partnerEmail}>Talk to partnerships</a>
        <div className="partner-logos" data-route-reveal="group">{partners.map(([file, name]) => <img loading="lazy" alt={name} key={file} src={`/media/${file}.webp`} />)}</div>
      </div>
    </section>
    <ClosingFrame title="Bring your club" accent="on board." description="Start with Club Starter, or talk to us about a partnership."
      primary={{label: "Start with Club Starter", href: urls.signup}}
      secondary={{label: "Talk to partnerships", href: urls.partnerEmail}} />
  </>;
}
