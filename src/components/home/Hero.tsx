import { urls } from "@/data/launch";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-stage">
        <div className="hero-scene" aria-hidden="true">
          <picture className="hero-art">
            <source media="(max-width: 699px) and (orientation: portrait)" srcSet="/media/hero-tunnel-mobile.webp" />
            <img src="/media/hero-tunnel.webp" width={1672} height={941} alt="" fetchPriority="high" />
          </picture>
        </div>
        <div className="wrap hero-content">
          <h1 id="hero-title" className="display hero-title">
            Football <em className="accent">goes on.</em>
          </h1>
          <div className="hero-offer">
            <p className="hero-lede">Share match footage, find players and fund the next game.</p>
            <div className="hero-ctas">
              <a href={urls.signup} className="btn btn-accent">Join PLYAZ</a>
              <a href="#roles" className="btn btn-outline">
                Find your role <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
