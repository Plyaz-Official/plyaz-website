import { urls } from "@/data/launch";

export default function Floodlight() {
  return (
    <section
      className="flood on-dark"
      data-theme="dark"
      data-chapter="06 / Under the lights"
      aria-labelledby="flood-title"
    >
      <div data-flood-spacer>
      <div className="flood-stage" data-flood-stage>
        <div className="wrap flood-type flood-type-outline" aria-hidden="true">
          <p className="flood-h outline-type">
            See who’s playing <span className="flood-em">next.</span>
          </p>
        </div>

        <div className="flood-frame" data-flood-frame>
          <img
            src="/media/closing-floodlights.webp"
            alt="A lone official stands at the corner flag of a floodlit pitch at night"
            className="flood-img"
            data-flood-img
          />
          <div className="flood-shade" aria-hidden="true"></div>
          <div className="wrap flood-type">
            <h2 id="flood-title" className="flood-h">
              See who’s playing <em className="accent flood-em">next.</em>
            </h2>
          </div>
        </div>

        <div className="wrap flood-after" data-flood-after>
          <p className="flood-copy">
            Follow a player through their season or help a club reach its next
            campaign milestone.
          </p>
          <div className="flood-ctas">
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
              Join PLYAZ
              <span className="plus" aria-hidden="true">
                +
              </span>
            </a>
            <a
              href={urls.campaigns}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Back a player
              <span className="arrow diag" aria-hidden="true">
                <span>↗</span>
                <span>↗</span>
              </span>
            </a>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
