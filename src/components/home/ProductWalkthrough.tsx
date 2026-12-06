import {WalkthroughControls} from "./WalkthroughControls";
import {ProductSample} from "@/components/scenes/samples";

const steps = [
  {
    title: "Start with your profile.",
    copy: "Choose your role and add the details people should know about you.",
    image: "role-player",
    link: "roles",
    action: "Explore the six roles",
  },
  {
    title: "Share the match.",
    copy: "Post your footage. Fans can follow your season, and scouts can find you through search.",
    image: "step-in-play",
    link: "features",
    action: "Explore the feed",
    example: 0,
  },
  {
    title: "Talk about the next game.",
    copy: "Message a player or club. Attach a clip or a file to keep the conversation going.",
    image: "role-club",
    link: "fee-fan-messages",
    action: "See message rates",
    example: 1,
  },
  {
    title: "Fund the next trip.",
    copy: "Set a campaign milestone for trial travel or team costs. The payout reaches your wallet when the milestone is met.",
    image: "step-backed",
    link: "features",
    action: "See how campaigns work",
    example: 2,
  },
];
export default function ProductWalkthrough() {
  return (
    <section
      className="notes on-dark"
      id="product-walkthrough"
      aria-labelledby="notes-title"
    >
      <span id="how-it-works" className="lineup-anchor" />
      <div className="notes-pin">
        <div
          id="walkthrough-track"
          className="notes-track"
          data-notes-track
          tabIndex={0}
          aria-label="How PLYAZ works"
        >
          <header className="notes-intro">
            <h2 id="notes-title" className="notes-title">
              How <em className="accent">PLYAZ</em> works.
            </h2>
            <p className="notes-lede">
              From your first match clip to the people who can help you play
              again.
            </p>
            <a className="btn btn-outline notes-all" href="/how-it-works">
              Read the guide ↗
            </a>
          </header>
          {steps.map((step) => (
            <article className="note" data-note key={step.title}>
              <a className="note-link" href={"/how-it-works#" + step.link}>
                <div className="frame note-frame">
                  <img
                    className="note-img"
                    data-note-img
                    loading="lazy"
                    src={"/media/" + step.image + ".webp"}
                    alt=""
                  />
                  <div className="walkthrough-example">
                    {step.example !== undefined ? <ProductSample index={step.example}/> :
                      <div className="product-sample sample-body"><span className="sample-label">Example profile</span><strong>Midfielder</strong><p>Playing position and match footage</p></div>}
                  </div>
                </div>
                <div className="note-body">
                  <h3 className="note-title">{step.title}</h3>
                  <p>{step.copy}</p>
                  <span className="note-read ulink">{step.action} ↗</span>
                </div>
              </a>
            </article>
          ))}
        </div>
        <WalkthroughControls />
        <div className="wrap notes-progress" aria-hidden="true">
          <div className="notes-bar">
            <i data-notes-bar />
          </div>
        </div>
      </div>
    </section>
  );
}
