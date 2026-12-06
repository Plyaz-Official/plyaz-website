import { PhotoStrips } from "@/components/ui/photo-strips";
import { urls } from "@/data/launch";

// The wider final panel keeps the player intact as the frame separates.
const filmWidths = [21, 21, 21, 37] as const;

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-layout">
        <h1 id="hero-title" className="display hero-title">
          <span>Football</span>{" "}<em className="accent">goes on.</em>
        </h1>
        <div className="hero-scene" aria-hidden="true">
          <div className="hero-film">
            <PhotoStrips widths={filmWidths} renderPhoto={() => (
              <picture>
                <source media="(max-width: 699px)" srcSet="/media/hero-tunnel-mobile.webp" />
                <img src="/media/hero-tunnel.webp" width={1672} height={941} alt="" fetchPriority="high" />
              </picture>
            )} />
          </div>
        </div>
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
    </section>
  );
}
