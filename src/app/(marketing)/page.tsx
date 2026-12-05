import { createReader } from "@keystatic/core/reader";
import config from "../../../keystatic.config";
import { Entrance } from "@/components/Entrance";
import { SaturdayStory } from "@/components/scenes/SaturdayStory";
import { Roles } from "@/components/launch/Roles";
import { Costs } from "@/components/launch/Costs";
import { urls } from "@/data/launch";

async function Editorial() {
  const collection = createReader(process.cwd(), config).collections.insights;
  const slugs = ["after-release-structure-decides-what-happens-next", "agents-see-the-same-gap-after-release", "forgotten-years-after-release"];
  const [feature, ...related] = await Promise.all(slugs.map(slug => collection.read(slug)));
  if (!feature) return null;
  return <section className="wrap essay">
    <div className="essay-image"><img loading="lazy" src="/media/after-release.webp" alt="A player carrying a kit bag across the pitch" /></div>
    <div><h2>Football after<br/><em>the academy.</em></h2>
    <p className="byline">{feature.author}{feature.publishDate && <> · {new Intl.DateTimeFormat("en-GB",{dateStyle:"long",timeZone:"Europe/London"}).format(new Date(feature.publishDate))}</>}</p>
    <h3><a href={`/insights/${slugs[0]}`}>{feature.title}</a></h3>
    <p>{feature.description.replace(/\.{2,}$/, ".")}</p>
    <a className="text-link" href={`/insights/${slugs[0]}`}>Read the essay ↗</a>
    <ul>{related.map((entry,i) => entry && <li key={slugs[i+1]}><a href={`/insights/${slugs[i+1]}`}>{entry.title} ↗</a></li>)}</ul>
    </div></section>;
}

export default function Home() {
  return <>
    <section className="cover"><div className="wrap cover-inner">
      <h1 className="hero-headline">The journey<br/>is <em>still</em><br/>in play.</h1>
      <img className="hero-figure" src="/media/volley.webp" fetchPriority="high" alt="A footballer striking a volley" />
      <div className="hero-note"><p>On PLYAZ, players share match footage, clubs post vacancies and fans help fund the next game.</p>
      <div className="actions"><a className="button hot" href={urls.signup}>Join PLYAZ</a><a className="button secondary" href="#roles">Find your role ↓</a></div></div>
    </div><Entrance /></section>
    <SaturdayStory /><Roles /><Costs /><Editorial />
    <section className="invitation"><img loading="lazy" src="/media/closing-floodlights.webp" alt="" />
      <div className="wrap"><h2>Who will you follow<br/><em>this season?</em></h2><div className="actions"><a className="button hot" href={urls.campaigns}>Browse campaigns</a><a className="button light" href={urls.signup}>Join PLYAZ</a></div></div>
    </section>
  </>;
}
