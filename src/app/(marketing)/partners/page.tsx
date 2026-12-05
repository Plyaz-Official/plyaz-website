import { ClubScenes } from "@/components/scenes/ClubScenes";
import { urls } from "@/data/launch";
export const metadata = { title: "Clubs & partners" };
export default function Partners() {
  return <>
    <section className="partner-intro wrap"><h1>Build your<br/><em>next squad.</em></h1>
      <div><p>Post a vacancy, speak to players and raise funds for your team. A Club Starter account is free.</p><div className="actions"><a className="button hot" href={urls.signup}>Join as a club</a><a className="text-link" href="/how-it-works#plan-club-starter">Compare club plans</a></div></div>
    </section><section className="wrap club-showcase" aria-labelledby="club-options"><h2 id="club-options">Inside a club account</h2><ClubScenes /></section>
    <section className="wrap partnership"><h2>Work with <em>PLYAZ.</em></h2><div>
      <p>For academies, education providers and community organisations supporting players after release. Tell us who you work with and how you’d like to get involved.</p>
      <a className="button" href={urls.partnerEmail}>Email the partnerships team</a>
      <div className="partner-logos">{[["rise-logo","RISE"],["arden-logo","Arden University Enterprise Incubator"],["gs-loggo","Grant Sports"]].map(([file,name])=><img loading="lazy" alt={name} key={file} src={`/media/${file}.webp`} />)}</div>
    </div></section>
  </>;
}
