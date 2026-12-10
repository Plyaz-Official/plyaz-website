import type { Metadata } from "next";
import { ClosingFrame } from "@/components/FinalFrame";
import { ScriptAccent } from "@/components/ScriptAccent";
import { signupUrl, urls } from "@/data/launch";
import s from "./insights.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/insights" },
  title: "Insights",
  description: "Essays and field notes on academy release, football funding models, and player pathways from the PLYAZ team.",
};

const articles = [
  {
    slug: "after-release-structure-decides-what-happens-next",
    title: "After Release, Structure Decides What Happens Next",
    description:
      "After release, many players enter a cycle of trials and rejection. Without structure, confidence drops and momentum fades.",
    author: "Oliver Downward",
    date: "May 2026",
    tag: "Player Care",
    image: "/media/insights/after-release-structure.png",
    featured: true,
  },
  {
    slug: "agents-see-the-same-gap-after-release",
    title: "Agents See the Same Gap After Release",
    description:
      "Agents regularly see young players sent into repeated trials with little structure or continuous match visibility.",
    author: "Oliver Downward",
    date: "May 2026",
    tag: "Agents & Trials",
    image: "/media/insights/agents-gap.png",
  },
  {
    slug: "forgotten-years-after-release",
    title: "The Forgotten Years: What Happens to Players After They’re Released",
    description:
      "For most young footballers, release isn’t a final whistle — it’s a sudden absence of structure, routine, and visibility.",
    author: "Oliver Downward",
    date: "May 2026",
    tag: "Football Systems",
    image: "/media/insights/forgotten-years.jpg",
  },
  {
    slug: "news-3",
    title: "We’re Building a Platform to Fund Football Comebacks. Here’s Why",
    description:
      "10,000 boys are released from English football academies every single year — not injured, not talentless, not finished.",
    author: "Ian Silva",
    date: "May 2026",
    tag: "Founder Note",
    image: "/media/insights/fund-comebacks.jpg",
  },
  {
    slug: "why-football-funding-misses-players",
    title: "Why Football’s Funding Models Miss the Players Who Need Them Most",
    description:
      "Football doesn’t suffer from a lack of investment — it suffers from how the pyramid prices risk outside the academy walls.",
    author: "Oliver Downward",
    date: "May 2026",
    tag: "Funding",
    image: "/media/insights/funding-misses.png",
  },
  {
    slug: "why-football-loses-talent",
    title: "Why Football Loses So Much Talent Before It Ever Reaches the Game",
    description:
      "Thousands leave elite academies without a contract every summer. Most disappear from the game from lack of exposure, not ability.",
    author: "Oliver Downward",
    date: "May 2026",
    tag: "Pathways",
    image: "/media/insights/loses-talent.jpg",
  },
] as const;

export default function InsightsPage() {
  const [lead, ...rest] = articles;

  return (
    <>
      <header className={s.hero}>
        <div className="wrap">
          <div className={s.heroGrid}>
            <div>
              <span className="eyebrow" style={{ color: "var(--color-flame-2)", marginBottom: "1.25rem" }}>
                PLYAZ / EDITORIAL &amp; FIELD NOTES
              </span>
              <h1 data-route-reveal="">
                Football <ScriptAccent>insights.</ScriptAccent>
              </h1>
            </div>
            <div className={s.heroAside} data-route-reveal="group">
              <p>
                Notes on academy release, milestone funding, scouting visibility, and what keeps players moving after 18.
              </p>
              <a className="button secondary" href={urls.blog}>
                Open full journal ↗
              </a>
            </div>
          </div>
        </div>
      </header>

      <section className={`wrap ${s.featured}`} aria-labelledby="featured-insight-title">
        <a
          className={s.leadCard}
          data-cursor="READ ↗"
          href={`${urls.blog}/${lead.slug}`}
          data-route-reveal="frame"
        >
          <div className={s.leadImage}>
            <img src={lead.image} alt={lead.title} loading="eager" />
          </div>
          <div className={s.leadCopy}>
            <div className={s.metaRow}>
              <span className={s.tag}>{lead.tag}</span>
              <span>{lead.date}</span>
              <span>{lead.author}</span>
            </div>
            <h2 id="featured-insight-title">{lead.title}</h2>
            <p>{lead.description}</p>
            <span className={s.readLink}>
              Read essay <i aria-hidden="true">↗</i>
            </span>
          </div>
        </a>
      </section>

      <section className={`wrap ${s.gridSection}`} aria-label="More essays">
        <div className={s.gridHead}>
          <span className="eyebrow">LATEST ESSAYS</span>
          <a className={s.allLink} href={urls.blog}>
            View all on PLYAZ Blog ↗
          </a>
        </div>
        <div className={s.grid} data-route-reveal="group">
          {rest.map(article => (
            <a key={article.slug} className={s.card} data-cursor="READ ↗" href={`${urls.blog}/${article.slug}`}>
              <div className={s.cardImage}>
                <img src={article.image} alt={article.title} loading="lazy" />
              </div>
              <div className={s.cardBody}>
                <div className={s.metaRow}>
                  <span className={s.tag}>{article.tag}</span>
                  <span>{article.date}</span>
                </div>
                <h3>{article.title}</h3>
                <p>{article.description}</p>
                <span className={s.readLink}>
                  Read essay <i aria-hidden="true">↗</i>
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <ClosingFrame
        title="Stay in play"
        accent="after release."
        description="Build a verified clip profile, connect with clubs and scouts, or back a player’s next milestone."
        primary={{ label: "Join PLYAZ", href: signupUrl() }}
        secondary={{ label: "See how PLYAZ works", href: "/how-it-works" }}
      />
    </>
  );
}
