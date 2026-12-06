import { ClubScenes } from "@/components/scenes/ClubScenes";
import { formatPrice, planBenefits, plans, urls } from "@/data/launch";
export const metadata = { alternates: { canonical: "/partners" }, title: "Clubs & partners", description: "Post a football vacancy, contact players and fund your club on PLYAZ." };
export default function Partners() {
  return <>
    <section className="partner-intro wrap"><h1 data-route-reveal="">Run your club<br/><em>on PLYAZ.</em></h1>
      <div><p>Post a vacancy, speak to players and raise funds for your team. A Club Starter account is free.</p><div className="actions"><a className="button hot" href={urls.signup}>Join as a club</a><a className="text-link" href="#club-plans">Compare club plans</a></div></div>
    </section><section className="wrap club-showcase" aria-labelledby="club-options"><h2 id="club-options" data-route-reveal="">Inside a club account</h2><div data-route-reveal="frame"><ClubScenes /></div></section>
    <section className="wrap club-plans" id="club-plans">
      <h2 data-route-reveal="">Club plans</h2>
      <div>{plans.filter(plan => plan.campaign).map(plan =>
        <article key={plan.slug}>
          <h3>{plan.name}</h3>
          <strong>{formatPrice(plan.price)}</strong>
          {planBenefits(plan).map(benefit => <p key={benefit}>{benefit}</p>)}
          <a className="text-link" href={`/how-it-works#plan-${plan.slug}`}>See plan details</a>
        </article>)}</div>
    </section>
    <section className="wrap partnership"><h2 data-route-reveal="">Work with <em>PLYAZ.</em></h2><div>
      <p>For academies, education providers and community organisations supporting players after release. Tell us who you work with and how you’d like to get involved.</p>
      <a className="button" href={urls.partnerEmail}>Email the partnerships team</a>
      <div className="partner-logos">{[["rise-logo","RISE"],["arden-logo","Arden University Enterprise Incubator"],["gs-loggo","Grant Sports"]].map(([file,name])=><img loading="lazy" alt={name} key={file} src={`/media/${file}.webp`} />)}</div>
    </div></section>
  </>;
}
