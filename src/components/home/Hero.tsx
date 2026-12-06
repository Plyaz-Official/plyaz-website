import { PhotoStrips } from "@/components/ui/photo-strips";
import { urls } from "@/data/launch";
import { HeroOpening } from "./HeroOpening";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-stage">
        <div className="hero-scene" aria-hidden="true">
          <picture className="hero-poster">
            <source media="(max-width: 699px) and (orientation: portrait)" srcSet="/media/next-game-poster-phone.webp" />
            <img src="/media/next-game-poster.webp" width={1200} height={675} alt="" fetchPriority="high" />
          </picture>
          <video className="hero-film" muted playsInline preload="none"
            data-wide-src="/media/next-game-wide.mp4" data-phone-src="/media/next-game-phone.mp4" />
          <div className="hero-handoff">
            <PhotoStrips renderPhoto={() => (
              <picture>
                <source media="(max-width: 699px) and (orientation: portrait)" srcSet="/media/next-game-field-phone.webp" />
                <img src="/media/next-game-field.webp" alt="" loading="lazy" />
              </picture>
            )} />
          </div>
        </div>
        <div className="wrap hero-layout">
          <h1 id="hero-title" className="display hero-title">
            <span className="hero-title-line"><span>The next</span></span>{" "}
            <span className="hero-title-line"><em className="accent">game.</em></span>
          </h1>
          <div className="hero-offer">
            <p className="hero-lede">Share match footage, find players and back football campaigns.</p>
            <div className="hero-ctas">
              <a href={urls.signup} className="btn btn-accent">Join PLYAZ</a>
              <a href="#roles" className="btn btn-outline">
                Find your role <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>
      </div>
      <HeroOpening />
    </section>
  );
}
