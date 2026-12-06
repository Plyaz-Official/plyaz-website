import { urls } from "@/data/launch";

export default function Hero() {
  return (
    <section
      className="hero"

      aria-labelledby="hero-title"
    >
      <div className="hero-ghost-move" aria-hidden="true">
        <div className="hero-ghost-depth" data-hero-ghost>
          <span className="hero-ghost outline-type">
            In play
          </span>
        </div>
      </div>

      <div className="wrap hero-type">
        <h1
          id="hero-title"
          className="display hero-title"
          aria-label="The journey is still in play."
        >
          <span className="line-mask" aria-hidden="true">
            <span>
              The journey
            </span>
          </span>
          <span className="line-mask" aria-hidden="true">
            <span>
              Is{" "}
              <em className="accent hero-accent">
                still
              </em>
            </span>
          </span>
          <span className="line-mask" aria-hidden="true">
            <span>
              In play.
            </span>
          </span>
        </h1>
      </div>

      <div className="hero-athlete-move">
        <div className="hero-athlete-depth" data-hero-athlete-depth>
          <div className="hero-photo-frame">
            <img className="hero-athlete" src="/media/volley.webp" srcSet="/media/volley-520.webp 520w, /media/volley.webp 900w" sizes="(max-width: 767px) 48vw, (max-width: 1023px) 260px, 43vw" width={900} height={1234}
              alt="A footballer striking a volley" fetchPriority="high" />
          </div>
        </div>
      </div>

      <div className="wrap hero-foot">
        <div className="hero-copy">
          <p className="hero-lede">
            Meet the people behind the game. On PLYAZ, players share footage,
            clubs post vacancies and fans help fund the next match, training
            session or trial.
          </p>
          <div className="hero-ctas">
            <a
              href={urls.signup}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent"
              data-magnetic
            >
              Join PLYAZ
            </a>
            <a href="#roles" className="btn btn-outline">
              Explore the six roles
              <span className="arrow" aria-hidden="true">
                <span>↓</span>
                <span>↓</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
