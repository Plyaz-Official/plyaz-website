import { HeroEntrance } from "./HeroEntrance";
import { urls } from "@/data/launch";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-ghost-move" aria-hidden="true">
        <span className="hero-ghost outline-type">In play</span>
      </div>
      <div className="wrap hero-poster">
        <div className="hero-type">
          <h1 id="hero-title" className="display hero-title">
            <span>The journey</span>
            <span>is <em className="accent hero-accent">still</em></span>
            <span>in play.</span>
          </h1>
          <p className="hero-lede">Share match footage, find players and fund the next game.</p>
          <div className="hero-ctas">
            <a href={urls.signup} className="btn btn-accent" data-magnetic>Join PLYAZ</a>
            <a href="#roles" className="btn btn-outline">
              Find your role
              <span className="arrow" aria-hidden="true"><span>↓</span><span>↓</span></span>
            </a>
          </div>
        </div>
        <div className="hero-athlete-move">
          <div className="hero-photo-frame">
            <div className="hero-pitch-window" aria-hidden="true">
              <div className="hero-pitch-plane" />
            </div>
            <div className="hero-touchline" aria-hidden="true" />
            <img className="hero-athlete" src="/media/volley.webp"
              srcSet="/media/volley-520.webp 520w, /media/volley.webp 900w"
              sizes="(max-width: 760px) 84vw, 45vw" width={900} height={1234}
              alt="A footballer striking a volley" fetchPriority="high" />
            <HeroEntrance />
          </div>
        </div>
        <a className="hero-example" id="match-post" href="/how-it-works#product-example">
          <span className="hero-example-line" aria-hidden="true" />
          <img src="/media/step-in-play-520.webp" alt="" width={520} height={347} loading="lazy" />
          <div><span>Example post</span><strong>Saturday’s match clip</strong></div>
          <span className="hero-example-cta">See how it works <span aria-hidden="true">↗</span></span>
        </a>
      </div>
    </section>
  );
}
