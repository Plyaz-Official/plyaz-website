import { ScriptAccent } from "@/components/ScriptAccent";
import { homeFollowUpSamples, ProductSample } from "@/components/scenes/samples";

const followUps = [
  {
    title: "An agent opens the club door.",
    copy: "Instead of cold DMs that get buried, an agent attaches a player’s verified clip reel and match availability directly to a recruiting club.",
    image: "/media/role-club.webp",
    alt: "A coach talking with a player by the touchline",
    href: "/how-it-works#role-agent",
    action: "See how agents & scouts work",
    card: homeFollowUpSamples[0],
  },
  {
    title: "A club funds the away trip.",
    copy: "Clubs set clear milestones for coach travel, kit or pitch hire. Once supporters hit €480 of €480, the payout credits the club wallet.",
    image: "/media/step-backed.webp",
    alt: "A football squad huddling together before kick-off",
    href: "/partners#club-options",
    action: "See a week at the club",
    card: homeFollowUpSamples[1],
  },
] as const;

export default function ProductWalkthrough() {
  return (
    <section className="wrap match-followup" id="product-walkthrough" aria-labelledby="followup-title">
      <span id="how-it-works" className="lineup-anchor" />
      <div className="match-followup-head">
        <h2 id="followup-title" data-route-reveal="">
          What happens <ScriptAccent>next.</ScriptAccent>
        </h2>
        <p className="match-followup-lede">
          Every clip, message and milestone stays connected — whether an agent is pitching a released scholar to a Step 4 club or a grassroots team is funding Saturday’s away coach.
        </p>
      </div>
      <div className="match-followup-grid" data-route-reveal="group">
        {followUps.map(step => (
          <article key={step.title}>
            <div className="followup-frame">
              <img src={step.image} alt={step.alt} loading="lazy" />
              <ProductSample card={step.card} />
            </div>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
            <a className="match-handoff-link" href={step.href}>
              {step.action} <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
