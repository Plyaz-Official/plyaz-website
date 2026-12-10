const partners = [
  { file: "rise-logo", name: "RISE", role: "Player Aftercare" },
  { file: "arden-logo", name: "Arden University", role: "Enterprise Incubator" },
  { file: "gs-loggo", name: "Grant Sports", role: "Football Representation" },
] as const;

export default function MatchdayBridge() {
  return (
    <section className="partner-proof" aria-label="Backed by football and education partners">
      <div className="wrap partner-proof-inner">
        <span className="eyebrow partner-proof-label">BACKED BY FOOTBALL &amp; EDUCATION PARTNERS</span>
        <div className="partner-bar-grid">
          {partners.map(({ file, name, role }) => (
            <div className="partner-bar-item" key={file}>
              <img
                src={`/media/${file}.webp`}
                alt={name}
                width={140}
                height={48}
                loading="lazy"
                decoding="async"
              />
              <div className="partner-bar-meta">
                <strong>{name}</strong>
                <span>{role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
