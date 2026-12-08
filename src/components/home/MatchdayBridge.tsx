import { rates } from "@/data/launch";

const partners = [
  { file: "rise-logo", name: "RISE" },
  { file: "arden-logo", name: "Arden University Enterprise Incubator" },
  { file: "gs-loggo", name: "Grant Sports" },
] as const;

export default function MatchdayBridge() {
  return (
    <section className="matchday-bridge" aria-label="Ecosystem proof and launch numbers">
      <div className="wrap bridge-scoreboard" data-route-reveal="group">
        <div>
          <span className="eyebrow">01 / CREATOR KEEP</span>
          <strong className="scoreboard-num">
            97<span className="scoreboard-unit">%</span>
          </strong>
          <p>Kept by athletes &amp; creators on Creator Premium</p>
        </div>
        <div>
          <span className="eyebrow">02 / STARTER CAP</span>
          <strong className="scoreboard-num">
            €15<span className="scoreboard-unit">K</span>
          </strong>
          <p>Campaign milestone ceiling on Club Starter</p>
        </div>
        <div>
          <span className="eyebrow">03 / FAN UNIT</span>
          <strong className="scoreboard-num">
            €{rates.plyEUR.toFixed(2)}<span className="scoreboard-unit">/ PLY</span>
          </strong>
          <p>Direct fan-to-player message &amp; tip unit</p>
        </div>
      </div>

      <div className="partner-proof" aria-label="Supported by">
        <div className="wrap partner-proof-inner">
          <span className="eyebrow partner-proof-label">BACKED BY FOOTBALL &amp; EDUCATION PARTNERS</span>
          <div className="partner-proof-marquee">
            <div className="partner-proof-track">
              {[0, 1].map(copy => (
                <div className="partner-proof-set" aria-hidden={copy === 1} key={copy}>
                  {partners.map(({ file, name }) => (
                    <img
                      key={`${copy}-${file}`}
                      src={`/media/${file}.webp`}
                      alt={copy === 0 ? name : ""}
                      width={160}
                      height={54}
                      loading="lazy"
                      decoding="async"
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
