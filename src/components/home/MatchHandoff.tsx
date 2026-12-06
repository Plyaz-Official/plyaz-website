import { ProductSample } from "@/components/scenes/samples";

export function MatchHandoff() {
  return (
    <section className="wrap match-handoff" id="match-post" aria-labelledby="match-post-title">
      <div className="match-handoff-copy">
        <h2 id="match-post-title">The clip gets <em className="accent">seen.</em></h2>
        <p>Post a moment from your match. Fans can follow the player and scouts can get in touch about what they saw.</p>
        <a className="match-handoff-link" href="/how-it-works#product-example">See how it works ↗</a>
      </div>
      <div className="match-handoff-frame" data-match-handoff>
        <ProductSample index={0} full />
      </div>
    </section>
  );
}
