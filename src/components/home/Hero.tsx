import { HeroEntrance } from "./HeroEntrance";
import { urls } from "@/data/launch";

const panels = ["far-left", "near-left", "near-right", "far-right"] as const;

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-composition">
        <div className="hero-pitch" aria-hidden="true">
          <div className="hero-pitch-image hero-pitch-opening" />
          {panels.map(panel => (
            <div key={panel} className="hero-pitch-image hero-pitch-strip" data-panel={panel} />
          ))}
          <div className="hero-pitch-image hero-pitch-mobile" />
        </div>
        <h1 id="hero-title" className="wrap display hero-title">
          <span className="hero-title-left"><span>The</span>{" "}<span>journey</span></span>{" "}
          <span className="hero-title-right">
            <span>is <em className="accent hero-accent">still</em></span>{" "}
            <span>in play.</span>
          </span>
        </h1>
        <img className="hero-athlete" src="/media/volley.webp"
          srcSet="/media/volley-520.webp 520w, /media/volley.webp 900w"
          sizes="(max-width: 959px) min(68vw, clamp(113px, 26.3svh, 281px)), 35vw" width={900} height={1234}
          alt="A footballer striking a volley" fetchPriority="high" />
        <HeroEntrance />
      </div>
      <div className="wrap hero-bottom">
        <p className="hero-lede">Share match footage, find players and fund the next game.</p>
        <div className="hero-ctas">
          <a href={urls.signup} className="btn btn-accent">Join PLYAZ</a>
          <a href="/#roles" className="btn btn-outline">
            Find your role <span aria-hidden="true">↓</span>
          </a>
        </div>
        <a className="hero-example" id="match-post" href="/how-it-works#product-example">
          <span className="hero-example-face">
            <span className="hero-example-line" aria-hidden="true" />
            <img src="/media/step-in-play-520.webp" alt="" width={520} height={347} loading="lazy" />
            <span className="hero-example-copy">
              <span>Example post</span><strong>Saturday’s match clip</strong>
            </span>
            <span className="hero-example-cta">See how it works <span aria-hidden="true">↗</span></span>
          </span>
        </a>
      </div>
    </section>
  );
}
