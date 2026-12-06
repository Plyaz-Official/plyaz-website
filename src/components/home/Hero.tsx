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
          <svg
            className="hero-athlete"
            viewBox="0 0 365 500"
            role="img"
            aria-label="A footballer striking a volley"
            data-hero-cutout
          >
            <defs>
              <image
                id="volley-photo"
                href="/media/volley.webp"
                width="365"
                height="500"
                preserveAspectRatio="none"
              />
              <clipPath id="volley-body">
                <path d="M0 0H365V356L326 368Q299 354 273 355L262 381V500H0Z" />
              </clipPath>
              <clipPath id="volley-shin">
                <path d="M273 355Q299 354 326 368H365V500H262V381Z" />
              </clipPath>
              <clipPath id="volley-sock">
                <rect width="365" height="431" />
              </clipPath>
              <clipPath id="volley-ball">
                <ellipse
                  cx="307"
                  cy="458"
                  rx="36.5"
                  ry="37.5"
                  transform="rotate(-19 307 458)"
                />
              </clipPath>
              <mask id="behind-ball">
                <rect width="365" height="500" fill="white" />
                <ellipse
                  cx="307"
                  cy="458"
                  rx="37"
                  ry="38"
                  fill="black"
                  transform="rotate(-19 307 458)"
                />
              </mask>
              <clipPath id="volley-boot">
                <path d="M70 396Q81 385 101 390L119 410Q99 426 81 451L66 446Q60 425 70 396Z" />
              </clipPath>
            </defs>
            <use href="#volley-photo" clipPath="url(#volley-body)" />
            <g data-kick-shin>
              <g
                transform="translate(293 425) rotate(49) scale(.9) translate(-91 -405)"
                data-kick-boot
                opacity="0"
              >
                <use href="#volley-photo" clipPath="url(#volley-boot)" />
              </g>
              <g clipPath="url(#volley-sock)">
                <use href="#volley-photo" clipPath="url(#volley-shin)" />
              </g>
              <g data-kick-original-boot mask="url(#behind-ball)">
                <use href="#volley-photo" clipPath="url(#volley-shin)" />
              </g>
            </g>
            <g data-kick-ball>
              <use href="#volley-photo" clipPath="url(#volley-ball)" />
            </g>
          </svg>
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
