export default function ReleaseContext() {
  return (
    <section
      id="after-release"
      className="release"
      data-chapter="02 / After release"
      aria-labelledby="release-title"
    >
      <div className="wrap release-grid">
        <header className="release-head">
          <h2 id="release-title" className="release-statement" data-scrub-words>
            Who sees you play <em className="accent">after the academy?</em>
          </h2>
        </header>

        <p className="release-story" data-reveal>
          At an academy, the fixture list tells you where you’ll play next. When
          you leave, finding games, getting footage and paying for travel can
          fall to you and your family. A player profile gives you somewhere to
          keep that footage and share what you need for the next trial.
        </p>

        <figure className="release-figure" data-speed="0.88">
          <div className="frame release-frame" data-clip data-img-parallax>
            <img
              src="/media/after-release.webp"
              alt="A lone player carries his kit across a misty, empty pitch"
              className="release-img"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
