import { signupUrl, urls } from "@/data/launch";
import { ScriptAccent } from "@/components/ScriptAccent";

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
          <div className="flood-frame" data-flood-frame>
            <video
              className="flood-img flood-video"
              autoPlay
              loop
              muted
              playsInline
              preload="none"
              poster="/media/closing-floodlights.webp"
              aria-hidden="true"
            >
              <source src="/media/hero-ambient.mp4" type="video/mp4" />
            </video>
            <img
              src="/media/closing-floodlights.webp"
              alt="A lone official stands at the corner flag of a floodlit pitch at night"
              className="flood-img flood-still-fallback"
              data-flood-img
            />
            <div className="flood-shade" aria-hidden="true"></div>
            <div className="wrap flood-type">
              <h2 id="flood-title" className="flood-h">
                See who’s playing <ScriptAccent className="flood-em">next.</ScriptAccent>
              </h2>
            </div>
          </div>

          <div className="wrap flood-after" data-flood-after>
            <p className="flood-copy">
              Follow a player through their season or help a club reach its next campaign milestone.
            </p>
            <div className="flood-ctas">
              <a href={urls.campaigns} className="btn btn-accent" data-magnetic>
                Browse campaigns <span aria-hidden="true">↗</span>
              </a>
              <a href={signupUrl()} className="btn btn-outline">Join PLYAZ</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
