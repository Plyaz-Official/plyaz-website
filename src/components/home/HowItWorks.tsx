import { urls } from "@/data/launch";
const STEPS = [
  {
    n: "01",
    title: "Share your",
    accent: "match footage.",
    copy: "Post a clip to the feed. Fans can follow, comment and react. Scouts can search for players and message them about what they saw.",
    img: "/media/step-verified.webp",
    alt: "A player juggles a ball alone on an empty pitch at dusk",
  },
  {
    n: "02",
    title: "Raise funds for",
    accent: "trial travel.",
    copy: "An athlete or club sets a campaign milestone. When it is met, the payout goes to their PLYAZ wallet.",
    img: "/media/step-backed.webp",
    alt: "A non-league team huddles together on the pitch before kick-off",
    example: true,
  },
  {
    n: "03",
    title: "Talk to",
    accent: "the club.",
    copy: "Clubs can post vacancies. Agents and scouts can contact players directly. Share a file in the conversation and pick up replies in your notifications.",
    img: "/media/step-in-play.webp",
    alt: "A Sunday league match in autumn, players chasing the ball across the grass",
  },
];

const partners = [
  { src: "/media/rise-logo.webp", alt: "RISE" },
  {
    src: "/media/arden-logo.webp",
    alt: "Arden University Enterprise Incubator",
  },
  { src: "/media/gs-loggo.webp", alt: "Grant Sports" },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="how"
      data-chapter="03 / How it works"
      aria-labelledby="how-title"
    >
      <div className="wrap">
        <header className="how-head">
          <h2 id="how-title" className="how-title" data-split>
            How football works <em className="accent">on PLYAZ.</em>
          </h2>
          <a href="/how-it-works" className="ulink how-guide" data-reveal>
            Features, plans and fees
          </a>
        </header>

        <div className="how-steps" data-how-steps>
          <div className="how-spine" aria-hidden="true">
            <i data-how-spine></i>
          </div>

          {STEPS.map((s, i) => (
            <article
              key={s.n}
              className={i % 2 ? "step step--flip" : "step"}
              data-step
            >
              <div className="step-media">
                <div
                  className="frame step-frame"
                  data-clip={i % 2 === 1 ? "left" : "up"}
                  data-img-parallax
                >
                  <img src={s.img} alt={s.alt} className="step-img" />
                </div>
                <span
                  className="step-num outline-type"
                  aria-hidden="true"
                  data-speed="1.18"
                >
                  {s.n}
                </span>
              </div>

              <div className="step-body">
                <h3 className="step-title" data-split>
                  {s.title} <em className="accent">{s.accent}</em>
                </h3>
                <p className="step-copy" data-reveal>
                  {s.copy}
                </p>
                {s.example && (
                  <figure
                    className="campaign"
                    data-reveal
                    aria-label="Example of a PLYAZ campaign card"
                  >
                    <header className="campaign-head">
                      <span className="campaign-avatar" aria-hidden="true">
                        GK
                      </span>
                      <span className="campaign-who">
                        <span className="campaign-name">Example player</span>
                        <span className="campaign-meta">Goalkeeper</span>
                      </span>
                    </header>
                    <ol className="campaign-ms">
                      <li className="is-done">
                        <span className="ms-dot"></span>Specialist keeper
                        coaching<span className="ms-state">Logged</span>
                      </li>
                      <li className="is-live">
                        <span className="ms-dot"></span>Trial travel and
                        recovery<span className="ms-state">In progress</span>
                      </li>
                      <li>
                        <span className="ms-dot"></span>90-minute match footage
                        <span className="ms-state">Next</span>
                      </li>
                    </ol>
                    <figcaption className="campaign-cap eyebrow">
                      Example campaign milestones
                    </figcaption>
                  </figure>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="how-foot">
          <div className="how-cta" data-reveal>
            <p className="how-cta-line">
              Released, or about to be? Start your profile today.
            </p>
            <a
              href={urls.signup}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent"
              data-magnetic
            >
              <span className="plus" aria-hidden="true">
                +
              </span>
              Join as a player
              <span className="plus" aria-hidden="true">
                +
              </span>
            </a>
          </div>
          <div className="how-partners">
            <p className="eyebrow how-partners-k" data-reveal>
              Working with
            </p>
            <ul className="how-logos" data-stagger>
              {partners.map((p) => (
                <li key={p.alt}>
                  <img src={p.src} alt={p.alt} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
