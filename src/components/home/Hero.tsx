import { urls } from "@/data/launch";

export default function Hero() {
  return (
    <section
      className="hero"
      data-chapter="01 / Kick-off"
      aria-labelledby="hero-title"
    >
      <div className="hero-ghost-move" aria-hidden="true">
        <div className="hero-ghost-depth" data-hero-ghost>
          <span className="hero-ghost outline-type" data-hero-item>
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
            <span data-hero-line data-hero-item>
              The journey
            </span>
          </span>
          <span className="line-mask" aria-hidden="true">
            <span data-hero-line data-hero-item>
              Is{" "}
              <em className="accent hero-accent" data-hero-accent>
                still
              </em>
            </span>
          </span>
          <span className="line-mask" aria-hidden="true">
            <span data-hero-line data-hero-item>
              In play.
            </span>
          </span>
        </h1>
      </div>

      <div className="hero-athlete-move" data-hero-athlete>
        <div className="hero-athlete-depth" data-hero-athlete-depth>
          <img
            src="/media/volley.webp"
            alt="A PLYAZ footballer striking the ball mid-volley"
            loading="eager"
            fetchPriority="high"
            className="hero-athlete"
            data-hero-item
            data-hero-cutout
          />
        </div>
      </div>

      <div className="wrap hero-foot">
        <div className="hero-copy">
          <p className="hero-lede" data-hero-item data-hero-fade>
            Meet the people behind the game. On PLYAZ, players share footage,
            clubs post vacancies and fans help fund the next match, training
            session or trial.
          </p>
          <div className="hero-ctas" data-hero-item data-hero-fade>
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
