import { ProductSample } from "@/components/scenes/samples";

const followUps = [
  {
    title: "The scout gets in touch.",
    copy: "The match clip gives the scout a reason to send the player an invitation to trial.",
    image: "/media/role-club.webp",
    href: "/plans-and-fees#fee-fan-messages",
    action: "See message rates",
    example: 1,
  },
  {
    title: "The fan backs the trip.",
    copy: "Fans cover the travel milestone. The payout goes to the player’s wallet once it’s met.",
    image: "/media/step-backed.webp",
    href: "/how-it-works#product-example",
    action: "See how campaign payouts work",
    example: 2,
  },
] as const;

export default function ProductWalkthrough() {
  return (
    <section className="wrap match-followup" id="product-walkthrough" aria-labelledby="followup-title">
      <span id="how-it-works" className="lineup-anchor" />
      <h2 id="followup-title" data-route-reveal="">What happens <em className="accent">next.</em></h2>
      <div className="match-followup-grid" data-route-reveal="group">
        {followUps.map(step => (
          <article key={step.title}>
            <div className="followup-frame">
              <img src={step.image} alt="" loading="lazy" />
              <ProductSample index={step.example} />
            </div>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
            <a className="match-handoff-link" href={step.href}>{step.action} ↗</a>
          </article>
        ))}
      </div>
    </section>
  );
}
