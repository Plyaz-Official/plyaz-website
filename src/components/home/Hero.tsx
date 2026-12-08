import { urls } from "@/data/launch";
import { HeroOpening } from "./HeroOpening";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-stage">
        <div className="hero-atmosphere" aria-hidden="true" />
        <div className="hero-topline" aria-hidden="true">
          <span>PLYAZ / THE GAME CONTINUES</span>
          <span>FOOTBALL IS FOR EVERY ROLE</span>
        </div>
        <div className="hero-layout">
          <h1 id="hero-title" className="display hero-title">
            <span className="hero-title-line"><span>Keep football</span></span>{" "}
            <span className="hero-title-line"><em>dreams</em> <span>alive.</span></span>
          </h1>
        </div>
        <div className="hero-athlete-frame">
          <img className="hero-athlete" src="/media/hero-footballer.webp"
            srcSet="/media/hero-footballer-820.webp 820w, /media/hero-footballer.webp 1200w"
            sizes="(max-width: 699px) 100vw, 55vw" width={1200} height={1644}
            alt="Footballer striking a ball" fetchPriority="high" />
        </div>
        <div className="hero-offer">
          <p className="hero-lede">PLYAZ connects players, scouts, clubs and fans through footage, discovery and support.</p>
          <div className="hero-ctas">
            <a href={urls.signup} className="btn btn-accent">Join PLYAZ</a>
            <a href="#roles" className="btn btn-outline">
              Find your role <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <span className="hero-scroll-cue" aria-hidden="true">Scroll to explore <span>↓</span></span>
      </div>
      <HeroOpening />
    </section>
  );
}
