import { signupUrl } from "@/data/launch";
import { ScriptAccent } from "@/components/ScriptAccent";
import { HeroOpening } from "./HeroOpening";
import { HeroFloodlightGlow } from "./HeroFloodlightGlow";
import { HeroAmbientVideo } from "./HeroAmbientVideo";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-stage">
        <div className="hero-atmosphere" aria-hidden="true">
          <HeroAmbientVideo />
        </div>
        <HeroFloodlightGlow />
        <div className="hero-topline" aria-hidden="true">
          <span>PLYAZ / THE GAME CONTINUES</span>
          <span className="hero-live-badge">
            <i />
            6 ROLES · 1 PYRAMID
          </span>
        </div>
        <div className="hero-layout">
          <h1 id="hero-title" className="display hero-title">
            <span className="hero-title-line"><span>Keep football</span></span>{" "}
            <span className="hero-title-line"><ScriptAccent>dreams</ScriptAccent> <span>alive.</span></span>
          </h1>
        </div>
        <div className="hero-athlete-frame">
          <img
            className="hero-athlete"
            src="/media/hero-footballer.webp"
            srcSet="/media/hero-footballer-820.webp 820w, /media/hero-footballer.webp 1200w"
            sizes="(max-width: 699px) 100vw, 55vw"
            width={1200}
            height={1644}
            alt="Footballer striking a ball"
            fetchPriority="high"
          />
        </div>
        <div className="hero-offer">
          <p className="hero-lede">
            PLYAZ connects players, scouts, clubs and fans through footage, discovery and milestone support.
          </p>
          <div className="hero-ctas">
            <a href={signupUrl()} className="btn btn-accent">Join PLYAZ</a>
            <a href="#roles" className="hero-role-link">
              Find your role <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div className="hero-scroll-cue" aria-hidden="true">
          SCROLL TO KICK OFF <span>↓</span>
        </div>
      </div>
      <HeroOpening />
    </section>
  );
}
